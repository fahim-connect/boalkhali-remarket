"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Check, Plus, Minus, Info } from "lucide-react";
import { Product } from "@/data/mockProducts";
import { MAX_QTY, cartActions, getCartProblem, useCartQty } from "@/lib/cart";
import { flyToCart, showCartToast } from "@/lib/cartFeedback";
import { toBengaliNumerals } from "@/lib/utils";

interface AddToCartButtonProps {
  product: Product;
  lang: "bn" | "en";
  /** "card" sits at the bottom of a listing card; "detail" is the larger one on the product page. */
  variant?: "card" | "detail";
}

/** The picture to fly: the one already on screen (cached), else the product's own image. */
function findProductImage(button: HTMLElement, fallback: string): string {
  const img =
    button.closest("article, a")?.querySelector("img") ?? document.querySelector<HTMLImageElement>("main img");
  return img?.currentSrc || img?.src || fallback;
}

export default function AddToCartButton({ product, lang, variant = "card" }: AddToCartButtonProps) {
  const router = useRouter();
  const qty = useCartQty(product.id);
  const problem = getCartProblem(product);
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const bn = lang === "bn";
  const n = (value: number) => (bn ? toBengaliNumerals(value) : String(value));
  const big = variant === "detail";
  const height = big ? "h-12" : "h-11";

  // Cards and the page behind them are clickable, so a tap here must not also open the listing.
  const stop = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // Exchange and free listings are arranged directly with the seller: never in the cart.
  if (problem === "not-sellable") {
    if (!big) return null;
    return (
      <div className="flex items-start gap-2 rounded-xl bg-surface-muted border border-slate-200 px-3 py-2.5 text-xs text-slate-600">
        <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500" aria-hidden="true" />
        <p>
          {bn
            ? "এটি বিনিময় বা বিনামূল্যের বিজ্ঞাপন, তাই কার্টে যোগ করা যায় না। বিক্রেতার সাথে সরাসরি যোগাযোগ করুন।"
            : "This is an exchange or free listing, so it can't be added to the cart. Contact the seller directly."}
        </p>
      </div>
    );
  }

  if (problem) {
    return (
      <button
        type="button"
        disabled
        onClick={stop}
        className={`w-full ${height} rounded-xl bg-slate-100 text-slate-500 font-bold text-sm border border-slate-200 cursor-not-allowed`}
      >
        {bn ? "বিক্রি হয়ে গেছে" : "Sold"}
      </button>
    );
  }

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    stop(e);
    const button = e.currentTarget;
    const result = cartActions.add(product.id);

    if (result === "added") {
      flyToCart(button, findProductImage(button, product.imageUrl));
      showCartToast({
        message: bn ? "কার্টে যোগ হয়েছে" : "Added to cart",
        actionLabel: bn ? "কার্ট দেখুন" : "View cart",
        onAction: () => router.push("/cart"),
      });
      setJustAdded(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setJustAdded(false), 1000);
    } else if (result === "max") {
      showCartToast({
        message: bn ? `একটি পণ্য সর্বোচ্চ ${n(MAX_QTY)}টি যোগ করা যায়` : `Up to ${MAX_QTY} of one item`,
      });
    }
  };

  // Already in the cart: show the quantity with + / − instead of a second "add" button
  if (qty > 0 && !justAdded) {
    return (
      <div
        role="group"
        aria-label={bn ? "কার্টে পরিমাণ" : "Cart quantity"}
        onClick={stop}
        className={`w-full ${height} flex items-stretch rounded-xl border-2 border-brand-950 bg-white overflow-hidden`}
      >
        <button
          type="button"
          onClick={(e) => {
            stop(e);
            cartActions.setQty(product.id, qty - 1);
          }}
          aria-label={bn ? "একটি কমান" : "Decrease quantity"}
          className="w-11 flex items-center justify-center text-brand-950 hover:bg-brand-50 active:bg-brand-100 transition-colors"
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </button>
        <div className="flex-1 min-w-0 flex items-center justify-center gap-1.5 text-sm font-bold text-brand-950 px-1">
          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" aria-hidden="true" />
          <span className="truncate">{bn ? `কার্টে ${n(qty)}টি` : `${qty} in cart`}</span>
        </div>
        <button
          type="button"
          disabled={qty >= MAX_QTY}
          onClick={(e) => {
            stop(e);
            cartActions.add(product.id);
          }}
          aria-label={bn ? "একটি বাড়ান" : "Increase quantity"}
          className="w-11 flex items-center justify-center text-brand-950 hover:bg-brand-50 active:bg-brand-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`w-full ${height} rounded-xl text-white font-bold ${big ? "text-base" : "text-sm"} flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
        justAdded ? "bg-emerald-600" : "bg-brand-600 hover:bg-brand-700"
      }`}
    >
      {justAdded ? (
        <>
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>{bn ? "যোগ হয়েছে" : "Added"}</span>
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" aria-hidden="true" />
          <span>{bn ? "কার্টে যোগ করুন" : "Add to Cart"}</span>
        </>
      )}
    </button>
  );
}