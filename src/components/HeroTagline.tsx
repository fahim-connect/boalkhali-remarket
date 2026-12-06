"use client";

import React from "react";
import { ShieldCheck, Sparkles } from "lucide-react";

interface HeroTaglineProps {
  lang: "bn" | "en";
}

export default function HeroTagline({ lang }: HeroTaglineProps) {
  if (lang === "en") {
    const enWordsPart1 = ["Boalkhali", "Upazila's", "Local", "Community", "Platform"];
    const enWordsPart2 = ["Without", "Middlemen"];

    return (
      <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl sm:rounded-full bg-white/90 backdrop-blur-md border border-emerald-200 shadow-sm animate-tagline-container mb-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-1 text-emerald-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs sm:text-sm md:text-base font-semibold text-charcoal-800">
          {enWordsPart1.map((word, idx) => (
            <span
              key={idx}
              className="animate-tagline-word"
              style={{ animationDelay: `${idx * 70}ms` }}
            >
              {word}
            </span>
          ))}

          <span
            className="text-slate-400 font-bold px-0.5 animate-tagline-word"
            style={{ animationDelay: `${enWordsPart1.length * 70}ms` }}
          >
            —
          </span>

          {enWordsPart2.map((word, idx) => (
            <span
              key={idx}
              className="animate-tagline-word"
              style={{ animationDelay: `${(enWordsPart1.length + 1 + idx) * 70}ms` }}
            >
              {word}
            </span>
          ))}

          <span
            className="animate-tagline-word inline-block"
            style={{ animationDelay: `${(enWordsPart1.length + 1 + enWordsPart2.length) * 70}ms` }}
          >
            <span className="animate-safe-highlight px-2.5 py-0.5 rounded-lg border border-amber-300 text-amber-950 font-bold ml-1 gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400 inline" />
              <span>Safe Trading</span>
            </span>
          </span>
        </div>
      </div>
    );
  }

  // Exact required Bengali words:
  // "বোয়ালখালী উপজেলার স্থানীয় কমিউনিটি প্ল্যাটফর্ম — মধ্যস্বত্বভোগী ছাড়া নিরাপদ লেনদেন"
  const part1Words = ["বোয়ালখালী", "উপজেলার", "স্থানীয়", "কমিউনিটি", "প্ল্যাটফর্ম"];
  const part2Words = ["মধ্যস্বত্বভোগী", "ছাড়া"];

  return (
    <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl sm:rounded-full bg-white/95 backdrop-blur-md border border-emerald-200/90 shadow-[0_4px_20px_-3px_rgba(17,66,50,0.08)] animate-tagline-container transition-all">
      {/* Community / Security Icon */}
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">
        <ShieldCheck className="w-4 h-4 text-emerald-700" />
      </span>

      {/* Word-by-word reveal container */}
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-1.5 sm:gap-x-2 gap-y-1 text-sm sm:text-base md:text-lg font-bold text-brand-950 tracking-normal leading-relaxed">
        {/* First Half: "বোয়ালখালী উপজেলার স্থানীয় কমিউনিটি প্ল্যাটফর্ম" */}
        {part1Words.map((word, idx) => (
          <span
            key={idx}
            className="animate-tagline-word"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            {word}
          </span>
        ))}

        {/* Dash separator: "—" */}
        <span
          className="text-slate-400 font-bold px-0.5 animate-tagline-word select-none"
          style={{ animationDelay: `${part1Words.length * 75}ms` }}
        >
          —
        </span>

        {/* Second Half: "মধ্যস্বত্বভোগী ছাড়া" */}
        {part2Words.map((word, idx) => (
          <span
            key={idx}
            className="animate-tagline-word text-charcoal-700 font-semibold"
            style={{ animationDelay: `${(part1Words.length + 1 + idx) * 75}ms` }}
          >
            {word}
          </span>
        ))}

        {/* Subtle Highlight on: "নিরাপদ লেনদেন" */}
        <span
          className="animate-tagline-word inline-block"
          style={{
            animationDelay: `${(part1Words.length + 1 + part2Words.length) * 75}ms`,
          }}
        >
          <span className="animate-safe-highlight px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg border border-amber-300 text-emerald-950 font-extrabold ml-1 gap-1.5 shadow-xs">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>নিরাপদ লেনদেন</span>
          </span>
        </span>
      </div>
    </div>
  );
}
