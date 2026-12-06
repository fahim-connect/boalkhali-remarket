"use client";

import React, { useMemo, useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Heart,
  MapPin,
  Eye,
  MessageCircle,
  PlusCircle,
  ChevronRight,
  BadgeCheck,
  CalendarDays,
  Info,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import PostAdModal from "@/components/PostAdModal";
import { BOALKHALI_UNIONS, MOCK_PRODUCTS, Product } from "@/data/mockProducts";
import { MOCK_USER, MY_LISTINGS } from "@/data/mockUser";
import { useFavorites } from "@/lib/favorites";
import { formatBengaliPrice, toBengaliNumerals } from "@/lib/utils";

type Lang = "bn" | "en";

const num = (n: number, lang: Lang) => (lang === "bn" ? toBengaliNumerals(n) : String(n));

function priceLabel(p: Product, lang: Lang): string {
  if (p.listingType === "free") return lang === "bn" ? "বিনামূল্যে" : "Free";
  if (p.listingType === "exchange" || p.price === null) return lang === "bn" ? "বিনিময়" : "Exchange";
  return formatBengaliPrice(p.price);
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab: "listings" | "favorites" = searchParams.get("tab") === "favorites" ? "favorites" : "listings";

  const [lang, setLang] = useState<Lang>("bn");
  const [selectedUnion, setSelectedUnion] = useState<string>("all");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [soldIds, setSoldIds] = useState<string[]>(
    MY_LISTINGS.filter((l) => l.status === "sold").map((l) => l.productId)
  );
  const { favorites, toggleFavorite } = useFavorites();

  const toggleSold = (id: string) =>
    setSoldIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const myListings = useMemo(
    () =>
      MY_LISTINGS.map((l) => ({ ...l, product: MOCK_PRODUCTS.find((p) => p.id === l.productId) })).filter(
        (l): l is typeof l & { product: Product } => Boolean(l.product)
      ),
    []
  );
  const favoriteProducts = useMemo(
    () => MOCK_PRODUCTS.filter((p) => favorites.includes(p.id)),
    [favorites]
  );

  const activeCount = myListings.filter((l) => !soldIds.includes(l.productId)).length;
  const soldCount = myListings.length - activeCount;

  const union = BOALKHALI_UNIONS.find((u) => u.id === MOCK_USER.unionId);
  const name = lang === "bn" ? MOCK_USER.nameBn : MOCK_USER.nameEn;

  const tabs = [
    { key: "listings" as const, href: "/dashboard", bn: "আমার বিজ্ঞাপন", en: "My Listings", count: myListings.length },
    { key: "favorites" as const, href: "/dashboard?tab=favorites", bn: "পছন্দের তালিকা", en: "Saved Items", count: favorites.length },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800">
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "bn" ? "en" : "bn"))}
        selectedUnion={selectedUnion}
        onSelectUnion={setSelectedUnion}
        onPostClick={() => setIsPostModalOpen(true)}
        activeNav={tab === "favorites" ? "favorites" : "dashboard"}
      />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-24 md:pb-14">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4" aria-label="breadcrumb">
          <Link href="/" className="hover:text-brand-900 transition-colors">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-charcoal-900 font-semibold">{lang === "bn" ? "আমার ড্যাশবোর্ড" : "My Dashboard"}</span>
        </nav>

        {/* Demo notice */}
        <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm px-3.5 py-2.5 mb-5">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <p>
            {lang === "bn"
              ? "এটি ডেমো ড্যাশবোর্ড, নমুনা তথ্য দেখানো হচ্ছে। লগইন চালু হলে এখানে আপনার নিজের তথ্য আসবে।"
              : "This is a demo dashboard with sample data. Your own details will appear here once login is available."}
          </p>
        </div>

        {/* Profile card */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-6 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-950 text-white text-2xl sm:text-3xl font-bold flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                {lang === "bn" ? MOCK_USER.initialBn : MOCK_USER.initialEn}
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-extrabold text-charcoal-900 tracking-tight flex items-center gap-1.5 flex-wrap">
                  <span className="truncate">{name}</span>
                  <BadgeCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" aria-label={lang === "bn" ? "যাচাইকৃত" : "Verified"} />
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-700" aria-hidden="true" />
                    {union ? (lang === "bn" ? union.nameBn : union.nameEn) : ""}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="w-4 h-4 text-brand-700" aria-hidden="true" />
                    {lang === "bn"
                      ? `সদস্য: ${MOCK_USER.memberSinceBn} থেকে`
                      : `Member since ${MOCK_USER.memberSinceEn}`}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPostModalOpen(true)}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-[0.98] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              <PlusCircle className="w-4 h-4 text-green-400" aria-hidden="true" />
              <span>{lang === "bn" ? "নতুন বিজ্ঞাপন দিন" : "Post a New Ad"}</span>
            </button>
          </div>

          {/* Stats */}
          <dl className="grid grid-cols-3 gap-2 sm:gap-3 mt-5 pt-5 border-t border-slate-100">
            {[
              { bn: "সক্রিয় বিজ্ঞাপন", en: "Active ads", value: activeCount, tone: "text-emerald-700" },
              { bn: "বিক্রি হয়েছে", en: "Sold", value: soldCount, tone: "text-amber-700" },
              { bn: "পছন্দের পণ্য", en: "Saved", value: favorites.length, tone: "text-rose-600" },
            ].map((s) => (
              <div key={s.en} className="rounded-xl bg-surface-muted px-2 py-3 text-center">
                <dd className={`text-2xl sm:text-3xl font-extrabold ${s.tone}`}>{num(s.value, lang)}</dd>
                <dt className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5">{lang === "bn" ? s.bn : s.en}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* Tabs (real links, so the browser back button and header heart both work) */}
        <nav
          aria-label={lang === "bn" ? "ড্যাশবোর্ড ট্যাব" : "Dashboard tabs"}
          className="flex gap-2 mb-5 border-b border-slate-200"
        >
          {tabs.map((t) => {
            const active = tab === t.key;
            return (
              <Link
                key={t.key}
                href={t.href}
                replace
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={`-mb-px px-3 sm:px-4 py-3 text-sm sm:text-base border-b-2 transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-t-lg ${
                  active
                    ? "border-brand-950 text-brand-950 font-bold"
                    : "border-transparent text-slate-600 font-semibold hover:text-brand-900 hover:border-slate-300"
                }`}
              >
                <span>{lang === "bn" ? t.bn : t.en}</span>
                <span
                  className={`text-xs rounded-full px-2 py-0.5 ${
                    active ? "bg-brand-950 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {num(t.count, lang)}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* My listings */}
        {tab === "listings" && (
          <section className="space-y-3">
            {myListings.map(({ product, views, inquiries }) => {
              const sold = soldIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className={`bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 transition-opacity ${
                    sold ? "opacity-75" : ""
                  }`}
                >
                  <div className="flex gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                      <Image
                        src={product.imageUrl}
                        alt={lang === "bn" ? product.title : product.titleEn}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            sold ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {sold ? (lang === "bn" ? "বিক্রি হয়েছে" : "Sold") : lang === "bn" ? "সক্রিয়" : "Active"}
                        </span>
                        <span className="text-xs text-slate-500">
                          {lang === "bn" ? product.postedTime : product.postedTimeEn}
                        </span>
                      </div>
                      <h2 className="text-sm sm:text-base font-bold text-charcoal-900 line-clamp-2 leading-snug">
                        {lang === "bn" ? product.title : product.titleEn}
                      </h2>
                      <p className="text-sm font-extrabold text-brand-800 mt-1">{priceLabel(product, lang)}</p>
                      <p className="mt-1.5 flex items-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          {num(views, lang)} {lang === "bn" ? "বার দেখা হয়েছে" : "views"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {num(inquiries, lang)} {lang === "bn" ? "জন যোগাযোগ করেছেন" : "inquiries"}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 sm:justify-center sm:w-48">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 py-2.5 px-3 rounded-xl border-2 border-brand-950 text-brand-950 hover:bg-brand-950 hover:text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    >
                      <span>{lang === "bn" ? "বিজ্ঞাপন দেখুন" : "View ad"}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSold(product.id)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-surface-muted hover:bg-slate-200/70 border border-slate-200 text-charcoal-800 font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    >
                      {sold ? (
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      )}
                      <span>
                        {sold
                          ? lang === "bn" ? "আবার সক্রিয় করুন" : "Mark active"
                          : lang === "bn" ? "বিক্রি হয়েছে" : "Mark as sold"}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Favourites */}
        {tab === "favorites" && (
          <section>
            {favoriteProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto">
                <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-charcoal-900 mb-2">
                  {lang === "bn" ? "পছন্দের তালিকা এখনো খালি" : "Nothing saved yet"}
                </h2>
                <p className="text-sm text-slate-600 mb-5">
                  {lang === "bn"
                    ? "কোনো পণ্যে হার্ট চিহ্নে চাপ দিলে সেটি এখানে জমা থাকবে।"
                    : "Tap the heart on any item and it will be kept here."}
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-950 hover:bg-brand-900 text-white font-bold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  <span>{lang === "bn" ? "সকল পণ্য দেখুন" : "Browse All Items"}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoriteProducts.map((product) => (
                  <article key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
                    <div className="relative aspect-[4/3] bg-slate-100">
                      <Image
                        src={product.imageUrl}
                        alt={lang === "bn" ? product.title : product.titleEn}
                        fill
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={lang === "bn" ? "পছন্দের তালিকা থেকে সরান" : "Remove from saved"}
                        title={lang === "bn" ? "পছন্দের তালিকা থেকে সরান" : "Remove from saved"}
                        className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center transition-transform active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      >
                        <Heart className="w-5 h-5 fill-rose-600 text-rose-600" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h2 className="text-sm sm:text-base font-bold text-charcoal-900 line-clamp-2 leading-snug">
                        {lang === "bn" ? product.title : product.titleEn}
                      </h2>
                      <p className="text-base font-extrabold text-brand-800 mt-1.5">{priceLabel(product, lang)}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                        <span className="truncate">{lang === "bn" ? product.location : product.locationEn}</span>
                      </p>
                      <Link
                        href={`/products/${product.id}`}
                        className="mt-4 py-2.5 rounded-xl border-2 border-brand-950 text-brand-950 hover:bg-brand-950 hover:text-white font-bold text-sm flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      >
                        <span>{lang === "bn" ? "বিস্তারিত দেখুন" : "View details"}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <Footer lang={lang} onSelectUnion={setSelectedUnion} />

      <MobileBottomNav
        lang={lang}
        activeTab={tab === "favorites" ? "favorites" : "account"}
        onTabChange={(t) => {
          if (t === "home") router.push("/");
          else if (t === "search") router.push("/products");
          else if (t === "favorites") router.replace("/dashboard?tab=favorites", { scroll: false });
          else router.replace("/dashboard", { scroll: false });
        }}
        onPostClick={() => setIsPostModalOpen(true)}
        favoriteCount={favorites.length}
      />

      <PostAdModal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} lang={lang} />
    </div>
  );
}

// useSearchParams() must sit under a Suspense boundary for Next.js static builds.
export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FBFBF9]" />}>
      <DashboardContent />
    </Suspense>
  );
}