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