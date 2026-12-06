"use client";

import React from "react";
import { Leaf, Users, HeartHandshake, ShieldCheck } from "lucide-react";

interface CommunityManifestoProps {
  lang: "bn" | "en";
}

export default function CommunityManifesto({ lang }: CommunityManifestoProps) {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-[#F0FDF4] to-[#F8FAF6] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold mb-4">
              <Leaf className="w-3.5 h-3.5 text-emerald-700" />
              <span>{lang === "bn" ? "পুনর্ব্যবহার ও সামাজিক দায়বদ্ধতা" : "Community & Reuse Manifesto"}</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight leading-tight mb-4">
              {lang === "bn"
                ? "আপনার অপ্রয়োজনীয় জিনিস অন্য কারও প্রয়োজন মেটাতে পারে।"
                : "What you no longer need might be exactly what someone else is searching for."}
            </h2>

            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-6">
              {lang === "bn"
                ? "ঘরে পড়ে থাকা পুরনো বই, আসবাবপত্র বা অতিরিক্ত গৃহস্থালি জিনিসপত্র ফেলে না দিয়ে আপনারই প্রতিবেশীকে দিন। বোয়ালখালী রিমার্কেটের লক্ষ্য হলো অপচয় কমানো, স্থানীয় অর্থনীতিকে গতিশীল করা এবং পারস্পরিক সৌহার্দ্য বৃদ্ধি করা।"
                : "Don't discard usable textbooks, furniture, or household items. Pass them forward to neighbors in Boalkhali. We empower circular reuse, reduce waste, and build strong community solidarity."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-emerald-200/70 shadow-xs">
                <Users className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-charcoal-900">
                    {lang === "bn" ? "প্রতিবেশীর পাশে দাঁড়ানো" : "Direct Neighbor Support"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? "শিক্ষার্থীদের বিনামূল্যে বই দেওয়া বা কম খরচে গৃহস্থালি সাহায্য।"
                      : "Donate books to students or offer affordable household goods."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-emerald-200/70 shadow-xs">
                <Leaf className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-charcoal-900">
                    {lang === "bn" ? "পরিবেশ রক্ষা ও অপচয় রোধ" : "Eco-Friendly Reuse"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? "পণ্য বারবার ব্যবহারে আবর্জনা ও প্লাস্টিক দূষণ হ্রাস পায়।"
                      : "Prolonging item lifecycles directly cuts landfill pollution."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Trust Stats Card */}
          <div className="lg:col-span-5 bg-brand-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-brand-900 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-brand-800/40 blur-2xl pointer-events-none" />

            <h3 className="text-lg font-bold text-brand-300 mb-6 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-green-400" />
              <span>{lang === "bn" ? "বোয়ালখালী কমিউনিটি অঙ্গীকার" : "Our Boalkhali Commitment"}</span>
            </h3>

            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-green-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === "bn" ? "শূন্য ফি, কোনো কমিশন নেই" : "Zero Listing Fees or Commissions"}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lang === "bn" ? "১০০% বিনামূল্যে বিজ্ঞাপন দেওয়ার সুযোগ" : "100% free for all local residents"}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center gap-3">
                <Users className="w-6 h-6 text-brand-300 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === "bn" ? "সকল ইউনিয়ন অন্তর্ভুক্ত" : "Covering All Boalkhali Unions"}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lang === "bn" ? "পৌরসভা ও সকল ইউনিয়ন পরিষদ কাভারেজ" : "Municipality and all rural unions"}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center gap-3">
                <Leaf className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === "bn" ? "বিনিময় ও উপহারের সংস্কৃতি" : "Promoting Giving & Exchange"}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lang === "bn" ? "শুধু টাকা নয়, পারস্পরিক সহযোগিতা প্রধান" : "Solidarity above pure commercialism"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
