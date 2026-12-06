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
