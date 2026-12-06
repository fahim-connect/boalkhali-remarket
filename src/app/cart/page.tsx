"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, ChevronRight, Minus, Plus, Trash2, Info, ArrowRight, AlertTriangle, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PostAdModal from "@/components/PostAdModal";
import { MAX_QTY, CartLine, CartProblem, useCart } from "@/lib/cart";
import { formatBengaliPrice, toBengaliNumerals } from "@/lib/utils";

type Lang = "bn" | "en";

const problemText = (problem: CartProblem, lang: Lang) =>
  problem === "sold"
    ? lang === "bn" ? "এই পণ্যটি বিক্রি হয়ে গেছে" : "This item has been sold"
    : problem === "not-sellable"
      ? lang === "bn" ? "এই বিজ্ঞাপন কার্টে রাখা যায় না" : "This listing can't be kept in the cart"
      : lang === "bn" ? "এই বিজ্ঞাপনটি আর পাওয়া যাচ্ছে না" : "This listing is no longer available";

export default function CartPage() {
  const [lang, setLang] = useState<Lang>("bn");
  const [selectedUnion, setSelectedUnion] = useState("all");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const { ready, lines, count, subtotal, setQty, remove, clear } = useCart();

  const bn = lang === "bn";
  const n = (value: number) => (bn ? toBengaliNumerals(value) : String(value));

  const renderLine = (line: CartLine) => {
    const { product, problem } = line;
    const title = product ? (bn ? product.title : product.titleEn) : "";

    return (
      <article
        key={line.id}
        className={`bg-white rounded-2xl border p-3 sm:p-4 flex gap-3 sm:gap-4 ${
          problem ? "border-amber-200 bg-amber-50/40" : "border-slate-200"
        }`}
      >
        {product ? (
          <Link
            href={`/products/${product.id}`}
            className={`relative w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 ${problem ? "opacity-60" : ""}`}
            aria-label={title}
          >
            <Image src={product.imageUrl} alt={title} fill sizes="112px" className="object-cover" />
          </Link>
        ) : (
          <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl bg-slate-100 flex-shrink-0 flex items-center justify-center text-slate-400">
            <ShoppingCart className="w-6 h-6" aria-hidden="true" />
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          {product && (
            <Link
              href={`/products/${product.id}`}
              className="text-sm sm:text-base font-bold text-charcoal-900 hover:text-brand-800 line-clamp-2 leading-snug transition-colors"
            >
              {title}
            </Link>
          )}

          {problem ? (
            <>
              <p className="mt-1.5 flex items-start gap-1.5 text-xs sm:text-sm text-amber-900">
                <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" aria-hidden="true" />
                <span>{problemText(problem, lang)}</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {bn ? "মোট হিসাবে ধরা হয়নি।" : "Not included in the total."}
              </p>
              <button
                type="button"
                onClick={() => remove(line.id)}
                className="mt-3 self-start inline-flex items-center gap-1.5 px-3 h-10 rounded-xl border border-slate-300 text-slate-700 hover:bg-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>{bn ? "কার্ট থেকে সরান" : "Remove"}</span>
              </button>
            </>
          ) : (
            product && (
              <>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 min-w-0">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-brand-700" aria-hidden="true" />
                  <span className="truncate">
                    {bn ? product.location : product.locationEn} · {product.sellerName}
                  </span>
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  {formatBengaliPrice(product.price ?? 0)}
                  {line.qty > 1 && <span className="text-slate-500"> × {n(line.qty)}</span>}
                </p>

                <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <div
                    role="group"
                    aria-label={bn ? "পরিমাণ" : "Quantity"}
                    className="flex items-stretch h-10 rounded-xl border-2 border-brand-950 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setQty(line.id, line.qty - 1)}
                      aria-label={bn ? "একটি কমান" : "Decrease quantity"}
                      className="w-10 flex items-center justify-center text-brand-950 hover:bg-brand-50 active:bg-brand-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-[2.25rem] px-1 flex items-center justify-center text-sm font-bold text-brand-950" aria-live="polite">
                      {n(line.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(line.id, line.qty + 1)}
                      disabled={line.qty >= MAX_QTY}
                      aria-label={bn ? "একটি বাড়ান" : "Increase quantity"}
                      className="w-10 flex items-center justify-center text-brand-950 hover:bg-brand-50 active:bg-brand-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="text-base font-extrabold text-brand-800">{formatBengaliPrice(line.lineTotal)}</span>

                  <button
                    type="button"
                    onClick={() => remove(line.id)}
                    className="ml-auto inline-flex items-center gap-1.5 px-2.5 h-10 rounded-xl text-rose-700 hover:bg-rose-50 text-xs sm:text-sm font-semibold transition-colors"
                    aria-label={bn ? `${title} কার্ট থেকে সরান` : `Remove ${title}`}
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>{bn ? "সরান" : "Remove"}</span>
                  </button>
                </div>
              </>
            )
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800">
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "bn" ? "en" : "bn"))}
        selectedUnion={selectedUnion}
        onSelectUnion={setSelectedUnion}
        onPostClick={() => setIsPostModalOpen(true)}
        activeNav="cart"
      />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-12">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4" aria-label="breadcrumb">
          <Link href="/" className="hover:text-brand-900 transition-colors">
            {bn ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-charcoal-900 font-semibold">{bn ? "আমার কার্ট" : "My Cart"}</span>
        </nav>

        <div className="flex items-end justify-between gap-3 mb-5">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
              {bn ? "আমার কার্ট" : "My Cart"}
            </h1>
            {ready && lines.length > 0 && (
              <p className="text-sm text-slate-600 mt-1">
                {bn ? `মোট ${n(count)}টি পণ্য` : `${count} ${count === 1 ? "item" : "items"} in total`}
              </p>
            )}
          </div>

          {ready && lines.length > 0 && (
            <div className="flex items-center gap-2 flex-shrink-0">
              {confirmingClear ? (
                <>
                  <span className="text-xs sm:text-sm text-slate-700 font-semibold hidden sm:inline">
                    {bn ? "সব সরাবেন?" : "Remove all?"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      setConfirmingClear(false);
                    }}
                    className="px-3 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    {bn ? "হ্যাঁ, খালি করুন" : "Yes, clear"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingClear(false)}
                    className="px-3 h-10 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    {bn ? "না" : "No"}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingClear(true)}
                  className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl border border-slate-300 text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>{bn ? "কার্ট খালি করুন" : "Clear cart"}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {!ready ? (
          // Avoids flashing the empty state while the saved cart is being read
          <div className="space-y-3" aria-hidden="true">
            {[0, 1].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            ))}
          </div>
        ) : lines.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-charcoal-900 mb-2">{bn ? "আপনার কার্ট খালি" : "Your cart is empty"}</h2>
            <p className="text-sm text-slate-600 mb-6">
              {bn
                ? "পছন্দের পণ্যে “কার্টে যোগ করুন” চাপুন, সেটি এখানে জমা থাকবে।"
                : "Tap “Add to Cart” on any item and it will be kept here."}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-950 hover:bg-brand-900 text-white font-bold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              <span>{bn ? "সকল পণ্য দেখুন" : "Browse All Items"}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-5 items-start">
            <section className="space-y-3 min-w-0" aria-label={bn ? "কার্টের পণ্য" : "Cart items"}>
              {lines.map(renderLine)}
            </section>

            <aside className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 lg:sticky lg:top-28">
              <h2 className="text-base font-bold text-charcoal-900 mb-3">{bn ? "কার্টের সারসংক্ষেপ" : "Summary"}</h2>
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-600">{bn ? "মোট পণ্য" : "Items"}</dt>
                  <dd className="font-bold text-charcoal-900">{bn ? `${n(count)}টি` : count}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <dt className="font-bold text-charcoal-900">{bn ? "সাবটোটাল" : "Subtotal"}</dt>
                  <dd className="text-xl font-extrabold text-brand-800">{formatBengaliPrice(subtotal)}</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 text-xs px-3 py-2.5">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-600" aria-hidden="true" />
                <p className="leading-relaxed">
                  {bn
                    ? "এখানে অনলাইন পেমেন্ট বা অর্ডার করার ব্যবস্থা নেই। পণ্যের পাতায় গিয়ে বিক্রেতার সাথে সরাসরি যোগাযোগ করুন, আর পণ্য নিজে দেখে তবেই টাকা দিন।"
                    : "There is no online payment or ordering here. Open an item to contact the seller directly, and pay only after seeing the item in person."}
                </p>
              </div>

              <Link
                href="/products"
                className="mt-4 w-full h-11 rounded-xl border-2 border-brand-950 text-brand-950 hover:bg-brand-950 hover:text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <span>{bn ? "আরও পণ্য দেখুন" : "Keep browsing"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        )}
      </main>

      <Footer lang={lang} onSelectUnion={setSelectedUnion} />

      <PostAdModal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} lang={lang} />
    </div>
  );
}