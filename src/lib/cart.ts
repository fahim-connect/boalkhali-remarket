import { useCallback, useMemo, useSyncExternalStore } from "react";
import { MOCK_PRODUCTS, Product } from "@/data/mockProducts";
import { MY_LISTINGS } from "@/data/mockUser";

/*
 * Shared cart for the whole site, built the same way as the favourites list
 * (src/lib/favorites.ts): a small external store + useSyncExternalStore, saved
 * in localStorage. Only product ids and quantities are stored. Names, images and
 * prices are always read from the product data, so they can never go stale.
 *
 * This is a "keep for later" cart: there is no checkout, payment or delivery in
 * the project, so nothing here pretends to place an order.
 */

export const MAX_QTY = 10; // listings have no stock field, so this is a sanity cap

const STORAGE_KEY = "boalkhali-remarket:cart:v1";

export interface CartItem {
  id: string;
  qty: number;
}

export type CartProblem = "missing" | "not-sellable" | "sold";

// Listings already marked as sold in the data
const SOLD_IDS = new Set(MY_LISTINGS.filter((l) => l.status === "sold").map((l) => l.productId));
const PRODUCTS_BY_ID = new Map(MOCK_PRODUCTS.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return PRODUCTS_BY_ID.get(id);
}

/** Why a listing cannot be in the cart, or null when it can. */
export function getCartProblem(product: Product | undefined): CartProblem | null {
  if (!product) return "missing";
  // Only items with a real price are bought; exchange and free listings are arranged directly with the seller
  if (product.listingType !== "sell" || product.price === null || product.price <= 0) return "not-sellable";
  if (SOLD_IDS.has(product.id)) return "sold";
  return null;
}

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n)));

/** Turn whatever is in storage into a clean list: valid shape, merged duplicates, sane quantities. */
function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, number>();
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const { id, qty } = entry as { id?: unknown; qty?: unknown };
    if (typeof id !== "string" || !id || typeof qty !== "number" || !Number.isFinite(qty) || qty < 1) continue;
    merged.set(id, (merged.get(id) ?? 0) + Math.floor(qty));
  }
  return Array.from(merged, ([id, qty]) => ({ id, qty: clampQty(qty) }));
}

const EMPTY: CartItem[] = [];
let cache: CartItem[] | null = null;
let countCache = 0;
const listeners = new Set<() => void>();

function countValid(items: CartItem[]): number {
  return items.reduce((sum, item) => (getCartProblem(getProduct(item.id)) === null ? sum + item.qty : sum), 0);
}

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? sanitize(JSON.parse(raw)) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  countCache = countValid(cache);
  return cache;
}

function write(next: CartItem[]) {
  cache = next.length ? next : EMPTY;
  countCache = countValid(cache);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    /* storage unavailable (private mode): the cart still works until reload */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the cart
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/* ---------------------------------- actions --------------------------------- */

export type AddResult = "added" | "max" | CartProblem;

export const cartActions = {
  /** Adds one. An item already in the cart just gets its quantity raised. */
  add(id: string): AddResult {
    const problem = getCartProblem(getProduct(id));
    if (problem) return problem;
    const items = read();
    const existing = items.find((item) => item.id === id);
    if (!existing) {
      write([...items, { id, qty: 1 }]);
      return "added";
    }
    if (existing.qty >= MAX_QTY) return "max";
    write(items.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)));
    return "added";
  },

  /** Sets an exact quantity. Zero or less removes the item. */
  setQty(id: string, qty: number) {
    const items = read();
    if (!items.some((item) => item.id === id)) return;
    if (!Number.isFinite(qty) || qty < 1) {
      write(items.filter((item) => item.id !== id));
      return;
    }
    write(items.map((item) => (item.id === id ? { ...item, qty: clampQty(qty) } : item)));
  },

  remove(id: string) {
    write(read().filter((item) => item.id !== id));
  },

  clear() {
    write(EMPTY);
  },
};

/* ----------------------------------- hooks ---------------------------------- */

/** Number of items in the cart (sum of quantities). Only re-renders when the number changes. */
export function useCartCount(): number {
  return useSyncExternalStore(
    subscribe,
    () => {
      read();
      return countCache;
    },
    () => 0
  );
}

/** Quantity of one product in the cart. Only re-renders when that product's quantity changes. */
export function useCartQty(id: string): number {
  return useSyncExternalStore(
    subscribe,
    () => read().find((item) => item.id === id)?.qty ?? 0,
    () => 0
  );
}

export interface CartLine {
  id: string;
  qty: number;
  product?: Product;
  problem: CartProblem | null;
  lineTotal: number;
}

/** Full cart for the cart page. `ready` is false until the browser copy has been read, so the page can avoid flashing an empty state. */
export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const lines: CartLine[] = useMemo(
    () =>
      items.map((item) => {
        const product = getProduct(item.id);
        const problem = getCartProblem(product);
        return {
          id: item.id,
          qty: item.qty,
          product,
          problem,
          lineTotal: !problem && product?.price ? product.price * item.qty : 0,
        };
      }),
    [items]
  );

  const count = useMemo(() => lines.reduce((s, l) => (l.problem ? s : s + l.qty), 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.lineTotal, 0), [lines]);

  const setQty = useCallback((id: string, qty: number) => cartActions.setQty(id, qty), []);
  const remove = useCallback((id: string) => cartActions.remove(id), []);
  const clear = useCallback(() => cartActions.clear(), []);

  return { ready, lines, count, subtotal, setQty, remove, clear };
}