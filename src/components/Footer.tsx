"use client";

import React from "react";
import { MapPin, Phone, ShieldCheck, Heart, AlertCircle } from "lucide-react";
import { BOALKHALI_UNIONS } from "@/data/mockProducts";
import Logo from "./Logo";

interface FooterProps {
  lang: "bn" | "en";
  onSelectUnion: (id: string) => void;
}

export default function Footer({ lang, onSelectUnion }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand & Purpose */}
          <div className="space-y-4">
            <Logo lang={lang} size="md" variant="dark" />
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === "bn"
                ? "বোয়ালখালী উপজেলার স্থানীয় মানুষের জন্য নিবেদিত কমিউনিটি মার্কেটপ্লেস। পণ্য ক্রয়, বিক্রয়, বিনিময় ও বিনামূল্যে উপহার দেওয়ার উন্মুক্ত ও নিরাপদ প্ল্যাটফর্ম।"
                : "Dedicated community marketplace for Boalkhali Upazila. Buy, sell, exchange, and donate goods safely."}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === "bn" ? "১০০% অলাভজনক কমিউনিটি উদ্যোগ" : "Community-Powered Initiative"}</span>
            </div>
          </div>

          {/* Boalkhali Unions Coverage Directory */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{lang === "bn" ? "আওতাভুক্ত ইউনিয়নসমূহ" : "Coverage Areas"}</span>
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {BOALKHALI_UNIONS.filter((u) => u.id !== "all").map((union) => (
                <button
                  key={union.id}
                  onClick={() => {
                    onSelectUnion(union.id);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className="text-left text-slate-400 hover:text-white transition-colors py-0.5 truncate"
                >
                  • {lang === "bn" ? union.nameBn : union.nameEn}
                </button>
              ))}
            </div>
          </div>

          {/* Safety & Guidelines */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>{lang === "bn" ? "নিরাপদ লেনদেন নির্দেশিকা" : "Safety Guidelines"}</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>
                  {lang === "bn"
                    ? "পণ্য সরাসরি নিজ চোখে দেখার আগে কখনোই অগ্রিম টাকা পাঠাবেন না।"
                    : "Never send advance payments before seeing the product."}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>
                  {lang === "bn"
                    ? "দিনের আলোতে জনবহুল পরিচিত বাজারে দেখা করুন (যেমন: গোমদণ্ডী, শাকপুরা বাজার)।"
                    : "Meet in well-known busy local markets during daylight."}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>
                  {lang === "bn"
                    ? "ইলেকট্রনিক্স পণ্য নিজে চালু করে পরীক্ষা করুন।"
                    : "Test electronics and appliances in person before buying."}
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Contact & Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              {lang === "bn" ? "প্রয়োজনীয় লিংক ও সাহায্য" : "Help & Contact"}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "আমাদের সম্পর্কে" : "About Us"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "ব্যবহারের নিয়মাবলী ও শর্ত" : "Terms & Conditions"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "গোপনীয়তা নীতি" : "Privacy Policy"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {lang === "bn" ? "যোগাযোগ ও মতামত" : "Contact & Feedback"}
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span>{lang === "bn" ? "সহায়তা: support@boalkhaliremarket.local" : "Support: support@boalkhaliremarket.local"}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            {lang === "bn"
              ? "© ২০২৬ বোয়ালখালী রিমার্কেট। সর্বস্বত্ব সংরক্ষিত।"
              : "© 2026 Boalkhali ReMarket. All rights reserved."}
          </p>
          <p className="flex items-center gap-1">
            <span>{lang === "bn" ? "বোয়ালখালীর মানুষের জন্য ভালোবাসায় তৈরি" : "Built with love for the people of Boalkhali"}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
}
