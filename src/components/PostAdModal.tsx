"use client";

import React, { useState } from "react";
import { X, Upload, CheckCircle2, MapPin, Tag, Phone } from "lucide-react";
import { BOALKHALI_UNIONS, CATEGORIES } from "@/data/mockProducts";

interface PostAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "bn" | "en";
}

export default function PostAdModal({ isOpen, onClose, lang }: PostAdModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [listingType, setListingType] = useState<"sell" | "exchange" | "free">("sell");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [price, setPrice] = useState("");
  const [union, setUnion] = useState("gomdandi-pourashava");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setTitle("");
    setPrice("");
    setAddress("");
    setPhone("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in zoom-in-95 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-charcoal-800 flex items-center justify-center transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-charcoal-900 mb-2">
              {lang === "bn" ? "বিজ্ঞাপন সফলভাবে তৈরি হয়েছে!" : "Listing Created Successfully!"}
            </h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto mb-6 leading-relaxed">
              {lang === "bn"
                ? "এটি একটি ডেমো প্রিভিউ। লাইভ প্ল্যাটফর্মে আপনার বিজ্ঞাপনটি সরাসরি বোয়ালখালীর মানুষের হোমপেজে প্রকাশিত হবে।"
                : "This is a demonstration preview. In production, your listing would instantly be visible to local residents."}
            </p>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-brand-950 text-white font-semibold text-sm hover:bg-brand-900 transition-colors shadow"
            >
              {lang === "bn" ? "ঠিক আছে" : "Close Window"}
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold text-brand-800 bg-brand-50 px-2.5 py-1 rounded-md uppercase">
                {lang === "bn" ? "বিনামূল্যে বিজ্ঞাপন দিন" : "Post Free Listing"}
              </span>
              <h3 className="text-xl font-extrabold text-charcoal-900 mt-2">
                {lang === "bn" ? "পণ্য বিক্রি, বিনিময় বা উপহার দিন" : "Sell, Exchange, or Give Away"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {lang === "bn"
                  ? "বোয়ালখালীর স্থানীয় প্রতিবেশীদের কাছে সহজেই আপনার পণ্য পৌঁছে দিন"
                  : "Reach neighbors across Boalkhali in a few simple steps"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1: Listing Type Selector */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                  {lang === "bn" ? "বিজ্ঞাপনের ধরন নির্বাচন করুন:" : "Select Listing Type:"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setListingType("sell")}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      listingType === "sell"
                        ? "bg-emerald-700 text-white border-emerald-700"
                        : "bg-surface-muted text-charcoal-700 border-slate-200 hover:bg-emerald-50"
                    }`}
                  >
                    {lang === "bn" ? "১. বিক্রি করব" : "1. For Sale"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setListingType("exchange")}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      listingType === "exchange"
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-surface-muted text-charcoal-700 border-slate-200 hover:bg-amber-50"
                    }`}
                  >
                    {lang === "bn" ? "২. বিনিময় করব" : "2. Exchange"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setListingType("free")}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      listingType === "free"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-surface-muted text-charcoal-700 border-slate-200 hover:bg-blue-50"
                    }`}
                  >
                    {lang === "bn" ? "৩. বিনামূল্যে উপহার" : "3. Free Gift"}
                  </button>
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1">
                  {lang === "bn" ? "পণ্যের নাম / শিরোনাম:" : "Item Name / Title:"}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "যেমন: বাইসাইকেল, পড়ার টেবিল, স্যামসাং মোবাইল..."
                      : "e.g., Bicycle, Study Table, Mobile..."
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1">
                  {lang === "bn" ? "ক্যাটাগরি:" : "Category:"}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {lang === "bn" ? cat.nameBn : cat.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price (if sell) or Exchange Details */}
              {listingType === "sell" && (
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1">
                    {lang === "bn" ? "কাঙ্ক্ষিত মূল্য (টাকা):" : "Expected Price (BDT):"}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-slate-500 font-bold">৳</span>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="যেমন: ১,৫০০"
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>
              )}

              {/* Location Selector (Boalkhali Union) */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-700" />
                  <span>{lang === "bn" ? "বোয়ালখালীর এলাকা / ইউনিয়ন:" : "Boalkhali Union / Area:"}</span>
                </label>
                <select
                  value={union}
                  onChange={(e) => setUnion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                >
                  {BOALKHALI_UNIONS.filter((u) => u.id !== "all").map((u) => (
                    <option key={u.id} value={u.id}>
                      {lang === "bn" ? u.nameBn : u.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Landmark or Exact Address */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1">
                  {lang === "bn" ? "পিকআপ স্থান / চত্বর / বাজার:" : "Meeting Landmark / Market:"}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "যেমন: শাকপুরা চৌমুহনী মোড় অথবা গোমদণ্ডী বাজার"
                      : "e.g., Shakpura Chowmuhani or Gomdandi Bazar"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-brand-700" />
                  <span>{lang === "bn" ? "মোবাইল নম্বর:" : "Mobile Number:"}</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="018XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Simulated Photo Uploader */}
              <div className="p-3.5 border-2 border-dashed border-slate-300 rounded-xl text-center hover:border-brand-500 transition-colors cursor-pointer bg-slate-50">
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <span className="text-xs text-slate-600 block font-medium">
                  {lang === "bn" ? "পণ্যের ছবি যুক্ত করুন (ঐচ্ছিক)" : "Upload Photo (Optional)"}
                </span>
                <span className="text-[10px] text-slate-400">JPG, PNG (সর্বোচ্চ ৫ মেগাবাইট)</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-98 text-white font-bold text-sm shadow transition-all"
                >
                  {lang === "bn" ? "বিজ্ঞাপন প্রকাশ করুন" : "Publish Free Listing"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
