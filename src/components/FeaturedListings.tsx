"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Heart,
  Phone,
  MessageCircle,
  ShieldCheck,
  X,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Product } from "@/data/mockProducts";
import { formatBengaliPrice, toBengaliNumerals } from "@/lib/utils";

interface FeaturedListingsProps {
  products: Product[];
  lang: "bn" | "en";
  listingTypeFilter: "all" | "sell" | "exchange" | "free";
  onListingTypeChange: (type: "all" | "sell" | "exchange" | "free") => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onPostClick: () => void;
}

export default function FeaturedListings({
  products,
  lang,
  listingTypeFilter,
  onListingTypeChange,
  favorites,
  onToggleFavorite,
  onPostClick,
}: FeaturedListingsProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactRevealed, setContactRevealed] = useState(false);

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setContactRevealed(false);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setContactRevealed(false);
  };

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header & Listing Type Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800 bg-brand-50 px-2.5 py-1 rounded-md mb-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>{lang === "bn" ? "তাজা ও চলমান বিজ্ঞাপন" : "Fresh & Verified Listings"}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
            {lang === "bn" ? "বোয়ালখালীর সাম্প্রতিক পণ্যসমূহ" : "Recent Local Marketplace Items"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === "bn"
              ? "সরাসরি দেখে কেনার সুযোগ, কোনো কুরিয়ার ঝুঁকি নেই"
              : "Inspect items in person locally with zero distance shipping risk"}
          </p>
        </div>

        {/* Listing Type Filter Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-2 px-2 sm:mx-0 sm:px-0">
          <button
            onClick={() => onListingTypeChange("all")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "all"
                ? "bg-brand-950 text-white shadow-sm"
                : "bg-white text-charcoal-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {lang === "bn" ? "সব পণ্য" : "All Items"}
          </button>

          <button
            onClick={() => onListingTypeChange("sell")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "sell"
                ? "bg-emerald-700 text-white shadow-sm"
                : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            }`}
          >
            {lang === "bn" ? "বিক্রয় (মূল্যসহ)" : "For Sale"}
          </button>

          <button
            onClick={() => onListingTypeChange("exchange")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "exchange"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            }`}
          >
            {lang === "bn" ? "বিনিময় (অদল-বদল)" : "Exchange"}
          </button>

          <button
            onClick={() => onListingTypeChange("free")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              listingTypeFilter === "free"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100"
            }`}
          >
            {lang === "bn" ? "বিনামূল্যে উপহার" : "Free Giveaways"}
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-7 h-7" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-charcoal-900 mb-2">
            {lang === "bn"
              ? "এই এলাকায় এখনো কোনো বিজ্ঞাপন নেই"
              : "No listings found with current filters"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            {lang === "bn"
              ? "আপনি প্রথম ব্যক্তি হয়ে আপনার অপ্রয়োজনীয় পণ্যের বিজ্ঞাপন পোস্ট করতে পারেন!"
              : "Be the first resident to post an item in this category or union."}
          </p>
          <button
            onClick={onPostClick}
            className="px-5 py-2.5 rounded-xl bg-brand-950 text-white font-semibold text-sm hover:bg-brand-900 transition-colors shadow-sm"
          >
            {lang === "bn" ? "পণ্য বিক্রি করুন (বিনামূল্যে বিজ্ঞাপন)" : "Post a Free Listing"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => {
            const isFav = favorites.includes(product.id);

            return (
              <article
                key={product.id}
                onClick={() => openProductModal(product)}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-brand-600/40 transition-all flex flex-col cursor-pointer"
              >
                {/* Image Container with 4:3 Aspect Ratio */}
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={lang === "bn" ? product.title : product.titleEn}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Listing Type Tag Badge (Top Left) */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    {product.listingType === "sell" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-white/95 text-emerald-800 shadow-xs border border-emerald-200">
                        {lang === "bn" ? "বিক্রি" : "For Sale"}
                      </span>
                    )}
                    {product.listingType === "exchange" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500 text-white shadow-xs">
                        {lang === "bn" ? "বিনিময়" : "Exchange"}
                      </span>
                    )}
                    {product.listingType === "free" && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-blue-600 text-white shadow-xs">
                        {lang === "bn" ? "বিনামূল্যে (উপহার)" : "Free Gift"}
                      </span>
                    )}
                  </div>

                  {/* Favorite Button (Top Right) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(product.id);
                    }}
                    className={`absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isFav
                        ? "bg-rose-50 text-rose-600 shadow-sm"
                        : "bg-white/80 hover:bg-white text-slate-600 hover:text-rose-600"
                    }`}
                    aria-label="Add to favorites"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? "fill-rose-600" : ""}`} />
                  </button>

                  {/* Condition Tag (Bottom Left inside image) */}
                  <div className="absolute bottom-2.5 left-2.5 z-10">
                    <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[11px] font-medium">
                      {lang === "bn" ? `অবস্থা: ${product.condition}` : product.conditionEn}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Price or Type banner */}
                    <div className="mb-1.5 flex items-baseline justify-between">
                      {product.listingType === "sell" && product.price !== null ? (
                        <span className="text-lg sm:text-xl font-extrabold text-charcoal-900 tracking-tight">
                          {formatBengaliPrice(product.price)}
                        </span>
                      ) : product.listingType === "exchange" ? (
                        <span className="text-sm sm:text-base font-bold text-amber-800">
                          {lang === "bn" ? "বিনিময়ের জন্য" : "Open for Barter"}
                        </span>
                      ) : (
                        <span className="text-sm sm:text-base font-bold text-blue-700">
                          {lang === "bn" ? "সম্পূর্ণ বিনামূল্যে" : "100% Free Gift"}
                        </span>
                      )}

                      <span className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {lang === "bn" ? product.postedTime : product.postedTimeEn}
                      </span>
                    </div>

                    {/* Product Title */}
                    <h3 className="text-sm font-bold text-charcoal-800 line-clamp-2 leading-snug group-hover:text-brand-900 transition-colors mb-3">
                      {lang === "bn" ? product.title : product.titleEn}
                    </h3>
                  </div>

                  {/* Location & Seller Footer */}
                  <div className="pt-2.5 border-t border-slate-100 mt-1 flex flex-col gap-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1 text-charcoal-700 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-brand-700 flex-shrink-0" />
                      <span className="truncate">
                        {lang === "bn" ? product.location : product.locationEn}
                      </span>
                    </div>

                    {product.exchangeDetails && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded mt-1 line-clamp-1">
                        {lang === "bn" ? `চাহিদা: ${product.exchangeDetails}` : product.exchangeDetailsEn}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* View All Listings CTA Link */}
      <div className="mt-8 text-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 hover:border-brand-600 text-charcoal-900 font-bold text-xs sm:text-sm shadow-xs hover:shadow-sm transition-all"
        >
          <span>{lang === "bn" ? "সকল বিজ্ঞাপন দেখুন (ক্যাটাগরি ও ফিল্টারসহ)" : "Browse All Local Listings"}</span>
          <ArrowRight className="w-4 h-4 text-brand-700" />
        </Link>
      </div>

      {/* Demonstration Banner */}
      <div className="mt-8 p-3 bg-surface-muted rounded-xl border border-slate-200 text-center text-xs text-slate-500">
        <p>
          {lang === "bn"
            ? "⚠️ প্রদর্শনী বার্তা: এগুলো বোয়ালখালী উপজেলার বাস্তবসম্মত ডেমো ডেটা। লাইভ প্ল্যাটফর্মে প্রকৃত ব্যবহারকারীদের বিজ্ঞাপন প্রদর্শিত হবে।"
            : "⚠️ Notice: The products above are realistic demonstration items for Boalkhali Upazila UI testing."}
        </p>
      </div>

      {/* Product Detail & Direct Contact Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={closeProductModal}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-charcoal-800 flex items-center justify-center shadow-md transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <Image
                src={selectedProduct.imageUrl}
                alt={lang === "bn" ? selectedProduct.title : selectedProduct.titleEn}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 flex gap-2">
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-white text-charcoal-900 shadow">
                  {lang === "bn"
                    ? `ক্যাটাগরি: ${selectedProduct.category}`
                    : selectedProduct.categoryEn}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-brand-950 text-white shadow">
                  {lang === "bn"
                    ? `অবস্থা: ${selectedProduct.condition}`
                    : selectedProduct.conditionEn}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Header Price & Type */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  {selectedProduct.listingType === "sell" && selectedProduct.price !== null ? (
                    <div className="text-2xl sm:text-3xl font-extrabold text-charcoal-900">
                      {formatBengaliPrice(selectedProduct.price)}
                    </div>
                  ) : selectedProduct.listingType === "exchange" ? (
                    <div className="text-xl sm:text-2xl font-bold text-amber-800">
                      {lang === "bn" ? "বিনিময়ের জন্য প্রস্তুত" : "Open for Exchange"}
                    </div>
                  ) : (
                    <div className="text-xl sm:text-2xl font-bold text-blue-700">
                      {lang === "bn" ? "বিনামূল্যে দেওয়া হবে (উপহার)" : "Free Community Gift"}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4" />
                  <span>
                    {lang === "bn" ? selectedProduct.postedTime : selectedProduct.postedTimeEn}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold text-charcoal-900 leading-snug mb-4">
                {lang === "bn" ? selectedProduct.title : selectedProduct.titleEn}
              </h2>

              {/* Pickup Location Card */}
              <div className="p-3.5 rounded-xl bg-surface-muted border border-slate-200 mb-5 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-charcoal-900 uppercase tracking-wide">
                    {lang === "bn" ? "সরাসরি পণ্য সংগ্রহের এলাকা (পিকআপ স্থান):" : "Pickup Location in Boalkhali:"}
                  </div>
                  <div className="text-sm font-semibold text-charcoal-800 mt-0.5">
                    {lang === "bn" ? selectedProduct.location : selectedProduct.locationEn}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? "পণ্যটি দেখে নেওয়ার জন্য এই এলাকায় বিক্রেতার সাথে দেখা করতে পারবেন।"
                      : "You can meet the seller in this local area to inspect the item."}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-5">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {lang === "bn" ? "পণ্যের বিস্তারিত বিবরণ:" : "Item Description:"}
                </h4>
                <p className="text-sm text-charcoal-700 leading-relaxed whitespace-pre-line bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {lang === "bn" ? selectedProduct.description : selectedProduct.descriptionEn}
                </p>
                {selectedProduct.exchangeDetails && (
                  <div className="mt-2 text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200 font-medium">
                    {lang === "bn"
                      ? `বিনিময় প্রত্যাশা: ${selectedProduct.exchangeDetails}`
                      : `Exchange request: ${selectedProduct.exchangeDetailsEn}`}
                  </div>
                )}
              </div>

              {/* Seller Information & Contact Triggers */}
              <div className="p-4 rounded-2xl bg-brand-50/60 border border-brand-200/80 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-brand-950 text-white flex items-center justify-center font-bold text-sm">
                      {selectedProduct.sellerName[0]}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-charcoal-900">
                        {selectedProduct.sellerName}
                      </div>
                      <div className="text-xs text-emerald-800 flex items-center gap-1 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {lang === "bn" ? "বোয়ালখালীর স্থানীয় বাসিন্দা" : "Verified Boalkhali Resident"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call / WhatsApp Actions */}
                {contactRevealed ? (
                  <div className="space-y-2 pt-2 border-t border-brand-200">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-brand-300">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-emerald-600" />
                        <span className="font-bold text-charcoal-900 text-sm">01819-234567</span>
                      </div>
                      <a
                        href="tel:01819234567"
                        className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                      >
                        {lang === "bn" ? "কল করুন" : "Call Now"}
                      </a>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-brand-300">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-charcoal-900 text-sm">হোয়াটসঅ্যাপ চ্যাট</span>
                      </div>
                      <button
                        onClick={() => alert(lang === "bn" ? "ডেমো মোড: হোয়াটসঅ্যাপ চ্যাট শুরু হচ্ছে..." : "Demo mode: Opening WhatsApp chat...")}
                        className="px-3 py-1 rounded-lg bg-green-600 text-white text-xs font-semibold hover:bg-green-700"
                      >
                        {lang === "bn" ? "মেসেজ পাঠান" : "WhatsApp"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setContactRevealed(true)}
                    className="w-full py-3 px-4 rounded-xl bg-brand-950 hover:bg-brand-900 text-white font-bold text-sm flex items-center justify-center gap-2 shadow transition-all"
                  >
                    <Phone className="w-4 h-4 text-green-400" />
                    <span>
                      {lang === "bn"
                        ? "বিক্রেতার মোবাইল নম্বর ও যোগাযোগ দেখুন"
                        : "Reveal Seller Phone & WhatsApp"}
                    </span>
                  </button>
                )}
              </div>

              {/* Local Safety Warning Alert */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>{lang === "bn" ? "নিরাপদ লেনদেন টিপস:" : "Safety Reminder:"}</strong>{" "}
                  {lang === "bn"
                    ? "পণ্য সরাসরি নিজ চোখে দেখার আগে কখনোই বিকাশ বা নগদে অগ্রিম টাকা পাঠাবেন না। পরিচিত জনবহুল স্থানে দেখা করুন।"
                    : "Never send advance payments via bKash or Nagad before physically inspecting the product. Meet in a public place."}
                </p>
              </div>

              {/* Direct Full Product Page Link */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/products/${selectedProduct.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-900 hover:text-brand-950 underline"
                >
                  <span>{lang === "bn" ? "বিজ্ঞাপনের পূর্ণাঙ্গ পেজ দেখুন" : "View Full Listing Page"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={closeProductModal}
                  className="text-xs text-slate-500 hover:text-slate-700"
                >
                  {lang === "bn" ? "বন্ধ করুন" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
