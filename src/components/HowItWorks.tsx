"use client";

import React from "react";
import { Search, PhoneCall, CheckCircle2, Handshake } from "lucide-react";

interface HowItWorksProps {
  lang: "bn" | "en";
}

export default function HowItWorks({ lang }: HowItWorksProps) {
  const steps = [
    {
      numBn: "১",
      numEn: "1",
      icon: Search,
      titleBn: "পণ্য খুঁজুন বা বিজ্ঞাপন দিন",
      titleEn: "Search or Post Free Ad",
      descBn: "আপনার প্রয়োজনীয় পণ্য সার্চ করুন অথবা অব্যবহৃত জিনিসের ছবি তুলে বিনামূল্যে বিজ্ঞাপন দিন।",
      descEn: "Browse local items or upload a photo of your unused goods in 60 seconds completely free.",
    },
    {
      numBn: "২",
      numEn: "2",
      icon: PhoneCall,
      titleBn: "বিক্রেতার সঙ্গে যোগাযোগ করুন",
      titleEn: "Contact Local Seller",
      descBn: "সরাসরি ফোনে বা হোয়াটসঅ্যাপে কথা বলে দাম, বিনিময় বা সংগ্রহের সময় চূড়ান্ত করুন।",
      descEn: "Connect directly by phone or WhatsApp to agree on pricing, exchange, or pickup schedule.",
    },
    {
      numBn: "৩",
      numEn: "3",
      icon: CheckCircle2,
      titleBn: "কাছেই দেখে সিদ্ধান্ত নিন",
      titleEn: "Inspect Item in Person",
      descBn: "বোয়ালখালীর যেকোনো পরিচিত বাজারে বা এলাকায় সরাসরি গিয়ে পণ্যটি ভালো করে পরখ করুন।",
      descEn: "Meet at a nearby local bazaar in Boalkhali and physically verify the condition before deciding.",
    },
    {
      numBn: "৪",
      numEn: "4",
      icon: Handshake,
      titleBn: "নিরাপদে লেনদেন সম্পন্ন করুন",
      titleEn: "Complete Handover Safely",
      descBn: "পণ্য পছন্দ হলে তবেই নগদ টাকা দিন, জিনিস বিনিময় করুন অথবা উপহার হিসেবে বুঝে নিন।",
      descEn: "Pay cash on hand, trade items, or collect free gift items with complete peace of mind.",
    },
  ];

  return (
    <section id="how-it-works" className="scroll-mt-20 py-12 sm:py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-bold text-brand-800 bg-brand-50 px-3 py-1 rounded-full uppercase tracking-wider">
            {lang === "bn" ? "সহজ প্রক্রিয়া" : "Simple Workflow"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight mt-3">
            {lang === "bn" ? "কীভাবে কাজ করে? — ৪টি সহজ ধাপ" : "How It Works — 4 Simple Steps"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {lang === "bn"
              ? "কোনো জটিল নিয়ম নেই। যে কেউ অনায়াসে এই প্ল্যাটফর্ম ব্যবহার করতে পারেন।"
              : "No complicated technical barriers. Designed for ordinary people in Boalkhali."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-surface-muted/60 p-6 rounded-2xl border border-slate-200 flex flex-col items-center text-center hover:bg-white hover:shadow-md transition-all group"
              >
                {/* Step Number Badge */}
                <div className="w-12 h-12 rounded-2xl bg-brand-950 text-white font-extrabold text-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
                  <span className="text-brand-400">{lang === "bn" ? step.numBn : step.numEn}</span>
                </div>

                <div className="w-10 h-10 rounded-full bg-emerald-100/80 text-emerald-800 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-brand-700" />
                </div>

                <h3 className="text-base font-bold text-charcoal-900 mb-2 leading-snug">
                  {lang === "bn" ? step.titleBn : step.titleEn}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === "bn" ? step.descBn : step.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}