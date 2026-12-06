import { useCallback, useSyncExternalStore } from "react";

/*
 * One shared favourites list for the whole site (header, listing cards, product
 * page, dashboard). It is saved in the browser (localStorage), so it survives
 * page changes and reloads. useSyncExternalStore keeps every component that
 * uses it in step, e.g. the header badge updates the moment a heart is tapped.
 */

const STORAGE_KEY = "boalkhali-remarket:favorites";
const DEFAULT_FAVORITES: string[] = ["bk-102"]; // demo data until real accounts exist

let cache: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    cache =
      Array.isArray(parsed) && parsed.every((id) => typeof id === "string")
        ? (parsed as string[])
        : DEFAULT_FAVORITES;
  } catch {
    cache = DEFAULT_FAVORITES;
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable (private mode): the list still works until reload */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the list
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

const getServerSnapshot = () => DEFAULT_FAVORITES;

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, getServerSnapshot);

  const toggleFavorite = useCallback((id: string) => {
    const current = read();
    write(current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  return { favorites, toggleFavorite, isFavorite };
}