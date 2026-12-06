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
