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
