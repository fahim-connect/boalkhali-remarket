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