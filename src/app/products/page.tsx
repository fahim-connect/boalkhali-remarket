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
import AddToCartButton from "@/components/AddToCartButton";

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

                        <div>
                          <div className="pt-2 border-t border-slate-100 flex items-center gap-1 text-xs text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-brand-700 flex-shrink-0" />
                            <span className="truncate">{lang === "bn" ? product.location : product.locationEn}</span>
                          </div>
                          <div className="mt-3">
                            <AddToCartButton product={product} lang={lang} />
                          </div>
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