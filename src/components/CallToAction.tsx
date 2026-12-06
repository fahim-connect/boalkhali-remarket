"use client";

import React from "react";
import { PlusCircle, ArrowRight } from "lucide-react";

interface CallToActionProps {
  lang: "bn" | "en";
  onPostClick: () => void;
}

export default function CallToAction({ lang, onPostClick }: CallToActionProps) {
  return (
    <section className="py-12 sm:py-16 bg-brand-950 text-white relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-0 right-10 w-96 h-96 rounded-full bg-brand-800/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-brand-300 text-xs font-bold tracking-wide uppercase mb-4">
          {lang === "bn" ? "আজই যোগ দিন" : "Join Your Neighbors"}
        </span>

        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
          {lang === "bn"
            ? "ঘরে পড়ে থাকা অপ্রয়োজনীয় জিনিস বিক্রি বা উপহার দিতে চান?"
            : "Have items at home you no longer need?"}
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
          {lang === "bn"
            ? "মোবাইল দিয়ে একটি ছবি তুলুন, বিবরণ লিখুন আর বোয়ালখালীর হাজারো মানুষের কাছে পৌঁছে দিন সম্পূর্ণ বিনামূল্যে।"
            : "Snap a quick photo with your phone, write a brief note, and reach neighbors across Boalkhali in minutes."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={onPostClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 active:scale-98 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-brand-600/30 transition-all focus:ring-2 focus:ring-green-400"
          >
            <PlusCircle className="w-5 h-5 text-white" />
            <span>{lang === "bn" ? "পণ্য বিক্রি করুন — বিনামূল্যে বিজ্ঞাপন" : "Post Free Ad Now"}</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
