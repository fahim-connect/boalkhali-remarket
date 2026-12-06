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
