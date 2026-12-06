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