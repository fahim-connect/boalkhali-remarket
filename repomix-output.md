This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: node_modules, dist, coverage, .git, uploads, logs, *.log, *.png, *.jpg, *.jpeg, *.svg, *.pdf
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
public/
  apple-touch-icon.png
  favicon.ico
  icon-192.png
  icon.svg
  kalurghat-bridge-original.jpg
  kalurghat-bridge.jpg
src/
  app/
    dashboard/
      page.tsx
    products/
      [id]/
        page.tsx
      page.tsx
    favicon.ico
    globals.css
    icon.svg
    layout.tsx
    page.tsx
  components/
    BridgeHeroScene.tsx
    CallToAction.tsx
    CategoryGrid.tsx
    CommunityManifesto.tsx
    FeaturedListings.tsx
    Footer.tsx
    GhibliHeroScene.tsx
    Header.tsx
    HeroBridgeComposition.tsx
    HeroIllustration.tsx
    HeroSection.tsx
    HeroTagline.tsx
    HowItWorks.tsx
    Logo.tsx
    MobileBottomNav.tsx
    PostAdModal.tsx
  data/
    mockProducts.ts
    mockUser.ts
  lib/
    favorites.ts
    utils.ts
DESIGN_BRIEF.md
DESIGN_SYSTEM.md
HOMEPAGE_DESIGN.md
INFORMATION_ARCHITECTURE.md
next-env.d.ts
next.config.mjs
package.json
postcss.config.mjs
RESPONSIVE_UX_GUIDELINES.md
tailwind.config.ts
tsconfig.json
````

# Files

## File: public/icon.svg
````xml
<svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" rx="14" fill="#114232"/>
  <rect x="1.5" y="1.5" width="45" height="45" rx="12.5" stroke="white" stroke-opacity="0.2" stroke-width="1.5"/>
  <path d="M14 24C14 18.4772 18.4772 14 24 14C27.5 14 30.5 15.8 32.2 18.5" stroke="#4ADE80" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M34 24C34 29.5228 29.5228 34 24 34C20.5 34 17.5 32.2 15.8 29.5" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M20 31V19L29 25L20 31Z" fill="#F59E0B"/>
  <circle cx="32" cy="18.5" r="3" fill="#FBBF24"/>
  <circle cx="16" cy="29.5" r="3" fill="#F59E0B"/>
  <circle cx="24" cy="24" r="2" fill="#FFFFFF"/>
</svg>
````

## File: src/app/dashboard/page.tsx
````typescript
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
````

## File: src/app/products/[id]/page.tsx
````typescript
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  MapPin,
  Clock,
  Heart,
  Phone,
  MessageCircle,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  Share2,
  Check,
  ChevronRight,
  Sparkles,
  Info,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import PostAdModal from "@/components/PostAdModal";
import { getProductById, getRelatedProducts } from "@/data/mockProducts";
import { formatBengaliPrice } from "@/lib/utils";
import { useFavorites } from "@/lib/favorites";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

  const product = getProductById(productId);

  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [selectedUnion, setSelectedUnion] = useState<string>("all");
  const [contactRevealed, setContactRevealed] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const isFav = product ? isFavorite(product.id) : false;
  const [copied, setCopied] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FBFBF9]">
        <Header
          lang={lang}
          onToggleLang={toggleLanguage}
          selectedUnion={selectedUnion}
          onSelectUnion={setSelectedUnion}
          onPostClick={() => setIsPostModalOpen(true)}
        />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <Info className="w-8 h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-charcoal-900 mb-2">
            {lang === "bn" ? "বিজ্ঞাপনটি পাওয়া যায়নি" : "Listing Not Found"}
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            {lang === "bn"
              ? "এই বিজ্ঞাপনটি হয়তো ইতিমধ্যে বিক্রি বা মুছে ফেলা হয়েছে।"
              : "This listing may have already been sold or removed by the seller."}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-950 text-white text-sm font-semibold hover:bg-brand-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "bn" ? "হোমপেজে ফিরে যান" : "Back to Home"}</span>
          </Link>
        </main>
        <Footer lang={lang} onSelectUnion={setSelectedUnion} />
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id, product.union, product.category);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800">
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        selectedUnion={selectedUnion}
        onSelectUnion={setSelectedUnion}
        onPostClick={() => setIsPostModalOpen(true)}
      />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 w-full pb-20 md:pb-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 mb-6 overflow-x-auto whitespace-nowrap pb-1">
          <Link href="/" className="hover:text-brand-900 transition-colors">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <Link href="/products" className="hover:text-brand-900 transition-colors">
            {lang === "bn" ? "সকল পণ্য" : "All Products"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="text-slate-500">{lang === "bn" ? product.category : product.categoryEn}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="text-charcoal-900 font-semibold truncate max-w-[200px]">
            {lang === "bn" ? product.title : product.titleEn}
          </span>
        </nav>

        {/* Back Link */}
        <div className="mb-4">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-800 hover:text-brand-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "bn" ? "পূর্ববর্তী তালিকায় ফিরে যান" : "Go Back"}</span>
          </button>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Image & Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Hero Image Card */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm relative">
              <div className="relative aspect-[16/11] w-full bg-slate-100">
                <Image
                  src={product.imageUrl}
                  alt={lang === "bn" ? product.title : product.titleEn}
                  fill
                  priority
                  className="object-cover"
                />

                {/* Top Left Listing Type Badge */}
                <div className="absolute top-4 left-4 z-10">
                  {product.listingType === "sell" && (
                    <span className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-emerald-800 shadow-md border border-emerald-200">
                      {lang === "bn" ? "বিক্রির জন্য" : "For Sale"}
                    </span>
                  )}
                  {product.listingType === "exchange" && (
                    <span className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-white shadow-md">
                      {lang === "bn" ? "বিনিময়ের জন্য" : "Exchange / Barter"}
                    </span>
                  )}
                  {product.listingType === "free" && (
                    <span className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-md">
                      {lang === "bn" ? "বিনামূল্যে দেওয়া হবে (উপহার)" : "Free Giveaway"}
                    </span>
                  )}
                </div>

                {/* Top Right Action Buttons (Favorite & Share) */}
                <div className="absolute top-4 right-4 z-10 flex gap-2">
                  <button
                    onClick={handleShare}
                    className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-charcoal-700 flex items-center justify-center shadow-md transition-all"
                    title="Share listing"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => product && toggleFavorite(product.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
                      isFav ? "bg-rose-50 text-rose-600" : "bg-white/90 hover:bg-white text-slate-600"
                    }`}
                    title={isFav ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={isFav}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? "fill-rose-600" : ""}`} />
                  </button>
                </div>

                {/* Bottom Overlay: Condition tag */}
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-md bg-black/60 backdrop-blur-xs text-white text-xs font-medium">
                    {lang === "bn" ? `পণ্যের অবস্থা: ${product.condition}` : `Condition: ${product.conditionEn}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Description & Specifications Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="text-base sm:text-lg font-bold text-charcoal-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-700" />
                <span>{lang === "bn" ? "পণ্যের বিবরণ ও তথ্য" : "Item Description & Details"}</span>
              </h2>

              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6">
                {lang === "bn" ? product.description : product.descriptionEn}
              </p>

              {product.exchangeDetails && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 mb-6">
                  <h3 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-1">
                    {lang === "bn" ? "বিনিময়ের প্রত্যাশা:" : "Exchange Preference:"}
                  </h3>
                  <p className="text-sm text-amber-950 font-medium">
                    {lang === "bn" ? product.exchangeDetails : product.exchangeDetailsEn}
                  </p>
                </div>
              )}

              {/* Quick specs grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-surface-muted border border-slate-200">
                  <span className="text-slate-600 block text-xs font-medium">
                    {lang === "bn" ? "ক্যাটাগরি" : "Category"}
                  </span>
                  <span className="font-bold text-charcoal-900 mt-0.5 block">
                    {lang === "bn" ? product.category : product.categoryEn}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-muted border border-slate-200">
                  <span className="text-slate-600 block text-xs font-medium">
                    {lang === "bn" ? "অবস্থা" : "Condition"}
                  </span>
                  <span className="font-bold text-charcoal-900 mt-0.5 block">
                    {lang === "bn" ? product.condition : product.conditionEn}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-muted border border-slate-200">
                  <span className="text-slate-600 block text-xs font-medium">
                    {lang === "bn" ? "পোস্টের সময়" : "Posted"}
                  </span>
                  <span className="font-bold text-charcoal-900 mt-0.5 block">
                    {lang === "bn" ? product.postedTime : product.postedTimeEn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Pickup Location & Seller Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Price & Title Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <div className="mb-3">
                {product.listingType === "sell" && product.price !== null ? (
                  <div className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
                    {formatBengaliPrice(product.price)}
                  </div>
                ) : product.listingType === "exchange" ? (
                  <div className="text-2xl font-bold text-amber-800">
                    {lang === "bn" ? "বিনিময়ের জন্য উন্মুক্ত" : "Available for Exchange"}
                  </div>
                ) : (
                  <div className="text-2xl font-bold text-blue-700">
                    {lang === "bn" ? "বিনামূল্যে দেওয়া হবে (উপহার)" : "Free Community Gift"}
                  </div>
                )}
              </div>

              <h1 className="text-lg sm:text-2xl font-bold text-charcoal-900 leading-snug mb-4">
                {lang === "bn" ? product.title : product.titleEn}
              </h1>

              <div className="flex items-center gap-2 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <Clock className="w-4 h-4" />
                <span>
                  {lang === "bn" ? `বিজ্ঞাপন প্রকাশিত: ${product.postedTime}` : `Listed: ${product.postedTimeEn}`}
                </span>
              </div>

              {/* Exact Pickup Location Card */}
              <div className="mt-5 p-4 rounded-2xl bg-surface-muted border border-slate-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-charcoal-900 uppercase tracking-wider">
                    {lang === "bn" ? "পণ্য সংগ্রহের এলাকা (পিকআপ স্থান):" : "Pickup Location in Boalkhali:"}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-charcoal-800 mt-1">
                    {lang === "bn" ? product.location : product.locationEn}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {lang === "bn"
                      ? "পণ্যটি দেখে যাচাই করার জন্য এই পরিচিত স্থানে বিক্রেতার সঙ্গে দেখা করুন।"
                      : "Meet the seller at this public landmark to inspect the item in person."}
                  </div>
                </div>
              </div>
            </div>

            {/* Seller Contact & Verification Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-950 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  {product.sellerName[0]}
                </div>
                <div>
                  <div className="text-base font-bold text-charcoal-900">{product.sellerName}</div>
                  <div className="text-xs text-emerald-800 flex items-center gap-1 font-medium mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{lang === "bn" ? "বোয়ালখালীর স্থানীয় বাসিন্দা" : "Verified Boalkhali Resident"}</span>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              {contactRevealed ? (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-5 h-5 text-emerald-700" />
                      <span className="font-extrabold text-charcoal-900 text-base">01819-234567</span>
                    </div>
                    <a
                      href="tel:01819234567"
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow"
                    >
                      {lang === "bn" ? "সরাসরি কল" : "Call Now"}
                    </a>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-green-50 border border-green-200">
                    <div className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5 text-green-700" />
                      <span className="font-bold text-charcoal-900 text-sm">হোয়াটসঅ্যাপ চ্যাট</span>
                    </div>
                    <button
                      onClick={() => alert(lang === "bn" ? "ডেমো মোড: হোয়াটসঅ্যাপ চ্যাট শুরু হচ্ছে..." : "Demo mode: Opening WhatsApp chat...")}
                      className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-bold hover:bg-green-700 transition-colors shadow"
                    >
                      {lang === "bn" ? "মেসেজ দিন" : "WhatsApp"}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setContactRevealed(true)}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-98 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow transition-all focus:ring-2 focus:ring-brand-500"
                >
                  <Phone className="w-5 h-5 text-green-400" />
                  <span>
                    {lang === "bn" ? "বিক্রেতার মোবাইল নম্বর ও যোগাযোগ দেখুন" : "Show Seller Contact & WhatsApp"}
                  </span>
                </button>
              )}

              {/* Safety Alert Box */}
              <div className="mt-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>{lang === "bn" ? "নিরাপদ লেনদেন টিপস:" : "Safety Reminder:"}</strong>{" "}
                  {lang === "bn"
                    ? "পণ্য সরাসরি নিজে দেখে সন্তুষ্ট হওয়ার আগে কখনোই বিকাশ, নগদ বা ব্যাংকে অগ্রিম টাকা পাঠাবেন না।"
                    : "Never send advance payment via bKash or Nagad before physically inspecting the item in person."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Items from Same Union / Category */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200">
            <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 mb-6">
              {lang === "bn" ? "একই এলাকা বা ক্যাটাগরির অন্যান্য পণ্য" : "Related Local Items in Boalkhali"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-brand-600/40 transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-slate-100">
                    <Image
                      src={rel.imageUrl}
                      alt={lang === "bn" ? rel.title : rel.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-white/95 text-charcoal-900 shadow">
                        {rel.listingType === "sell"
                          ? lang === "bn" ? "বিক্রি" : "Sale"
                          : rel.listingType === "exchange"
                          ? lang === "bn" ? "বিনিময়" : "Exchange"
                          : lang === "bn" ? "বিনামূল্যে" : "Free"}
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-base font-extrabold text-charcoal-900 mb-1">
                        {rel.listingType === "sell" && rel.price !== null
                          ? formatBengaliPrice(rel.price)
                          : rel.listingType === "exchange"
                          ? lang === "bn" ? "বিনিময়" : "Exchange"
                          : lang === "bn" ? "বিনামূল্যে" : "Free"}
                      </div>
                      <h4 className="text-xs font-bold text-charcoal-800 line-clamp-2 group-hover:text-brand-900">
                        {lang === "bn" ? rel.title : rel.titleEn}
                      </h4>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-700" />
                      <span className="truncate">{lang === "bn" ? rel.location : rel.locationEn}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer lang={lang} onSelectUnion={setSelectedUnion} />

      <MobileBottomNav
        lang={lang}
        activeTab="home"
        onTabChange={(tab) => {
          if (tab === "home") router.push("/");
          else if (tab === "search") router.push("/products");
          else if (tab === "favorites") router.push("/dashboard?tab=favorites");
          else if (tab === "account") router.push("/dashboard");
        }}
        onPostClick={() => setIsPostModalOpen(true)}
        favoriteCount={favorites.length}
      />

      <PostAdModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
````

## File: src/app/products/page.tsx
````typescript
"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MapPin,
  Clock,
  Heart,
  Search,
  Filter,
  X,
  SlidersHorizontal,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import PostAdModal from "@/components/PostAdModal";
import { MOCK_PRODUCTS, BOALKHALI_UNIONS, CATEGORIES, Product } from "@/data/mockProducts";
import { formatBengaliPrice, toBengaliNumerals } from "@/lib/utils";
import { useFavorites } from "@/lib/favorites";

type ListingType = "all" | "sell" | "exchange" | "free";

const PRODUCTS_SEARCH_INPUT_ID = "products-search-input";

// Values arriving through the URL (hero search, header tabs) are validated before use.
function parseUnionParam(value: string | null): string {
  return value && BOALKHALI_UNIONS.some((u) => u.id === value) ? value : "all";
}

function parseTypeParam(value: string | null): ListingType {
  return value === "sell" || value === "exchange" || value === "free" ? value : "all";
}

function AllProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const qParam = searchParams.get("q");
  const unionParam = searchParams.get("union");
  const typeParam = searchParams.get("type");

  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [selectedUnion, setSelectedUnion] = useState<string>(() => parseUnionParam(unionParam));
  const [searchQuery, setSearchQuery] = useState<string>(qParam ?? "");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [listingTypeFilter, setListingTypeFilter] = useState<ListingType>(() => parseTypeParam(typeParam));
  const [conditionFilter, setConditionFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">("newest");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { favorites, toggleFavorite } = useFavorites();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  // Keep the filters in step when the URL changes while this page stays mounted
  // (e.g. clicking the header's "বিনিময়" / "বিনামূল্যে" tabs, or searching again).
  useEffect(() => {
    setSearchQuery(qParam ?? "");
  }, [qParam]);
  useEffect(() => {
    setSelectedUnion(parseUnionParam(unionParam));
  }, [unionParam]);
  useEffect(() => {
    setListingTypeFilter(parseTypeParam(typeParam));
  }, [typeParam]);

  // Changing the listing type here also updates ?type= so that the header tab
  // links keep working after the filter was changed by hand.
  const changeListingType = (type: ListingType) => {
    setListingTypeFilter(type);
    const params = new URLSearchParams(searchParams.toString());
    if (type === "all") params.delete("type");
    else params.set("type", type);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const focusSearchInput = () => {
    const input = document.getElementById(PRODUCTS_SEARCH_INPUT_ID) as HTMLInputElement | null;
    if (!input) return;
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    input.focus({ preventScroll: true });
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  };

  const resetFilters = () => {
    setSelectedUnion("all");
    setSearchQuery("");
    setSelectedCategory("all");
    setListingTypeFilter("all");
    setConditionFilter("all");
    setSortBy("newest");
    router.replace("/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS.filter((product) => {
      // Union filter
      if (selectedUnion !== "all" && product.union !== selectedUnion) {
        return false;
      }

      // Listing Type filter
      if (listingTypeFilter !== "all" && product.listingType !== listingTypeFilter) {
        return false;
      }

      // Category filter
      if (selectedCategory !== "all") {
        const catMap: Record<string, string> = {
          mobiles: "মোবাইল ও গ্যাজেট",
          electronics: "ইলেকট্রনিক্স",
          furniture: "আসবাবপত্র",
          fashion: "পোশাক ও ফ্যাশন",
          books: "বই ও শিক্ষা",
          home: "ঘর ও রান্নাঘর",
          vehicles: "যানবাহন ও সাইকেল",
          agriculture: "কৃষি ও অন্যান্য",
        };
        if (product.category !== catMap[selectedCategory]) {
          return false;
        }
      }

      // Condition filter
      if (conditionFilter !== "all" && product.condition !== conditionFilter) {
        return false;
      }

      // Search Query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchesBn = product.title.toLowerCase().includes(q) || product.location.toLowerCase().includes(q);
        const matchesEn = product.titleEn.toLowerCase().includes(q) || product.locationEn.toLowerCase().includes(q);
        if (!matchesBn && !matchesEn) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }

    return result;
  }, [selectedUnion, listingTypeFilter, selectedCategory, conditionFilter, searchQuery, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800">
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        selectedUnion={selectedUnion}
        onSelectUnion={setSelectedUnion}
        onPostClick={() => setIsPostModalOpen(true)}
        activeNav={
          listingTypeFilter === "exchange" ? "exchange" : listingTypeFilter === "free" ? "free" : "products"
        }
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 w-full pb-20 md:pb-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
          <Link href="/" className="hover:text-brand-900 transition-colors">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-charcoal-900 font-semibold">
            {lang === "bn" ? "সকল বিজ্ঞাপন ও পণ্য" : "All Products"}
          </span>
        </nav>

        {/* Page Title & Search Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
                {lang === "bn" ? "বোয়ালখালীর সকল পণ্য ও বিজ্ঞাপন" : "All Local Items in Boalkhali"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {lang === "bn"
                  ? `${toBengaliNumerals(filteredProducts.length)}টি পণ্য পাওয়া গেছে`
                  : `Showing ${filteredProducts.length} local listings`}
              </p>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-muted border border-slate-300 text-charcoal-800 text-xs font-bold"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-700" />
              <span>{lang === "bn" ? "ফিল্টার পরিবর্তন করুন" : "Filter Options"}</span>
            </button>
          </div>

          {/* Search Field & Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
            <div className="md:col-span-8 relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id={PRODUCTS_SEARCH_INPUT_ID}
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "পণ্য বা এলাকার নাম দিয়ে খুঁজুন..."
                    : "Search by item or locality..."
                }
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-brand-500 bg-surface-muted"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-4 relative flex items-center">
              <ArrowUpDown className="w-4 h-4 text-slate-500 absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white font-medium text-charcoal-800 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="newest">{lang === "bn" ? "সর্বশেষ নতুন বিজ্ঞাপন" : "Newest First"}</option>
                <option value="price-asc">{lang === "bn" ? "দাম: কম থেকে বেশি" : "Price: Low to High"}</option>
                <option value="price-desc">{lang === "bn" ? "দাম: বেশি থেকে কম" : "Price: High to Low"}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content Layout with Sidebar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden md:block md:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-sm font-bold text-charcoal-900 flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-brand-700" />
                <span>{lang === "bn" ? "ফিল্টারসমূহ" : "Filters"}</span>
              </h2>
              <button
                onClick={resetFilters}
                className="text-xs text-brand-700 hover:text-brand-900 font-semibold underline"
              >
                {lang === "bn" ? "রিসেট" : "Reset"}
              </button>
            </div>

            {/* Union Filter */}
            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-2">
                {lang === "bn" ? "বোয়ালখালীর এলাকা / ইউনিয়ন:" : "Union / Area:"}
              </label>
              <select
                value={selectedUnion}
                onChange={(e) => setSelectedUnion(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                {BOALKHALI_UNIONS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {lang === "bn" ? u.nameBn : u.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Listing Type Filter */}
            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-2">
                {lang === "bn" ? "বিজ্ঞাপনের ধরন:" : "Listing Type:"}
              </label>
              <div className="space-y-1.5 text-xs">
                {[
                  { id: "all", bn: "সবগুলো", en: "All" },
                  { id: "sell", bn: "বিক্রি (মূল্যসহ)", en: "For Sale" },
                  { id: "exchange", bn: "বিনিময় (Barter)", en: "Exchange" },
                  { id: "free", bn: "বিনামূল্যে উপহার", en: "Free Giveaway" },
                ].map((type) => (
                  <label key={type.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="listingType"
                      checked={listingTypeFilter === type.id}
                      onChange={() => changeListingType(type.id as ListingType)}
                      className="text-brand-700 focus:ring-brand-500"
                    />
                    <span className="text-charcoal-700">{lang === "bn" ? type.bn : type.en}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-2">
                {lang === "bn" ? "ক্যাটাগরি:" : "Category:"}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                <option value="all">{lang === "bn" ? "সকল ক্যাটাগরি" : "All Categories"}</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Condition Filter */}
            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-2">
                {lang === "bn" ? "পণ্যের অবস্থা:" : "Condition:"}
              </label>
              <select
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                <option value="all">{lang === "bn" ? "সব অবস্থা" : "All Conditions"}</option>
                <option value="নতুন">{lang === "bn" ? "নতুন" : "Brand New"}</option>
                <option value="খুব ভালো">{lang === "bn" ? "খুব ভালো" : "Like New"}</option>
                <option value="ভালো">{lang === "bn" ? "ভালো" : "Good"}</option>
                <option value="চলনসই">{lang === "bn" ? "চলনসই" : "Fair"}</option>
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="md:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-xs">
                <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <h3 className="text-base sm:text-lg font-bold text-charcoal-900 mb-2">
                  {lang === "bn" ? "কোনো পণ্য খুঁজে পাওয়া যায়নি" : "No Listings Found"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                  {lang === "bn"
                    ? "আপনার নির্বাচিত ফিল্টার বা সার্চ শব্দ পরিবর্তন করে আবার চেষ্টা করুন।"
                    : "Try broadening your search term or clearing some filters."}
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-xl bg-brand-950 text-white text-xs sm:text-sm font-semibold hover:bg-brand-900 transition-colors"
                >
                  {lang === "bn" ? "সকল ফিল্টার মুছুন" : "Clear All Filters"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => {
                  const isFav = favorites.includes(product.id);

                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-brand-600/40 transition-all flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                        <Image
                          src={product.imageUrl}
                          alt={lang === "bn" ? product.title : product.titleEn}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />

                        {/* Top Left Badge */}
                        <div className="absolute top-2.5 left-2.5 z-10">
                          {product.listingType === "sell" && (
                            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-white/95 text-emerald-800 shadow-xs border border-emerald-200">
                              {lang === "bn" ? "বিক্রি" : "For Sale"}
                            </span>
                          )}
                          {product.listingType === "exchange" && (
                            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500 text-white shadow-xs">
                              {lang === "bn" ? "বিনিময়" : "Exchange"}
                            </span>
                          )}
                          {product.listingType === "free" && (
                            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-600 text-white shadow-xs">
                              {lang === "bn" ? "বিনামূল্যে (উপহার)" : "Free Gift"}
                            </span>
                          )}
                        </div>

                        {/* Favorite button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(product.id);
                          }}
                          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            isFav ? "bg-rose-50 text-rose-600 shadow" : "bg-white/80 hover:bg-white text-slate-600"
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isFav ? "fill-rose-600" : ""}`} />
                        </button>

                        <div className="absolute bottom-2 left-2 z-10">
                          <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium">
                            {lang === "bn" ? `অবস্থা: ${product.condition}` : product.conditionEn}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="mb-1 flex items-baseline justify-between">
                            {product.listingType === "sell" && product.price !== null ? (
                              <span className="text-lg font-extrabold text-charcoal-900 tracking-tight">
                                {formatBengaliPrice(product.price)}
                              </span>
                            ) : product.listingType === "exchange" ? (
                              <span className="text-sm font-bold text-amber-800">
                                {lang === "bn" ? "বিনিময়ের জন্য" : "Open for Barter"}
                              </span>
                            ) : (
                              <span className="text-sm font-bold text-blue-700">
                                {lang === "bn" ? "সম্পূর্ণ বিনামূল্যে" : "100% Free Gift"}
                              </span>
                            )}
                            <span className="text-[11px] text-slate-500 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              {lang === "bn" ? product.postedTime : product.postedTimeEn}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-charcoal-800 line-clamp-2 leading-snug group-hover:text-brand-900 transition-colors mb-2">
                            {lang === "bn" ? product.title : product.titleEn}
                          </h3>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center gap-1 text-xs text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-brand-700 flex-shrink-0" />
                          <span className="truncate">{lang === "bn" ? product.location : product.locationEn}</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer lang={lang} onSelectUnion={setSelectedUnion} />

      <MobileBottomNav
        lang={lang}
        activeTab="search"
        onTabChange={(tab) => {
          if (tab === "home") router.push("/");
          else if (tab === "search") focusSearchInput();
          else if (tab === "favorites") router.push("/dashboard?tab=favorites");
          else if (tab === "account") router.push("/dashboard");
        }}
        onPostClick={() => setIsPostModalOpen(true)}
        favoriteCount={favorites.length}
      />

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-t-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 space-y-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-charcoal-900">
                {lang === "bn" ? "ফিল্টার অপশন" : "Filter Options"}
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-charcoal-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                {lang === "bn" ? "এলাকা / ইউনিয়ন:" : "Union / Area:"}
              </label>
              <select
                value={selectedUnion}
                onChange={(e) => setSelectedUnion(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                {BOALKHALI_UNIONS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {lang === "bn" ? u.nameBn : u.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                {lang === "bn" ? "বিজ্ঞাপনের ধরন:" : "Listing Type:"}
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: "all", bn: "সবগুলো", en: "All" },
                  { id: "sell", bn: "বিক্রি", en: "For Sale" },
                  { id: "exchange", bn: "বিনিময়", en: "Exchange" },
                  { id: "free", bn: "বিনামূল্যে", en: "Free Gift" },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => changeListingType(type.id as ListingType)}
                    className={`py-2 px-3 rounded-lg border font-medium ${
                      listingTypeFilter === type.id
                        ? "bg-brand-950 text-white border-brand-950"
                        : "bg-surface-muted text-charcoal-700 border-slate-200"
                    }`}
                  >
                    {lang === "bn" ? type.bn : type.en}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                {lang === "bn" ? "ক্যাটাগরি:" : "Category:"}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                <option value="all">{lang === "bn" ? "সকল ক্যাটাগরি" : "All Categories"}</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-charcoal-700 text-xs font-bold"
              >
                {lang === "bn" ? "রিসেট করুন" : "Reset"}
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-brand-950 text-white text-xs font-bold"
              >
                {lang === "bn" ? "প্রয়োগ করুন" : "Apply"}
              </button>
            </div>
          </div>
        </div>
      )}

      <PostAdModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}

// useSearchParams() must sit under a Suspense boundary for Next.js static builds.
export default function AllProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FBFBF9]" />}>
      <AllProductsContent />
    </Suspense>
  );
}
````

## File: src/app/globals.css
````css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 30, 41, 59;
  --background-start-rgb: 251, 251, 249;
  --background-end-rgb: 251, 251, 249;
}

body {
  color: rgb(var(--foreground-rgb));
  background-color: #FBFBF9;
  font-family: var(--font-hind-siliguri), 'Hind Siliguri', 'Noto Sans Bengali', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.6;
  overflow-x: hidden;
}

/* Custom subtle scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #F1F5F9;
}
::-webkit-scrollbar-thumb {
  background: #CBD5E1;
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94A3B8;
}

/* Accessible focus ring */
:focus-visible {
  outline: 2px solid #16A34A;
  outline-offset: 2px;
}

/* Hero Tagline Word-by-Word Reveal Animation */
@keyframes wordReveal {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Subtle Highlight Animation for "নিরাপদ লেনদেন" */
@keyframes subtleHighlightGlow {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.15);
    background-color: rgba(254, 243, 199, 0.7);
    border-color: rgba(245, 158, 11, 0.4);
  }
  50% {
    box-shadow: 0 4px 14px 0 rgba(245, 158, 11, 0.35);
    background-color: rgba(254, 243, 199, 0.95);
    border-color: rgba(217, 119, 6, 0.7);
  }
}

/* Container ambient breathing glow */
@keyframes containerGlow {
  0%, 100% {
    box-shadow: 0 4px 20px -2px rgba(17, 66, 50, 0.06);
    border-color: rgba(167, 243, 208, 0.8);
  }
  50% {
    box-shadow: 0 8px 24px -2px rgba(17, 66, 50, 0.12);
    border-color: rgba(110, 231, 183, 1);
  }
}

.animate-tagline-container {
  animation: containerGlow 4s ease-in-out infinite;
}

.animate-tagline-word {
  display: inline-block;
  opacity: 0;
  animation: wordReveal 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-safe-highlight {
  display: inline-flex;
  align-items: center;
  animation: subtleHighlightGlow 3s ease-in-out infinite;
}

/* =========================================================================
   GHIBLI-INSPIRED LIVING MOTION ANIMATIONS (60FPS Lightweight CSS)
   ========================================================================= */

/* 1. Cloud Drifting */
@keyframes cloudDriftSlow {
  0% {
    transform: translateX(-18px);
  }
  50% {
    transform: translateX(22px);
  }
  100% {
    transform: translateX(-18px);
  }
}

@keyframes cloudDriftMid {
  0% {
    transform: translateX(16px);
  }
  50% {
    transform: translateX(-24px);
  }
  100% {
    transform: translateX(16px);
  }
}

.animate-cloud-slow {
  animation: cloudDriftSlow 32s ease-in-out infinite;
}

.animate-cloud-mid {
  animation: cloudDriftMid 24s ease-in-out infinite;
}

/* 2. River Water Shimmer & Wave Flow */
@keyframes riverShimmer {
  0% {
    opacity: 0.45;
    transform: translateX(-6px) scaleY(0.98);
  }
  50% {
    opacity: 0.85;
    transform: translateX(8px) scaleY(1.02);
  }
  100% {
    opacity: 0.45;
    transform: translateX(-6px) scaleY(0.98);
  }
}

.animate-river-shimmer {
  animation: riverShimmer 6s ease-in-out infinite;
}

/* 3. Tree Foliage & Palm Leaf Sway */
@keyframes leafSway {
  0% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.6deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

@keyframes leafSwayAlt {
  0% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(-1.4deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

.animate-leaf-sway {
  transform-origin: 30px 180px;
  animation: leafSway 5s ease-in-out infinite;
}

.animate-leaf-sway-alt {
  transform-origin: 80px 200px;
  animation: leafSwayAlt 6s ease-in-out infinite;
}

/* 4. Awning Fabric Subtle Breeze */
@keyframes awningBreeze {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1.5px) scaleY(0.98);
  }
}

.animate-awning-breeze {
  transform-origin: top center;
  animation: awningBreeze 4.5s ease-in-out infinite;
}

/* 5. Character Subtle Idle Breathing & Natural Posture */
@keyframes sellerBreathe {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}

@keyframes buyerBreathe {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1.6px);
  }
}

.animate-seller-idle {
  animation: sellerBreathe 4s ease-in-out infinite;
}

.animate-buyer-idle {
  animation: buyerBreathe 4.4s ease-in-out infinite 0.6s;
}

/* 6. Handover / Shopping Bag Exchange Motion */
@keyframes exchangeSway {
  0% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-2.2px) rotate(1.5deg);
  }
  100% {
    transform: translateY(0) rotate(0deg);
  }
}

.animate-exchange-bag {
  transform-origin: 375px 330px;
  animation: exchangeSway 3.6s ease-in-out infinite;
}

/* 7. Natural Eye Blink */
@keyframes naturalBlink {
  0%, 94%, 98%, 100% {
    transform: scaleY(1);
  }
  96% {
    transform: scaleY(0.08);
  }
}

.animate-natural-blink {
  transform-origin: center;
  animation: naturalBlink 5.5s infinite;
}

.animate-natural-blink-delayed {
  transform-origin: center;
  animation: naturalBlink 6.2s infinite 2.2s;
}

/* 8. Locomotive Steam Drift */
@keyframes trainSteamDrift {
  0% {
    opacity: 0.7;
    transform: translate(0, 0) scale(0.85);
  }
  50% {
    opacity: 0.35;
    transform: translate(-16px, -8px) scale(1.3);
  }
  100% {
    opacity: 0;
    transform: translate(-32px, -14px) scale(1.8);
  }
}

.animate-steam-puff {
  animation: trainSteamDrift 4s ease-out infinite;
}

/* Reduced Motion Accessibility */
@media (prefers-reduced-motion: reduce) {
  .animate-tagline-word,
  .animate-cloud-slow,
  .animate-cloud-mid,
  .animate-river-shimmer,
  .animate-leaf-sway,
  .animate-leaf-sway-alt,
  .animate-awning-breeze,
  .animate-seller-idle,
  .animate-buyer-idle,
  .animate-exchange-bag,
  .animate-natural-blink,
  .animate-natural-blink-delayed,
  .animate-steam-puff {
    animation: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
  .animate-tagline-container,
  .animate-safe-highlight {
    animation: none !important;
  }
}
````

## File: src/app/icon.svg
````xml
<svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" rx="14" fill="#114232"/>
  <rect x="1.5" y="1.5" width="45" height="45" rx="12.5" stroke="white" stroke-opacity="0.2" stroke-width="1.5"/>
  <path d="M14 24C14 18.4772 18.4772 14 24 14C27.5 14 30.5 15.8 32.2 18.5" stroke="#4ADE80" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M34 24C34 29.5228 29.5228 34 24 34C20.5 34 17.5 32.2 15.8 29.5" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M20 31V19L29 25L20 31Z" fill="#F59E0B"/>
  <circle cx="32" cy="18.5" r="3" fill="#FBBF24"/>
  <circle cx="16" cy="29.5" r="3" fill="#F59E0B"/>
  <circle cx="24" cy="24" r="2" fill="#FFFFFF"/>
</svg>
````

## File: src/app/layout.tsx
````typescript
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "বোয়ালখালী রিমার্কেট | Boalkhali ReMarket — কিনুন, বিক্রি করুন, বিনিময় করুন",
  description: "বোয়ালখালী উপজেলার স্থানীয় কমিউনিটি মার্কেটপ্লেস। ঘরে বসেই আপনার এলাকার মানুষের সাথে পণ্য ক্রয়, বিক্রয়, বিনিময় করুন অথবা বিনামূল্যে দান করুন।",
  keywords: ["Boalkhali", "বোয়ালখালী", "মার্কেটপ্লেস", "ReMarket", "Chattogram", "ক্রয় বিক্রয়", "বিনিময়", "উপহার"],
  authors: [{ name: "Boalkhali ReMarket Team" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "বোয়ালখালী রিমার্কেট — Buy. Sell. Exchange. Reuse.",
    description: "আপনার প্রয়োজনের জিনিস খুঁজুন নিজের এলাকাতেই। বোয়ালখালীর মানুষের জন্য স্থানীয় মার্কেটপ্লেস।",
    type: "website",
    locale: "bn_BD",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#114232",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800 antialiased selection:bg-brand-100 selection:text-brand-950">
        {children}
      </body>
    </html>
  );
}
````

## File: src/app/page.tsx
````typescript
"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import HeroSection, { HERO_SEARCH_INPUT_ID } from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedListings from "@/components/FeaturedListings";
import HowItWorks from "@/components/HowItWorks";
import CommunityManifesto from "@/components/CommunityManifesto";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import PostAdModal from "@/components/PostAdModal";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { useFavorites } from "@/lib/favorites";

export default function Home() {
  const router = useRouter();
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [selectedUnion, setSelectedUnion] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [listingTypeFilter, setListingTypeFilter] = useState<"all" | "sell" | "exchange" | "free">("all");
  const { favorites, toggleFavorite } = useFavorites();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<"home" | "search">("home");

  const toggleLanguage = () => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  };

  // Search button and keyboard Enter both land here: open the full results page
  // (/products), which applies the same text + area filters.
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    const q = searchQuery.trim();
    if (q) params.set("q", q);
    if (selectedUnion !== "all") params.set("union", selectedUnion);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  };

  // Bottom-nav "Search" tab: bring the hero search into view and focus it.
  const focusHeroSearch = () => {
    const input = document.getElementById(HERO_SEARCH_INPUT_ID) as HTMLInputElement | null;
    if (!input) return;
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    input.focus({ preventScroll: true });
  };

  // Filtered Products Logic
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      // Union filter
      if (selectedUnion !== "all" && product.union !== selectedUnion) {
        return false;
      }

      // Listing Type filter
      if (listingTypeFilter !== "all" && product.listingType !== listingTypeFilter) {
        return false;
      }

      // Category filter
      if (selectedCategory) {
        const catMap: Record<string, string> = {
          mobiles: "মোবাইল ও গ্যাজেট",
          electronics: "ইলেকট্রনিক্স",
          furniture: "আসবাবপত্র",
          fashion: "পোশাক ও ফ্যাশন",
          books: "বই ও শিক্ষা",
          home: "ঘর ও রান্নাঘর",
          vehicles: "যানবাহন ও সাইকেল",
          agriculture: "কৃষি ও অন্যান্য",
        };
        if (product.category !== catMap[selectedCategory]) {
          return false;
        }
      }

      // Search Query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchesBn = product.title.toLowerCase().includes(q) || product.location.toLowerCase().includes(q);
        const matchesEn = product.titleEn.toLowerCase().includes(q) || product.locationEn.toLowerCase().includes(q);
        if (!matchesBn && !matchesEn) {
          return false;
        }
      }

      return true;
    });
  }, [selectedUnion, listingTypeFilter, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800">
      {/* 1. Header Navigation */}
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        selectedUnion={selectedUnion}
        onSelectUnion={setSelectedUnion}
        onPostClick={() => setIsPostModalOpen(true)}
      />

      <main className="flex-1 pb-16 md:pb-0">
        {/* 2. Hero Section */}
        <HeroSection
          lang={lang}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedUnion={selectedUnion}
          onSelectUnion={setSelectedUnion}
          onPostClick={() => setIsPostModalOpen(true)}
          onSearchSubmit={handleSearchSubmit}
        />

        {/* 3. Category Discovery */}
        <CategoryGrid
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* 4. Featured Listings Grid */}
        <div id="listings-section">
          <FeaturedListings
            products={filteredProducts}
            lang={lang}
            listingTypeFilter={listingTypeFilter}
            onListingTypeChange={setListingTypeFilter}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onPostClick={() => setIsPostModalOpen(true)}
          />
        </div>

        {/* 5. How It Works (৪টি সহজ ধাপ) */}
        <HowItWorks lang={lang} />

        {/* 6. Community Reuse & Eco Manifesto */}
        <CommunityManifesto lang={lang} />

        {/* 7. Bottom Call to Action */}
        <CallToAction lang={lang} onPostClick={() => setIsPostModalOpen(true)} />
      </main>

      {/* 8. Comprehensive Hyper-Local Footer */}
      <Footer lang={lang} onSelectUnion={setSelectedUnion} />

      {/* 9. Mobile Bottom Thumb Navigation */}
      <MobileBottomNav
        lang={lang}
        activeTab={activeMobileTab}
        onTabChange={(tab) => {
          if (tab === "favorites") router.push("/dashboard?tab=favorites");
          else if (tab === "account") router.push("/dashboard");
          else if (tab === "search") {
            setActiveMobileTab("search");
            focusHeroSearch();
          } else setActiveMobileTab("home");
        }}
        onPostClick={() => setIsPostModalOpen(true)}
        favoriteCount={favorites.length}
      />

      {/* 10. Post Ad / Sell Modal */}
      <PostAdModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
````

## File: src/components/BridgeHeroScene.tsx
````typescript
"use client";

import { useEffect, useId, useMemo, useRef } from "react";

/* Hero animation: afternoon book exchange under the Boalkhali bridge.
   CSS is scoped under .bhs and SVG ids are unique per instance (useId),
   so rendering this component twice (mobile + desktop) is safe. */

const CSS = `.bhs text{font-family:var(--font-hind-siliguri),"Hind Siliguri",sans-serif;font-weight:600}
.bhs [data-d]{transition:transform .35s ease-out}
.bhs .bus{animation:bhs-bus 12s linear infinite}
@keyframes bhs-bus{from{transform:translateX(-90px)}to{transform:translateX(720px)}}
.bhs .boat{animation:bhs-boat 28s linear infinite}
@keyframes bhs-boat{from{transform:translateX(-90px)}to{transform:translateX(720px)}}
.bhs .bird{animation:bhs-bird 16s linear infinite}
@keyframes bhs-bird{from{transform:translateX(-60px)}to{transform:translateX(700px)}}
.bhs .cloud{animation:bhs-bird 70s linear infinite}
.bhs .sun{animation:bhs-sun 6s ease-in-out infinite alternate}
@keyframes bhs-sun{to{transform:translateY(6px)}}
.bhs .wave{animation:bhs-wave 4s ease-in-out infinite alternate}
@keyframes bhs-wave{to{transform:translateX(18px)}}
.bhs .fr{transform-box:fill-box;transform-origin:0 100%;animation:bhs-fr 3.5s ease-in-out infinite alternate}
@keyframes bhs-fr{to{transform:rotate(4deg)}}
.bhs .leg{transform-box:view-box;transform-origin:0 0;animation:bhs-leg .55s ease-in-out infinite alternate}
.bhs .leg.b{animation-direction:alternate-reverse}
@keyframes bhs-leg{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
.bhs .mv{animation:bhs-mv 24s step-end infinite}
@keyframes bhs-mv{0%{opacity:1}36%{opacity:0}80%{opacity:1}}
.bhs .st{opacity:0;animation:bhs-st 24s step-end infinite}
@keyframes bhs-st{0%{opacity:0}36%{opacity:1}80%{opacity:0}}
.bhs .girl{animation:bhs-walk 24s ease-in-out infinite}
@keyframes bhs-walk{0%{transform:translateX(-50px)}36%,80%{transform:translateX(412px)}100%{transform:translateX(-60px)}}
.bhs .face{animation:bhs-face 24s step-end infinite}
@keyframes bhs-face{0%{transform:scaleX(1)}80%{transform:scaleX(-1)}}
.bhs .hr{animation:bhs-hr 24s step-end infinite}
@keyframes bhs-hr{0%{opacity:1}64%{opacity:0}}
.bhs .hb{display:none}
.bhs .b1,.bhs .b2,.bhs .b3,.bhs .b4,.bhs .b5{opacity:0}
.bhs .b1{animation:bhs-b1 20s infinite}
@keyframes bhs-b1{0%,36%{opacity:0}38%,42%{opacity:1}44%,100%{opacity:0}}
.bhs .b2{animation:bhs-b2 20s infinite}
@keyframes bhs-b2{0%,43%{opacity:0}45%,49%{opacity:1}51%,100%{opacity:0}}
.bhs .b3{animation:bhs-b3 20s infinite}
@keyframes bhs-b3{0%,50%{opacity:0}52%,57%{opacity:1}59%,100%{opacity:0}}
.bhs .b4{animation:bhs-b4 20s infinite}
@keyframes bhs-b4{0%,57%{opacity:0}59%,63%{opacity:1}65%,100%{opacity:0}}
.bhs .b5{animation:bhs-b5 20s infinite}
@keyframes bhs-b5{0%,66%{opacity:0}68%,73%{opacity:1}75%,100%{opacity:0}}
.bhs .fr1,.bhs .fb1{opacity:0}
.bhs .fr1{animation:bhs-fr1 20s ease-in-out infinite}
@keyframes bhs-fr1{0%,59%{opacity:0;transform:translate(0,0)}60%{opacity:1;transform:translate(0,0)}66%{opacity:1;transform:translate(130px,10px)}67%,100%{opacity:0;transform:translate(130px,10px)}}
.bhs .fb1{animation:bhs-fb1 20s ease-in-out infinite}
@keyframes bhs-fb1{0%,60%{opacity:0;transform:translate(0,0)}61%{opacity:1;transform:translate(0,0)}67%{opacity:1;transform:translate(-133px,0px)}68%,100%{opacity:0;transform:translate(-133px,0px)}}
.bhs .sell{transform-box:fill-box;transform-origin:50% 100%;animation:bhs-sell 20s ease-in-out infinite}
@keyframes bhs-sell{0%,58%{transform:rotate(0)}62%{transform:rotate(-7deg)}66%,100%{transform:rotate(0)}}
.bhs .lamp{transform-box:fill-box;transform-origin:50% 0;animation:bhs-lamp 3s ease-in-out infinite alternate}
@keyframes bhs-lamp{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@media (prefers-reduced-motion:reduce){.bhs *{animation:none!important;transition:none!important}
.bhs .b1{opacity:1}}
.bhs .graze{transform-box:fill-box;transform-origin:100% 50%;animation:bhs-graze 4s ease-in-out infinite}
@keyframes bhs-graze{50%{transform:rotate(18deg)}}
.bhs .duck{animation:bhs-duck 10s ease-in-out infinite alternate}
@keyframes bhs-duck{to{transform:translateX(70px)}}
.bhs .kash{transform-box:fill-box;transform-origin:50% 100%;animation:bhs-kash 3s ease-in-out infinite alternate}
@keyframes bhs-kash{to{transform:rotate(6deg)}}
.bhs .fa{animation:bhs-step .9s linear infinite}
.bhs .fb{animation:bhs-step .9s linear -.45s infinite}
@keyframes bhs-step{0%{transform:translate(6px,0)}60%{transform:translate(-6px,0)}80%{transform:translate(0,-4px)}100%{transform:translate(6px,0)}}
.bhs .arm{transform-box:view-box;transform-origin:-9px -37px;animation:bhs-arm 20s ease-in-out infinite}
@keyframes bhs-arm{0%,57%{transform:rotate(0)}61%,65%{transform:rotate(38deg)}69%,100%{transform:rotate(0)}}
.bhs .wk{animation:bhs-wk 18s linear infinite}
@keyframes bhs-wk{from{transform:translateX(-80px)}to{transform:translateX(720px)}}
.bhs .boy{animation:bhs-boy 24s ease-in-out infinite}
@keyframes bhs-boy{0%,8%{transform:translate(609px,-179px)}30%{transform:translate(525px,0)}42%,74%{transform:translate(434px,0)}87%{transform:translate(525px,0)}100%{transform:translate(609px,-179px)}}
.bhs .bface{animation:bhs-bface 24s step-end infinite}
@keyframes bhs-bface{0%{transform:scaleX(-1)}74%{transform:scaleX(1)}}
.bhs .bmv{animation:bhs-bmv 24s step-end infinite}
@keyframes bhs-bmv{0%{opacity:0}8%{opacity:1}42%{opacity:0}74%{opacity:1}}
.bhs .bst{animation:bhs-bst 24s step-end infinite}
@keyframes bhs-bst{0%{opacity:1}8%{opacity:0}42%{opacity:1}74%{opacity:0}}
.bhs .bhold{opacity:0;animation:bhs-bhold 24s step-end infinite}
@keyframes bhs-bhold{0%{opacity:0}66%{opacity:1}}
.bhs .fly{opacity:0;animation:bhs-fly 24s ease-in-out infinite}
@keyframes bhs-fly{0%,59%{opacity:0;transform:translate(0,0)}60%{opacity:1;transform:translate(0,0)}63%{opacity:1;transform:translate(16px,-8px)}66%{opacity:1;transform:translate(32px,0)}67%,100%{opacity:0;transform:translate(32px,0)}}
.bhs .nb0{opacity:0;animation:bhs-nb0 24s infinite}
@keyframes bhs-nb0{0%,41.9%{opacity:0}42%,47.5%{opacity:1}48.0%,100%{opacity:0}}
.bhs .nb1{opacity:0;animation:bhs-nb1 24s infinite}
@keyframes bhs-nb1{0%,47.9%{opacity:0}48%,53.5%{opacity:1}54.0%,100%{opacity:0}}
.bhs .nb2{opacity:0;animation:bhs-nb2 24s infinite}
@keyframes bhs-nb2{0%,53.9%{opacity:0}54%,59%{opacity:1}59.5%,100%{opacity:0}}
.bhs .nb3{opacity:0;animation:bhs-nb3 24s infinite}
@keyframes bhs-nb3{0%,59.4%{opacity:0}59.5%,64.5%{opacity:1}65.0%,100%{opacity:0}}
.bhs .nb4{opacity:0;animation:bhs-nb4 24s infinite}
@keyframes bhs-nb4{0%,66.4%{opacity:0}66.5%,71.5%{opacity:1}72.0%,100%{opacity:0}}
.bhs .nb5{opacity:0;animation:bhs-nb5 24s infinite}
@keyframes bhs-nb5{0%,72.4%{opacity:0}72.5%,77.5%{opacity:1}78.0%,100%{opacity:0}}
.bhs .idle{animation:bhs-idle 2.6s ease-in-out infinite alternate}
@keyframes bhs-idle{to{transform:translateY(-.8px)}}
.bhs .pA{animation:bhs-pA 24s step-end infinite}
@keyframes bhs-pA{0%{opacity:1}7%{opacity:0}13%{opacity:1}20%{opacity:0}26%{opacity:1}34%{opacity:0}96%{opacity:1}}
.bhs .pB{opacity:0;animation:bhs-pB 24s step-end infinite}
@keyframes bhs-pB{0%{opacity:0}7%{opacity:1}13%{opacity:0}20%{opacity:1}26%{opacity:0}}
.bhs .pC{opacity:0;animation:bhs-pC 24s step-end infinite}
@keyframes bhs-pC{0%{opacity:0}34%{opacity:1}96%{opacity:0}}
.bhs .bhold{opacity:0;animation:bhs-bhold2 24s step-end infinite}
@keyframes bhs-bhold2{0%{opacity:0}66%{opacity:1}92%{opacity:0}}
.bhs .sk{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-sk 3.6s ease-out infinite}
@keyframes bhs-sk{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:.55}100%{opacity:0;transform:translate(9px,-30px) scale(2.4)}}
.bhs .ex1,.bhs .ex2{transform-box:fill-box;transform-origin:center;opacity:0}
.bhs .ex1{animation:bhs-ex1 24s infinite}
.bhs .ex2{animation:bhs-ex2 24s infinite}
@keyframes bhs-ex1{0%,13%{opacity:0;transform:translate(0,0) scale(.5)}14%{opacity:.7}20%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
@keyframes bhs-ex2{0%,26%{opacity:0;transform:translate(0,0) scale(.5)}27%{opacity:.7}33%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .drop{opacity:0;animation:bhs-drop 24s infinite}
@keyframes bhs-drop{0%,33.5%{opacity:0;transform:translate(0,0)}34%{opacity:1;transform:translate(0,0)}36%,38%{opacity:1;transform:translate(3px,26px)}39%,100%{opacity:0;transform:translate(3px,26px)}}
.bhs .rise{animation:bhs-rise 24s ease-in-out infinite}
@keyframes bhs-rise{0%,38%{transform:translateY(4px)}40%{transform:translateY(-3px)}43%,96%{transform:translateY(0)}99%,100%{transform:translateY(4px)}}
.bhs .legS{animation:bhs-legS 24s step-end infinite}
@keyframes bhs-legS{0%{opacity:1}41%{opacity:0}98%{opacity:1}}
.bhs .legT{opacity:0;animation:bhs-legT 24s step-end infinite}
@keyframes bhs-legT{0%{opacity:0}41%{opacity:1}98%{opacity:0}}
.bhs .drop{opacity:0;animation:bhs-drop 24s infinite}
@keyframes bhs-drop{0%,33.4%{opacity:0;transform:translate(0,0)}34%{opacity:1;transform:translate(0,4px)}35.2%{opacity:1;transform:translate(-18px,-6px)}36.5%,38.5%{opacity:1;transform:translate(-40px,28px)}39.5%,100%{opacity:0;transform:translate(-40px,28px)}}
@keyframes bhs-bhold2{0%{opacity:0}70%{opacity:1}92%{opacity:0}}
@keyframes bhs-fly{0%,63%{opacity:0;transform:translate(0,0)}64%{opacity:1;transform:translate(0,0)}67%{opacity:1;transform:translate(18px,-8px)}70%{opacity:1;transform:translate(36px,0)}71%,100%{opacity:0;transform:translate(36px,0)}}
.bhs .nb0{opacity:0;animation:bhs-nb0 24s infinite}
@keyframes bhs-nb0{0%,40.9%{opacity:0}41%,46.5%{opacity:1}47.0%,100%{opacity:0}}
.bhs .nb1{opacity:0;animation:bhs-nb1 24s infinite}
@keyframes bhs-nb1{0%,46.9%{opacity:0}47%,52%{opacity:1}52.5%,100%{opacity:0}}
.bhs .nb2{opacity:0;animation:bhs-nb2 24s infinite}
@keyframes bhs-nb2{0%,52.4%{opacity:0}52.5%,57.5%{opacity:1}58.0%,100%{opacity:0}}
.bhs .nb3{opacity:0;animation:bhs-nb3 24s infinite}
@keyframes bhs-nb3{0%,57.9%{opacity:0}58%,63.5%{opacity:1}64.0%,100%{opacity:0}}
.bhs .nb4{opacity:0;animation:bhs-nb4 24s infinite}
@keyframes bhs-nb4{0%,63.9%{opacity:0}64%,69%{opacity:1}69.5%,100%{opacity:0}}
.bhs .nb5{opacity:0;animation:bhs-nb5 24s infinite}
@keyframes bhs-nb5{0%,69.9%{opacity:0}70%,75%{opacity:1}75.5%,100%{opacity:0}}
.bhs .nb6{opacity:0;animation:bhs-nb6 24s infinite}
@keyframes bhs-nb6{0%,75.4%{opacity:0}75.5%,80%{opacity:1}80.5%,100%{opacity:0}}
.bhs .pA{animation:bhs-pA 52s step-end infinite}
@keyframes bhs-pA{0.00%{opacity:1}4.81%{opacity:0}8.65%{opacity:1}12.50%{opacity:0}16.35%{opacity:1}39.04%{opacity:0}42.31%{opacity:1}51.92%{opacity:0}97.12%{opacity:1}}
.bhs .pB{animation:bhs-pB 52s step-end infinite}
@keyframes bhs-pB{0.00%{opacity:0}4.81%{opacity:1}8.65%{opacity:0}12.50%{opacity:1}16.35%{opacity:0}39.04%{opacity:1}42.31%{opacity:0}}
.bhs .pC{animation:bhs-pC 52s step-end infinite}
@keyframes bhs-pC{0.00%{opacity:0}51.92%{opacity:1}97.12%{opacity:0}}
.bhs .legS{animation:bhs-legS 52s step-end infinite}
@keyframes bhs-legS{0.00%{opacity:1}54.62%{opacity:0}98.08%{opacity:1}}
.bhs .legT{animation:bhs-legT 52s step-end infinite}
@keyframes bhs-legT{0.00%{opacity:0}54.62%{opacity:1}98.08%{opacity:0}}
.bhs .bb{animation:bhs-bb 52s step-end infinite}
@keyframes bhs-bb{0.00%{opacity:1}60.96%{opacity:0}}
.bhs .bhB{animation:bhs-bhB 52s step-end infinite}
@keyframes bhs-bhB{0.00%{opacity:0}60.96%{opacity:1}63.46%{opacity:0}}
.bhs .bhR{animation:bhs-bhR 52s step-end infinite}
@keyframes bhs-bhR{0.00%{opacity:0}72.12%{opacity:1}94.23%{opacity:0}}
.bhs .hr{animation:bhs-hr 52s step-end infinite}
@keyframes bhs-hr{0.00%{opacity:1}69.23%{opacity:0}}
.bhs .hb{animation:bhs-hb 52s step-end infinite}
@keyframes bhs-hb{0.00%{opacity:0}67.31%{opacity:1}}
.bhs .mv{animation:bhs-mv 52s step-end infinite}
@keyframes bhs-mv{0.00%{opacity:1}17.31%{opacity:0}90.77%{opacity:1}}
.bhs .st{animation:bhs-st 52s step-end infinite}
@keyframes bhs-st{0.00%{opacity:0}17.31%{opacity:1}90.77%{opacity:0}}
.bhs .bhB,.bhs .bhR,.bhs .hb,.bhs .pB,.bhs .pC,.bhs .legT,.bhs .st{opacity:0}
.bhs .girl{animation:bhs-walk 52s ease-in-out infinite}
@keyframes bhs-walk{0%{transform:translateX(-50px)}17.31%,90.77%{transform:translateX(412px)}100%{transform:translateX(-60px)}}
.bhs .face{animation:bhs-face 52s step-end infinite}
@keyframes bhs-face{0%{transform:scaleX(1)}90.77%{transform:scaleX(-1)}}
.bhs .rise{animation:bhs-rise 52s ease-in-out infinite}
@keyframes bhs-rise{0%,53.65%{transform:translateY(4px)}54.62%{transform:translateY(-3px)}55.77%,96.92%{transform:translateY(0)}98.46%,100%{transform:translateY(4px)}}
.bhs .drop{opacity:0;animation:bhs-drop 52s infinite}
@keyframes bhs-drop{0%,51.73%{opacity:0;transform:translate(0,0)}51.92%{opacity:1;transform:translate(0,4px)}53.27%{opacity:1;transform:translate(-18px,-6px)}54.81%,57.69%{opacity:1;transform:translate(-40px,28px)}59.23%,100%{opacity:0;transform:translate(-40px,28px)}}
.bhs .ex1{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-ex1 52s infinite}
@keyframes bhs-ex1{0%,8.65%{opacity:0;transform:translate(0,0) scale(.5)}9.42%{opacity:.7}13.46%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .ex2{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-ex2 52s infinite}
@keyframes bhs-ex2{0%,16.35%{opacity:0;transform:translate(0,0) scale(.5)}17.12%{opacity:.7}21.15%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .ex3{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-ex3 52s infinite}
@keyframes bhs-ex3{0%,42.31%{opacity:0;transform:translate(0,0) scale(.5)}43.08%{opacity:.7}47.12%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .flyB{opacity:0;animation:bhs-flyB 52s ease-in-out infinite}
@keyframes bhs-flyB{0%,63.27%{opacity:0;transform:translate(0,0)}63.46%{opacity:1;transform:translate(0,0)}65.38%{opacity:1;transform:translate(-14.5px,-10px)}67.31%{opacity:1;transform:translate(-29px,7px)}67.50%,100%{opacity:0;transform:translate(-29px,7px)}}
.bhs .flyR{opacity:0;animation:bhs-flyR 52s ease-in-out infinite}
@keyframes bhs-flyR{0%,69.04%{opacity:0;transform:translate(0,0)}69.23%{opacity:1;transform:translate(0,0)}71.15%{opacity:1;transform:translate(14.5px,-10px)}73.08%{opacity:1;transform:translate(29px,-7px)}73.27%,100%{opacity:0;transform:translate(29px,-7px)}}
.bhs .nb0{opacity:0;animation:bhs-nb0 52s infinite}
@keyframes bhs-nb0{0%,18.08%{opacity:0}18.27%,22.12%{opacity:1}22.69%,100%{opacity:0}}
.bhs .nb1{opacity:0;animation:bhs-nb1 52s infinite}
@keyframes bhs-nb1{0%,22.50%{opacity:0}22.69%,26.54%{opacity:1}27.12%,100%{opacity:0}}
.bhs .nb2{opacity:0;animation:bhs-nb2 52s infinite}
@keyframes bhs-nb2{0%,26.92%{opacity:0}27.12%,30.58%{opacity:1}31.15%,100%{opacity:0}}
.bhs .nb3{opacity:0;animation:bhs-nb3 52s infinite}
@keyframes bhs-nb3{0%,30.96%{opacity:0}31.15%,34.62%{opacity:1}35.19%,100%{opacity:0}}
.bhs .nb4{opacity:0;animation:bhs-nb4 52s infinite}
@keyframes bhs-nb4{0%,35.00%{opacity:0}35.19%,38.46%{opacity:1}39.04%,100%{opacity:0}}
.bhs .nb5{opacity:0;animation:bhs-nb5 52s infinite}
@keyframes bhs-nb5{0%,38.85%{opacity:0}39.04%,42.31%{opacity:1}42.88%,100%{opacity:0}}
.bhs .nb6{opacity:0;animation:bhs-nb6 52s infinite}
@keyframes bhs-nb6{0%,42.69%{opacity:0}42.88%,48.65%{opacity:1}49.23%,100%{opacity:0}}
.bhs .nb7{opacity:0;animation:bhs-nb7 52s infinite}
@keyframes bhs-nb7{0%,49.04%{opacity:0}49.23%,53.46%{opacity:1}54.04%,100%{opacity:0}}
.bhs .nb8{opacity:0;animation:bhs-nb8 52s infinite}
@keyframes bhs-nb8{0%,53.85%{opacity:0}54.04%,60.38%{opacity:1}60.96%,100%{opacity:0}}
.bhs .nb9{opacity:0;animation:bhs-nb9 52s infinite}
@keyframes bhs-nb9{0%,60.77%{opacity:0}60.96%,65.77%{opacity:1}66.35%,100%{opacity:0}}
.bhs .nb10{opacity:0;animation:bhs-nb10 52s infinite}
@keyframes bhs-nb10{0%,66.15%{opacity:0}66.35%,70.58%{opacity:1}71.15%,100%{opacity:0}}
.bhs .nb11{opacity:0;animation:bhs-nb11 52s infinite}
@keyframes bhs-nb11{0%,70.96%{opacity:0}71.15%,76.54%{opacity:1}77.12%,100%{opacity:0}}
.bhs .nb12{opacity:0;animation:bhs-nb12 52s infinite}
@keyframes bhs-nb12{0%,76.92%{opacity:0}77.12%,82.31%{opacity:1}82.88%,100%{opacity:0}}
.bhs .nb13{opacity:0;animation:bhs-nb13 52s infinite}
@keyframes bhs-nb13{0%,82.69%{opacity:0}82.88%,87.31%{opacity:1}87.88%,100%{opacity:0}}
.bhs .nb14{opacity:0;animation:bhs-nb14 52s infinite}
@keyframes bhs-nb14{0%,87.69%{opacity:0}87.88%,90.77%{opacity:1}91.35%,100%{opacity:0}}
.bhs svg{display:block;width:100%;height:auto}
.bhs.bhs-paused *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.bhs .girl{transform:translateX(412px)!important}.bhs .st{opacity:1!important}.bhs .mv{display:none!important}.bhs .nb0{opacity:1!important}}`;

const SVG = `<svg style="display:block;width:100%;height:auto" viewBox="0 0 640 420" role="img" aria-label="বোয়ালখালীর ব্রিজের নিচে প্রথমবার দেখা হওয়া দুজন, একজন আরেকজনকে বই দিচ্ছে">
<defs>
<linearGradient id="bhs-sky-__UID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8dc"/><stop offset=".55" stop-color="#f6c98a"/><stop offset="1" stop-color="#ffe9bf"/></linearGradient>
<pattern id="bhs-truss-__UID__" width="36" height="40" patternUnits="userSpaceOnUse"><path d="M0 0L36 40M36 0L0 40" stroke="#c0392b" stroke-width="3"/></pattern>
<filter id="bhs-rough-__UID__"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter><filter id="bhs-grain-__UID__"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter><linearGradient id="bhs-dusk-__UID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ea6d8"/><stop offset="1" stop-color="#ffc27a"/></linearGradient></defs>
<g data-d="4"><rect x="-40" width="720" height="420" fill="url(#bhs-sky-__UID__)"/>
<circle class="sun" cx="520" cy="92" r="42" fill="#ffd27a" opacity=".35"/><circle class="sun" cx="520" cy="92" r="26" fill="#ffc94d"/>
<g class="cloud"><ellipse cx="120" cy="70" rx="52" ry="11" fill="#fff1de" opacity=".9"/><ellipse cx="170" cy="62" rx="32" ry="8" fill="#ffe4cc" opacity=".9"/></g>
<g class="bird"><path d="M200 90q6-8 12 0q6-8 12 0M240 104q5-6 10 0q5-6 10 0" stroke="#3b3b3b" fill="none" stroke-width="2"/></g></g>
<g data-d="10" filter="url(#bhs-rough-__UID__)">
<rect x="-40" y="238" width="720" height="112" fill="#86c1ba"/><g class="wave" opacity=".75"><path d="M486 246h56M478 256h72M492 266h48M470 278h86M488 292h52M476 306h74" stroke="#fff2c4" stroke-width="3" stroke-linecap="round"/></g><g><ellipse cx="110" cy="305" rx="12" ry="4" fill="#4f9a5a"/><circle cx="110" cy="302" r="4" fill="#f48fb1"/><ellipse cx="150" cy="318" rx="12" ry="4" fill="#4f9a5a"/><circle cx="150" cy="315" r="4" fill="#f48fb1"/><ellipse cx="90" cy="322" rx="10" ry="3" fill="#4f9a5a"/></g><g class="duck"><g transform="translate(430 306)"><ellipse cx="0" cy="0" rx="10" ry="6" fill="#fff"/><circle cx="9" cy="-6" r="4" fill="#fff"/><path d="M12-6l5 2l-5 1z" fill="#f39c12"/></g><g transform="translate(406 312)"><ellipse rx="6" ry="3.5" fill="#ffe08a"/><circle cx="5" cy="-3" r="2.5" fill="#ffe08a"/></g><g transform="translate(392 314)"><ellipse rx="6" ry="3.5" fill="#ffe08a"/><circle cx="5" cy="-3" r="2.5" fill="#ffe08a"/></g></g>
<rect x="-40" y="226" width="720" height="14" fill="#7fb85a"/><path d="M-40 231h720M-40 236h720" stroke="#a6cf6a" stroke-width="2"/>
<g transform="translate(262 206)"><rect y="8" width="26" height="14" fill="#a67c52"/><path d="M-4 10L13-6L30 10z" fill="#d9b25f"/><rect x="10" y="13" width="6" height="9" fill="#5a3b22"/></g><g fill="#3f7d46"><circle cx="30" cy="224" r="14"/><circle cx="70" cy="222" r="12"/><circle cx="210" cy="224" r="15"/><circle cx="330" cy="222" r="12"/><circle cx="470" cy="223" r="14"/><circle cx="610" cy="224" r="13"/></g>
<g class="wave" opacity=".6"><path d="M20 268h70M200 300h90M400 262h80M540 305h70" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
<g class="boat"><g transform="translate(0 276)"><path d="M0 0h56l-9 11h-38z" fill="#5b3a1e"/><path d="M14 0q14-20 28 0z" fill="#d9b77a"/><circle cx="48" cy="-14" r="5" fill="#e0ac69"/><path d="M42-9h12l-2 9h-8z" fill="#c0392b"/><path d="M40-17h16l-8-7z" fill="#d9b77a"/><path d="M14 0q14-20 28 0" stroke="#8a6a3a" fill="none" stroke-width="2"/></g></g>
<g fill="#7a2a22"><rect x="50" y="176" width="14" height="172"/><rect x="170" y="176" width="14" height="172"/><rect x="290" y="176" width="14" height="172"/><rect x="410" y="176" width="14" height="172"/><rect x="530" y="176" width="14" height="172"/></g>
<rect x="-40" y="128" width="720" height="40" fill="url(#bhs-truss-__UID__)"/>
<rect x="-40" y="124" width="720" height="6" fill="#c0392b"/><rect x="-40" y="166" width="720" height="12" fill="#a93226"/>
<g class="bus"><rect y="146" width="48" height="20" rx="4" fill="#1f5fa8"/><rect x="6" y="150" width="34" height="7" fill="#d6ecff"/><circle cx="11" cy="167" r="4" fill="#222"/><circle cx="38" cy="167" r="4" fill="#222"/></g><g style="animation:bhs-bus 18s linear -8s infinite"><rect y="144" width="40" height="22" rx="2" fill="#e67e22"/><rect y="144" width="40" height="5" fill="#c0392b"/><rect x="40" y="152" width="16" height="14" rx="2" fill="#2e8b57"/><rect x="45" y="155" width="8" height="5" fill="#d6ecff"/><circle cx="10" cy="167" r="4" fill="#222"/><circle cx="46" cy="167" r="4" fill="#222"/></g><g style="animation:bhs-bus 9s linear -3s infinite reverse"><rect y="155" width="24" height="11" rx="4" fill="#1f9d55"/><path d="M3 155q9-8 18 0z" fill="#157a41"/><circle cx="6" cy="167" r="3" fill="#222"/><circle cx="19" cy="167" r="3" fill="#222"/></g><g style="animation:bhs-bus 26s linear -12s infinite reverse"><path d="M4 160q8-14 18-2z" fill="#e84393"/><rect x="6" y="158" width="14" height="6" fill="#f5c542"/><circle cx="5" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="22" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="13" cy="153" r="3" fill="#e0ac69"/></g>
</g>
<g data-d="22" filter="url(#bhs-rough-__UID__)">
<rect x="-40" y="345" width="720" height="80" fill="#8fbf5a"/><path d="M-40 360q300-14 720 0v60h-720z" fill="#c9b27c"/>
<path d="M20 350l3-10l3 10M140 352l3-9l3 9M330 351l3-10l3 10M470 353l3-9l3 9" stroke="#5f9d3f" stroke-width="2" fill="none"/><g transform="translate(160 346)"><ellipse cx="22" cy="4" rx="26" ry="3" fill="#000" opacity=".15"/><rect x="8" y="-30" width="36" height="20" rx="9" fill="#f4ecdc"/><path d="M14-28q6 2 4 10q-6 0-4-10M30-30q8 0 8 8q-8 2-8-8" fill="#8a5a33"/><g fill="#e8dcc4"><rect x="12" y="-14" width="4" height="14"/><rect x="38" y="-14" width="4" height="14"/></g><path d="M44-24q8 4 6 14" stroke="#8a5a33" stroke-width="2" fill="none"/><g class="graze"><rect x="-6" y="-32" width="16" height="12" rx="5" fill="#f4ecdc"/><circle cx="-4" cy="-26" r="1.5" fill="#222"/><path d="M0-34l-3-5M6-34l3-5" stroke="#6b4423" stroke-width="2"/></g></g><g transform="translate(298 346)"><g class="kash"><path d="M0 0V-34" stroke="#9aa86a" stroke-width="2"/><ellipse cy="-40" rx="5" ry="12" fill="#fff" opacity=".9"/></g></g><g transform="translate(310 346)"><g class="kash"><path d="M0 0V-42" stroke="#9aa86a" stroke-width="2"/><ellipse cy="-48" rx="5" ry="13" fill="#fff" opacity=".9"/></g></g><g transform="translate(322 346)"><g class="kash"><path d="M0 0V-30" stroke="#9aa86a" stroke-width="2"/><ellipse cy="-36" rx="4" ry="10" fill="#fff" opacity=".9"/></g></g><!-- palms -->
<path d="M36 348Q50 280 30 205" stroke="#7a5230" stroke-width="7" fill="none"/>
<g transform="translate(30 205)" stroke="#2f8a4a" stroke-width="6" stroke-linecap="round" fill="none"><g class="fr"><path d="M0 0Q-28-14-52 8"/><path d="M0 0Q-14-26-40-22"/><path d="M0 0Q22-26 48-14"/><path d="M0 0Q30-6 50 14"/></g></g>
<path d="M112 348Q100 292 120 232" stroke="#7a5230" stroke-width="6" fill="none"/>
<g transform="translate(120 232)" stroke="#2f8a4a" stroke-width="5" stroke-linecap="round" fill="none"><g class="fr"><path d="M0 0Q-26-12-44 8"/><path d="M0 0Q-8-26-32-22"/><path d="M0 0Q22-22 42-10"/><path d="M0 0Q26-2 40 14"/></g></g>
<!-- banana plant -->
<g transform="translate(250 346)" fill="#58a64f"><rect x="-3" y="-34" width="6" height="34" fill="#8dbb5a"/><path d="M0-34Q-30-40-34-14Q-14-24 0-34M0-34Q30-44 36-16Q14-26 0-34M0-34Q-4-62-20-60Q-8-48 0-34"/></g>
<path d="M590 178H628L543 346H505Z" fill="#c9b27c"/><path d="M590 178L505 346" stroke="#8a6a3a" stroke-width="2"/><path d="M583 192H621" stroke="#a88d5a" stroke-width="2"/><path d="M576 206H614" stroke="#a88d5a" stroke-width="2"/><path d="M569 220H607" stroke="#a88d5a" stroke-width="2"/><path d="M562 234H600" stroke="#a88d5a" stroke-width="2"/><path d="M555 248H593" stroke="#a88d5a" stroke-width="2"/><path d="M547 262H585" stroke="#a88d5a" stroke-width="2"/><path d="M540 276H578" stroke="#a88d5a" stroke-width="2"/><path d="M533 290H571" stroke="#a88d5a" stroke-width="2"/><path d="M526 304H564" stroke="#a88d5a" stroke-width="2"/><path d="M519 318H557" stroke="#a88d5a" stroke-width="2"/><path d="M512 332H550" stroke="#a88d5a" stroke-width="2"/><path d="M590 164v12" stroke="#6b4423" stroke-width="2.5"/><path d="M576 192v12" stroke="#6b4423" stroke-width="2.5"/><path d="M562 220v12" stroke="#6b4423" stroke-width="2.5"/><path d="M547 248v12" stroke="#6b4423" stroke-width="2.5"/><path d="M533 276v12" stroke="#6b4423" stroke-width="2.5"/><path d="M519 304v12" stroke="#6b4423" stroke-width="2.5"/><path d="M590 164L505 332" stroke="#6b4423" stroke-width="2.5"/><rect x="560" y="268" width="4" height="78" fill="#4a3a2a"/><circle cx="562" cy="266" r="5" fill="#cfc7b4"/><g transform="translate(458 346)"><rect x="36" y="-34" width="3" height="20" fill="#6b4423"/><g class="bb"><rect x="22" y="-34" width="12" height="14" rx="1.5" fill="#2b6cb0"/><rect x="24" y="-30" width="7" height="1.6" fill="#fff"/></g><rect y="-20" width="40" height="4" fill="#8a5a33"/><rect y="-26" width="40" height="3" fill="#8a5a33"/><rect x="3" y="-16" width="3" height="16" fill="#6b4423"/><rect x="34" y="-16" width="3" height="16" fill="#6b4423"/></g></g><g data-d="22"><g style="animation:bhs-wk 19s linear -4s infinite"><g transform="translate(0 410) scale(0.75 0.75)"><g transform="translate(-2 -24)"><g class="leg"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#37474f"/></g></g><g transform="translate(2 -24)"><g class="leg b"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#37474f"/></g></g><rect x="-8" y="-50" width="16" height="28" rx="6" fill="#8d6e63"/><circle cx="1" cy="-58" r="8.5" fill="#d9a066"/><path d="M-7-60Q-6-69 2-68Q9-67 9-60Q4-64-7-60Z" fill="#2b1b12"/><ellipse cx="-4" cy="-52" rx="10" ry="7" fill="#c9a36a"/></g></g><g style="animation:bhs-wk 26s linear -12s infinite"><g transform="translate(0 408) scale(-0.72 0.72)"><path d="M-9-48L-12-6H12L9-48Z" fill="#e67e22"/><circle cx="1" cy="-58" r="8.5" fill="#d9a066"/><path d="M-7-60Q-6-69 2-68Q9-67 9-60Q4-64-7-60Z" fill="#2b1b12"/><ellipse cx="1" cy="-70" rx="9" ry="3" fill="#b9843e"/></g></g><g style="animation:bhs-wk 15s linear -8s infinite"><g transform="translate(0 413) scale(0.6 0.6)"><g transform="translate(-2 -24)"><g class="leg"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#263238"/></g></g><g transform="translate(2 -24)"><g class="leg b"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#263238"/></g></g><rect x="-8" y="-50" width="16" height="28" rx="6" fill="#43a047"/><circle cx="1" cy="-58" r="8.5" fill="#d9a066"/><path d="M-7-60Q-6-69 2-68Q9-67 9-60Q4-64-7-60Z" fill="#2b1b12"/><rect x="-13" y="-48" width="8" height="14" rx="2" fill="#e84393"/></g></g><g style="animation:bhs-wk 16s linear -3s infinite"><g transform="translate(0 123) scale(1.7)"><path d="M4 160q8-14 18-2z" fill="#e84393"/><rect x="6" y="158" width="14" height="6" fill="#f5c542"/><circle cx="5" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="22" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="13" cy="153" r="3" fill="#e0ac69"/></g></g><g transform="translate(0 350)"><g class="girl"><ellipse cx="-22" cy="350" rx="30" ry="3.5" fill="#000" opacity=".16"/><g class="face">
<g class="mv"><g class="fa"><ellipse cx="1" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/></g><g class="fb"><ellipse cx="1" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/></g></g>
<g class="st"><ellipse cx="-3" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/><ellipse cx="5" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/></g>
<path d="M-10-44Q-22-38-20-14L-13-16Q-13-28-5-38z" fill="#8a5a30"/>
<path d="M-11-44Q-17-26-17-6L14-6Q10-26 9-44Z" fill="#f1ebe0"/><path d="M-3-40Q-4-22-3-6" stroke="#ddd2bd" stroke-width="1" fill="none"/>
<path d="M-4-43Q8-41 15-31L11-27Q5-35-5-37z" fill="#f1ebe0" stroke="#e3d9c6" stroke-width=".5"/>
<g transform="translate(12 -38)"><g class="hr"><rect width="14" height="18" rx="2" fill="#c0392b"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g><g class="hb"><rect width="14" height="18" rx="2" fill="#2b6cb0"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g></g>
<ellipse cx="14" cy="-28" rx="3" ry="3.2" fill="#f2b995"/>
<ellipse cx="-2" cy="-63" rx="18" ry="24" fill="#a8703c"/>
<path d="M-17-50Q-21-38-15-34L8-34Q12-40 9-48Z" fill="#a8703c"/>
<ellipse cx="4" cy="-61" rx="13" ry="15" fill="#f2b995"/>
<path d="M-7-67Q3-78 15-67Q4-72-7-67Z" fill="#f7f4ee"/>
<ellipse cx="8.5" cy="-59" rx="2.9" ry="3.4" fill="#fff"/><ellipse cx="14.3" cy="-59" rx="1.7" ry="3" fill="#fff"/>
<circle cx="9" cy="-58.7" r="2.2" fill="#5f8a4c"/><circle cx="14.6" cy="-58.8" r="1.4" fill="#5f8a4c"/>
<circle cx="9" cy="-58.7" r="1.2" fill="#16241a"/><circle cx="14.7" cy="-58.8" r=".8" fill="#16241a"/>
<circle cx="9.8" cy="-60" r=".7" fill="#fff"/>
<path d="M5.5-60.5Q8.5-64.5 12-60.5M13-61Q14.8-62.5 16-61" stroke="#3b2a20" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<path d="M5.5-65.5Q8.5-67.5 12-66M13-66Q14.8-67 16-66" stroke="#8a5a30" stroke-width=".9" fill="none" stroke-linecap="round"/>
<g fill="#fff" fill-opacity=".2" stroke="#2b2b3a" stroke-width="1"><ellipse cx="8.8" cy="-59" rx="4.5" ry="4.8"/><ellipse cx="14.5" cy="-59" rx="2.5" ry="4.2"/></g><path d="M4.3-60L-6-61.5" stroke="#2b2b3a" stroke-width="1" fill="none"/><path d="M16.5-58Q19.5-56 17.5-54.2" stroke="#d99a78" stroke-width="1" fill="#f2b995" stroke-linecap="round"/>
<path d="M11-50.5Q14.5-48.5 17-50.8" stroke="#c0675c" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<ellipse cx="8.5" cy="-52.5" rx="3" ry="2.2" fill="#f08a7a" opacity=".5"/>
<path d="M-6-47Q6-40 15-47L12-40Q3-34-6-40Z" fill="#9a6535"/>
</g>



</g></g>


<g transform="translate(478 345)"><ellipse cx="-28" cy="0" rx="32" ry="3.5" fill="#000" opacity=".16"/><g transform="scale(-1 1)">
<g class="legT"><rect x="-5" y="-26" width="6" height="24" rx="3" fill="#2f3e5c"/><rect x="0" y="-26" width="6" height="24" rx="3" fill="#2f3e5c"/><ellipse cx="-2" cy="-1.5" rx="5.5" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/><ellipse cx="4" cy="-1.5" rx="5.5" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/></g><g class="legS"><rect x="2" y="-25" width="18" height="6" rx="3" fill="#26334d"/><rect x="15" y="-24" width="6" height="22" rx="3" fill="#26334d"/><ellipse cx="19" cy="-1.5" rx="6" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/><rect x="-2" y="-26" width="18" height="6" rx="3" fill="#2f3e5c"/><rect x="11" y="-25" width="6" height="23" rx="3" fill="#2f3e5c"/><ellipse cx="15" cy="-1.5" rx="6" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/></g>
<g class="rise"><g class="idle">
<path d="M-9-46Q-11-34-10-24H10Q11-34 9-46Z" fill="#5aa0d8"/><rect x="-3" y="-51" width="8" height="7" fill="#e0ac69"/>
<g class="pA"><path d="M-3-44Q9-42 15-33L11-29Q5-36-4-39z" fill="#4a8cc4"/><rect x="14" y="-34" width="1.7" height="6.5" fill="#f4f1e8"/><circle cx="14.9" cy="-27.2" r=".9" fill="#ff5a2a"/><ellipse cx="13.5" cy="-30.5" rx="3" ry="3.2" fill="#e0ac69"/><circle class="sk" style="animation-delay:0s" cx="14.9" cy="-28" r="2.2" fill="#e8e4dc"/><circle class="sk" style="animation-delay:1.2s" cx="14.9" cy="-28" r="2.2" fill="#e8e4dc"/><circle class="sk" style="animation-delay:2.4s" cx="14.9" cy="-28" r="2.2" fill="#e8e4dc"/></g>
<g class="pB"><path d="M-2-43L7-37L13-49" stroke="#4a8cc4" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="14" cy="-50.5" rx="2.8" ry="3" fill="#e0ac69"/><rect x="15.5" y="-53.8" width="6.5" height="1.7" rx=".6" fill="#f4f1e8" transform="rotate(-12 15.5 -53)"/><circle cx="22" cy="-55" r=".9" fill="#ff5a2a"/><circle class="sk" style="animation-delay:0.4s" cx="22" cy="-56" r="2.2" fill="#e8e4dc"/><circle class="sk" style="animation-delay:1.8s" cx="22" cy="-56" r="2.2" fill="#e8e4dc"/></g>
<g class="pC"><path d="M-3-44Q9-42 15-33L11-29Q5-36-4-39z" fill="#4a8cc4"/><g class="bhB" transform="translate(11 -40)"><rect width="14" height="18" rx="2" fill="#2b6cb0"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g><g class="bhR" transform="translate(11 -40)"><rect width="14" height="18" rx="2" fill="#c0392b"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g><ellipse cx="13.5" cy="-30.5" rx="3" ry="3.2" fill="#e0ac69"/></g>
<ellipse cx="-6" cy="-60" rx="2" ry="3" fill="#c99356"/><ellipse cx="3" cy="-62" rx="12" ry="13.5" fill="#e0ac69"/>
<path d="M5-52Q10-47 16-52" stroke="#6b4a2b" stroke-width="2.2" opacity=".35" fill="none"/>
<path d="M-10-62Q-12-79 3-79Q17-79 15-66Q9-72 2-71Q-4-71-10-62Z" fill="#2b1b12"/>
<ellipse cx="8.5" cy="-60" rx="2.7" ry="3.2" fill="#fff"/><ellipse cx="14" cy="-60" rx="1.6" ry="2.8" fill="#fff"/>
<circle cx="9" cy="-59.7" r="2" fill="#4a3322"/><circle cx="14.2" cy="-59.8" r="1.3" fill="#4a3322"/><circle cx="9" cy="-59.7" r="1" fill="#120b07"/><circle cx="9.7" cy="-61" r=".6" fill="#fff"/>
<path d="M5.5-65.5Q8.5-67.5 12-66M13-66Q14.8-67 16-66" stroke="#2b1b12" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M15-60Q18.5-57.5 16-55.5" stroke="#b9824a" stroke-width="1" fill="#e0ac69" stroke-linecap="round"/>
<path d="M10-52Q13.5-50.5 16-52" stroke="#8b2f2f" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<circle class="ex1" cx="17" cy="-51" r="3" fill="#e8e4dc"/><circle class="ex2" cx="17" cy="-51" r="3" fill="#e8e4dc"/><circle class="ex3" cx="17" cy="-51" r="3" fill="#e8e4dc"/>
</g></g>
<g class="drop"><rect x="14" y="-30" width="1.7" height="6.5" fill="#f4f1e8"/><circle cx="14.9" cy="-23.7" r=".9" fill="#ff5a2a"/></g>
</g></g>
<g class="flyB"><rect x="453" y="305" width="14" height="18" rx="2" fill="#2b6cb0"/><rect x="456" y="309" width="8" height="2" fill="#fff"/></g><g class="flyR"><rect x="424" y="312" width="14" height="18" rx="2" fill="#c0392b"/><rect x="427" y="316" width="8" height="2" fill="#fff"/></g>
<g class="nb0"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="312" y="216" width="208" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Excuse me! Are you Parvez?</text></g><g class="nb1"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="374" y="216" width="201" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Yes, I am. Are you Runa?</text></g><g class="nb2"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="328" y="216" width="175" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Yes! Nice to meet you.</text></g><g class="nb3"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="391" y="216" width="168" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Nice to meet you too.</text></g><g class="nb4"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="338" y="216" width="155" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Oh, you’re smoking!</text></g><g class="nb5"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="388" y="216" width="175" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Yes, just a cigarette.</text></g><g class="nb6"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="243" y="216" width="346" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Please don’t smoke. It’s harmful to your health.</text></g><g class="nb7"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="361" y="216" width="228" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">You’re right. I’ll put it out.</text></g><g class="nb8"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="223" y="216" width="386" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Thank you. Anyway, I’ve brought the book for exchange.</text></g><g class="nb9"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="318" y="216" width="313" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Great! I’ve brought yours too. Here you go.</text></g><g class="nb10"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="318" y="216" width="195" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Thanks! Here’s your book.</text></g><g class="nb11"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="332" y="216" width="287" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Thank you! I hope you enjoy reading it.</text></g><g class="nb12"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="279" y="216" width="274" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Same to you. It was nice meeting you.</text></g><g class="nb13"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="361" y="216" width="228" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Nice meeting you too. Goodbye!</text></g><g class="nb14"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="375" y="216" width="82" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Goodbye!</text></g></g>
<rect x="-40" width="720" height="420" filter="url(#bhs-grain-__UID__)" opacity=".1" style="mix-blend-mode:multiply;pointer-events:none"/><rect x="-40" width="720" height="420" fill="url(#bhs-dusk-__UID__)" opacity=".14" style="mix-blend-mode:multiply;pointer-events:none"/></svg>`;

export default function BridgeHeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const html = useMemo(() => SVG.split("__UID__").join(uid), [uid]);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const layers = Array.from(box.querySelectorAll<SVGGElement>("[data-d]"));

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      const x = (e.clientX - r.left) / r.width - 0.5;
      layers.forEach((g) => {
        g.style.transform = `translate(${-x * Number(g.dataset.d)}px,0)`;
      });
    };
    const onLeave = () => layers.forEach((g) => (g.style.transform = ""));
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(
      ([entry]) => box.classList.toggle("bhs-paused", !entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(box);

    return () => {
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      io.disconnect();
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="bhs"
      style={{
        width: "100%",
        aspectRatio: "640 / 420",
        overflow: "hidden",
        borderRadius: 24,
        boxShadow: "0 10px 30px rgba(20,61,46,.2)",
        userSelect: "none",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
````

## File: src/components/CallToAction.tsx
````typescript
"use client";

import React from "react";
import { PlusCircle, ArrowRight } from "lucide-react";

interface CallToActionProps {
  lang: "bn" | "en";
  onPostClick: () => void;
}

export default function CallToAction({ lang, onPostClick }: CallToActionProps) {
  return (
    <section className="py-12 sm:py-16 bg-brand-950 text-white relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-0 right-10 w-96 h-96 rounded-full bg-brand-800/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-brand-300 text-xs font-bold tracking-wide uppercase mb-4">
          {lang === "bn" ? "আজই যোগ দিন" : "Join Your Neighbors"}
        </span>

        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
          {lang === "bn"
            ? "ঘরে পড়ে থাকা অপ্রয়োজনীয় জিনিস বিক্রি বা উপহার দিতে চান?"
            : "Have items at home you no longer need?"}
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
          {lang === "bn"
            ? "মোবাইল দিয়ে একটি ছবি তুলুন, বিবরণ লিখুন আর বোয়ালখালীর হাজারো মানুষের কাছে পৌঁছে দিন সম্পূর্ণ বিনামূল্যে।"
            : "Snap a quick photo with your phone, write a brief note, and reach neighbors across Boalkhali in minutes."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={onPostClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 active:scale-98 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-brand-600/30 transition-all focus:ring-2 focus:ring-green-400"
          >
            <PlusCircle className="w-5 h-5 text-white" />
            <span>{lang === "bn" ? "পণ্য বিক্রি করুন — বিনামূল্যে বিজ্ঞাপন" : "Post Free Ad Now"}</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
````

## File: src/components/CategoryGrid.tsx
````typescript
"use client";

import React from "react";
import {
  Smartphone,
  Tv,
  Armchair,
  Shirt,
  BookOpen,
  Utensils,
  Bike,
  Sprout,
  LucideIcon,
} from "lucide-react";
import { CATEGORIES } from "@/data/mockProducts";
import { toBengaliNumerals } from "@/lib/utils";

interface CategoryGridProps {
  lang: "bn" | "en";
  selectedCategory: string | null;
  onSelectCategory: (catId: string | null) => void;
}

const iconMap: Record<string, LucideIcon> = {
  Smartphone,
  Tv,
  Armchair,
  Shirt,
  BookOpen,
  Utensils,
  Bike,
  Sprout,
};

export default function CategoryGrid({
  lang,
  selectedCategory,
  onSelectCategory,
}: CategoryGridProps) {
  return (
    <section id="categories" className="scroll-mt-24 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-charcoal-900 tracking-tight">
            {lang === "bn" ? "জনপ্রিয় ক্যাটাগরি" : "Popular Categories"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === "bn"
              ? "আপনার প্রয়োজনীয় পণ্য সহজে খুঁজে নিতে পছন্দের ক্যাটাগরি বেছে নিন"
              : "Explore curated items by category across Boalkhali"}
          </p>
        </div>

        {selectedCategory && (
          <button
            onClick={() => onSelectCategory(null)}
            className="text-xs sm:text-sm font-semibold text-brand-700 hover:text-brand-900 underline self-start sm:self-auto"
          >
            {lang === "bn" ? "সকল ক্যাটাগরি রিসেট করুন" : "Clear Category Filter"}
          </button>
        )}
      </div>

      {/* Grid of 8 Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
        {CATEGORIES.map((cat) => {
          const IconComponent = iconMap[cat.iconName] || Smartphone;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? null : cat.id)}
              className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all ${
                isSelected
                  ? "bg-brand-950 text-white border-brand-950 shadow-md scale-102"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-charcoal-800 shadow-xs hover:border-brand-500/50"
              }`}
            >
              <div
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-2.5 transition-colors ${
                  isSelected ? "bg-white/15 text-green-400" : "bg-brand-50 text-brand-800"
                }`}
              >
                <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-xs sm:text-sm font-semibold leading-tight line-clamp-1 mb-1">
                {lang === "bn" ? cat.nameBn : cat.nameEn}
              </span>
              <span
                className={`text-[11px] ${
                  isSelected ? "text-slate-300" : "text-slate-600 font-medium"
                }`}
              >
                {lang === "bn"
                  ? `${toBengaliNumerals(cat.count)}টি বিজ্ঞাপন`
                  : `${cat.count} listings`}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
````

## File: src/components/CommunityManifesto.tsx
````typescript
"use client";

import React from "react";
import { Leaf, Users, HeartHandshake, ShieldCheck } from "lucide-react";

interface CommunityManifestoProps {
  lang: "bn" | "en";
}

export default function CommunityManifesto({ lang }: CommunityManifestoProps) {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-[#F0FDF4] to-[#F8FAF6] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold mb-4">
              <Leaf className="w-3.5 h-3.5 text-emerald-700" />
              <span>{lang === "bn" ? "পুনর্ব্যবহার ও সামাজিক দায়বদ্ধতা" : "Community & Reuse Manifesto"}</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight leading-tight mb-4">
              {lang === "bn"
                ? "আপনার অপ্রয়োজনীয় জিনিস অন্য কারও প্রয়োজন মেটাতে পারে।"
                : "What you no longer need might be exactly what someone else is searching for."}
            </h2>

            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-6">
              {lang === "bn"
                ? "ঘরে পড়ে থাকা পুরনো বই, আসবাবপত্র বা অতিরিক্ত গৃহস্থালি জিনিসপত্র ফেলে না দিয়ে আপনারই প্রতিবেশীকে দিন। বোয়ালখালী রিমার্কেটের লক্ষ্য হলো অপচয় কমানো, স্থানীয় অর্থনীতিকে গতিশীল করা এবং পারস্পরিক সৌহার্দ্য বৃদ্ধি করা।"
                : "Don't discard usable textbooks, furniture, or household items. Pass them forward to neighbors in Boalkhali. We empower circular reuse, reduce waste, and build strong community solidarity."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-emerald-200/70 shadow-xs">
                <Users className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-charcoal-900">
                    {lang === "bn" ? "প্রতিবেশীর পাশে দাঁড়ানো" : "Direct Neighbor Support"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? "শিক্ষার্থীদের বিনামূল্যে বই দেওয়া বা কম খরচে গৃহস্থালি সাহায্য।"
                      : "Donate books to students or offer affordable household goods."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-emerald-200/70 shadow-xs">
                <Leaf className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-charcoal-900">
                    {lang === "bn" ? "পরিবেশ রক্ষা ও অপচয় রোধ" : "Eco-Friendly Reuse"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? "পণ্য বারবার ব্যবহারে আবর্জনা ও প্লাস্টিক দূষণ হ্রাস পায়।"
                      : "Prolonging item lifecycles directly cuts landfill pollution."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Trust Stats Card */}
          <div className="lg:col-span-5 bg-brand-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-brand-900 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-brand-800/40 blur-2xl pointer-events-none" />

            <h3 className="text-lg font-bold text-brand-300 mb-6 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-green-400" />
              <span>{lang === "bn" ? "বোয়ালখালী কমিউনিটি অঙ্গীকার" : "Our Boalkhali Commitment"}</span>
            </h3>

            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-green-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === "bn" ? "শূন্য ফি, কোনো কমিশন নেই" : "Zero Listing Fees or Commissions"}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lang === "bn" ? "১০০% বিনামূল্যে বিজ্ঞাপন দেওয়ার সুযোগ" : "100% free for all local residents"}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center gap-3">
                <Users className="w-6 h-6 text-brand-300 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === "bn" ? "সকল ইউনিয়ন অন্তর্ভুক্ত" : "Covering All Boalkhali Unions"}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lang === "bn" ? "পৌরসভা ও সকল ইউনিয়ন পরিষদ কাভারেজ" : "Municipality and all rural unions"}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center gap-3">
                <Leaf className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === "bn" ? "বিনিময় ও উপহারের সংস্কৃতি" : "Promoting Giving & Exchange"}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lang === "bn" ? "শুধু টাকা নয়, পারস্পরিক সহযোগিতা প্রধান" : "Solidarity above pure commercialism"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
````

## File: src/components/FeaturedListings.tsx
````typescript
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Heart,
  Phone,
  MessageCircle,
  ShieldCheck,
  X,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Product } from "@/data/mockProducts";
import { formatBengaliPrice, toBengaliNumerals } from "@/lib/utils";

interface FeaturedListingsProps {
  products: Product[];
  lang: "bn" | "en";
  listingTypeFilter: "all" | "sell" | "exchange" | "free";
  onListingTypeChange: (type: "all" | "sell" | "exchange" | "free") => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onPostClick: () => void;
}

export default function FeaturedListings({
  products,
  lang,
  listingTypeFilter,
  onListingTypeChange,
  favorites,
  onToggleFavorite,
  onPostClick,
}: FeaturedListingsProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactRevealed, setContactRevealed] = useState(false);

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setContactRevealed(false);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setContactRevealed(false);
  };

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header & Listing Type Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800 bg-brand-50 px-2.5 py-1 rounded-md mb-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>{lang === "bn" ? "তাজা ও চলমান বিজ্ঞাপন" : "Fresh & Verified Listings"}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
            {lang === "bn" ? "বোয়ালখালীর সাম্প্রতিক পণ্যসমূহ" : "Recent Local Marketplace Items"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === "bn"
              ? "সরাসরি দেখে কেনার সুযোগ, কোনো কুরিয়ার ঝুঁকি নেই"
              : "Inspect items in person locally with zero distance shipping risk"}
          </p>
        </div>

        {/* Listing Type Filter Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-2 px-2 sm:mx-0 sm:px-0">
          <button
            onClick={() => onListingTypeChange("all")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "all"
                ? "bg-brand-950 text-white shadow-sm"
                : "bg-white text-charcoal-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {lang === "bn" ? "সব পণ্য" : "All Items"}
          </button>

          <button
            onClick={() => onListingTypeChange("sell")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "sell"
                ? "bg-emerald-700 text-white shadow-sm"
                : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            }`}
          >
            {lang === "bn" ? "বিক্রয় (মূল্যসহ)" : "For Sale"}
          </button>

          <button
            onClick={() => onListingTypeChange("exchange")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "exchange"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            }`}
          >
            {lang === "bn" ? "বিনিময় (অদল-বদল)" : "Exchange"}
          </button>

          <button
            onClick={() => onListingTypeChange("free")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "free"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100"
            }`}
          >
            {lang === "bn" ? "বিনামূল্যে উপহার" : "Free Giveaways"}
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-7 h-7" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-charcoal-900 mb-2">
            {lang === "bn"
              ? "এই এলাকায় এখনো কোনো বিজ্ঞাপন নেই"
              : "No listings found with current filters"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            {lang === "bn"
              ? "আপনি প্রথম ব্যক্তি হয়ে আপনার অপ্রয়োজনীয় পণ্যের বিজ্ঞাপন পোস্ট করতে পারেন!"
              : "Be the first resident to post an item in this category or union."}
          </p>
          <button
            onClick={onPostClick}
            className="px-5 py-2.5 rounded-xl bg-brand-950 text-white font-semibold text-sm hover:bg-brand-900 transition-colors shadow-sm"
          >
            {lang === "bn" ? "পণ্য বিক্রি করুন (বিনামূল্যে বিজ্ঞাপন)" : "Post a Free Listing"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => {
            const isFav = favorites.includes(product.id);

            return (
              <article
                key={product.id}
                onClick={() => openProductModal(product)}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-brand-600/40 transition-all flex flex-col cursor-pointer"
              >
                {/* Image Container with 4:3 Aspect Ratio */}
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={lang === "bn" ? product.title : product.titleEn}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Listing Type Tag Badge (Top Left) */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    {product.listingType === "sell" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-white/95 text-emerald-800 shadow-xs border border-emerald-200">
                        {lang === "bn" ? "বিক্রি" : "For Sale"}
                      </span>
                    )}
                    {product.listingType === "exchange" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500 text-white shadow-xs">
                        {lang === "bn" ? "বিনিময়" : "Exchange"}
                      </span>
                    )}
                    {product.listingType === "free" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-blue-600 text-white shadow-xs">
                        {lang === "bn" ? "বিনামূল্যে (উপহার)" : "Free Gift"}
                      </span>
                    )}
                  </div>

                  {/* Favorite Button (Top Right) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(product.id);
                    }}
                    className={`absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isFav
                        ? "bg-rose-50 text-rose-600 shadow-sm"
                        : "bg-white/80 hover:bg-white text-slate-600 hover:text-rose-600"
                    }`}
                    aria-label="Add to favorites"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? "fill-rose-600" : ""}`} />
                  </button>

                  {/* Condition Tag (Bottom Left inside image) */}
                  <div className="absolute bottom-2.5 left-2.5 z-10">
                    <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[11px] font-medium">
                      {lang === "bn" ? `অবস্থা: ${product.condition}` : product.conditionEn}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Price or Type banner */}
                    <div className="mb-1.5 flex items-baseline justify-between">
                      {product.listingType === "sell" && product.price !== null ? (
                        <span className="text-lg sm:text-xl font-extrabold text-charcoal-900 tracking-tight">
                          {formatBengaliPrice(product.price)}
                        </span>
                      ) : product.listingType === "exchange" ? (
                        <span className="text-sm sm:text-base font-bold text-amber-800">
                          {lang === "bn" ? "বিনিময়ের জন্য" : "Open for Barter"}
                        </span>
                      ) : (
                        <span className="text-sm sm:text-base font-bold text-blue-700">
                          {lang === "bn" ? "সম্পূর্ণ বিনামূল্যে" : "100% Free Gift"}
                        </span>
                      )}

                      <span className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {lang === "bn" ? product.postedTime : product.postedTimeEn}
                      </span>
                    </div>

                    {/* Product Title */}
                    <h3 className="text-sm font-bold text-charcoal-800 line-clamp-2 leading-snug group-hover:text-brand-900 transition-colors mb-3">
                      {lang === "bn" ? product.title : product.titleEn}
                    </h3>
                  </div>

                  {/* Location & Seller Footer */}
                  <div className="pt-2.5 border-t border-slate-100 mt-1 flex flex-col gap-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1 text-charcoal-700 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-brand-700 flex-shrink-0" />
                      <span className="truncate">
                        {lang === "bn" ? product.location : product.locationEn}
                      </span>
                    </div>

                    {product.exchangeDetails && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded mt-1 line-clamp-1">
                        {lang === "bn" ? `চাহিদা: ${product.exchangeDetails}` : product.exchangeDetailsEn}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* View All Listings CTA Link */}
      <div className="mt-8 text-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 hover:border-brand-600 text-charcoal-900 font-bold text-xs sm:text-sm shadow-xs hover:shadow-sm transition-all"
        >
          <span>{lang === "bn" ? "সকল বিজ্ঞাপন দেখুন (ক্যাটাগরি ও ফিল্টারসহ)" : "Browse All Local Listings"}</span>
          <ArrowRight className="w-4 h-4 text-brand-700" />
        </Link>
      </div>

      {/* Demonstration Banner */}
      <div className="mt-8 p-3 bg-surface-muted rounded-xl border border-slate-200 text-center text-xs text-slate-500">
        <p>
          {lang === "bn"
            ? "⚠️ প্রদর্শনী বার্তা: এগুলো বোয়ালখালী উপজেলার বাস্তবসম্মত ডেমো ডেটা। লাইভ প্ল্যাটফর্মে প্রকৃত ব্যবহারকারীদের বিজ্ঞাপন প্রদর্শিত হবে।"
            : "⚠️ Notice: The products above are realistic demonstration items for Boalkhali Upazila UI testing."}
        </p>
      </div>

      {/* Product Detail & Direct Contact Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={closeProductModal}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-charcoal-800 flex items-center justify-center shadow-md transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <Image
                src={selectedProduct.imageUrl}
                alt={lang === "bn" ? selectedProduct.title : selectedProduct.titleEn}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 flex gap-2">
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-white text-charcoal-900 shadow">
                  {lang === "bn"
                    ? `ক্যাটাগরি: ${selectedProduct.category}`
                    : selectedProduct.categoryEn}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-brand-950 text-white shadow">
                  {lang === "bn"
                    ? `অবস্থা: ${selectedProduct.condition}`
                    : selectedProduct.conditionEn}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Header Price & Type */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  {selectedProduct.listingType === "sell" && selectedProduct.price !== null ? (
                    <div className="text-2xl sm:text-3xl font-extrabold text-charcoal-900">
                      {formatBengaliPrice(selectedProduct.price)}
                    </div>
                  ) : selectedProduct.listingType === "exchange" ? (
                    <div className="text-xl sm:text-2xl font-bold text-amber-800">
                      {lang === "bn" ? "বিনিময়ের জন্য প্রস্তুত" : "Open for Exchange"}
                    </div>
                  ) : (
                    <div className="text-xl sm:text-2xl font-bold text-blue-700">
                      {lang === "bn" ? "বিনামূল্যে দেওয়া হবে (উপহার)" : "Free Community Gift"}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4" />
                  <span>
                    {lang === "bn" ? selectedProduct.postedTime : selectedProduct.postedTimeEn}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold text-charcoal-900 leading-snug mb-4">
                {lang === "bn" ? selectedProduct.title : selectedProduct.titleEn}
              </h2>

              {/* Pickup Location Card */}
              <div className="p-3.5 rounded-xl bg-surface-muted border border-slate-200 mb-5 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-charcoal-900 uppercase tracking-wide">
                    {lang === "bn" ? "সরাসরি পণ্য সংগ্রহের এলাকা (পিকআপ স্থান):" : "Pickup Location in Boalkhali:"}
                  </div>
                  <div className="text-sm font-semibold text-charcoal-800 mt-0.5">
                    {lang === "bn" ? selectedProduct.location : selectedProduct.locationEn}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? "পণ্যটি দেখে নেওয়ার জন্য এই এলাকায় বিক্রেতার সাথে দেখা করতে পারবেন।"
                      : "You can meet the seller in this local area to inspect the item."}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-5">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {lang === "bn" ? "পণ্যের বিস্তারিত বিবরণ:" : "Item Description:"}
                </h4>
                <p className="text-sm text-charcoal-700 leading-relaxed whitespace-pre-line bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {lang === "bn" ? selectedProduct.description : selectedProduct.descriptionEn}
                </p>
                {selectedProduct.exchangeDetails && (
                  <div className="mt-2 text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200 font-medium">
                    {lang === "bn"
                      ? `বিনিময় প্রত্যাশা: ${selectedProduct.exchangeDetails}`
                      : `Exchange request: ${selectedProduct.exchangeDetailsEn}`}
                  </div>
                )}
              </div>

              {/* Seller Information & Contact Triggers */}
              <div className="p-4 rounded-2xl bg-brand-50/60 border border-brand-200/80 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-brand-950 text-white flex items-center justify-center font-bold text-sm">
                      {selectedProduct.sellerName[0]}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-charcoal-900">
                        {selectedProduct.sellerName}
                      </div>
                      <div className="text-xs text-emerald-800 flex items-center gap-1 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {lang === "bn" ? "বোয়ালখালীর স্থানীয় বাসিন্দা" : "Verified Boalkhali Resident"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call / WhatsApp Actions */}
                {contactRevealed ? (
                  <div className="space-y-2 pt-2 border-t border-brand-200">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-brand-300">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-emerald-600" />
                        <span className="font-bold text-charcoal-900 text-sm">01819-234567</span>
                      </div>
                      <a
                        href="tel:01819234567"
                        className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                      >
                        {lang === "bn" ? "কল করুন" : "Call Now"}
                      </a>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-brand-300">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-charcoal-900 text-sm">হোয়াটসঅ্যাপ চ্যাট</span>
                      </div>
                      <button
                        onClick={() => alert(lang === "bn" ? "ডেমো মোড: হোয়াটসঅ্যাপ চ্যাট শুরু হচ্ছে..." : "Demo mode: Opening WhatsApp chat...")}
                        className="px-3 py-1 rounded-lg bg-green-600 text-white text-xs font-semibold hover:bg-green-700"
                      >
                        {lang === "bn" ? "মেসেজ পাঠান" : "WhatsApp"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setContactRevealed(true)}
                    className="w-full py-3 px-4 rounded-xl bg-brand-950 hover:bg-brand-900 text-white font-bold text-sm flex items-center justify-center gap-2 shadow transition-all"
                  >
                    <Phone className="w-4 h-4 text-green-400" />
                    <span>
                      {lang === "bn"
                        ? "বিক্রেতার মোবাইল নম্বর ও যোগাযোগ দেখুন"
                        : "Reveal Seller Phone & WhatsApp"}
                    </span>
                  </button>
                )}
              </div>

              {/* Local Safety Warning Alert */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>{lang === "bn" ? "নিরাপদ লেনদেন টিপস:" : "Safety Reminder:"}</strong>{" "}
                  {lang === "bn"
                    ? "পণ্য সরাসরি নিজ চোখে দেখার আগে কখনোই বিকাশ বা নগদে অগ্রিম টাকা পাঠাবেন না। পরিচিত জনবহুল স্থানে দেখা করুন।"
                    : "Never send advance payments via bKash or Nagad before physically inspecting the product. Meet in a public place."}
                </p>
              </div>

              {/* Direct Full Product Page Link */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/products/${selectedProduct.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-900 hover:text-brand-950 underline"
                >
                  <span>{lang === "bn" ? "বিজ্ঞাপনের পূর্ণাঙ্গ পেজ দেখুন" : "View Full Listing Page"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={closeProductModal}
                  className="text-xs text-slate-500 hover:text-slate-700"
                >
                  {lang === "bn" ? "বন্ধ করুন" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
````

## File: src/components/Footer.tsx
````typescript
"use client";

import React from "react";
import { MapPin, Phone, ShieldCheck, Heart, AlertCircle } from "lucide-react";
import { BOALKHALI_UNIONS } from "@/data/mockProducts";
import Logo from "./Logo";

interface FooterProps {
  lang: "bn" | "en";
  onSelectUnion: (id: string) => void;
}

export default function Footer({ lang, onSelectUnion }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand & Purpose */}
          <div className="space-y-4">
            <Logo lang={lang} size="md" variant="dark" />
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === "bn"
                ? "বোয়ালখালী উপজেলার স্থানীয় মানুষের জন্য নিবেদিত কমিউনিটি মার্কেটপ্লেস। পণ্য ক্রয়, বিক্রয়, বিনিময় ও বিনামূল্যে উপহার দেওয়ার উন্মুক্ত ও নিরাপদ প্ল্যাটফর্ম।"
                : "Dedicated community marketplace for Boalkhali Upazila. Buy, sell, exchange, and donate goods safely."}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === "bn" ? "১০০% অলাভজনক কমিউনিটি উদ্যোগ" : "Community-Powered Initiative"}</span>
            </div>
          </div>

          {/* Boalkhali Unions Coverage Directory */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{lang === "bn" ? "আওতাভুক্ত ইউনিয়নসমূহ" : "Coverage Areas"}</span>
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {BOALKHALI_UNIONS.filter((u) => u.id !== "all").map((union) => (
                <button
                  key={union.id}
                  onClick={() => {
                    onSelectUnion(union.id);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className="text-left text-slate-400 hover:text-white transition-colors py-0.5 truncate"
                >
                  • {lang === "bn" ? union.nameBn : union.nameEn}
                </button>
              ))}
            </div>
          </div>

          {/* Safety & Guidelines */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>{lang === "bn" ? "নিরাপদ লেনদেন নির্দেশিকা" : "Safety Guidelines"}</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>
                  {lang === "bn"
                    ? "পণ্য সরাসরি নিজ চোখে দেখার আগে কখনোই অগ্রিম টাকা পাঠাবেন না।"
                    : "Never send advance payments before seeing the product."}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>
                  {lang === "bn"
                    ? "দিনের আলোতে জনবহুল পরিচিত বাজারে দেখা করুন (যেমন: গোমদণ্ডী, শাকপুরা বাজার)।"
                    : "Meet in well-known busy local markets during daylight."}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>
                  {lang === "bn"
                    ? "ইলেকট্রনিক্স পণ্য নিজে চালু করে পরীক্ষা করুন।"
                    : "Test electronics and appliances in person before buying."}
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Contact & Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              {lang === "bn" ? "প্রয়োজনীয় লিংক ও সাহায্য" : "Help & Contact"}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "আমাদের সম্পর্কে" : "About Us"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "ব্যবহারের নিয়মাবলী ও শর্ত" : "Terms & Conditions"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "গোপনীয়তা নীতি" : "Privacy Policy"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "যোগাযোগ ও মতামত" : "Contact & Feedback"}
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span>{lang === "bn" ? "সহায়তা: support@boalkhaliremarket.local" : "Support: support@boalkhaliremarket.local"}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            {lang === "bn"
              ? "© ২০২৬ বোয়ালখালী রিমার্কেট। সর্বস্বত্ব সংরক্ষিত।"
              : "© 2026 Boalkhali ReMarket. All rights reserved."}
          </p>
          <p className="flex items-center gap-1">
            <span>{lang === "bn" ? "বোয়ালখালীর মানুষের জন্য ভালোবাসায় তৈরি" : "Built with love for the people of Boalkhali"}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
}
````

## File: src/components/GhibliHeroScene.tsx
````typescript
"use client";

import React from "react";

export default function GhibliHeroScene() {
  return (
    <div className="relative w-full max-w-2xl lg:max-w-none mx-auto select-none">
      {/* Soft atmospheric ambient glow behind the artwork */}
      <div className="absolute -inset-3 bg-gradient-to-tr from-emerald-200/45 via-amber-100/40 to-green-100/35 rounded-[36px] blur-2xl opacity-80 pointer-events-none" />

      {/* Main Hand-Painted Illustrated World Canvas */}
      <div className="relative w-full aspect-[16/11] sm:aspect-[16/10.5] bg-gradient-to-b from-[#E0F2FE] via-[#FEF9C3]/50 to-[#F0FDF4] rounded-3xl sm:rounded-[32px] border border-emerald-300/60 shadow-[0_20px_50px_-12px_rgba(17,66,50,0.16)] overflow-hidden transition-all duration-300">
        <svg
          viewBox="0 0 800 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
        >
          <defs>
            {/* 1. Ghibli Golden-Hour Sky & Atmospheric Gradients */}
            <linearGradient id="skyGrad" x1="400" y1="0" x2="400" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#7DD3FC" />
              <stop offset="0.45" stopColor="#BAE6FD" />
              <stop offset="0.8" stopColor="#FEF08A" stopOpacity="0.85" />
              <stop offset="1" stopColor="#FDE68A" stopOpacity="0.95" />
            </linearGradient>

            {/* Sun Glow */}
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#FEF08A" stopOpacity="1" />
              <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>

            {/* River Gradient: Karnaphuli River with warm afternoon reflection */}
            <linearGradient id="riverGrad" x1="400" y1="230" x2="400" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#38BDF8" stopOpacity="0.6" />
              <stop offset="0.25" stopColor="#0284C7" stopOpacity="0.45" />
              <stop offset="0.6" stopColor="#92400E" stopOpacity="0.3" />
              <stop offset="1" stopColor="#B45309" stopOpacity="0.45" />
            </linearGradient>

            {/* Distant Hills Watercolor Gradient */}
            <linearGradient id="distantHills" x1="0" y1="180" x2="800" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#A7F3D0" stopOpacity="0.75" />
              <stop offset="0.5" stopColor="#6EE7B7" stopOpacity="0.85" />
              <stop offset="1" stopColor="#34D399" stopOpacity="0.7" />
            </linearGradient>

            {/* Bridge Steel Gradient: Authentic Red Steel with Warm Sunlight */}
            <linearGradient id="bridgeSteel" x1="0" y1="170" x2="800" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#EF4444" />
              <stop offset="0.3" stopColor="#DC2626" />
              <stop offset="0.7" stopColor="#B91C1C" />
              <stop offset="1" stopColor="#991B1B" />
            </linearGradient>

            {/* Train Blue Carriage Gradient */}
            <linearGradient id="trainBlue" x1="0" y1="160" x2="0" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#3B82F6" />
              <stop offset="0.5" stopColor="#1D4ED8" />
              <stop offset="1" stopColor="#1E3A8A" />
            </linearGradient>

            {/* Awning Stripes */}
            <linearGradient id="awningGreen" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#114232" />
              <stop offset="1" stopColor="#165A44" />
            </linearGradient>
            <linearGradient id="awningGold" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#F59E0B" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>

            {/* Drop Shadows */}
            <filter id="softGhibliShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#114232" floodOpacity="0.12" />
            </filter>
            <filter id="cloudSoft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* =========================================================================
              LAYER 1: SKY, AFTERNOON SUN & PAINTERLY GHIBLI CLOUDS
              ========================================================================= */}
          <rect width="800" height="280" fill="url(#skyGrad)" />

          {/* Warm Sun in Afternoon Sky */}
          <circle cx="580" cy="95" r="50" fill="url(#sunGlow)" />
          <circle cx="580" cy="95" r="26" fill="#FFFBEB" fillOpacity="0.95" />

          {/* Background Cloud Layer 1 (Slow Drift) */}
          <g className="animate-cloud-slow" filter="url(#cloudSoft)">
            <path
              d="M120 75 Q145 50 180 62 Q215 45 250 65 Q275 60 290 80 Q270 100 130 98 Z"
              fill="#FFFFFF"
              fillOpacity="0.75"
            />
            <path
              d="M480 60 Q515 35 550 50 Q585 32 625 55 Q650 50 670 70 Q640 88 490 85 Z"
              fill="#FFFFFF"
              fillOpacity="0.7"
            />
          </g>

          {/* Background Cloud Layer 2 (Mid Drift) */}
          <g className="animate-cloud-mid" filter="url(#cloudSoft)">
            <path
              d="M30 95 Q60 70 100 85 Q135 68 175 90 Q150 115 40 112 Z"
              fill="#FEF3C7"
              fillOpacity="0.65"
            />
            <path
              d="M340 105 Q370 82 410 95 Q445 78 480 100 Q460 125 350 120 Z"
              fill="#FFFFFF"
              fillOpacity="0.8"
            />
          </g>

          {/* =========================================================================
              LAYER 2: DISTANT HILLS & KARNAPHULI RIVERBANK GREENERY
              ========================================================================= */}
          {/* Karaldenga Rolling Hills in the distance */}
          <path
            d="M0 220 C100 190 220 185 360 210 C480 230 620 195 720 205 C765 209 790 202 800 205 V275 H0 Z"
            fill="url(#distantHills)"
          />

          {/* Distant village tree silhouettes along the opposite bank */}
          <path
            d="M30 225 Q50 210 70 225 Q90 215 110 225 Q140 208 170 225 Q200 212 230 225 Q270 215 310 225 Q350 212 390 225 Q430 218 470 225 Q520 210 570 225 Q620 215 670 225 Q710 212 750 225 Q780 218 800 225 V275 H30 Z"
            fill="#065F46"
            fillOpacity="0.4"
          />

          {/* =========================================================================
              LAYER 3: THE AUTHENTIC KALURGHAT RAILWAY BRIDGE & TRAIN
              (Structurally accurate based on the photographic reference)
              ========================================================================= */}
          {/* Bridge Deck Base Track Line */}
          <g id="KalurghatBridgeGroup">
            {/* Upper Rail Deck */}
            <rect x="0" y="215" width="800" height="7" fill="#7F1D1D" />
            <rect x="0" y="213" width="800" height="2.5" fill="#EF4444" />

            {/* Handrails on top deck */}
            <line x1="0" y1="202" x2="800" y2="202" stroke="#B91C1C" strokeWidth="1.8" />
            {Array.from({ length: 40 }).map((_, i) => (
              <line
                key={`post-${i}`}
                x1={i * 20}
                y1="202"
                x2={i * 20}
                y2="213"
                stroke="#991B1B"
                strokeWidth="1.2"
              />
            ))}

            {/* Distinctive Red Steel Through-Truss Triangular Framework */}
            <path
              d="M0 222 L800 222 L800 248 L0 248 Z"
              fill="#991B1B"
              fillOpacity="0.25"
            />
            {/* Lower horizontal girder */}
            <rect x="0" y="246" width="800" height="5" fill="#B91C1C" />
            <line x1="0" y1="246" x2="800" y2="246" stroke="#F87171" strokeWidth="1.5" />

            {/* Triangular Lattice Webbing (The famous Kalurghat Truss pattern) */}
            <path
              d="M0 222 L20 248 L40 222 L60 248 L80 222 L100 248 L120 222 L140 248 L160 222 L180 248 L200 222 L220 248 L240 222 L260 248 L280 222 L300 248 L320 222 L340 248 L360 222 L380 248 L400 222 L420 248 L440 222 L460 248 L480 222 L500 248 L520 222 L540 248 L560 222 L580 248 L600 222 L620 248 L640 222 L660 248 L680 222 L700 248 L720 222 L740 248 L760 222 L780 248 L800 222"
              stroke="#DC2626"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M20 222 L0 248 M60 222 L40 248 M100 222 L80 248 M140 222 L120 248 M180 222 L160 248 M220 222 L200 248 M260 222 L240 248 M300 222 L280 248 M340 222 L320 248 M380 222 L360 248 M420 222 L400 248 M460 222 L440 248 M500 222 L480 248 M540 222 L520 248 M580 222 L560 248 M620 222 L600 248 M660 222 L640 248 M700 222 L680 248 M740 222 L720 248 M780 222 L760 248"
              stroke="#B91C1C"
              strokeWidth="2"
            />

            {/* Heavy Cylindrical Red Steel Bridge Piers into River */}
            {[75, 175, 275, 375, 475, 575, 675, 775].map((x, idx) => (
              <g key={`pier-${idx}`}>
                {/* Pier Columns */}
                <rect x={x - 12} y="251" width="7" height="65" fill="#B91C1C" rx="1.5" />
                <rect x={x + 5} y="251" width="7" height="65" fill="#991B1B" rx="1.5" />
                {/* Cross Bracing between pier legs */}
                <line x1={x - 12} y1="265" x2={x + 12} y2="285" stroke="#7F1D1D" strokeWidth="2" />
                <line x1={x + 12} y1="265" x2={x - 12} y2="285" stroke="#7F1D1D" strokeWidth="2" />
                <line x1={x - 12} y1="285" x2={x + 12} y2="305" stroke="#7F1D1D" strokeWidth="2" />
                <line x1={x + 12} y1="285" x2={x - 12} y2="305" stroke="#7F1D1D" strokeWidth="2" />
                {/* Timber / Steel Fender Protection Buffer at water level */}
                <rect x={x - 16} y="295" width="32" height="18" fill="#78350F" rx="3" />
                <line x1={x - 16} y1="301" x2={x + 16} y2="301" stroke="#FDE68A" strokeWidth="1" />
                <line x1={x - 16} y1="307" x2={x + 16} y2="307" stroke="#FDE68A" strokeWidth="1" />
              </g>
            ))}

            {/* CLASSIC BANGLADESH RAILWAY TRAIN ON THE BRIDGE (Blue Carriages) */}
            <g id="KalurghatTrain" transform="translate(60, 168)">
              {/* Locomotive (Front Engine) */}
              <rect x="220" y="16" width="60" height="29" rx="4" fill="#1E3A8A" />
              <rect x="235" y="20" width="18" height="12" rx="2" fill="#93C5FD" />
              <rect x="260" y="20" width="14" height="12" rx="2" fill="#93C5FD" />
              <line x1="220" y1="32" x2="280" y2="32" stroke="#FEF08A" strokeWidth="2" />
              <circle cx="276" cy="38" r="3.5" fill="#FEF08A" />

              {/* Locomotive Steam Drift Animation */}
              <g className="animate-steam-puff" transform="translate(230, 12)">
                <circle cx="0" cy="0" r="5" fill="#FFFFFF" fillOpacity="0.75" />
                <circle cx="-8" cy="-4" r="7" fill="#FFFFFF" fillOpacity="0.6" />
                <circle cx="-18" cy="-8" r="9" fill="#FFFFFF" fillOpacity="0.45" />
              </g>

              {/* Passenger Carriage 1 */}
              <rect x="145" y="18" width="70" height="27" rx="3" fill="url(#trainBlue)" />
              <line x1="145" y1="32" x2="215" y2="32" stroke="#FEF08A" strokeWidth="1.8" />
              {/* Windows */}
              {[150, 162, 174, 186, 198].map((wx, i) => (
                <rect key={`w1-${i}`} x={wx} y="22" width="8" height="8" rx="1.5" fill="#E0F2FE" />
              ))}

              {/* Passenger Carriage 2 */}
              <rect x="70" y="18" width="70" height="27" rx="3" fill="url(#trainBlue)" />
              <line x1="70" y1="32" x2="140" y2="32" stroke="#FEF08A" strokeWidth="1.8" />
              {[75, 87, 99, 111, 123].map((wx, i) => (
                <rect key={`w2-${i}`} x={wx} y="22" width="8" height="8" rx="1.5" fill="#E0F2FE" />
              ))}

              {/* Passenger Carriage 3 */}
              <rect x="-5" y="18" width="70" height="27" rx="3" fill="url(#trainBlue)" />
              <line x1="-5" y1="32" x2="65" y2="32" stroke="#FEF08A" strokeWidth="1.8" />
              {[0, 12, 24, 36, 48].map((wx, i) => (
                <rect key={`w3-${i}`} x={wx} y="22" width="8" height="8" rx="1.5" fill="#E0F2FE" />
              ))}
            </g>
          </g>

          {/* =========================================================================
              LAYER 4: KARNAPHULI RIVER WITH SHIMMER & SUNLIGHT WATER REFLECTIONS
              ========================================================================= */}
          {/* Main River Body */}
          <path
            d="M0 268 C140 258 290 274 440 264 C560 256 680 270 800 262 V380 C670 388 520 376 360 384 C210 392 90 380 0 384 Z"
            fill="url(#riverGrad)"
          />

          {/* Soft Painterly Bridge Reflections on the Water */}
          <g opacity="0.35">
            {[75, 175, 275, 375, 475, 575, 675, 775].map((rx, idx) => (
              <ellipse
                key={`ref-${idx}`}
                cx={rx}
                cy="318"
                rx="14"
                ry="4"
                fill="#DC2626"
                filter="url(#cloudSoft)"
              />
            ))}
          </g>

          {/* Continuous Subtle River Shimmer Lines */}
          <g className="animate-river-shimmer" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" opacity="0.6">
            <line x1="120" y1="285" x2="190" y2="285" />
            <line x1="280" y1="292" x2="360" y2="292" />
            <line x1="430" y1="280" x2="520" y2="280" />
            <line x1="620" y1="288" x2="710" y2="288" />
            <line x1="60" y1="315" x2="150" y2="315" />
            <line x1="220" y1="325" x2="330" y2="325" strokeWidth="2.2" />
            <line x1="390" y1="318" x2="490" y2="318" />
            <line x1="560" y1="330" x2="680" y2="330" strokeWidth="2" />
          </g>

          {/* Traditional Boalkhali Wooden River Boat (সাম্পান) on the water */}
          <g transform="translate(190, 290)" opacity="0.88">
            <path d="M0 14 C12 14 26 18 45 18 C60 18 70 14 78 10 C68 20 20 20 0 14 Z" fill="#78350F" />
            <path d="M28 15 L33 2 L46 14 Z" fill="#FEF3C7" />
            <path d="M32 14 L36 4 L44 14 Z" fill="#F59E0B" />
          </g>

          {/* =========================================================================
              LAYER 5: FOREGROUND RIVERBANK & SWAYING PALM TREES
              ========================================================================= */}
          {/* Grassy Riverbank Meadow */}
          <path
            d="M0 340 C180 328 380 345 560 334 C670 327 750 338 800 332 V520 H0 Z"
            fill="#ECFDF5"
          />
          <path
            d="M0 380 C150 370 340 388 520 375 C680 364 760 376 800 370 V520 H0 Z"
            fill="#D1FAE5"
          />

          {/* Left Swaying Palm Trees (Subtle Wind Motion) */}
          <g className="animate-leaf-sway">
            {/* Trunk */}
            <path d="M38 410 Q46 290 60 180" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
            {/* Palm Fronds */}
            <path d="M60 180 Q25 155 5 180" stroke="#166534" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M60 180 Q80 145 105 160" stroke="#15803D" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M60 180 Q110 185 118 210" stroke="#166534" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M60 180 Q20 205 10 230" stroke="#15803D" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M60 180 Q62 135 65 120" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          <g className="animate-leaf-sway-alt">
            <path d="M85 410 Q80 310 92 215" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M92 215 Q68 190 52 205" stroke="#166534" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M92 215 Q115 190 135 205" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M92 215 Q135 228 140 248" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* =========================================================================
              LAYER 6: LOCAL MARKETPLACE STALL (FOREGROUND RIGHT)
              ========================================================================= */}
          <g id="MarketplaceStallGroup" transform="translate(420, 275)" filter="url(#softGhibliShadow)">
            {/* Rustic Wooden Post & Frame */}
            <rect x="25" y="30" width="10" height="190" fill="#78350F" rx="3" />
            <rect x="295" y="30" width="10" height="190" fill="#78350F" rx="3" />
            {/* Crossbeam */}
            <rect x="15" y="40" width="300" height="9" fill="#92400E" rx="2" />

            {/* Hand-Crafted Awning Canopy with Breeze Motion */}
            <g className="animate-awning-breeze">
              {/* Awning Main Slant */}
              <path d="M10 40 L320 40 L305 100 L25 100 Z" fill="#FFFFFF" />
              {/* Awning Deep Forest Green & Warm Amber Stripes */}
              <path d="M10 40 L55 40 L48 100 L25 100 Z" fill="url(#awningGreen)" />
              <path d="M55 40 L100 40 L93 100 L48 100 Z" fill="url(#awningGold)" />
              <path d="M100 40 L145 40 L138 100 L93 100 Z" fill="url(#awningGreen)" />
              <path d="M145 40 L190 40 L183 100 L138 100 Z" fill="url(#awningGold)" />
              <path d="M190 40 L235 40 L228 100 L183 100 Z" fill="url(#awningGreen)" />
              <path d="M235 40 L280 40 L273 100 L228 100 Z" fill="url(#awningGold)" />
              <path d="M280 40 L320 40 L305 100 L273 100 Z" fill="url(#awningGreen)" />

              {/* Scalloped Awning Frill */}
              <path
                d="M25 100 Q36.5 112 48 100 Q59.5 112 71 100 Q82.5 112 94 100 Q105.5 112 117 100 Q128.5 112 140 100 Q151.5 112 163 100 Q174.5 112 186 100 Q197.5 112 209 100 Q220.5 112 232 100 Q243.5 112 255 100 Q266.5 112 278 100 Q289.5 112 305 100"
                fill="#114232"
              />
            </g>

            {/* Wooden Display Table / Counter */}
            <rect x="20" y="145" width="290" height="75" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <rect x="25" y="150" width="280" height="24" rx="4" fill="#E2E8F0" />
            {/* Front Panel Plank Lines */}
            <line x1="20" y1="175" x2="310" y2="175" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="20" y1="195" x2="310" y2="195" stroke="#CBD5E1" strokeWidth="1.5" />

            {/* Fresh Marketplace Produce on Table */}
            {/* Woven Bamboo Basket 1 (Fresh Greens & Vegetables) */}
            <path d="M35 148 Q55 160 75 148 L70 135 Q55 132 40 135 Z" fill="#D97706" />
            <circle cx="48" cy="132" r="7.5" fill="#16A34A" />
            <circle cx="62" cy="130" r="8" fill="#22C55E" />
            <circle cx="55" cy="125" r="7" fill="#15803D" />

            {/* Woven Basket 2 (Boalkhali Ripe Mangoes & Fruits) */}
            <path d="M85 148 Q105 160 125 148 L120 135 Q105 132 90 135 Z" fill="#D97706" />
            <circle cx="98" cy="133" r="7.5" fill="#F59E0B" />
            <circle cx="112" cy="131" r="8" fill="#EA580C" />
            <circle cx="105" cy="125" r="7" fill="#FBBF24" />

            {/* Packed goods / Craft Boxes */}
            <rect x="135" y="125" width="28" height="24" rx="3.5" fill="#D97706" />
            <line x1="149" y1="125" x2="149" y2="149" stroke="#FEF3C7" strokeWidth="2" />
            <rect x="170" y="120" width="32" height="29" rx="3.5" fill="#2563EB" />
            <line x1="186" y1="120" x2="186" y2="149" stroke="#DBEAFE" strokeWidth="2" />
          </g>

          {/* =========================================================================
              LAYER 7: BENGALI MUSLIM BUYER & SELLER INTERACTION
              (Dignified, Modest, Culturally Authentic, with Natural Motion)
              ========================================================================= */}

          {/* CHARACTER B — THE SELLER (Dignified Bengali Muslim Local Shopkeeper) */}
          <g id="SellerCharacter" className="animate-seller-idle" transform="translate(370, 270)">
            {/* Seller Shadow */}
            <ellipse cx="65" cy="215" rx="32" ry="7" fill="#064E3B" fillOpacity="0.2" />

            {/* Seller Body & Legs (Clean Cream White Kurta / Panjabi with Emerald Green Vest) */}
            {/* Lower Kurta & Pants */}
            <path d="M42 140 L38 212 L52 212 L55 155 L75 155 L78 212 L92 212 L88 140 Z" fill="#F8FAFC" />
            {/* Traditional Leather Sandals / Slippers */}
            <rect x="35" y="210" width="18" height="5" rx="2" fill="#78350F" />
            <rect x="76" y="210" width="18" height="5" rx="2" fill="#78350F" />

            {/* Upper Kurta Body */}
            <path d="M38 88 Q65 82 92 88 L95 150 Q65 155 35 150 Z" fill="#FFFFFF" />

            {/* Modest Emerald Green Waistcoat / Vest (কটি) */}
            <path d="M38 88 L46 142 L65 142 L65 85 Z" fill="#114232" />
            <path d="M92 88 L84 142 L65 142 L65 85 Z" fill="#114232" />
            {/* Vest buttons */}
            <circle cx="65" cy="98" r="1.5" fill="#F59E0B" />
            <circle cx="65" cy="112" r="1.5" fill="#F59E0B" />
            <circle cx="65" cy="126" r="1.5" fill="#F59E0B" />

            {/* Left Arm resting naturally on the table frame */}
            <path d="M88 92 Q105 110 115 135" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
            <circle cx="116" cy="137" r="5.5" fill="#FCD34D" />

            {/* Right Arm extending forward, handing the shopping bag */}
            <path d="M40 92 Q18 115 0 115" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
            <circle cx="-1" cy="115" r="5.5" fill="#FCD34D" />

            {/* Seller Head & Neck */}
            <rect x="58" y="72" width="14" height="18" rx="4" fill="#FCD34D" />
            {/* Head */}
            <circle cx="65" cy="58" r="17" fill="#FCD34D" />
            {/* Trim Islamic Beard */}
            <path d="M51 60 Q65 80 79 60 Q65 72 51 60 Z" fill="#1E293B" />
            {/* Neat Mustache */}
            <path d="M56 63 Q65 67 74 63" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
            {/* Warm Friendly Smile */}
            <path d="M58 66 Q65 71 72 66" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
            {/* Kind Eyes with Natural Blink */}
            <g className="animate-natural-blink">
              <circle cx="58" cy="54" r="2.2" fill="#1E293B" />
              <circle cx="72" cy="54" r="2.2" fill="#1E293B" />
              <circle cx="59" cy="53" r="0.8" fill="#FFFFFF" />
              <circle cx="73" cy="53" r="0.8" fill="#FFFFFF" />
            </g>
            {/* Eyebrows */}
            <path d="M55 49 Q60 48 64 50" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M66 50 Q70 48 75 49" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />

            {/* Modest White Prayer Cap (টুপি / Tupi) with subtle green embroidered border */}
            <path d="M48 52 Q65 34 82 52 Z" fill="#FFFFFF" />
            <path d="M48 52 Q65 55 82 52" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* THE SHOPPING BAG (Being handed from seller to buyer with gentle motion) */}
          <g id="HandoverBag" className="animate-exchange-bag" transform="translate(355, 375)">
            {/* Bag Handles */}
            <path d="M12 12 Q20 0 28 12" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Bag Body (Craft Eco-Friendly Paper with Leaf Badge) */}
            <rect x="5" y="12" width="30" height="36" rx="4" fill="#D97706" />
            <rect x="7" y="14" width="26" height="32" rx="3" fill="#F59E0B" />
            {/* Green Leaf Emblem on Bag */}
            <path d="M20 22 C25 22 27 27 27 32 C22 32 20 27 20 22 Z" fill="#16A34A" />
            <path d="M20 32 C15 32 13 27 13 22 C18 22 20 27 20 32 Z" fill="#15803D" />
            <line x1="20" y1="23" x2="20" y2="34" stroke="#FEF08A" strokeWidth="1.2" />
          </g>

          {/* CHARACTER A — THE BUYER (Friendly Young Bengali Muslim Man) */}
          <g id="BuyerCharacter" className="animate-buyer-idle" transform="translate(260, 275)">
            {/* Buyer Shadow */}
            <ellipse cx="55" cy="210" rx="30" ry="7" fill="#064E3B" fillOpacity="0.2" />

            {/* Buyer Lower Body / Pajama */}
            <path d="M35 138 L30 208 L44 208 L48 152 L62 152 L66 208 L80 208 L75 138 Z" fill="#F8FAFC" />
            {/* Footwear */}
            <rect x="26" y="206" width="18" height="5" rx="2" fill="#1E293B" />
            <rect x="64" y="206" width="18" height="5" rx="2" fill="#1E293B" />

            {/* Elegant Pastel Teal / Sky-Blue Kurta / Panjabi */}
            <path d="M30 85 Q55 80 80 85 L84 148 Q55 152 26 148 Z" fill="#0284C7" />
            {/* Panjabi Placket / Buttons */}
            <line x1="55" y1="85" x2="55" y2="120" stroke="#E0F2FE" strokeWidth="2.5" />
            <circle cx="55" cy="94" r="1.5" fill="#FEF08A" />
            <circle cx="55" cy="106" r="1.5" fill="#FEF08A" />

            {/* Left Hand Reaching to receive the shopping bag */}
            <path d="M72 90 Q92 108 108 112" stroke="#0284C7" strokeWidth="9.5" strokeLinecap="round" />
            <circle cx="110" cy="112" r="5.2" fill="#FCD34D" />

            {/* Right Arm holding phone or resting at side */}
            <path d="M32 90 Q20 115 25 140" stroke="#0284C7" strokeWidth="9" strokeLinecap="round" />
            <circle cx="26" cy="142" r="5" fill="#FCD34D" />

            {/* Buyer Head & Neck */}
            <rect x="48" y="70" width="14" height="18" rx="4" fill="#FCD34D" />
            <circle cx="55" cy="56" r="16" fill="#FCD34D" />
            {/* Neat Trim Hair */}
            <path d="M41 52 C41 38 69 38 69 52 C65 44 45 44 41 52 Z" fill="#1E293B" />
            {/* Warm Friendly Smile */}
            <path d="M49 64 Q55 69 61 64" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
            {/* Kind Eyes with Natural Delayed Blink */}
            <g className="animate-natural-blink-delayed">
              <circle cx="49" cy="53" r="2.2" fill="#1E293B" />
              <circle cx="61" cy="53" r="2.2" fill="#1E293B" />
              <circle cx="50" cy="52" r="0.8" fill="#FFFFFF" />
              <circle cx="62" cy="52" r="0.8" fill="#FFFFFF" />
            </g>
            {/* Eyebrows */}
            <path d="M46 48 Q50 47 54 49" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M57 49 Q61 47 65 48" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
````

## File: src/components/Header.tsx
````typescript
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusCircle, Globe, Menu, X, Heart, UserRound } from "lucide-react";
import { BOALKHALI_UNIONS } from "@/data/mockProducts";
import { MOCK_USER } from "@/data/mockUser";
import { useFavorites } from "@/lib/favorites";
import { toBengaliNumerals } from "@/lib/utils";
import Logo from "./Logo";

export type HeaderNavKey =
  | "home"
  | "products"
  | "categories"
  | "exchange"
  | "free"
  | "how"
  | "favorites"
  | "dashboard";

interface HeaderProps {
  lang: "bn" | "en";
  onToggleLang: () => void;
  selectedUnion: string;
  onSelectUnion: (unionId: string) => void;
  onPostClick: () => void;
  /**
   * Optional. Which tab to highlight. When omitted it is derived from the
   * current route ("/" -> home, "/products..." -> products).
   */
  activeNav?: HeaderNavKey;
}

interface NavItem {
  key: HeaderNavKey;
  href: string;
  bn: string;
  en: string;
}

// Every target below is an existing route or an existing on-page section.
const NAV_ITEMS: NavItem[] = [
  { key: "home", href: "/", bn: "হোম", en: "Home" },
  { key: "products", href: "/products", bn: "সকল পণ্য", en: "All Items" },
  { key: "categories", href: "/#categories", bn: "ক্যাটাগরি", en: "Categories" },
  { key: "exchange", href: "/products?type=exchange", bn: "বিনিময়", en: "Exchange" },
  { key: "free", href: "/products?type=free", bn: "বিনামূল্যে", en: "Free" },
  { key: "how", href: "/#how-it-works", bn: "কীভাবে কাজ করে", en: "How It Works" },
];

export default function Header({
  lang,
  onToggleLang,
  selectedUnion,
  onSelectUnion,
  onPostClick,
  activeNav,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { favorites } = useFavorites();
  const favoriteCount = favorites.length;

  const currentNav: HeaderNavKey | null =
    activeNav ??
    (pathname === "/"
      ? "home"
      : pathname?.startsWith("/products")
        ? "products"
        : pathname?.startsWith("/dashboard")
          ? "dashboard"
          : null);

  const iconButtonClass = (active: boolean) =>
    `relative hidden md:flex items-center justify-center w-10 h-10 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
      active
        ? "bg-brand-100 border-brand-200 text-brand-950"
        : isScrolled
          ? "border-slate-200 hover:bg-slate-50 text-charcoal-700"
          : "bg-white/80 hover:bg-white border-emerald-900/10 text-charcoal-800 shadow-2xs"
    }`;

  // Detect scroll to smoothly transition from transparent to solid
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the drawer after any route change and on Escape
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/90 py-2 sm:py-3"
          : "bg-white/40 md:bg-transparent backdrop-blur-xs md:backdrop-blur-none border-b border-emerald-950/5 py-3 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo on the Left */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/"
              className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
              aria-label="Boalkhali ReMarket Home"
            >
              <Logo lang={lang} size="md" />
            </Link>
          </div>

          {/* Center: primary navigation (desktop) */}
          <nav
            aria-label={lang === "bn" ? "প্রধান মেনু" : "Main navigation"}
            className="hidden xl:flex flex-1 items-center justify-center gap-1 min-w-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentNav === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    isActive
                      ? "bg-brand-100 text-brand-950 font-bold"
                      : "text-charcoal-700 font-semibold hover:text-brand-950 hover:bg-white/80"
                  }`}
                >
                  {lang === "bn" ? item.bn : item.en}
                </Link>
              );
            })}
          </nav>

          {/* Right: language + primary CTA + mobile toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Favourites (tablet + desktop; phones use the bottom bar) */}
            <Link
              href="/dashboard?tab=favorites"
              className={iconButtonClass(currentNav === "favorites")}
              aria-label={lang === "bn" ? "পছন্দের তালিকা" : "Saved items"}
              title={lang === "bn" ? "পছন্দের তালিকা" : "Saved items"}
            >
              <Heart className={`w-5 h-5 ${currentNav === "favorites" ? "fill-rose-500 text-rose-500" : "text-rose-500"}`} />
              {favoriteCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {lang === "bn" ? toBengaliNumerals(favoriteCount) : favoriteCount}
                </span>
              )}
            </Link>

            {/* Profile / dashboard */}
            <Link
              href="/dashboard"
              className={iconButtonClass(currentNav === "dashboard")}
              aria-label={lang === "bn" ? "আমার প্রোফাইল ও ড্যাশবোর্ড" : "My profile & dashboard"}
              title={lang === "bn" ? "আমার প্রোফাইল ও ড্যাশবোর্ড" : "My profile & dashboard"}
            >
              <span className="w-7 h-7 rounded-full bg-brand-950 text-white text-sm font-bold flex items-center justify-center">
                {lang === "bn" ? MOCK_USER.initialBn : MOCK_USER.initialEn}
              </span>
            </Link>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLang}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                isScrolled
                  ? "border border-slate-200 hover:bg-slate-50 text-charcoal-700"
                  : "bg-white/80 hover:bg-white border border-emerald-900/10 text-charcoal-800 shadow-2xs"
              }`}
              title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
            >
              <Globe className="w-4 h-4 text-brand-700" />
              <span>{lang === "bn" ? "English" : "বাংলা"}</span>
            </button>

            {/* Post Listing CTA (Prominent Emerald Button) */}
            <button
              type="button"
              onClick={onPostClick}
              className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-95 text-white font-bold text-xs sm:text-sm whitespace-nowrap shadow-sm transition-all focus:ring-2 focus:ring-brand-500 hover:shadow-md"
            >
              <PlusCircle className="w-4 h-4 text-green-400" />
              <span>{lang === "bn" ? "পণ্য বিক্রি করুন" : "Post Free Ad"}</span>
            </button>

            {/* Mobile / tablet Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="xl:hidden p-2 rounded-xl text-charcoal-700 hover:bg-slate-100/80 transition-colors"
              aria-label={
                mobileMenuOpen
                  ? lang === "bn" ? "মেনু বন্ধ করুন" : "Close menu"
                  : lang === "bn" ? "মেনু খুলুন" : "Open menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="xl:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 pt-3 pb-5 space-y-4 shadow-xl animate-in slide-in-from-top-2 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          {/* Navigation links */}
          <nav
            aria-label={lang === "bn" ? "মোবাইল মেনু" : "Mobile navigation"}
            className="grid grid-cols-2 gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentNav === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-2.5 px-3 rounded-xl text-sm text-center border transition-colors ${
                    isActive
                      ? "bg-brand-950 text-white border-brand-950 font-bold"
                      : "bg-surface-muted text-charcoal-800 border-slate-200 font-semibold hover:bg-brand-50"
                  }`}
                >
                  {lang === "bn" ? item.bn : item.en}
                </Link>
              );
            })}
          </nav>

          {/* My space */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/dashboard?tab=favorites"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={currentNav === "favorites" ? "page" : undefined}
              className={`py-2.5 px-3 rounded-xl text-sm border flex items-center justify-center gap-2 transition-colors ${
                currentNav === "favorites"
                  ? "bg-brand-950 text-white border-brand-950 font-bold"
                  : "bg-rose-50 text-rose-800 border-rose-200 font-semibold hover:bg-rose-100"
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>
                {lang === "bn" ? "পছন্দের তালিকা" : "Saved"}
                {favoriteCount > 0 && ` (${lang === "bn" ? toBengaliNumerals(favoriteCount) : favoriteCount})`}
              </span>
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={currentNav === "dashboard" ? "page" : undefined}
              className={`py-2.5 px-3 rounded-xl text-sm border flex items-center justify-center gap-2 transition-colors ${
                currentNav === "dashboard"
                  ? "bg-brand-950 text-white border-brand-950 font-bold"
                  : "bg-surface-muted text-charcoal-800 border-slate-200 font-semibold hover:bg-brand-50"
              }`}
            >
              <UserRound className="w-4 h-4" />
              <span>{lang === "bn" ? "আমার ড্যাশবোর্ড" : "My Dashboard"}</span>
            </Link>
          </div>

          {/* Mobile Union Selection */}
          <div>
            <p className="text-xs font-bold text-slate-600 block mb-1.5">
              {lang === "bn" ? "আপনার ইউনিয়ন/এলাকা বেছে নিন:" : "Select your Union/Area:"}
            </p>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1">
              {BOALKHALI_UNIONS.map((union) => (
                <button
                  type="button"
                  key={union.id}
                  onClick={() => {
                    onSelectUnion(union.id);
                    setMobileMenuOpen(false);
                  }}
                  aria-pressed={selectedUnion === union.id}
                  className={`text-left px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    selectedUnion === union.id
                      ? "bg-brand-950 text-white border-brand-950"
                      : "bg-surface-muted text-charcoal-700 border-slate-200"
                  }`}
                >
                  {lang === "bn" ? union.nameBn : union.nameEn}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                onPostClick();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-brand-950 text-white text-sm font-bold flex items-center justify-center gap-2 shadow"
            >
              <PlusCircle className="w-4 h-4 text-green-400" />
              <span>{lang === "bn" ? "পণ্য বিক্রি করুন (বিনামূল্যে বিজ্ঞাপন)" : "Sell Item (Free Ad)"}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
````

## File: src/components/HeroBridgeComposition.tsx
````typescript
"use client";

import React from "react";
import Image from "next/image";
import { ShoppingBag, RefreshCw, ShieldCheck, HeartHandshake } from "lucide-react";

interface HeroBridgeCompositionProps {
  lang: "bn" | "en";
}

export default function HeroBridgeComposition({ lang }: HeroBridgeCompositionProps) {
  return (
    <div className="relative w-full max-w-xl lg:max-w-none mx-auto select-none">
      {/* Soft ambient natural aura behind frame */}
      <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-100/60 via-amber-50/50 to-green-100/40 rounded-[32px] blur-2xl opacity-70 pointer-events-none" />

      {/* Main Unified Photographic & Marketplace Frame */}
      <div className="relative bg-white rounded-3xl sm:rounded-[28px] border border-slate-200/90 shadow-[0_16px_44px_-10px_rgba(17,66,50,0.12)] p-2.5 sm:p-3.5 transition-all duration-300 hover:shadow-[0_20px_50px_-12px_rgba(17,66,50,0.18)]">
        {/* 
          CRITICAL REQUIREMENT: Authentic Kalurghat Bridge Photograph 
          - Preserved original photograph with natural colors & train
          - ABSOLUTELY NO TEXT, NO LABELS, NO CAPTIONS, NO OVERLAYS ON THE PHOTO
        */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9.5] w-full rounded-2xl sm:rounded-[22px] overflow-hidden bg-slate-100 shadow-inner">
          <Image
            src="/kalurghat-bridge.jpg"
            alt="Boalkhali"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
            className="object-cover object-center transform hover:scale-[1.015] transition-transform duration-700 ease-out"
          />
        </div>

        {/* 
          Elegantly Integrated Marketplace Complementary Bar (Below the photo, NOT overlapping)
          Artistically communicates buying, selling, and community exchange
        */}
        <div className="mt-3 pt-3 pb-1 px-2 border-t border-slate-100/90">
          <div className="grid grid-cols-3 gap-2">
            {/* Pillar 1: Buy & Sell (স্থানীয় কেনাবেচা) */}
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-surface-muted/80 border border-slate-200/60 hover:bg-emerald-50/70 hover:border-emerald-200 transition-colors group">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-100/90 text-emerald-800 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] sm:text-xs font-bold text-charcoal-900 block truncate leading-tight">
                  {lang === "bn" ? "পণ্য কেনাবেচা" : "Buy & Sell"}
                </span>
                <span className="text-[10px] text-slate-600 block truncate leading-none mt-0.5 font-medium">
                  {lang === "bn" ? "ঘরের কাছেই" : "Nearby"}
                </span>
              </div>
            </div>

            {/* Pillar 2: Barter & Reuse (বিনিময় ও উপহার) */}
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-surface-muted/80 border border-slate-200/60 hover:bg-amber-50/70 hover:border-amber-200 transition-colors group">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-100/90 text-amber-800 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] sm:text-xs font-bold text-charcoal-900 block truncate leading-tight">
                  {lang === "bn" ? "বিনিময় ও উপহার" : "Trade & Gifts"}
                </span>
                <span className="text-[10px] text-slate-600 block truncate leading-none mt-0.5 font-medium">
                  {lang === "bn" ? "শূন্য অপচয়" : "Zero Waste"}
                </span>
              </div>
            </div>

            {/* Pillar 3: Safe Handover (সরাসরি লেনদেন) */}
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-surface-muted/80 border border-slate-200/60 hover:bg-blue-50/70 hover:border-blue-200 transition-colors group">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-100/90 text-blue-800 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] sm:text-xs font-bold text-charcoal-900 block truncate leading-tight">
                  {lang === "bn" ? "সরাসরি পরখ" : "In-Person"}
                </span>
                <span className="text-[10px] text-slate-600 block truncate leading-none mt-0.5 font-medium">
                  {lang === "bn" ? "নিরাপদ দেখা" : "Safe Deals"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
````

## File: src/components/HeroIllustration.tsx
````typescript
"use client";

import React from "react";
import { ShieldCheck, Heart, MapPin, Handshake, Sparkles } from "lucide-react";

interface HeroIllustrationProps {
  lang: "bn" | "en";
}

export default function HeroIllustration({ lang }: HeroIllustrationProps) {
  return (
    <div className="relative w-full max-w-lg lg:max-w-none mx-auto flex items-center justify-center select-none">
      {/* Decorative ambient aura behind illustration */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200/40 via-green-100/30 to-amber-100/40 rounded-3xl blur-2xl transform -rotate-1 scale-95 pointer-events-none" />

      {/* Main Illustration Container */}
      <div className="relative w-full aspect-[5/4] sm:aspect-[4/3] max-h-[460px] bg-gradient-to-b from-white/90 via-[#F7FAF5]/90 to-[#EDF5EB]/90 rounded-3xl border border-emerald-200/80 shadow-[0_12px_36px_-8px_rgba(17,66,50,0.12)] p-2 sm:p-4 overflow-hidden">
        {/* SVG Artwork: Boalkhali Landscape, Karnaphuli River, Bridge, & Community Marketplace */}
        <svg
          viewBox="0 0 600 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-contain"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="skyGrad" x1="300" y1="0" x2="300" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F0FDF4" />
              <stop offset="0.6" stopColor="#FEF9C3" stopOpacity="0.5" />
              <stop offset="1" stopColor="#E0F2FE" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="riverGrad" x1="0" y1="230" x2="600" y2="280" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" stopOpacity="0.3" />
              <stop offset="0.5" stopColor="#0284C7" stopOpacity="0.25" />
              <stop offset="1" stopColor="#0EA5E9" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id="hillFar" x1="0" y1="170" x2="600" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A7F3D0" stopOpacity="0.7" />
              <stop offset="1" stopColor="#6EE7B7" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="awningStripe1" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#114232" />
              <stop offset="1" stopColor="#165A44" />
            </linearGradient>

            <linearGradient id="awningStripe2" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#F59E0B" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>

            <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#114232" floodOpacity="0.08" />
            </filter>
          </defs>

          {/* 1. Sky & Sun */}
          <rect width="600" height="250" fill="url(#skyGrad)" rx="16" />
          {/* Warm Morning Sun over Boalkhali */}
          <circle cx="440" cy="85" r="38" fill="#FDE047" fillOpacity="0.65" />
          <circle cx="440" cy="85" r="28" fill="#FBBF24" fillOpacity="0.8" />

          {/* 2. Soft Distant Hills of Karaldenga */}
          <path
            d="M0 210C70 185 140 180 230 200C310 218 390 190 470 195C530 199 570 188 600 192V250H0V210Z"
            fill="url(#hillFar)"
          />

          {/* 3. Karnaphuli River Silhouette & Kalurghat Bridge Structure */}
          {/* Bridge Silhouette in soft distance */}
          <g opacity="0.35" stroke="#114232" strokeWidth="1.8">
            <line x1="80" y1="205" x2="340" y2="205" />
            {/* Bridge Arches/Trusses */}
            <path d="M100 205 L120 190 L140 205 L160 190 L180 205 L200 190 L220 205 L240 190 L260 205 L280 190 L300 205" />
            <line x1="120" y1="205" x2="120" y2="218" strokeWidth="2.5" />
            <line x1="160" y1="205" x2="160" y2="218" strokeWidth="2.5" />
            <line x1="200" y1="205" x2="200" y2="218" strokeWidth="2.5" />
            <line x1="240" y1="205" x2="240" y2="218" strokeWidth="2.5" />
            <line x1="280" y1="205" x2="280" y2="218" strokeWidth="2.5" />
          </g>

          {/* River Water Surface */}
          <path
            d="M0 220C120 215 260 225 380 218C480 212 550 222 600 218V270H0V220Z"
            fill="url(#riverGrad)"
          />

          {/* Traditional Boat (সাম্পান) sailing on Karnaphuli */}
          <g transform="translate(360, 222)">
            <path d="M0 12C8 12 18 16 34 16C46 16 54 12 60 9C52 18 16 18 0 12Z" fill="#78350F" />
            <path d="M22 13L26 2L36 12Z" fill="#FEF3C7" opacity="0.9" />
            <path d="M25 12L28 4L34 12Z" fill="#F59E0B" opacity="0.8" />
          </g>

          {/* 4. Lush Village Greenery & Coconut Trees */}
          {/* Riverbank Green Fields */}
          <path
            d="M0 250C150 240 320 252 460 244C540 239 580 246 600 243V480H0V250Z"
            fill="#ECFDF5"
          />

          {/* Palm Trees (Left side) */}
          <g transform="translate(35, 130)">
            {/* Trunk */}
            <path d="M22 120 Q28 60 38 10" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
            {/* Palm Leaves */}
            <path d="M38 10 Q15 -8 0 8" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
            <path d="M38 10 Q50 -15 65 -5" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <path d="M38 10 Q70 12 75 30" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
            <path d="M38 10 Q10 25 5 40" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <path d="M38 10 Q40 -20 42 -30" stroke="#22C55E" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Palm Tree 2 (Smaller) */}
          <g transform="translate(75, 155)">
            <path d="M16 95 Q12 50 20 10" stroke="#78350F" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M20 10 Q4 -5 -8 5" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M20 10 Q32 -10 44 -2" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M20 10 Q45 15 48 26" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* 5. Village Marketplace Stall (Right Foreground) */}
          <g transform="translate(310, 240)" filter="url(#softShadow)">
            {/* Wooden Table/Counter */}
            <rect x="20" y="90" width="220" height="75" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="25" y="95" width="210" height="24" rx="4" fill="#E2E8F0" />
            {/* Wooden posts */}
            <rect x="35" y="10" width="8" height="150" fill="#78350F" rx="2" />
            <rect x="215" y="10" width="8" height="150" fill="#78350F" rx="2" />

            {/* Marketplace Awning Canopy (Striped Forest Green & Warm Yellow) */}
            <path d="M15 10 L245 10 L235 55 L25 55 Z" fill="#FFFFFF" />
            {/* Stripes */}
            <path d="M15 10 L50 10 L45 55 L25 55 Z" fill="url(#awningStripe1)" />
            <path d="M50 10 L85 10 L80 55 L45 55 Z" fill="url(#awningStripe2)" />
            <path d="M85 10 L120 10 L115 55 L80 55 Z" fill="url(#awningStripe1)" />
            <path d="M120 10 L155 10 L150 55 L115 55 Z" fill="url(#awningStripe2)" />
            <path d="M155 10 L190 10 L185 55 L150 55 Z" fill="url(#awningStripe1)" />
            <path d="M190 10 L225 10 L220 55 L185 55 Z" fill="url(#awningStripe2)" />
            <path d="M225 10 L245 10 L235 55 L220 55 Z" fill="url(#awningStripe1)" />

            {/* Awning Scallop edges */}
            <path
              d="M25 55 Q35 65 45 55 Q55 65 65 55 Q75 65 85 55 Q95 65 105 55 Q115 65 125 55 Q135 65 145 55 Q155 65 165 55 Q175 65 185 55 Q195 65 205 55 Q215 65 225 55 Q230 63 235 55"
              fill="#114232"
            />

            {/* Goods on Table (Produce, Books, Gadget box) */}
            <rect x="42" y="76" width="30" height="18" rx="3" fill="#D97706" />
            <rect x="80" y="72" width="22" height="22" rx="4" fill="#2563EB" />
            <circle cx="125" cy="84" r="8" fill="#16A34A" />
            <circle cx="140" cy="83" r="9" fill="#EA580C" />
            <circle cx="155" cy="85" r="7.5" fill="#EAB308" />
            <rect x="175" y="75" width="45" height="18" rx="4" fill="#047857" />
          </g>

          {/* 6. Friendly Buyer & Seller Interaction (Center Foreground) */}
          {/* Local Seller Figure (Left of counter) */}
          <g transform="translate(230, 255)">
            {/* Seller Head */}
            <circle cx="45" cy="35" r="16" fill="#FBBF24" />
            {/* Hair */}
            <path d="M30 32C30 20 60 20 60 32C55 23 35 23 30 32Z" fill="#1E293B" />
            {/* Friendly Smile */}
            <path d="M40 40Q45 44 50 40" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            {/* Body / Kurta (Forest Green) */}
            <path d="M26 55 Q45 50 64 55 L70 145 L20 145 Z" fill="#114232" />
            {/* Waistcoat / Apron */}
            <path d="M34 54 L45 85 L56 54 L62 135 L28 135 Z" fill="#165A44" />
            {/* Left Hand Holding Product forward */}
            <path d="M60 70 Q80 75 96 68" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
            {/* Product in hand (Reusable item / Box with yellow ribbon) */}
            <rect x="92" y="55" width="26" height="22" rx="4" fill="#F59E0B" />
            <path d="M105 55 L105 77" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d="M92 66 L118 66" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>

          {/* Local Customer / Buyer Figure (Facing Seller) */}
          <g transform="translate(90, 260)">
            {/* Customer Head */}
            <circle cx="50" cy="35" r="16" fill="#FCD34D" />
            {/* Hair */}
            <path d="M35 30C35 18 65 18 65 30C58 22 42 22 35 30Z" fill="#334155" />
            {/* Smile */}
            <path d="M45 40Q50 44 55 40" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            {/* Body (Cream & Blue attire) */}
            <path d="M30 55 Q50 50 70 55 L75 145 L25 145 Z" fill="#0284C7" />
            {/* Bag on shoulder */}
            <path d="M38 55 Q30 95 35 115" stroke="#B45309" strokeWidth="4" fill="none" />
            <rect x="25" y="105" width="22" height="26" rx="4" fill="#D97706" />
            {/* Right Hand Reaching forward in Handshake / Deal completion */}
            <path d="M62 72 Q78 74 94 70" stroke="#FCD34D" strokeWidth="7" strokeLinecap="round" />
          </g>

          {/* Trust Sparkles / Handshake Sparkle between them */}
          <g transform="translate(200, 318)">
            <circle cx="15" cy="5" r="4" fill="#F59E0B" />
            <path d="M15 0 L15 10 M10 5 L20 5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Local Commuter Bicycle parked beside (symbolizing zero carbon local travel) */}
          <g transform="translate(15, 335)" opacity="0.85">
            {/* Wheels */}
            <circle cx="35" cy="65" r="26" stroke="#475569" strokeWidth="4" fill="none" />
            <circle cx="105" cy="65" r="26" stroke="#475569" strokeWidth="4" fill="none" />
            {/* Spokes subtle */}
            <circle cx="35" cy="65" r="2" fill="#475569" />
            <circle cx="105" cy="65" r="2" fill="#475569" />
            {/* Frame */}
            <path d="M35 65 L60 65 L85 38 L35 65" stroke="#16A34A" strokeWidth="4" strokeLinejoin="round" />
            <path d="M60 65 L68 32 L105 65" stroke="#16A34A" strokeWidth="4" strokeLinejoin="round" />
            {/* Handle & Seat */}
            <line x1="85" y1="38" x2="92" y2="25" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <line x1="84" y1="25" x2="100" y2="25" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <line x1="68" y1="32" x2="62" y2="28" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>

        {/* Floating Community Trust Badge 1 (Top Right) */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-emerald-200/90 shadow-md flex items-center gap-2 animate-bounce-subtle">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-charcoal-900 leading-tight">
              {lang === "bn" ? "১০০% নিরাপদ লেনদেন" : "100% Safe Deals"}
            </div>
            <div className="text-[10px] text-slate-500 font-medium">
              {lang === "bn" ? "সরাসরি পরখ করে ক্রয়" : "Verify before paying"}
            </div>
          </div>
        </div>

        {/* Floating Community Trust Badge 2 (Bottom Left) */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-amber-200 shadow-md flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
            <Handshake className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-[11px] font-bold text-charcoal-800">
            {lang === "bn" ? "স্থানীয় মানুষ • সরাসরি দেখা" : "Neighbors • Face to Face"}
          </div>
        </div>

        {/* Floating Location Pill (Top Left) */}
        <div className="hidden sm:flex absolute top-4 left-4 bg-emerald-950/90 text-white px-3 py-1 rounded-full text-[11px] font-semibold items-center gap-1.5 shadow-sm backdrop-blur-xs">
          <MapPin className="w-3 h-3 text-emerald-400" />
          <span>{lang === "bn" ? "কর্ণফুলীর তীরে বোয়ালখালী" : "Boalkhali, Chattogram"}</span>
        </div>
      </div>
    </div>
  );
}
````

## File: src/components/HeroSection.tsx
````typescript
"use client";

import React from "react";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { BOALKHALI_UNIONS } from "@/data/mockProducts";
import HeroTagline from "./HeroTagline";
import BridgeHeroScene from "./BridgeHeroScene";

interface HeroSectionProps {
  lang: "bn" | "en";
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedUnion: string;
  onSelectUnion: (unionId: string) => void;
  /** Not used here: sell and browse-all live in the header. Kept optional so callers need no change. */
  onPostClick?: () => void;
  onSearchSubmit: (e: React.FormEvent) => void;
}

// The id is used by the mobile bottom-nav "Search" tab to scroll to and focus the field.
export const HERO_SEARCH_INPUT_ID = "hero-search-input";

// Entrance transition: each block fades up in sequence. Pure CSS, so it also
// plays before JS loads, and it is switched off for reduced-motion users.
const HERO_CSS = `
.hero-rise{opacity:0;transform:translateY(18px);animation:hero-rise .75s cubic-bezier(.16,1,.3,1) forwards}
@keyframes hero-rise{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .hero-rise{animation:none;opacity:1;transform:none}
}`;

const rise = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` });

export default function HeroSection({
  lang,
  searchQuery,
  onSearchChange,
  selectedUnion,
  onSelectUnion,
  onSearchSubmit,
}: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-b from-[#F0FDF4] via-[#FBFBF9] to-[#F7FAF6] pt-28 sm:pt-36 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-emerald-950/10 overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />

      {/* Subtle organic background glow accents representing Boalkhali riverbank greenery */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-emerald-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-amber-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: headline -> description -> search -> action (Span 7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Location label (plain text, not interactive) */}
            <p
              className="hero-rise inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 mb-3"
              style={rise(0)}
            >
              <MapPin className="w-4 h-4 text-brand-700" aria-hidden="true" />
              <span>{lang === "bn" ? "বোয়ালখালী উপজেলা, চট্টগ্রাম" : "Boalkhali Upazila, Chattogram"}</span>
            </p>

            {/* Main Headline */}
            <h1
              className="hero-rise text-3xl sm:text-4xl md:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-[1.3] sm:leading-[1.25] mb-4"
              style={rise(80)}
            >
              {lang === "bn" ? (
                <>
                  আপনার প্রয়োজনের জিনিস খুঁজুন{" "}
                  <span className="text-brand-700">নিজের এলাকাতেই।</span>
                </>
              ) : (
                <>
                  Find what you need{" "}
                  <span className="text-brand-700">right in your own area.</span>
                </>
              )}
            </h1>

            {/* Supporting Description */}
            <p
              className="hero-rise text-base sm:text-lg text-charcoal-600 max-w-xl mb-6 sm:mb-8 leading-relaxed"
              style={rise(160)}
            >
              {lang === "bn"
                ? "কিনুন, বিক্রি করুন, বিনিময় করুন অথবা বিনামূল্যে দিন। বোয়ালখালীর মানুষের সঙ্গে সহজেই যুক্ত হোন।"
                : "Buy, sell, exchange or give away for free. Connect easily with the people of Boalkhali."}
            </p>

            {/* The ONE primary search on the site */}
            <div
              role="search"
              className="hero-rise w-full max-w-2xl bg-white p-2.5 rounded-2xl shadow-[0_8px_24px_-4px_rgba(17,66,50,0.12)] border border-slate-200/90 mb-5 transition-shadow duration-300 focus-within:shadow-[0_12px_32px_-4px_rgba(17,66,50,0.22)] focus-within:border-brand-500/60"
              style={rise(240)}
            >
              <form onSubmit={onSearchSubmit} className="flex flex-col sm:flex-row items-stretch gap-2">
                {/* Search Query Input */}
                <div className="relative flex-1 flex items-center">
                  <label htmlFor={HERO_SEARCH_INPUT_ID} className="sr-only">
                    {lang === "bn" ? "পণ্যের নাম লিখে খুঁজুন" : "Search for an item"}
                  </label>
                  <Search
                    className="w-5 h-5 text-slate-400 absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  {/* text-base (16px) stops iOS Safari from zooming/shifting the page on focus */}
                  <input
                    id={HERO_SEARCH_INPUT_ID}
                    name="q"
                    type="search"
                    inputMode="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={lang === "bn" ? "কী খুঁজছেন?" : "What are you looking for?"}
                    className="w-full pl-10 pr-3 py-3 bg-surface-muted rounded-xl text-base text-charcoal-800 placeholder-slate-500 appearance-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 border border-transparent focus:border-brand-500"
                  />
                </div>

                {/* Union Picker Dropdown */}
                <div className="relative sm:w-44 flex items-center">
                  <MapPin
                    className="w-4 h-4 text-brand-700 absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    value={selectedUnion}
                    onChange={(e) => onSelectUnion(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-surface-muted rounded-xl text-base sm:text-sm font-medium text-charcoal-700 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer text-ellipsis"
                    aria-label={lang === "bn" ? "এলাকা বেছে নিন" : "Choose area"}
                  >
                    {BOALKHALI_UNIONS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {lang === "bn" ? u.nameBn : u.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Search Action Button (Enter on the keyboard submits the same form) */}
                <button
                  type="submit"
                  className="group px-6 py-3 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-[0.98] text-white font-bold text-base sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  <span>{lang === "bn" ? "খুঁজুন" : "Search"}</span>
                  <ArrowRight
                    className="w-4 h-4 text-green-400 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            </div>

            {/* Original community tagline, kept as a quiet trust line */}
            <div className="hero-rise w-full max-w-2xl mt-1 flex justify-start" style={rise(320)}>
              <HeroTagline lang={lang} />
            </div>

            {/* Mobile-only Bridge Hero Scene (below the search so search is first on screen) */}
            <div className="hero-rise lg:hidden w-full mt-8" style={rise(400)}>
              <BridgeHeroScene />
            </div>
          </div>

          {/* Right Column: Animated Boalkhali Bridge Village Scene (Desktop) */}
          <div
            className="hero-rise hidden lg:flex lg:col-span-5 w-full justify-center items-center"
            style={rise(200)}
          >
            <BridgeHeroScene />
          </div>
        </div>
      </div>
    </section>
  );
}
````

## File: src/components/HeroTagline.tsx
````typescript
"use client";

import React from "react";
import { ShieldCheck, Sparkles } from "lucide-react";

interface HeroTaglineProps {
  lang: "bn" | "en";
}

export default function HeroTagline({ lang }: HeroTaglineProps) {
  if (lang === "en") {
    const enWordsPart1 = ["Boalkhali", "Upazila's", "Local", "Community", "Platform"];
    const enWordsPart2 = ["Without", "Middlemen"];

    return (
      <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl sm:rounded-full bg-white/90 backdrop-blur-md border border-emerald-200 shadow-sm animate-tagline-container mb-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-1 text-emerald-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs sm:text-sm md:text-base font-semibold text-charcoal-800">
          {enWordsPart1.map((word, idx) => (
            <span
              key={idx}
              className="animate-tagline-word"
              style={{ animationDelay: `${idx * 70}ms` }}
            >
              {word}
            </span>
          ))}

          <span
            className="text-slate-400 font-bold px-0.5 animate-tagline-word"
            style={{ animationDelay: `${enWordsPart1.length * 70}ms` }}
          >
            —
          </span>

          {enWordsPart2.map((word, idx) => (
            <span
              key={idx}
              className="animate-tagline-word"
              style={{ animationDelay: `${(enWordsPart1.length + 1 + idx) * 70}ms` }}
            >
              {word}
            </span>
          ))}

          <span
            className="animate-tagline-word inline-block"
            style={{ animationDelay: `${(enWordsPart1.length + 1 + enWordsPart2.length) * 70}ms` }}
          >
            <span className="animate-safe-highlight px-2.5 py-0.5 rounded-lg border border-amber-300 text-amber-950 font-bold ml-1 gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400 inline" />
              <span>Safe Trading</span>
            </span>
          </span>
        </div>
      </div>
    );
  }

  // Exact required Bengali words:
  // "বোয়ালখালী উপজেলার স্থানীয় কমিউনিটি প্ল্যাটফর্ম — মধ্যস্বত্বভোগী ছাড়া নিরাপদ লেনদেন"
  const part1Words = ["বোয়ালখালী", "উপজেলার", "স্থানীয়", "কমিউনিটি", "প্ল্যাটফর্ম"];
  const part2Words = ["মধ্যস্বত্বভোগী", "ছাড়া"];

  return (
    <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl sm:rounded-full bg-white/95 backdrop-blur-md border border-emerald-200/90 shadow-[0_4px_20px_-3px_rgba(17,66,50,0.08)] animate-tagline-container transition-all">
      {/* Community / Security Icon */}
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">
        <ShieldCheck className="w-4 h-4 text-emerald-700" />
      </span>

      {/* Word-by-word reveal container */}
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-1.5 sm:gap-x-2 gap-y-1 text-sm sm:text-base md:text-lg font-bold text-brand-950 tracking-normal leading-relaxed">
        {/* First Half: "বোয়ালখালী উপজেলার স্থানীয় কমিউনিটি প্ল্যাটফর্ম" */}
        {part1Words.map((word, idx) => (
          <span
            key={idx}
            className="animate-tagline-word"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            {word}
          </span>
        ))}

        {/* Dash separator: "—" */}
        <span
          className="text-slate-400 font-bold px-0.5 animate-tagline-word select-none"
          style={{ animationDelay: `${part1Words.length * 75}ms` }}
        >
          —
        </span>

        {/* Second Half: "মধ্যস্বত্বভোগী ছাড়া" */}
        {part2Words.map((word, idx) => (
          <span
            key={idx}
            className="animate-tagline-word text-charcoal-700 font-semibold"
            style={{ animationDelay: `${(part1Words.length + 1 + idx) * 75}ms` }}
          >
            {word}
          </span>
        ))}

        {/* Subtle Highlight on: "নিরাপদ লেনদেন" */}
        <span
          className="animate-tagline-word inline-block"
          style={{
            animationDelay: `${(part1Words.length + 1 + part2Words.length) * 75}ms`,
          }}
        >
          <span className="animate-safe-highlight px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg border border-amber-300 text-emerald-950 font-extrabold ml-1 gap-1.5 shadow-xs">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>নিরাপদ লেনদেন</span>
          </span>
        </span>
      </div>
    </div>
  );
}
````

## File: src/components/HowItWorks.tsx
````typescript
"use client";

import React from "react";
import { Search, PhoneCall, CheckCircle2, Handshake } from "lucide-react";

interface HowItWorksProps {
  lang: "bn" | "en";
}

export default function HowItWorks({ lang }: HowItWorksProps) {
  const steps = [
    {
      numBn: "১",
      numEn: "1",
      icon: Search,
      titleBn: "পণ্য খুঁজুন বা বিজ্ঞাপন দিন",
      titleEn: "Search or Post Free Ad",
      descBn: "আপনার প্রয়োজনীয় পণ্য সার্চ করুন অথবা অব্যবহৃত জিনিসের ছবি তুলে বিনামূল্যে বিজ্ঞাপন দিন।",
      descEn: "Browse local items or upload a photo of your unused goods in 60 seconds completely free.",
    },
    {
      numBn: "২",
      numEn: "2",
      icon: PhoneCall,
      titleBn: "বিক্রেতার সঙ্গে যোগাযোগ করুন",
      titleEn: "Contact Local Seller",
      descBn: "সরাসরি ফোনে বা হোয়াটসঅ্যাপে কথা বলে দাম, বিনিময় বা সংগ্রহের সময় চূড়ান্ত করুন।",
      descEn: "Connect directly by phone or WhatsApp to agree on pricing, exchange, or pickup schedule.",
    },
    {
      numBn: "৩",
      numEn: "3",
      icon: CheckCircle2,
      titleBn: "কাছেই দেখে সিদ্ধান্ত নিন",
      titleEn: "Inspect Item in Person",
      descBn: "বোয়ালখালীর যেকোনো পরিচিত বাজারে বা এলাকায় সরাসরি গিয়ে পণ্যটি ভালো করে পরখ করুন।",
      descEn: "Meet at a nearby local bazaar in Boalkhali and physically verify the condition before deciding.",
    },
    {
      numBn: "৪",
      numEn: "4",
      icon: Handshake,
      titleBn: "নিরাপদে লেনদেন সম্পন্ন করুন",
      titleEn: "Complete Handover Safely",
      descBn: "পণ্য পছন্দ হলে তবেই নগদ টাকা দিন, জিনিস বিনিময় করুন অথবা উপহার হিসেবে বুঝে নিন।",
      descEn: "Pay cash on hand, trade items, or collect free gift items with complete peace of mind.",
    },
  ];

  return (
    <section id="how-it-works" className="scroll-mt-20 py-12 sm:py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-bold text-brand-800 bg-brand-50 px-3 py-1 rounded-full uppercase tracking-wider">
            {lang === "bn" ? "সহজ প্রক্রিয়া" : "Simple Workflow"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight mt-3">
            {lang === "bn" ? "কীভাবে কাজ করে? — ৪টি সহজ ধাপ" : "How It Works — 4 Simple Steps"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {lang === "bn"
              ? "কোনো জটিল নিয়ম নেই। যে কেউ অনায়াসে এই প্ল্যাটফর্ম ব্যবহার করতে পারেন।"
              : "No complicated technical barriers. Designed for ordinary people in Boalkhali."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-surface-muted/60 p-6 rounded-2xl border border-slate-200 flex flex-col items-center text-center hover:bg-white hover:shadow-md transition-all group"
              >
                {/* Step Number Badge */}
                <div className="w-12 h-12 rounded-2xl bg-brand-950 text-white font-extrabold text-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
                  <span className="text-brand-400">{lang === "bn" ? step.numBn : step.numEn}</span>
                </div>

                <div className="w-10 h-10 rounded-full bg-emerald-100/80 text-emerald-800 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-brand-700" />
                </div>

                <h3 className="text-base font-bold text-charcoal-900 mb-2 leading-snug">
                  {lang === "bn" ? step.titleBn : step.titleEn}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === "bn" ? step.descBn : step.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
````

## File: src/components/Logo.tsx
````typescript
import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  lang?: "bn" | "en";
  variant?: "light" | "dark";
  className?: string;
}

export default function Logo({
  size = "md",
  showText = true,
  lang = "bn",
  variant = "light",
  className = "",
}: LogoProps) {
  // Dimension tokens
  const iconDimensions = {
    sm: { w: 32, h: 32, circle: 16 },
    md: { w: 42, h: 42, circle: 21 },
    lg: { w: 56, h: 56, circle: 28 },
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 group ${className}`}>
      {/* Modern SVG Emblem */}
      <div className="relative flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
        <svg
          width={iconDimensions.w}
          height={iconDimensions.h}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm"
        >
          {/* Outer Rounded Container with Deep Forest Green gradient */}
          <rect
            width="48"
            height="48"
            rx="14"
            fill="url(#forest-green-grad)"
          />

          {/* Subtle Inner Ring */}
          <rect
            x="1.5"
            y="1.5"
            width="45"
            height="45"
            rx="12.5"
            stroke="white"
            strokeOpacity="0.15"
            strokeWidth="1.5"
          />

          {/* Interlocking Community Loop / Circular Marketplace Flow */}
          {/* Top Left Leaf / Human Curve (Fresh Green) */}
          <path
            d="M14 24C14 18.4772 18.4772 14 24 14C27.5 14 30.5 15.8 32.2 18.5"
            stroke="#4ADE80"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Bottom Right Handshake / Trust Loop (Fresh Green) */}
          <path
            d="M34 24C34 29.5228 29.5228 34 24 34C20.5 34 17.5 32.2 15.8 29.5"
            stroke="#22C55E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Central Bengali Letter "ব" stylized with Warm Yellow/Gold Accent */}
          <path
            d="M20 31V19L29 25L20 31Z"
            fill="url(#warm-yellow-grad)"
          />

          {/* Small community node dots (Warm Yellow Accents) */}
          <circle cx="32" cy="18.5" r="2.8" fill="#FBBF24" />
          <circle cx="16" cy="29.5" r="2.8" fill="#F59E0B" />

          {/* Central Trust Star / Sparkle */}
          <circle cx="24" cy="24" r="1.8" fill="#FFFFFF" />

          {/* Definitions for Gradients */}
          <defs>
            <linearGradient
              id="forest-green-grad"
              x1="0"
              y1="0"
              x2="48"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#114232" />
              <stop offset="1" stopColor="#0B2B20" />
            </linearGradient>

            <linearGradient
              id="warm-yellow-grad"
              x1="18"
              y1="19"
              x2="29"
              y2="31"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FCD34D" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`text-lg sm:text-xl font-extrabold tracking-tight font-sans ${
                variant === "dark" ? "text-white" : "text-brand-950"
              }`}
            >
              {lang === "bn" ? "বোয়ালখালী" : "Boalkhali"}
            </span>
            <span
              className={`text-lg sm:text-xl font-extrabold tracking-tight font-sans flex items-center ${
                variant === "dark" ? "text-green-400" : "text-brand-600"
              }`}
            >
              {lang === "bn" ? "রিমার্কেট" : "ReMarket"}
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 ml-0.5"></span>
            </span>
          </div>

          <span
            className={`text-[11px] sm:text-xs font-medium tracking-wide mt-1 leading-none ${
              variant === "dark" ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {lang === "bn" ? "কিনুন • বিক্রি • বিনিময় • উপহার" : "Buy • Sell • Exchange • Reuse"}
          </span>
        </div>
      )}
    </div>
  );
}
````

## File: src/components/MobileBottomNav.tsx
````typescript
"use client";

import React from "react";
import { Home, Search, PlusCircle, Heart, User } from "lucide-react";

interface MobileBottomNavProps {
  lang: "bn" | "en";
  activeTab: "home" | "search" | "favorites" | "account";
  onTabChange: (tab: "home" | "search" | "favorites" | "account") => void;
  onPostClick: () => void;
  favoriteCount: number;
}

export default function MobileBottomNav({
  lang,
  activeTab,
  onTabChange,
  onPostClick,
  favoriteCount,
}: MobileBottomNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] px-2 py-1.5">
      <div className="grid grid-cols-5 items-center max-w-md mx-auto">
        {/* Home */}
        <button
          onClick={() => onTabChange("home")}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === "home" ? "text-brand-900 font-bold" : "text-slate-500 hover:text-slate-700"
          }`}
          aria-label="Home"
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">{lang === "bn" ? "হোম" : "Home"}</span>
        </button>

        {/* Search */}
        <button
          onClick={() => onTabChange("search")}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === "search" ? "text-brand-900 font-bold" : "text-slate-500 hover:text-slate-700"
          }`}
          aria-label="Search"
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">{lang === "bn" ? "খুঁজুন" : "Browse"}</span>
        </button>

        {/* Center Floating Action: Post Listing */}
        <div className="flex justify-center -mt-5">
          <button
            onClick={onPostClick}
            className="w-12 h-12 rounded-full bg-brand-950 hover:bg-brand-900 active:scale-95 text-white flex items-center justify-center shadow-lg border-2 border-white transition-all focus:ring-2 focus:ring-brand-500"
            aria-label="Post Item"
          >
            <PlusCircle className="w-7 h-7 text-green-400" />
          </button>
        </div>

        {/* Favorites */}
        <button
          onClick={() => onTabChange("favorites")}
          className={`flex flex-col items-center justify-center py-1 relative transition-colors ${
            activeTab === "favorites" ? "text-brand-900 font-bold" : "text-slate-500 hover:text-slate-700"
          }`}
          aria-label="Favorites"
        >
          <div className="relative">
            <Heart className="w-5 h-5 mb-0.5" />
            {favoriteCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-rose-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {favoriteCount}
              </span>
            )}
          </div>
          <span className="text-[10px] leading-tight">{lang === "bn" ? "পছন্দ" : "Saved"}</span>
        </button>

        {/* Account */}
        <button
          onClick={() => onTabChange("account")}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === "account" ? "text-brand-900 font-bold" : "text-slate-500 hover:text-slate-700"
          }`}
          aria-label="Account"
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">{lang === "bn" ? "প্রোফাইল" : "Account"}</span>
        </button>
      </div>
    </nav>
  );
}
````

## File: src/components/PostAdModal.tsx
````typescript
"use client";

import React, { useState } from "react";
import { X, Upload, CheckCircle2, MapPin, Tag, Phone } from "lucide-react";
import { BOALKHALI_UNIONS, CATEGORIES } from "@/data/mockProducts";

interface PostAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "bn" | "en";
}

export default function PostAdModal({ isOpen, onClose, lang }: PostAdModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [listingType, setListingType] = useState<"sell" | "exchange" | "free">("sell");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [price, setPrice] = useState("");
  const [union, setUnion] = useState("gomdandi-pourashava");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setTitle("");
    setPrice("");
    setAddress("");
    setPhone("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in zoom-in-95 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-charcoal-800 flex items-center justify-center transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-charcoal-900 mb-2">
              {lang === "bn" ? "বিজ্ঞাপন সফলভাবে তৈরি হয়েছে!" : "Listing Created Successfully!"}
            </h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto mb-6 leading-relaxed">
              {lang === "bn"
                ? "এটি একটি ডেমো প্রিভিউ। লাইভ প্ল্যাটফর্মে আপনার বিজ্ঞাপনটি সরাসরি বোয়ালখালীর মানুষের হোমপেজে প্রকাশিত হবে।"
                : "This is a demonstration preview. In production, your listing would instantly be visible to local residents."}
            </p>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-brand-950 text-white font-semibold text-sm hover:bg-brand-900 transition-colors shadow"
            >
              {lang === "bn" ? "ঠিক আছে" : "Close Window"}
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold text-brand-800 bg-brand-50 px-2.5 py-1 rounded-md uppercase">
                {lang === "bn" ? "বিনামূল্যে বিজ্ঞাপন দিন" : "Post Free Listing"}
              </span>
              <h3 className="text-xl font-extrabold text-charcoal-900 mt-2">
                {lang === "bn" ? "পণ্য বিক্রি, বিনিময় বা উপহার দিন" : "Sell, Exchange, or Give Away"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {lang === "bn"
                  ? "বোয়ালখালীর স্থানীয় প্রতিবেশীদের কাছে সহজেই আপনার পণ্য পৌঁছে দিন"
                  : "Reach neighbors across Boalkhali in a few simple steps"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1: Listing Type Selector */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                  {lang === "bn" ? "বিজ্ঞাপনের ধরন নির্বাচন করুন:" : "Select Listing Type:"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setListingType("sell")}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      listingType === "sell"
                        ? "bg-emerald-700 text-white border-emerald-700"
                        : "bg-surface-muted text-charcoal-700 border-slate-200 hover:bg-emerald-50"
                    }`}
                  >
                    {lang === "bn" ? "১. বিক্রি করব" : "1. For Sale"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setListingType("exchange")}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      listingType === "exchange"
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-surface-muted text-charcoal-700 border-slate-200 hover:bg-amber-50"
                    }`}
                  >
                    {lang === "bn" ? "২. বিনিময় করব" : "2. Exchange"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setListingType("free")}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      listingType === "free"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-surface-muted text-charcoal-700 border-slate-200 hover:bg-blue-50"
                    }`}
                  >
                    {lang === "bn" ? "৩. বিনামূল্যে উপহার" : "3. Free Gift"}
                  </button>
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1">
                  {lang === "bn" ? "পণ্যের নাম / শিরোনাম:" : "Item Name / Title:"}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "যেমন: বাইসাইকেল, পড়ার টেবিল, স্যামসাং মোবাইল..."
                      : "e.g., Bicycle, Study Table, Mobile..."
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1">
                  {lang === "bn" ? "ক্যাটাগরি:" : "Category:"}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {lang === "bn" ? cat.nameBn : cat.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price (if sell) or Exchange Details */}
              {listingType === "sell" && (
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1">
                    {lang === "bn" ? "কাঙ্ক্ষিত মূল্য (টাকা):" : "Expected Price (BDT):"}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-slate-500 font-bold">৳</span>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="যেমন: ১,৫০০"
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>
              )}

              {/* Location Selector (Boalkhali Union) */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-700" />
                  <span>{lang === "bn" ? "বোয়ালখালীর এলাকা / ইউনিয়ন:" : "Boalkhali Union / Area:"}</span>
                </label>
                <select
                  value={union}
                  onChange={(e) => setUnion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                >
                  {BOALKHALI_UNIONS.filter((u) => u.id !== "all").map((u) => (
                    <option key={u.id} value={u.id}>
                      {lang === "bn" ? u.nameBn : u.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Landmark or Exact Address */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1">
                  {lang === "bn" ? "পিকআপ স্থান / চত্বর / বাজার:" : "Meeting Landmark / Market:"}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "যেমন: শাকপুরা চৌমুহনী মোড় অথবা গোমদণ্ডী বাজার"
                      : "e.g., Shakpura Chowmuhani or Gomdandi Bazar"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-brand-700" />
                  <span>{lang === "bn" ? "মোবাইল নম্বর:" : "Mobile Number:"}</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="018XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Simulated Photo Uploader */}
              <div className="p-3.5 border-2 border-dashed border-slate-300 rounded-xl text-center hover:border-brand-500 transition-colors cursor-pointer bg-slate-50">
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <span className="text-xs text-slate-600 block font-medium">
                  {lang === "bn" ? "পণ্যের ছবি যুক্ত করুন (ঐচ্ছিক)" : "Upload Photo (Optional)"}
                </span>
                <span className="text-[10px] text-slate-400">JPG, PNG (সর্বোচ্চ ৫ মেগাবাইট)</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-98 text-white font-bold text-sm shadow transition-all"
                >
                  {lang === "bn" ? "বিজ্ঞাপন প্রকাশ করুন" : "Publish Free Listing"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
````

## File: src/data/mockProducts.ts
````typescript
export interface Product {
  id: string;
  title: string;
  titleEn: string;
  price: number | null; // null if free or exchange-only
  listingType: "sell" | "exchange" | "free";
  category: string;
  categoryEn: string;
  condition: "নতুন" | "খুব ভালো" | "ভালো" | "চলনসই";
  conditionEn: "Brand New" | "Like New" | "Good" | "Fair";
  location: string;
  locationEn: string;
  union: string;
  postedTime: string;
  postedTimeEn: string;
  imageUrl: string;
  sellerName: string;
  sellerPhone: string;
  exchangeDetails?: string;
  exchangeDetailsEn?: string;
  description: string;
  descriptionEn: string;
  verifiedLocal: boolean;
}

export const BOALKHALI_UNIONS = [
  { id: "all", nameBn: "সকল এলাকা (বোয়ালখালী)", nameEn: "All Areas (Boalkhali)" },
  { id: "gomdandi-pourashava", nameBn: "পৌরসভা (গোমদণ্ডী)", nameEn: "Gomdandi Municipality" },
  { id: "shakpura", nameBn: "শাকপুরা", nameEn: "Shakpura" },
  { id: "west-gomdandi", nameBn: "পশ্চিম গোমদণ্ডী", nameEn: "West Gomdandi" },
  { id: "kanungopara", nameBn: "কানুনগোপাড়া", nameEn: "Kanungopara" },
  { id: "popadia", nameBn: "পোপাদিয়া", nameEn: "Popadia" },
  { id: "sarowatali", nameBn: "সারোয়াতলী", nameEn: "Sarowatali" },
  { id: "sripur-kharandwip", nameBn: "শ্রীপুর-খরণদ্বীপ", nameEn: "Sripur-Kharandwip" },
  { id: "ahla-karaldenga", nameBn: "আহলা করলডেঙ্গা", nameEn: "Ahla Karaldenga" },
  { id: "charandwip", nameBn: "চরণদ্বীপ", nameEn: "Charandwip" },
  { id: "amuchia", nameBn: "আমূচিয়া", nameEn: "Amuchia" },
];

export const CATEGORIES = [
  {
    id: "mobiles",
    nameBn: "মোবাইল ও গ্যাজেট",
    nameEn: "Mobiles & Gadgets",
    iconName: "Smartphone",
    count: 28,
  },
  {
    id: "electronics",
    nameBn: "ইলেকট্রনিক্স",
    nameEn: "Electronics",
    iconName: "Tv",
    count: 34,
  },
  {
    id: "furniture",
    nameBn: "আসবাবপত্র",
    nameEn: "Furniture",
    iconName: "Armchair",
    count: 19,
  },
  {
    id: "fashion",
    nameBn: "পোশাক ও ফ্যাশন",
    nameEn: "Clothing & Fashion",
    iconName: "Shirt",
    count: 42,
  },
  {
    id: "books",
    nameBn: "বই ও শিক্ষা",
    nameEn: "Books & Education",
    iconName: "BookOpen",
    count: 53,
  },
  {
    id: "home",
    nameBn: "ঘর ও রান্নাঘর",
    nameEn: "Home & Kitchen",
    iconName: "Utensils",
    count: 22,
  },
  {
    id: "vehicles",
    nameBn: "যানবাহন ও সাইকেল",
    nameEn: "Vehicles & Cycles",
    iconName: "Bike",
    count: 16,
  },
  {
    id: "agriculture",
    nameBn: "কৃষি ও অন্যান্য",
    nameEn: "Agriculture & Misc",
    iconName: "Sprout",
    count: 31,
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "bk-101",
    title: "ফিনিক্স ২৬ ইঞ্চি গিয়ার বাইসাইকেল (খুব ভালো রানিং)",
    titleEn: "Phoenix 26-Inch Gear Bicycle (Smooth Running)",
    price: 3600,
    listingType: "sell",
    category: "যানবাহন ও সাইকেল",
    categoryEn: "Vehicles & Cycles",
    condition: "ভালো",
    conditionEn: "Good",
    location: "শাকপুরা চৌমুহনী বাজার, বোয়ালখালী",
    locationEn: "Shakpura Chowmuhani Bazar, Boalkhali",
    union: "shakpura",
    postedTime: "২ ঘণ্টা আগে",
    postedTimeEn: "2 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    sellerName: "মোঃ জামশেদ আলম",
    sellerPhone: "01819-XXXXXX",
    description: "সাইকেলটি ব্যক্তিগত ব্যবহারের জন্য কেনা হয়েছিল। কোনো সমস্যা নেই, টায়ার নতুন লাগানো। সরাসরি এসে চালিয়ে দেখে নিতে পারেন।",
    descriptionEn: "Bought for personal commute. Smooth riding condition, brand new tires. Feel free to test ride in person.",
    verifiedLocal: true,
  },
  {
    id: "bk-102",
    title: "এইচএসসি বিজ্ঞান বিভাগের পূর্ণাঙ্গ পাঠ্যবই ও লেকচার নোটস",
    titleEn: "Complete HSC Science Textbooks & Lecture Notes Set",
    price: null,
    listingType: "free",
    category: "বই ও শিক্ষা",
    categoryEn: "Books & Education",
    condition: "চলনসই",
    conditionEn: "Fair",
    location: "স্যার আশুতোষ সরকারি কলেজ রোড, কানুনগোপাড়া",
    locationEn: "Sir Ashutosh Govt College Road, Kanungopara",
    union: "kanungopara",
    postedTime: "৪ ঘণ্টা আগে",
    postedTimeEn: "4 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    sellerName: "তাসনিম আক্তার",
    sellerPhone: "01722-XXXXXX",
    description: "আমার এইচএসসি পরীক্ষা শেষ হয়েছে। যে কোনো শিক্ষার্থী ভাই-বোনের কাজে লাগলে সম্পূর্ণ বিনামূল্যে দিয়ে দেব।",
    descriptionEn: "Completed my HSC exams. Giving away these complete books free of charge to any student in need.",
    verifiedLocal: true,
  },
  {
    id: "bk-103",
    title: "সেগুন কাঠের পড়ার টেবিল ও আরামদায়ক চেয়ার",
    titleEn: "Teak Wood Study Desk with Matching Solid Chair",
    price: null,
    listingType: "exchange",
    category: "আসবাবপত্র",
    categoryEn: "Furniture",
    condition: "ভালো",
    conditionEn: "Good",
    location: "পশ্চিম গোমদণ্ডী (হাজী পাড়া), বোয়ালখালী",
    locationEn: "West Gomdandi (Haji Para), Boalkhali",
    union: "west-gomdandi",
    postedTime: "৫ ঘণ্টা আগে",
    postedTimeEn: "5 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
    sellerName: "রাশেদুল হাসান",
    sellerPhone: "01815-XXXXXX",
    exchangeDetails: "ভালো ব্র্যান্ডের সিলিং ফ্যান অথবা চার্জার ফ্যানের সাথে বিনিময় গ্রহণযোগ্য।",
    exchangeDetailsEn: "Willing to exchange for a good ceiling fan or rechargeable battery fan.",
    description: "খাঁটি সেগুন কাঠের মজবুত টেবিল। স্থান স্বল্পতার কারণে দিতে চাচ্ছি। ফ্যান বা দরকারি গৃহস্থালি পণ্যের সাথে বিনিময় করতে আগ্রহী।",
    descriptionEn: "Solid teak desk in sturdy shape. Selling due to room redecorating, prefer exchanging for household appliances.",
    verifiedLocal: true,
  },
  {
    id: "bk-104",
    title: "স্যামসাং গ্যালাক্সি A13 (৪ জিবি র‍্যাম / ৬৪ জিবি রম)",
    titleEn: "Samsung Galaxy A13 (4GB RAM / 64GB Storage)",
    price: 8500,
    listingType: "sell",
    category: "মোবাইল ও গ্যাজেট",
    categoryEn: "Mobiles & Gadgets",
    condition: "খুব ভালো",
    conditionEn: "Like New",
    location: "বোয়ালখালী পৌরসভা কার্যালয়ের নিকটে, গোমদণ্ডী",
    locationEn: "Near Municipality Office, Gomdandi",
    union: "gomdandi-pourashava",
    postedTime: "আজ সকাল ১০টা",
    postedTimeEn: "Today 10:00 AM",
    imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80",
    sellerName: "কবীর হোসেন",
    sellerPhone: "01912-XXXXXX",
    description: "অফিসিয়াল ফোন, অরিজিনাল ফাস্ট চার্জার এবং ক্যাশ মেমোসহ আছে। কোনো দাগ বা সমস্যা নেই। ব্যাটারি ব্যাকআপ অসাধারণ।",
    descriptionEn: "Official phone with authentic fast charger and purchase memo. Pristine condition with solid battery life.",
    verifiedLocal: true,
  },
  {
    id: "bk-105",
    title: "বাটারফ্লাই ঐতিহ্যবাহী হাতচালিত সেলাই মেশিন",
    titleEn: "Butterfly Traditional Hand-Crank Sewing Machine",
    price: 2900,
    listingType: "sell",
    category: "ঘর ও রান্নাঘর",
    categoryEn: "Home & Kitchen",
    condition: "ভালো",
    conditionEn: "Good",
    location: "শ্রীপুর বুড়ির দোকান মোড়, বোয়ালখালী",
    locationEn: "Sripur Burir Dokan Crossing, Boalkhali",
    union: "sripur-kharandwip",
    postedTime: "গতকাল",
    postedTimeEn: "Yesterday",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    sellerName: "রোকেয়া বেগম",
    sellerPhone: "01823-XXXXXX",
    description: "খুব মসৃণভাবে চলে। কাপড় সেলাই বা প্রশিক্ষণের জন্য একদম উপযোগী। কাঠের শক্ত ঢাকনা সাথে রয়েছে।",
    descriptionEn: "Smooth mechanical function. Great for home tailoring or learning. Comes with wooden protective case.",
    verifiedLocal: true,
  },
  {
    id: "bk-106",
    title: "ছোট বাচ্চাদের ট্রাইসাইকেল ও শিক্ষণীয় খেলনা বক্স",
    titleEn: "Kids Tricycle & Montessori Educational Toy Set",
    price: null,
    listingType: "free",
    category: "ঘর ও রান্নাঘর",
    categoryEn: "Home & Kitchen",
    condition: "চলনসই",
    conditionEn: "Fair",
    location: "পোপাদিয়া ইউনিয়ন পরিষদ সংলগ্ন, বোয়ালখালী",
    locationEn: "Adjacent to Popadia Union Parishad, Boalkhali",
    union: "popadia",
    postedTime: "গতকাল",
    postedTimeEn: "Yesterday",
    imageUrl: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    sellerName: "আরিফুর রহমান",
    sellerPhone: "01711-XXXXXX",
    description: "আমার সন্তান এখন বড় হয়ে গেছে, তাই কোনো পরিবারের ছোট শিশুর জন্য সম্পূর্ণ উপহার হিসেবে দিচ্ছি। এসে নিয়ে যাবেন।",
    descriptionEn: "My child has grown up, donating freely to any family with young kids. Please pick up locally.",
    verifiedLocal: true,
  },
  {
    id: "bk-107",
    title: "বিআরবি ৫৬ ইঞ্চি অরিজিনাল কপার সিলিং ফ্যান",
    titleEn: "BRB 56-Inch Genuine Copper Wind Ceiling Fan",
    price: 1550,
    listingType: "sell",
    category: "ইলেকট্রনিক্স",
    categoryEn: "Electronics",
    condition: "খুব ভালো",
    conditionEn: "Like New",
    location: "সারোয়াতলী বেঙ্গুরা স্টেশন সংলগ্ন",
    locationEn: "Near Bengura Station, Sarowatali",
    union: "sarowatali",
    postedTime: "১ দিন আগে",
    postedTimeEn: "1 day ago",
    imageUrl: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
    sellerName: "সাইফুল ইসলাম",
    sellerPhone: "01814-XXXXXX",
    description: "১০০% কপার কয়েল, কোনো শব্দ নেই, বাতাস চমৎকার। ঘরের সংস্কার কাজের কারণে বিক্রি করছি।",
    descriptionEn: "100% original copper winding, noiseless operation, strong airflow. Selling due to house renovation.",
    verifiedLocal: true,
  },
  {
    id: "bk-108",
    title: "দেশি জাতের কলম করা আম্রপালি ও লিচুর চারাগাছ (৫টি)",
    titleEn: "Grafted Local Amrapali Mango & Lychee Saplings (Set of 5)",
    price: null,
    listingType: "exchange",
    category: "কৃষি ও অন্যান্য",
    categoryEn: "Agriculture & Misc",
    condition: "নতুন",
    conditionEn: "Brand New",
    location: "আহলা করলডেঙ্গা পাহাড়ি এলাকা রোড",
    locationEn: "Ahla Karaldenga Hill Road Area",
    union: "ahla-karaldenga",
    postedTime: "২ দিন আগে",
    postedTimeEn: "2 days ago",
    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80",
    sellerName: "আবু তাহের মিয়া",
    sellerPhone: "01831-XXXXXX",
    exchangeDetails: "নারকেল চারা অথবা দেশি হাঁসের বাচ্চার সাথে বিনিময় করা যাবে।",
    exchangeDetailsEn: "Interested in exchanging for coconut saplings or indigenous ducklings.",
    description: "নিজের বাগানের কলম করা স্বাস্থ্যবান চারাগাছ। দ্রুত ফলনশীল। কৃষিপ্রেমী প্রতিবেশীদের সাথে বিনিময় করতে আগ্রহী।",
    descriptionEn: "Healthy, disease-resistant grafted saplings from home nursery. Looking to exchange with fellow gardening lovers.",
    verifiedLocal: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(currentId: string, union: string, category: string): Product[] {
  return MOCK_PRODUCTS.filter(
    (p) => p.id !== currentId && (p.union === union || p.category === category)
  ).slice(0, 4);
}
````

## File: src/data/mockUser.ts
````typescript
// Demo data for the dashboard. There is no login or backend yet, so this stands
// in for the signed-in user. Replace with real account data when it exists.

export const MOCK_USER = {
  nameBn: "রাফিয়া আক্তার",
  nameEn: "Rafia Akter",
  initialBn: "র",
  initialEn: "R",
  unionId: "shakpura",
  memberSinceBn: "জানুয়ারি ২০২৬",
  memberSinceEn: "January 2026",
};

export interface MyListing {
  productId: string; // points at an entry in MOCK_PRODUCTS so "view" opens a real page
  status: "active" | "sold";
  views: number;
  inquiries: number;
}

export const MY_LISTINGS: MyListing[] = [
  { productId: "bk-101", status: "active", views: 128, inquiries: 6 },
  { productId: "bk-103", status: "active", views: 76, inquiries: 3 },
  { productId: "bk-105", status: "active", views: 54, inquiries: 2 },
  { productId: "bk-107", status: "sold", views: 210, inquiries: 9 },
];
````

## File: src/lib/favorites.ts
````typescript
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
````

## File: src/lib/utils.ts
````typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Convert English numbers to Bengali numerals
export function toBengaliNumerals(n: number | string): string {
  if (n === undefined || n === null) return "";
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return n.toString().replace(/[0-9]/g, (digit) => bengaliDigits[parseInt(digit, 10)]);
}

// Format currency in Bengali: ৳ ১,২০০
export function formatBengaliPrice(price: number): string {
  const formattedNumber = new Intl.NumberFormat("en-IN").format(price);
  return `৳ ${toBengaliNumerals(formattedNumber)}`;
}
````

## File: DESIGN_BRIEF.md
````markdown
# BOALKHALI REMARKET — DESIGN BRIEF
**Product Name:** Boalkhali ReMarket (বোয়ালখালী রিমার্কেট)  
**Tagline:** Buy. Sell. Exchange. Reuse. (কিনুন • বিক্রি করুন • বিনিময় করুন • পুনর্ব্যবহার করুন)  
**Location Focus:** Boalkhali Upazila, Chattogram, Bangladesh  
**Platform Category:** Hyper-Local Community Marketplace & Reuse Platform  

---

## 1. Executive Summary & Purpose

Boalkhali ReMarket is a dedicated, hyper-local community marketplace built for the residents, businesses, and diaspora of Boalkhali Upazila in Chattogram, Bangladesh. The platform facilitates four core exchange models:
1. **Buy (ক্রয়):** Purchasing new, refurbished, or used local goods without middlemen.
2. **Sell (বিক্রয়):** Enabling local households and small businesses to monetize unused possessions.
3. **Exchange (বিনিময়):** Item-for-item swapping (barter economy) to minimize cash friction.
4. **Free Giveaway (বিনামূল্যে উপহার/দান):** Passing usable household goods, textbooks, or clothes to neighbors in need to reduce landfill waste.

Unlike generic national marketplaces (which suffer from fraudulent distance listings, prohibitive courier fees, and impersonal interactions), Boalkhali ReMarket is anchored on **geographic proximity, community trust, and conversational Bengali simplicity**.

---

## 2. Geographical & Cultural Context

### Boalkhali Upazila Overview
- **Districts & Unions:** Comprises Boalkhali Pourashava (Gomdandi) and rural/semi-urban unions including Shakpura, West Gomdandi, Popadia, Sripur-Kharandwip, Sarowatali, Ahla Karaldenga, Amuchia, and Charandwip.
- **Connectivity:** Separated from Chattogram city by the Karnaphuli River (connected via the historic Kalurghat Bridge and river boats). Many residents commute daily to the city, creating an active flow of goods between Chattogram metropolitan areas and Boalkhali villages.
- **Community Ties:** High social cohesion, strong family networks, local bazaar centers (e.g., Gomdandi Bazar, Kanungopara Bazar, Shakpura Chowmuhani, Kalurghat Bridge Point).

---

## 3. Target User Personas & Usability Archetypes

### Persona 1: Rafiqul Alam (The Rural Householder / Farmer)
- **Age:** 48  
- **Location:** Sarowatali Union, Boalkhali  
- **Device:** Entry-level 4G Android phone (2GB RAM, cracked screen protector)  
- **Digital Literacy:** Low-to-moderate. Uses Facebook Lite and IMO for family calls; struggles with complex multi-step forms, nested menus, and English technical terms.  
- **Goal:** Wants to sell an extra hand-pump/water motor and find used study books for his high school daughter.  
- **UX Requirement:** Simple Bengali terminology, large touch targets, single-tap WhatsApp/phone call button, clear Union-level location labels.

### Persona 2: Tasnim Akter (The Student & Youth Reseller)
- **Age:** 21  
- **Location:** Kanungopara, Sir Ashutosh College area  
- **Device:** Mid-range smartphone with 4G  
- **Digital Literacy:** High. Familiar with social media marketplaces.  
- **Goal:** Wants to exchange her previous semester textbooks and college notes for a calculator, or trade an older smartphone.  
- **UX Requirement:** Fast filter by listing type ("বিনিময়"), quick photo browsing, and instant WhatsApp chat initiation.

### Persona 3: Master Abul Kashem (The Retired Teacher / Community Donor)
- **Age:** 64  
- **Location:** Shakpura, Boalkhali  
- **Device:** Shares a tablet or smartphone with his son  
- **Digital Literacy:** Low. Reads large Bengali text comfortably, distrusts online payment gateways.  
- **Goal:** Wants to give away extra wooden bookshelves, chairs, and winter clothing to local families for free ("বিনামূল্যে দিন").  
- **UX Requirement:** Prominent "বিনামূল্যে" badge, unambiguous pickup spot, high contrast typography, zero hidden fees or login barriers to browse.

### Persona 4: Parveen Sultana (The Local Home-Baker & Artisan)
- **Age:** 34  
- **Location:** Gomdandi Pourashava  
- **Device:** Android smartphone  
- **Digital Literacy:** Moderate. Manages sales via phone calls and village networking.  
- **Goal:** Wants to advertise handcrafted household utilities, kitchen utensils, and seasonal goods to neighbors.  
- **UX Requirement:** Reliable photo display, transparent location tags, frictionless listing posting without requiring credit cards or complex merchant setups.

---

## 4. User Needs, Constraints & Pain Points

| Constraint / Pain Point | Design & Architectural Solution |
| :--- | :--- |
| **Low-End Hardware** (Sub-$100 Android devices with 2GB-3GB RAM) | Lightweight client bundle, zero heavy UI animation libraries, no canvas/WebGL effects, hardware-accelerated CSS transitions only. |
| **Volatile Mobile Internet** (Intermittent 3G/4G in rural unions) | Optimized responsive images (`WebP`/`AVIF`), skeleton loading states, low initial page weight (< 100 KB gzipped critical assets). |
| **Language Barriers** (Difficulty understanding English ecommerce lingo like "SKU", "Checkout", "Inventory", "Filters") | **Bengali-First Interface**: 100% natural, colloquial Bengali copy ("পণ্য বিক্রি করুন", "দাম", "অবস্থা", "পিকআপ এলাকা"). English available as clean secondary toggle. |
| **Fear of Scams & Distance Shipping** | Hyper-local pickup focus: Every listing displays the exact union/village pickup spot (e.g., "শাকপুরা চৌমুহনী, বোয়ালখালী"). Promotes safe local face-to-face inspection before payment. |
| **Small Screens & Variable Touch Precision** | Minimum 48px × 48px touch targets, comfortable 16px base font size, generous tap margins, sticky mobile navigation for one-thumb reachability. |

---

## 5. Core UX Principles

1. **Simple for Everyone, Beautiful by Design:**  
   Clean aesthetics and visual delight must serve clarity. We avoid decorative clutter, luxury editorial gimmicks, and complex carousels. Simplicity is our highest craft.
2. **Community Trust First:**  
   Transparency is non-negotiable. Every item clearly shows its **price** (or "বিনামূল্যে"), **condition**, **actual pickup location**, and **seller verification/contact option**.
3. **Conversational, Respectful Bengali:**  
   Copy sounds like a helpful neighbor at a local Boalkhali bazaar. We use friendly, polite, and accessible Bengali phrases.
4. **Frictionless Discovery:**  
   Visitors can immediately search, filter, and view full product details without forced login or intrusive popups.
5. **Dignity in Giving & Exchanging:**  
   "বিনিময়" (Barter/Exchange) and "বিনামূল্যে" (Free giveaway) are treated as first-class citizens alongside cash sales, promoting eco-friendly circular reuse and community warmth.
````

## File: DESIGN_SYSTEM.md
````markdown
# BOALKHALI REMARKET — DESIGN SYSTEM & VISUAL IDENTITY SPECIFICATION

---

## 1. Brand Identity & Color Philosophy

The color palette is grounded in the natural landscape of Boalkhali: the lush greenery of the Karnaphuli riverbanks, rich agricultural fields, and the earthy warmth of local community bazaars. Every hue serves a defined communicative role.

```
+-------------------------------------------------------------------------+
|                         COLOR SYSTEM OVERVIEW                           |
|                                                                         |
|  [ Primary Forest Green ]       [ Leaf Green (Action) ]  [ Warm White ] |
|  #114232 (Brand & Headings)     #16A34A (Buttons & Badges)  #FBFBF9     |
|                                                                         |
|  [ Charcoal Black (Body) ]     [ Warm Slate (Borders) ]  [ Accent Gold] |
|  #1E293B (Readable Content)     #E2E8F0 (Subtle dividers) #D97706 (Exch)|
+-------------------------------------------------------------------------+
```

### A. Primary Brand Palette
- **Deep Forest Green (`#114232` / Tailwind `emerald-950` adjusted):**
  - *Usage:* Primary brand logo, header accents, high-priority headings, footer background.
  - *Psychology:* Represents stability, trustworthiness, nature, local rootedness.
  - *Accessibility:* Contrast ratio with pure white = **12.4:1** (Exceeds WCAG AAA).
- **Fresh Leaf Green (`#16A34A` / Tailwind `green-600`):**
  - *Usage:* Primary Call-to-Action buttons ("পণ্য বিক্রি করুন", "খুঁজুন"), active state toggles, success indicators.
  - *Psychology:* Actionable, encouraging, friendly, positive momentum.
  - *Accessibility:* Contrast ratio on dark forest green or pure white meets WCAG AA standards.

### B. Canvas & Surface Palette
- **Warm White Background (`#FBFBF9` / Tailwind `stone-50` customized):**
  - *Usage:* Main application canvas. Softer on the eyes than harsh sterile blue-white `#FFFFFF`, particularly under direct sunlight on budget phone screens.
- **Pure White Cards (`#FFFFFF`):**
  - *Usage:* Product cards, search containers, dialog surfaces.
- **Muted Surface Gray (`#F3F4F1` / Tailwind `stone-100`):**
  - *Usage:* Input backgrounds, category card pills, subtle chip backgrounds.

### C. Typography & Neutral Palette
- **Primary Text — Dark Charcoal (`#1E293B` / Tailwind `slate-800`):**
  - *Usage:* All body copy, titles, product labels. Superior readability and softer than stark `#000000`.
- **Secondary Text — Slate Charcoal (`#475569` / Tailwind `slate-600`):**
  - *Usage:* Subtitles, timestamps, location labels, secondary metadata.
- **Border & Separator Tone (`#E2E8F0` / Tailwind `slate-200`):**
  - *Usage:* Crisp 1px card borders, dividing rules, input outlines.

### D. Semantic Listing Badges & State Colors
Each listing type has a persistent, unmistakable visual badge to avoid confusing buyers:
1. **বিক্রি (For Sale):**
   - Background: `#ECFDF5` (`emerald-50`), Text: `#065F46` (`emerald-800`), Border: `#A7F3D0` (`emerald-200`).
2. **বিনিময় (Exchange / Barter):**
   - Background: `#FFFBEB` (`amber-50`), Text: `#92400E` (`amber-800`), Border: `#FDE68A` (`amber-200`).
3. **বিনামূল্যে (Free Giveaway):**
   - Background: `#EFF6FF` (`blue-50`), Text: `#1E40AF` (`blue-800`), Border: `#BFDBFE` (`blue-200`).
4. **অবস্থা (Condition Tags):**
   - *নতুন (New):* Vibrant teal tag.
   - *ভালো (Good):* Slate tag.
   - *চলনসই (Fair / Usable):* Warm stone tag.

---

## 2. Typography System

### Font Families
- **Primary Bengali Font:** `Hind Siliguri` (Google Fonts) with secondary fallback to `Noto Sans Bengali`.
  - *Why Hind Siliguri:* Open counters, clear matra/vowel markers, robust horizontal balancing, exceptional legibility at small sizes on low-PPI mobile screens.
- **Primary English & Numeral Font:** `Inter` (or system `sans-serif`) paired cleanly with Hind Siliguri.
- **Bengali Numerals:** Supported directly (e.g., ৳৫০০, ৳১,২০০, বিনামূল্যে).

```css
font-family: 'Hind Siliguri', 'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Typographic Scale & Hierarchy
Bengali script requires **10–15% more vertical line-height** than Latin scripts to ensure vowel diacritics (হ্রস্ব-ই কার, দীর্ঘ-উ কার, র-ফলা, ইত্যাদি) are never clipped or crowded.

| Token | Size | Line Height | Weight | Typical Application |
| :--- | :--- | :--- | :--- | :--- |
| `display-1` | 32px (2.0rem) | 1.35 | Bold (700) | Homepage Hero Headline |
| `display-2` | 24px (1.5rem) | 1.4 | SemiBold (600) | Section Titles, Major Modals |
| `heading-3` | 20px (1.25rem) | 1.45 | SemiBold (600) | Card Titles, Category Headers |
| `body-large`| 18px (1.125rem)| 1.6 | Medium (500) | Prominent Prices, Hero Subheadings |
| `body-base` | 16px (1.0rem) | 1.6 | Regular (400) / Medium (500) | Default Body Text, Form Inputs, Card Content |
| `body-small`| 14px (0.875rem)| 1.5 | Regular (400) / Medium (500) | Location tags, timestamps, secondary badges |
| `caption`   | 13px (0.8125rem)| 1.4 | Medium (500) | Footnotes, helper captions (strict minimum) |

*Strict Rule:* **Never use font sizes below 13px anywhere in the interface.**

---

## 3. Spacing, Elevation & Corner Radii

### Spatial Scale (8-Point Grid)
- `space-1` (4px): Micro spacing (icon-to-text gaps)
- `space-2` (8px): Compact element padding, tag gaps
- `space-3` (12px): Standard form element vertical padding
- `space-4` (16px): Card internal padding on mobile, standard grid gap
- `space-6` (24px): Card internal padding on desktop, section item separation
- `space-8` (32px): Desktop grid gutters
- `space-12` (48px): Section vertical spacing (mobile)
- `space-16` (64px): Section vertical spacing (desktop)

### Corner Radii
- `rounded-sm` (6px): Small badges and tags.
- `rounded-md` (10px): Form inputs, standard buttons.
- `rounded-lg` (14px): Product cards, category cards.
- `rounded-xl` (20px): Hero search card, modal dialogs.
- `rounded-full`: Pill buttons, avatar chips, floating action buttons.

### Elevation & Shadows
We avoid heavy, dark, dramatic drop-shadows. Instead, we use soft ambient elevation paired with a subtle slate border for tactile clarity:
- **Card Default:** `border border-slate-200/80 shadow-[0_2px_4px_rgba(0,0,0,0.04)]`
- **Card Hover / Focused:** `border-emerald-600/40 shadow-[0_8px_16px_rgba(17,66,50,0.08)] -translate-y-0.5 transition-all`
- **Search Hero Floating Bar:** `shadow-[0_10px_25px_-5px_rgba(17,66,50,0.12)] border border-slate-200`

---

## 4. Reusable Component Specifications

### A. Buttons
All buttons strictly honor the **minimum 48px touch target height** on mobile devices.

1. **Primary Button (`.btn-primary`):**
   - Background: `#114232` (Forest Green) with hover `#165A44`, text: `#FFFFFF`.
   - Use: Main conversion actions ("পণ্য বিক্রি করুন", "অনুসন্ধান করুন").
   - State: Prominent focus ring (`ring-2 ring-emerald-500 ring-offset-2`).
2. **Secondary Action Button (`.btn-action`):**
   - Background: `#16A34A` (Fresh Green) with hover `#15803D`, text: `#FFFFFF`.
   - Use: Contact seller ("সরাসরি কল করুন", "মেসেজ পাঠান").
3. **Outline / Neutral Button (`.btn-outline`):**
   - Background: `#FFFFFF`, border: `1.5px solid #CBD5E1`, text: `#1E293B`, hover: `#F8FAFC`.
   - Use: Filters, secondary navigation, view details.
4. **Ghost / Text Button (`.btn-ghost`):**
   - Transparent background, padding: `8px 12px`, text: `#114232`, hover: `#F0FDF4`.
   - Use: "সবগুলো দেখুন", language toggle, back navigation.

### B. Product Card Component (`ProductCard`)
Designed for instantaneous scanning by users of varying literacy:

```
+------------------------------------------+
| [ Image (4:3 aspect ratio)             ] |
|   [Badge: বিক্রি / বিনিময় / বিনামূল্যে]  |
|   [Heart / Bookmark button]              |
+------------------------------------------+
| ৳ ১,২০০ (or "বিনিময়" / "বিনামূল্যে")     |
| স্যামসাং গ্যালাক্সি A12 (৬৪ জিবি)       |
|                                          |
| [অবস্থা: খুব ভালো]                       |
| [Pin Icon] শাকপুরা চৌমুহনী, বোয়ালখালী     |
| [Clock Icon] ২ ঘণ্টা আগে                  |
+------------------------------------------+
```

Key Product Card Rules:
- **Image:** 4:3 aspect ratio, `object-cover`, with subtle placeholder when loading.
- **Price Hierarchy:** Price is displayed first or in large, bold green/charcoal typography. Free items feature a distinctive soft blue badge reading **"বিনামূল্যে (উপহার)"**.
- **Location Integrity:** The Union / village name is always rendered with a visible location pin icon (`MapPin`) to reinforce geographic proximity.
- **Listing Type Chip:** Anchored at the top-left of the image for zero visual confusion.

### C. Category Pill / Card (`CategoryCard`)
- Square or rounded-pill aspect on mobile for comfortable horizontal scrolling or 4-column grid.
- Features a high-contrast, universally recognizable vector icon (smartphone, sofa, book, shirt, wrench, bicycle).
- Bold Bengali text directly underneath the icon.

### D. Search & Filter Bar
- Large input field with clear search icon (`Search`).
- Text prompt: `"কী খুঁজছেন? (যেমন: মোবাইল, বাইসাইকেল, খাট...)"`.
- Integrated Union/Location picker dropdown (`"বোয়ালখালীর সকল এলাকা"`).
- Large tactile submit button (`"পণ্য খুঁজুন"`).

---

## 5. Micro-interactions & Tactile Feedback

- **No Hover-Only Triggers:** All functionality is accessible via standard click or tap.
- **Tactile Active Press:** On touch or click, buttons provide subtle scale feedback (`active:scale-[0.98] transition-transform`).
- **Focus Rings:** High-contrast 2px emerald focus outlines on all interactive elements for keyboard and accessibility navigation.
- **Reduced Motion:** Fully complies with `prefers-reduced-motion: reduce` by disabling transitions and animations.
````

## File: HOMEPAGE_DESIGN.md
````markdown
# BOALKHALI REMARKET — HOMEPAGE DESIGN SPECIFICATION

---

## 1. Homepage Structure & Sectional Blueprint

The homepage is designed as an inviting, hyper-local community portal. It immediately answers three questions for any Boalkhali resident within 5 seconds:
1. *What is this platform?* (A local place to buy, sell, exchange, and donate goods).
2. *Is it in my area?* (Yes, exclusively tailored to Boalkhali Upazila and its unions).
3. *How do I use it?* (Instant search or post in conversational Bengali).

```
+-------------------------------------------------------------------------------+
| SECTION 1: HEADER & TOP NAVIGATION                                           |
| Logo (বোয়ালখালী রিমার্কেট) | Union Selector | Search | ভাষা | + পণ্য বিক্রি করুন  |
+-------------------------------------------------------------------------------+
| SECTION 2: HERO BANNER & SEARCH ZONE                                          |
| "আপনার প্রয়োজনের জিনিস খুঁজুন নিজের এলাকাতেই।"                                 |
| [ কী খুঁজছেন? ]  [ সকল ইউনিয়ন v ]  [ পণ্য খুঁজুন ]                            |
| Quick trust badges: ১০০% স্থানীয় • শূন্য ফি • সরাসরি যোগাযোগ                 |
+-------------------------------------------------------------------------------+
| SECTION 3: CATEGORY DISCOVERY (ক্যাটাগরি)                                     |
| [মোবাইল] [ইলেকট্রনিক্স] [আসবাবপত্র] [পোশাক] [বই ও শিক্ষা] [ঘর ও রান্নাঘর] etc. |
+-------------------------------------------------------------------------------+
| SECTION 4: FEATURED LOCAL LISTINGS (জনপ্রিয় ও নতুন পণ্য)                      |
| Filter Pills: [সব পণ্য] [বিক্রি] [বিনিময়] [বিনামূল্যে]                        |
| Responsive Grid of Product Cards (Photo, Price, Condition, Location)          |
+-------------------------------------------------------------------------------+
| SECTION 5: HOW IT WORKS (কীভাবে কাজ করে? - ৪টি সহজ ধাপ)                       |
| 1. পণ্য খুঁজুন -> 2. যোগাযোগ করুন -> 3. দেখে সিদ্ধান্ত নিন -> 4. লেনদেন করুন  |
+-------------------------------------------------------------------------------+
| SECTION 6: COMMUNITY MANIFESTO (পুনর্ব্যবহার ও সামাজিক উদ্যোগ)                 |
| "আপনার অপ্রয়োজনীয় জিনিস অন্য কারও প্রয়োজন মেটাতে পারে।"                       |
+-------------------------------------------------------------------------------+
| SECTION 7: PROMINENT CALL TO ACTION (CTA)                                     |
| "আজই শুরু করুন — আপনার পণ্যের বিজ্ঞাপন দিন সম্পূর্ণ বিনামূল্যে"                |
+-------------------------------------------------------------------------------+
| SECTION 8: COMPREHENSIVE FOOTER                                               |
| Boalkhali coverage map, safety guide, local contact, legal links              |
+-------------------------------------------------------------------------------+
```

---

## 2. Detailed Section-by-Section Specifications

### Section 1: Header & Top Navigation
- **Branding:**
  - Logo icon: Leaf-shaped circular emblem intertwined with an exchange arrow and heart.
  - Text: **বোয়ালখালী রিমার্কেট** (with sub-label `কমিউনিটি মার্কেটপ্লেস`).
- **Location Quick-Selector:**
  - Displays currently selected union: `"সকল ইউনিয়ন (বোয়ালখালী)"`.
- **Language Switcher:**
  - Clean pill button: `বাংলা` (active) / `English`.
- **User Actions:**
  - `লগইন / রেজিস্টার` (Ghost button).
  - Primary Action Button: **`+ পণ্য বিক্রি করুন`** (Solid emerald green button with plus icon).

### Section 2: Hero Banner & Search Zone
- **Visual Style:** Warm natural gradient from soft mint green (`#F0FDF4`) to warm white (`#FBFBF9`). Clean and uncluttered; no distracting heavy background images.
- **Main Headline (H1):**
  > **আপনার প্রয়োজনের জিনিস খুঁজুন নিজের এলাকাতেই।**
- **Supporting Description:**
  > কিনুন, বিক্রি করুন, বিনিময় করুন অথবা বিনামূল্যে দিন। বোয়ালখালীর মানুষের সঙ্গে নিরাপদে যুক্ত হোন।
- **Hero Search Box (Floating High-Contrast Container):**
  - **Input 1 (Search Query):** Search icon + text field with placeholder: `"কী খুঁজছেন? (যেমন: মোবাইল, বাইসাইকেল, খাট, বই...)"`.
  - **Input 2 (Union Filter):** Map pin icon + dropdown listing Boalkhali unions:
    - *সকল বোয়ালখালী*
    - *পৌরসভা (গোমদণ্ডী)*
    - *শাকপুরা*
    - *পশ্চিম গোমদণ্ডী*
    - *কানুনগোপাড়া / পোপাদিয়া*
    - *শ্রীপুর-খরণদ্বীপ*
    - *সারোয়াতলী*
    - *আহলা করলডেঙ্গা*
    - *চরণদ্বীপ*
    - *আমূচিয়া*
  - **Action Button:** **`পণ্য খুঁজুন`** (Large tactile green button).
- **Trust Chips:**
  - ✓ *কোনো মধ্যস্বত্বভোগী নেই*
  - ✓ *সরাসরি দেখা করে লেনদেন*
  - ✓ *বিনিময় ও বিনামূল্যে দেওয়ার সুবিধা*

### Section 3: Category Discovery (ক্যাটাগরি ব্রাউজ করুন)
- **Section Heading:** **জনপ্রিয় ক্যাটাগরি**
- **Subheading:** আপনার প্রয়োজনীয় পণ্য সহজে খুঁজে নিতে ক্যাটাগরি বেছে নিন
- **Categories (8 Core Visual Cards):**
  1. **মোবাইল ও গ্যাজেট** (Smartphones, chargers, accessories)
  2. **ইলেকট্রনিক্স** (Fans, TVs, lights, refrigerators)
  3. **আসবাবপত্র** (Chairs, beds, tables, wardrobes)
  4. **পোশাক ও ফ্যাশন** (Traditional clothing, kids wear, shoes)
  5. **বই ও শিক্ষা উপকরণ** (School/College textbooks, stationery)
  6. **ঘর ও রান্নাঘর** (Cookware, utensils, home essentials)
  7. **যানবাহন ও সাইকেল** (Bicycles, motorbikes, auto parts)
  8. **কৃষি ও অন্যান্য** (Seeds, plants, tools, misc items)
- **Visual Design:** Square/rounded-card container, soft hover lift, high-contrast monochrome/duotone icon, bold Bengali label.

### Section 4: Featured Marketplace Listings (তাজা ও জনপ্রিয় পণ্য)
- **Section Header:**
  - Left: **সাম্প্রতিক বিজ্ঞাপনসমূহ** (with sub-label: *বোয়ালখালীর বিভিন্ন এলাকা থেকে পোস্ট করা পণ্য*).
  - Right: **ফিল্টার ট্যাব (Filter Tabs):**
    - `সব পণ্য` (All)
    - `বিক্রি` (For Sale)
    - `বিনিময়` (Exchange)
    - `বিনামূল্যে উপহার` (Free Giveaways)
- **Grid Layout:**
  - Mobile: 1 or 2 columns (comfortable 160px+ card width).
  - Tablet: 3 columns.
  - Desktop: 4 columns.
- **Product Card Content (Demonstration Data Anchored in Boalkhali):**
  1. *Hero Bicycle (Phoenix 26")* — ৳ ৩,৫০০ — বিক্রি — অবস্থা: ভালো — **শাকপুরা চৌমুহনী**
  2. *HSC বিজ্ঞান বিভাগের বই সমগ্র* — **বিনামূল্যে (উপহার)** — অবস্থা: চলনসই — **কানুনগোপাড়া, বোয়ালখালী**
  3. *স্যামসাং ৩২ ইঞ্চি স্মার্ট এলইডি টিভি* — ৳ ১২,০০০ — বিক্রি — অবস্থা: প্রায় নতুন — **গোমদণ্ডী পৌরসভা**
  4. *কাঠের পড়ার টেবিল ও চেয়ার* — **বিনিময় (সিলিং ফ্যানের সাথে)** — অবস্থা: ভালো — **পশ্চিম গোমদণ্ডী**
  5. *সিলিং ফ্যান (BRB 56")* — ৳ ১,৪০০ — বিক্রি — অবস্থা: ভালো — **সারোয়াতলী ইউনিয়ন**
  6. *বাচ্চাদের সাইকেল ও খেলনা সেট* — **বিনামূল্যে (উপহার)** — অবস্থা: চলনসই — **পোপাদিয়া**
  7. *রিয়ালমি C25 মোবাইল ফোন (৪/৬৪ জিবি)* — ৳ ৬,৫০০ — বিক্রি — অবস্থা: ভালো — **শ্রীপুর-খরণদ্বীপ**
  8. *সেলাই মেশিন (বাটারফ্লাই ম্যানুয়াল)* — ৳ ৩,২০০ — বিক্রি — অবস্থা: ভালো — **আহলা করলডেঙ্গা**
- **Action at Bottom:** **`আরও পণ্য দেখুন (সকল বিজ্ঞাপন)`** (Large outline button).

### Section 5: How It Works (কীভাবে কাজ করে? — ৪টি সহজ ধাপ)
Clear, numbered visual cards explaining the zero-risk local community workflow:
1. **১. পণ্য খুঁজুন বা বিজ্ঞাপন দিন:**  
   আপনার পছন্দের জিনিস সার্চ করুন অথবা আপনার অব্যবহৃত পণ্যের ছবি তুলে বিনামূল্যে বিজ্ঞাপন দিন।
2. **২. সরাসরি যোগাযোগ করুন:**  
   ফোনে বা মেসেজে বিক্রেতার সঙ্গে কথা বলুন এবং দরদাম বা বিনিময়ের প্রস্তাব নিশ্চিত করুন।
3. **৩. কাছেই দেখে সিদ্ধান্ত নিন:**  
   বোয়ালখালীর যেকোনো পরিচিত স্থানে সরাসরি দেখা করে পণ্যটি ভালোভাবে পরখ করুন।
4. **৪. নিরাপদে লেনদেন সম্পন্ন করুন:**  
   পণ্য দেখে পছন্দ হলে তবেই নগদ টাকা দিন, বিনিময় করুন বা উপহার হিসেবে সংগ্রহ করুন।

### Section 6: Community Purpose & Reuse Manifesto
- **Headline:** **আপনার অপ্রয়োজনীয় জিনিস অন্য কারও প্রয়োজন মেটাতে পারে।**
- **Body:**  
  ঘরে পড়ে থাকা যে জিনিসটি আপনি ব্যবহার করছেন না, তা হয়তো আপনারই প্রতিবেশীর খুব দরকার। বোয়ালখালী রিমার্কেটের মাধ্যমে পণ্য বিনিময় বা উপহার দিয়ে অপচয় কমান, পরিবেশ রক্ষা করুন এবং প্রতিবেশীদের সাথে পারস্পরিক সুসম্পর্ক গড়ে তুলুন।
- **Community Highlights:**
  - 🌿 *পরিবেশবান্ধব পুনঃব্যবহার* (Less plastic & e-waste in Boalkhali)
  - 🤝 *প্রতিবেশীর পাশে দাঁড়ানো* (Direct support for students and low-income families)
  - 💰 *আর্থিক সাশ্রয়* (No expensive courier fees or middlemen commissions)

### Section 7: Final Conversion Call to Action (CTA)
- **Background:** Deep Forest Green (`#114232`) with subtle leaf patterns.
- **Headline:** **আজই আপনার পণ্য বিক্রি বা উপহার দিন!**
- **Subtext:** ছবি তুলুন, বিবরণ লিখুন আর বোয়ালখালীর হাজারো মানুষের কাছে পৌঁছে দিন। বিজ্ঞাপন দেওয়া একদম ফ্রি।
- **Action Button:** **`পণ্য বিক্রি করুন (বিজ্ঞাপন দিন)`** (Large fresh green button with arrow icon).

### Section 8: Comprehensive Local Footer
- **Brand & Mission:** সংক্ষিপ্ত পরিচয় ও বোয়ালখালী কেন্দ্রিক সামাজিক অঙ্গীকার।
- **Boalkhali Unions Coverage List:** শাকপুরা, গোমদণ্ডী, কানুনগোপাড়া, পোপাদিয়া, খরণদ্বীপ, সারোয়াতলী, করলডেঙ্গা ইত্যাদি।
- **Safety Tips (নিরাপদ লেনদেন টিপস):** "সবসময় জনবহুল জায়গায় দেখা করুন", "পণ্য দেখার আগে কখনোই অগ্রিম টাকা পাঠাবেন না"।
- **Quick Links:** আমাদের সম্পর্কে, ব্যবহারের নিয়মাবলী, গোপনীয়তা নীতি, সাহায্য ও যোগাযোগ।
- **Copyright & Community Notice:** © ২০২৬ বোয়ালখালী রিমার্কেট। সর্বস্বত্ব সংরক্ষিত।
````

## File: INFORMATION_ARCHITECTURE.md
````markdown
# BOALKHALI REMARKET — INFORMATION ARCHITECTURE & USER JOURNEYS

---

## 1. Information Architecture Overview

Boalkhali ReMarket is organized to minimize cognitive load, eliminate multi-layered navigation traps, and enable any user—regardless of technical proficiency—to reach their objective in **two clicks or fewer** from the homepage.

```
+---------------------------------------------------------------------------------+
|                                 HOMEPAGE                                        |
|  [Header & Search] -> [Category Pills] -> [Featured Grid] -> [How It Works]     |
+---------------------------------------------------------------------------------+
       |                         |                       |
       v                         v                       v
[Browse All Products]     [Category Pages]      [Single Listing View]
(Filters: Type, Union,    (e.g., মোবাইল,        (Photos, Price, Union,
 Price, Condition)        আসবাবপত্র, ইত্যাদি)   Seller WhatsApp / Call)
                                                         |
                                                         v
                                                [Direct Contact / Deal]
```

---

## 2. Complete Application Sitemap (18 Key Pages)

The platform spans 18 core routes, grouped into 5 logical tiers:

### Tier 1: Public Marketplace Experience (Initial Design & Build Scope)
1. **Homepage (`/`):** Hero discovery, quick category browsing, curated local items, trust manifesto, how it works.
2. **All Products Directory (`/products`):** Comprehensive listing grid with faceted filtering (Union, Type: বিক্রি / বিনিময় / বিনামূল্যে, Price range, Condition).
3. **Category Listings (`/category/[slug]`):** Category-specific directory (e.g., মোবাইল ও গ্যাজেট, আসবাবপত্র, যানবাহন).
4. **Product Details Page (`/products/[id]`):** High-res photo gallery, price/giveaway banner, verified pickup location badge, seller phone/WhatsApp trigger, safety tips.
5. **Search Results Page (`/search?q=...`):** Keyword and union-filtered query results with empty-state recommendations.

### Tier 2: User Authentication & Onboarding
6. **Login (`/auth/login`):** Simplified mobile-number/OTP login (friendly for users without email accounts).
7. **Registration (`/auth/register`):** Minimal field registration (Name, Phone number, Union/Village).

### Tier 3: User Dashboard & Listing Management
8. **User Profile (`/profile/[id]`):** Public seller profile showing active listings, community badges, and Boalkhali connection.
9. **User Dashboard (`/dashboard`):** Unified overview of user's active ads, inquiries, and saved favorites.
10. **My Listings (`/dashboard/listings`):** Active, sold, and expired listings with one-tap status toggles ("বিক্রি সম্পন্ন" / "উপহার দেওয়া হয়েছে").
11. **Create Listing (`/listings/create`):** High-clarity 3-step listing wizard:
    - Step 1: Photos & Title
    - Step 2: Listing Type (বিক্রি / বিনিময় / বিনামূল্যে) + Price
    - Step 3: Exact Boalkhali Pickup Location & Contact Number
12. **Edit Listing (`/listings/[id]/edit`):** Streamlined update interface.
13. **Favorites / Saved Items (`/dashboard/favorites`):** Bookmarked items for later review.

### Tier 4: Community Communication & Notifications
14. **Direct Messages (`/messages`):** Lightweight in-app chat interface with automatic WhatsApp fallback link.
15. **Notifications (`/notifications`):** SMS and in-app alerts on inquiries, price drops, and community announcements.

### Tier 5: Static, Trust & Administration
16. **About Us (`/about`):** The Boalkhali ReMarket story, environmental reuse mission, and community guidelines.
17. **Contact & Help (`/contact`):** Local helpline, feedback form, and physical meeting safety guidance.
18. **Admin Moderation Dashboard (`/admin`):** Community moderation tools to verify listings, remove prohibited items, and resolve disputes.

---

## 3. Navigation Structure & Ergonomics

### A. Desktop Header (Top Navigation)
- **Left:** Brand Identity (`বোয়ালখালী রিমার্কেট` with leaf-heart logo).
- **Center:** Quick Search Input with Boalkhali Union selector.
- **Right:**
  - `পণ্য খুঁজুন` (Browse)
  - `ক্যাটাগরি` (Categories dropdown)
  - `ভাষা: বাংলা / EN` (Language Switcher)
  - `লগইন` (Login)
  - Primary Action Button: **`+ পণ্য বিক্রি করুন`** (Vibrant Green button)

### B. Mobile Navigation (Two-Tier Ergonomic Architecture)
1. **Sticky Top Bar:**
   - Brand Logo (compact).
   - Union Location indicator (e.g., `বোয়ালখালী, চট্টগ্রাম`).
   - Search Icon trigger.
   - Language toggle button.
2. **Fixed Bottom Thumb Bar (Thumb-Zone Optimized):**
   - **হোম (Home):** Icon + Label.
   - **খুঁজুন (Browse/Search):** Icon + Label.
   - **বিক্রি করুন (Post Ad):** Elevated center floating action button with vibrant green circle.
   - **পছন্দ (Saved):** Heart icon + badge count.
   - **অ্যাকাউন্ট (Account):** User silhouette icon.

---

## 4. Primary User Journeys (Task Flows)

### Flow 1: Local Villager Searching for a Used Bicycle in Shakpura
1. **Entry:** Lands on Homepage on Android browser.
2. **Action:** Selects "যানবাহন" (Vehicles) category card or types "বাইসাইকেল" into the hero search input.
3. **Filter:** Taps the Union filter and selects **"শাকপুরা"**.
4. **Evaluation:** Scans product cards showing photo, price (৳ ৩,২০০), and location ("শাকপুরা চৌমুহনী").
5. **Contact:** Taps product card -> Product details page opens -> Taps prominent green button **"সরাসরি কল করুন"** or **"হোয়াটসঅ্যাপে কথা বলুন"**.
6. **Resolution:** Arranges in-person inspection at Shakpura market square.

### Flow 2: Householder Giving Away Textbooks and Desk for Free ("বিনামূল্যে")
1. **Entry:** Taps the center **"+ পণ্য বিক্রি করুন"** button.
2. **Selection:** Chooses **"বিনামূল্যে দিন (উপহার)"** option instead of "বিক্রি".
3. **Details:** Snaps 2 photos of books with phone camera; titles it "এইচএসসি বিজ্ঞান বিভাগের বই ও পড়ার টেবিল".
4. **Location:** Selects "গোমদণ্ডী পৌরসভা" and writes landmark ("পৌরসভা কার্যালয়ের কাছে").
5. **Publish:** Clicks "বিজ্ঞাপন প্রকাশ করুন". Item instantly goes live with a clear blue **"বিনামূল্যে উপহার"** badge.
6. **Community Impact:** A local student claims the books within 24 hours.

### Flow 3: Student Exchanging an Electronics Item ("বিনিময়")
1. **Entry:** Browses "মোবাইল ও গ্যাজেট" category.
2. **Filter:** Taps the **"বিনিময়"** filter tab.
3. **Discovery:** Finds an older Android tablet where the owner specifies: "টেবিল ফ্যান বা সাইকেলের সাথে বিনিময় করতে চাই".
4. **Initiation:** Connects via in-app message or WhatsApp to negotiate fair item exchange.
````

## File: next-env.d.ts
````typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/building-your-application/configuring/typescript for more information.
````

## File: next.config.mjs
````javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["images.unsplash.com"],
  },
};

export default nextConfig;
````

## File: package.json
````json
{
  "name": "boalkhali-remarket",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "lucide-react": "^0.453.0",
    "next": "^14.2.15",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwind-merge": "^2.5.4"
  },
  "devDependencies": {
    "@types/node": "^20.17.0",
    "@types/react": "^18.3.11",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "typescript": "^5.6.3"
  }
}
````

## File: postcss.config.mjs
````javascript
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
````

## File: RESPONSIVE_UX_GUIDELINES.md
````markdown
# BOALKHALI REMARKET — RESPONSIVE & ACCESSIBILITY UX GUIDELINES

---

## 1. Responsive Breakpoints & Device Targets

The primary user device in Boalkhali is an **entry-level or mid-range Android smartphone** (screens ranging from 360px to 412px in width, often with lower pixel density and running on mobile data).

```
+-------------------------------------------------------------------------+
| BREAKPOINT MATRIX                                                       |
|                                                                         |
| xs (< 380px)   : Ultra-compact Android (e.g., Symphony, Walton, itel)   |
| sm (380px-640px): Standard Modern Smartphones (Redmi, Samsung Galaxy A)|
| md (768px)     : Tablets & Landscape Handhelds                          |
| lg (1024px)    : Small Laptops / Chromebooks                            |
| xl (1280px+)   : Standard Desktop Displays                              |
+-------------------------------------------------------------------------+
```

### Responsive Design Rules
1. **Single-Column by Default on Mobile (< 640px):**
   - Inputs, buttons, and detailed specifications span 100% of the viewport minus margins (16px padding on either side).
   - Category navigation uses an intuitive horizontal scroll with snap alignment or a 4-column compact icon grid.
2. **Fluid Typography:**
   - Text scales gently between mobile and desktop so headlines remain impactful without triggering awkward hyphenation or wrapping in Bengali.
3. **No Horizontal Overflow (Zero Scroll-X):**
   - Strict CSS guard: `overflow-x: hidden` on viewport roots, container max-widths strictly enforced.
4. **Ergonomic Bottom Navigation on Mobile:**
   - Primary mobile navigation lives in the lower 60px thumb zone, ensuring single-handed operation while holding a phone in a crowded bazaar or public transport (tempo / CNG).

---

## 2. Touch Targets & Ergonomics

| Element Type | Minimum Target Size | Recommended Spacing | Rationale |
| :--- | :--- | :--- | :--- |
| Primary CTA Button | 48px height | 12px vertical gap | Prevents accidental taps, comfortable for larger or working hands. |
| Navigation Icons | 44px × 44px tap zone | 8px margin | Meets iOS/Android Human Interface accessibility standards. |
| Category Chip | 40px height | 8px horizontal gap | Easy thumb selection while horizontally swiping. |
| Form Input Fields | 48px height | 16px bottom margin | Generous surface for easy focusing without keyboard overlap. |
| Card Touch Target | Entire card surface clickable | 16px grid gap | Prevents missed clicks; whole card leads to listing details. |

---

## 3. Accessibility & WCAG 2.1 AA Standards

### A. Color Contrast Compliance
Every text and interactive element must strictly satisfy or exceed WCAG 2.1 AA standards:
- **Dark Charcoal (`#1E293B`) on Warm White (`#FBFBF9`):** Contrast ratio **13.2:1** (AAA Compliant).
- **Deep Forest Green (`#114232`) on White (`#FFFFFF`):** Contrast ratio **12.4:1** (AAA Compliant).
- **Fresh Leaf Green (`#16A34A`) on Pure White (`#FFFFFF`):** Contrast ratio **4.53:1** (AA Compliant for standard text, AAA for large text).
- **White (`#FFFFFF`) on Forest Green (`#114232`):** Contrast ratio **12.4:1** (AAA Compliant).
- **Warning / Badges:** Amber text (`#92400E`) on Amber background (`#FFFBEB`) yields **7.1:1** contrast.

### B. Bengali Font Legibility & Diacritics Protection
- **Line Heights:** Minimum `1.5` to `1.6` for all body text to prevent vertical clipping of Bengali vowel markers (উ-কার, ই-কার, রেফ, ইত্যাদি).
- **Font Rendering:** `text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased;` to keep Bengali glyphs crisp.
- **Font Sizing:** Absolute floor of 13px for captions; default body text is 16px.

### C. Screen Reader & Keyboard Navigation
- **Semantic HTML5:** Strict usage of `<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, `<article>`, `<button>`.
- **Visible Focus States:** Persistent 2px emerald focus outlines (`outline: 2px solid #16A34A; outline-offset: 2px;`) on all focusable elements when navigating via keyboard.
- **Form Labels & ARIA:** Every input possesses a visible `<label>` or explicit `aria-label` in descriptive Bengali.

---

## 4. Low-Bandwidth & Low-End Device Optimizations

Many Boalkhali residents browse over congested 3G/4G cellular networks or fluctuating local Wi-Fi. The platform is architected for instant loading:

### A. Network & Asset Budgets
1. **Critical JavaScript Budget:** Initial page JS load must remain under **85 KB gzipped**.
2. **Next-Gen Image Formats:** All product and UI images served in modern `WebP` or `AVIF` formats with aggressive compression.
3. **Responsive Image Sizing:** `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"` to avoid serving desktop-resolution imagery to budget smartphones.
4. **Zero Heavy External Libraries:**
   - No Framer Motion or heavy physics animation libraries.
   - No jQuery, Lodash, or bulky carousel plugins.
   - Clean native CSS transitions and Tailwind utility classes only.

### B. Font Loading Strategy
- Self-host Google Fonts (`Hind Siliguri`) via Next.js `@next/font/google` to eliminate third-party DNS lookups and avoid FOUT (Flash of Unstyled Text).
- Implement `font-display: swap` with system fallback (`sans-serif`, `SolaimanLipi`, `Vrinda`) so text renders instantly before font download finishes.

### C. Graceful Degradation & Loading States
- **Skeleton Loaders:** Content cards render subtle pulsating gray placeholders during network fetch so users perceive immediate responsiveness.
- **Empty States:** When a search returns no items in a specific union, offer immediate helpful actions (e.g., "সকল ইউনিয়নের বিজ্ঞাপন দেখুন" or "আপনার পণ্যটির বিজ্ঞাপন দিন").
- **Offline / Flaky Connection Alerts:** Graceful, friendly Bengali toast notifications if connectivity drops.
````

## File: tailwind.config.ts
````typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#114232", // Deep Forest Green
        },
        surface: {
          warm: "#FBFBF9",
          card: "#FFFFFF",
          muted: "#F3F4F1",
        },
        charcoal: {
          900: "#0F172A",
          800: "#1E293B",
          700: "#334155",
          600: "#475569",
          500: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-hind-siliguri)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
````

## File: tsconfig.json
````json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
````
