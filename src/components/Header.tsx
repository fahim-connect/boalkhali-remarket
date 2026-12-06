"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusCircle, Globe, Menu, X, Heart, UserRound, ShoppingCart } from "lucide-react";
import { BOALKHALI_UNIONS } from "@/data/mockProducts";
import { MOCK_USER } from "@/data/mockUser";
import { useFavorites } from "@/lib/favorites";
import { useCartCount } from "@/lib/cart";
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
  | "dashboard"
  | "cart";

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
  const cartCount = useCartCount();
  const cartBadgeRef = useRef<HTMLSpanElement>(null);
  const prevCartCount = useRef(cartCount);

  // Small pop on the badge whenever the number goes up (skipped for reduced motion)
  useEffect(() => {
    const grew = cartCount > prevCartCount.current;
    prevCartCount.current = cartCount;
    if (!grew || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    cartBadgeRef.current?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }],
      { duration: 320, easing: "ease-out" }
    );
  }, [cartCount]);

  const currentNav: HeaderNavKey | null =
    activeNav ??
    (pathname === "/"
      ? "home"
      : pathname?.startsWith("/products")
        ? "products"
        : pathname?.startsWith("/dashboard")
          ? "dashboard"
          : pathname?.startsWith("/cart")
            ? "cart"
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
      <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo on the Left */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/"
              className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
              aria-label="Boalkhali ReMarket Home"
            >
              <Logo lang={lang} size="sm" className="sm:hidden" />
              <Logo lang={lang} size="md" className="hidden sm:inline-flex" />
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
          <div className="flex items-center gap-1.5 sm:gap-3">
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
              className={`hidden min-[390px]:flex items-center justify-center gap-1.5 h-10 px-2.5 md:px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                isScrolled
                  ? "border border-slate-200 hover:bg-slate-50 text-charcoal-700"
                  : "bg-white/80 hover:bg-white border border-emerald-900/10 text-charcoal-800 shadow-2xs"
              }`}
              title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
            >
              <Globe className="w-4 h-4 text-brand-700" />
              <span className="hidden md:inline">{lang === "bn" ? "English" : "বাংলা"}</span>
            </button>

            {/* Cart (every screen size) */}
            <Link
              href="/cart"
              data-cart-target
              className={`relative flex items-center justify-center w-10 h-10 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                currentNav === "cart"
                  ? "bg-brand-100 border-brand-200 text-brand-950"
                  : isScrolled
                    ? "border-slate-200 hover:bg-slate-50 text-brand-900"
                    : "bg-white/80 hover:bg-white border-emerald-900/10 text-brand-900 shadow-2xs"
              }`}
              aria-label={
                lang === "bn"
                  ? `আমার কার্ট${cartCount > 0 ? `, ${toBengaliNumerals(cartCount)}টি পণ্য` : ""}`
                  : `My cart${cartCount > 0 ? `, ${cartCount} items` : ""}`
              }
              title={lang === "bn" ? "আমার কার্ট" : "My cart"}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  ref={cartBadgeRef}
                  className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white"
                >
                  {cartCount > 99 ? (lang === "bn" ? "৯৯+" : "99+") : lang === "bn" ? toBengaliNumerals(cartCount) : cartCount}
                </span>
              )}
            </Link>

            {/* Post Listing CTA (Prominent Emerald Button) */}
            <button
              type="button"
              onClick={onPostClick}
              className="hidden sm:flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-95 text-white font-bold text-xs sm:text-sm whitespace-nowrap shadow-sm transition-all focus:ring-2 focus:ring-brand-500 hover:shadow-md"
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

          {/* Language (only here on narrow phones; the header has it from 390px up) */}
          <button
            type="button"
            onClick={onToggleLang}
            className="min-[390px]:hidden w-full py-2.5 px-3 rounded-xl text-sm border bg-surface-muted text-charcoal-800 border-slate-200 font-semibold flex items-center justify-center gap-2"
          >
            <Globe className="w-4 h-4 text-brand-700" />
            <span>{lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}</span>
          </button>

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