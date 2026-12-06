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
