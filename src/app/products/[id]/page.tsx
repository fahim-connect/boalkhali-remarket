"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  MapPin,
  Clock,
  Heart,
  Phone,
  MessageCircle,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  Share2,
  Check,
  ChevronRight,
  Sparkles,
  Info,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import PostAdModal from "@/components/PostAdModal";
import { getProductById, getRelatedProducts } from "@/data/mockProducts";
import { formatBengaliPrice } from "@/lib/utils";
import { useFavorites } from "@/lib/favorites";
import AddToCartButton from "@/components/AddToCartButton";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

  const product = getProductById(productId);

  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [selectedUnion, setSelectedUnion] = useState<string>("all");
  const [contactRevealed, setContactRevealed] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const isFav = product ? isFavorite(product.id) : false;
  const [copied, setCopied] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FBFBF9]">
        <Header
          lang={lang}
          onToggleLang={toggleLanguage}
          selectedUnion={selectedUnion}
          onSelectUnion={setSelectedUnion}
          onPostClick={() => setIsPostModalOpen(true)}
        />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <Info className="w-8 h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-charcoal-900 mb-2">
            {lang === "bn" ? "বিজ্ঞাপনটি পাওয়া যায়নি" : "Listing Not Found"}
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            {lang === "bn"
              ? "এই বিজ্ঞাপনটি হয়তো ইতিমধ্যে বিক্রি বা মুছে ফেলা হয়েছে।"
              : "This listing may have already been sold or removed by the seller."}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-950 text-white text-sm font-semibold hover:bg-brand-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "bn" ? "হোমপেজে ফিরে যান" : "Back to Home"}</span>
          </Link>
        </main>
        <Footer lang={lang} onSelectUnion={setSelectedUnion} />
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id, product.union, product.category);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800">
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        selectedUnion={selectedUnion}
        onSelectUnion={setSelectedUnion}
        onPostClick={() => setIsPostModalOpen(true)}
      />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 w-full pb-20 md:pb-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 mb-6 overflow-x-auto whitespace-nowrap pb-1">
          <Link href="/" className="hover:text-brand-900 transition-colors">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <Link href="/products" className="hover:text-brand-900 transition-colors">
            {lang === "bn" ? "সকল পণ্য" : "All Products"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="text-slate-500">{lang === "bn" ? product.category : product.categoryEn}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="text-charcoal-900 font-semibold truncate max-w-[200px]">
            {lang === "bn" ? product.title : product.titleEn}
          </span>
        </nav>

        {/* Back Link */}
        <div className="mb-4">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-800 hover:text-brand-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "bn" ? "পূর্ববর্তী তালিকায় ফিরে যান" : "Go Back"}</span>
          </button>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Image & Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Hero Image Card */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm relative">
              <div className="relative aspect-[16/11] w-full bg-slate-100">
                <Image
                  src={product.imageUrl}
                  alt={lang === "bn" ? product.title : product.titleEn}
                  fill
                  priority
                  className="object-cover"
                />

                {/* Top Left Listing Type Badge */}
                <div className="absolute top-4 left-4 z-10">
                  {product.listingType === "sell" && (
                    <span className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-emerald-800 shadow-md border border-emerald-200">
                      {lang === "bn" ? "বিক্রির জন্য" : "For Sale"}
                    </span>
                  )}
                  {product.listingType === "exchange" && (
                    <span className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-white shadow-md">
                      {lang === "bn" ? "বিনিময়ের জন্য" : "Exchange / Barter"}
                    </span>
                  )}
                  {product.listingType === "free" && (
                    <span className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-md">
                      {lang === "bn" ? "বিনামূল্যে দেওয়া হবে (উপহার)" : "Free Giveaway"}
                    </span>
                  )}
                </div>

                {/* Top Right Action Buttons (Favorite & Share) */}
                <div className="absolute top-4 right-4 z-10 flex gap-2">
                  <button
                    onClick={handleShare}
                    className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-charcoal-700 flex items-center justify-center shadow-md transition-all"
                    title="Share listing"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => product && toggleFavorite(product.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
                      isFav ? "bg-rose-50 text-rose-600" : "bg-white/90 hover:bg-white text-slate-600"
                    }`}
                    title={isFav ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={isFav}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? "fill-rose-600" : ""}`} />
                  </button>
                </div>

                {/* Bottom Overlay: Condition tag */}
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-md bg-black/60 backdrop-blur-xs text-white text-xs font-medium">
                    {lang === "bn" ? `পণ্যের অবস্থা: ${product.condition}` : `Condition: ${product.conditionEn}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Description & Specifications Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="text-base sm:text-lg font-bold text-charcoal-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-700" />
                <span>{lang === "bn" ? "পণ্যের বিবরণ ও তথ্য" : "Item Description & Details"}</span>
              </h2>

              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6">
                {lang === "bn" ? product.description : product.descriptionEn}
              </p>

              {product.exchangeDetails && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 mb-6">
                  <h3 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-1">
                    {lang === "bn" ? "বিনিময়ের প্রত্যাশা:" : "Exchange Preference:"}
                  </h3>
                  <p className="text-sm text-amber-950 font-medium">
                    {lang === "bn" ? product.exchangeDetails : product.exchangeDetailsEn}
                  </p>
                </div>
              )}

              {/* Quick specs grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-surface-muted border border-slate-200">
                  <span className="text-slate-600 block text-xs font-medium">
                    {lang === "bn" ? "ক্যাটাগরি" : "Category"}
                  </span>
                  <span className="font-bold text-charcoal-900 mt-0.5 block">
                    {lang === "bn" ? product.category : product.categoryEn}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-muted border border-slate-200">
                  <span className="text-slate-600 block text-xs font-medium">
                    {lang === "bn" ? "অবস্থা" : "Condition"}
                  </span>
                  <span className="font-bold text-charcoal-900 mt-0.5 block">
                    {lang === "bn" ? product.condition : product.conditionEn}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-muted border border-slate-200">
                  <span className="text-slate-600 block text-xs font-medium">
                    {lang === "bn" ? "পোস্টের সময়" : "Posted"}
                  </span>
                  <span className="font-bold text-charcoal-900 mt-0.5 block">
                    {lang === "bn" ? product.postedTime : product.postedTimeEn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Pickup Location & Seller Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Price & Title Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <div className="mb-3">
                {product.listingType === "sell" && product.price !== null ? (
                  <div className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
                    {formatBengaliPrice(product.price)}
                  </div>
                ) : product.listingType === "exchange" ? (
                  <div className="text-2xl font-bold text-amber-800">
                    {lang === "bn" ? "বিনিময়ের জন্য উন্মুক্ত" : "Available for Exchange"}
                  </div>
                ) : (
                  <div className="text-2xl font-bold text-blue-700">
                    {lang === "bn" ? "বিনামূল্যে দেওয়া হবে (উপহার)" : "Free Community Gift"}
                  </div>
                )}
              </div>

              <h1 className="text-lg sm:text-2xl font-bold text-charcoal-900 leading-snug mb-4">
                {lang === "bn" ? product.title : product.titleEn}
              </h1>

              <div className="flex items-center gap-2 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <Clock className="w-4 h-4" />
                <span>
                  {lang === "bn" ? `বিজ্ঞাপন প্রকাশিত: ${product.postedTime}` : `Listed: ${product.postedTimeEn}`}
                </span>
              </div>

              {/* Exact Pickup Location Card */}
              <div className="mt-5 p-4 rounded-2xl bg-surface-muted border border-slate-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-charcoal-900 uppercase tracking-wider">
                    {lang === "bn" ? "পণ্য সংগ্রহের এলাকা (পিকআপ স্থান):" : "Pickup Location in Boalkhali:"}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-charcoal-800 mt-1">
                    {lang === "bn" ? product.location : product.locationEn}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {lang === "bn"
                      ? "পণ্যটি দেখে যাচাই করার জন্য এই পরিচিত স্থানে বিক্রেতার সঙ্গে দেখা করুন।"
                      : "Meet the seller at this public landmark to inspect the item in person."}
                  </div>
                </div>
              </div>
            </div>

            {/* Seller Contact & Verification Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-950 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  {product.sellerName[0]}
                </div>
                <div>
                  <div className="text-base font-bold text-charcoal-900">{product.sellerName}</div>
                  <div className="text-xs text-emerald-800 flex items-center gap-1 font-medium mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{lang === "bn" ? "বোয়ালখালীর স্থানীয় বাসিন্দা" : "Verified Boalkhali Resident"}</span>
                  </div>
                </div>
              </div>

              {/* Add to cart (only for items that are actually sold) */}
              <div className="mb-4">
                <AddToCartButton product={product} lang={lang} variant="detail" />
              </div>

              {/* Contact Actions */}
              {contactRevealed ? (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-5 h-5 text-emerald-700" />
                      <span className="font-extrabold text-charcoal-900 text-base">01819-234567</span>
                    </div>
                    <a
                      href="tel:01819234567"
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow"
                    >
                      {lang === "bn" ? "সরাসরি কল" : "Call Now"}
                    </a>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-green-50 border border-green-200">
                    <div className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5 text-green-700" />
                      <span className="font-bold text-charcoal-900 text-sm">হোয়াটসঅ্যাপ চ্যাট</span>
                    </div>
                    <button
                      onClick={() => alert(lang === "bn" ? "ডেমো মোড: হোয়াটসঅ্যাপ চ্যাট শুরু হচ্ছে..." : "Demo mode: Opening WhatsApp chat...")}
                      className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-bold hover:bg-green-700 transition-colors shadow"
                    >
                      {lang === "bn" ? "মেসেজ দিন" : "WhatsApp"}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setContactRevealed(true)}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-950 hover:bg-brand-900 active:scale-98 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow transition-all focus:ring-2 focus:ring-brand-500"
                >
                  <Phone className="w-5 h-5 text-green-400" />
                  <span>
                    {lang === "bn" ? "বিক্রেতার মোবাইল নম্বর ও যোগাযোগ দেখুন" : "Show Seller Contact & WhatsApp"}
                  </span>
                </button>
              )}

              {/* Safety Alert Box */}
              <div className="mt-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>{lang === "bn" ? "নিরাপদ লেনদেন টিপস:" : "Safety Reminder:"}</strong>{" "}
                  {lang === "bn"
                    ? "পণ্য সরাসরি নিজে দেখে সন্তুষ্ট হওয়ার আগে কখনোই বিকাশ, নগদ বা ব্যাংকে অগ্রিম টাকা পাঠাবেন না।"
                    : "Never send advance payment via bKash or Nagad before physically inspecting the item in person."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Items from Same Union / Category */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200">
            <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 mb-6">
              {lang === "bn" ? "একই এলাকা বা ক্যাটাগরির অন্যান্য পণ্য" : "Related Local Items in Boalkhali"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-brand-600/40 transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-slate-100">
                    <Image
                      src={rel.imageUrl}
                      alt={lang === "bn" ? rel.title : rel.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-white/95 text-charcoal-900 shadow">
                        {rel.listingType === "sell"
                          ? lang === "bn" ? "বিক্রি" : "Sale"
                          : rel.listingType === "exchange"
                          ? lang === "bn" ? "বিনিময়" : "Exchange"
                          : lang === "bn" ? "বিনামূল্যে" : "Free"}
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-base font-extrabold text-charcoal-900 mb-1">
                        {rel.listingType === "sell" && rel.price !== null
                          ? formatBengaliPrice(rel.price)
                          : rel.listingType === "exchange"
                          ? lang === "bn" ? "বিনিময়" : "Exchange"
                          : lang === "bn" ? "বিনামূল্যে" : "Free"}
                      </div>
                      <h4 className="text-xs font-bold text-charcoal-800 line-clamp-2 group-hover:text-brand-900">
                        {lang === "bn" ? rel.title : rel.titleEn}
                      </h4>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-700" />
                      <span className="truncate">{lang === "bn" ? rel.location : rel.locationEn}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer lang={lang} onSelectUnion={setSelectedUnion} />

      <MobileBottomNav
        lang={lang}
        activeTab="home"
        onTabChange={(tab) => {
          if (tab === "home") router.push("/");
          else if (tab === "search") router.push("/products");
          else if (tab === "favorites") router.push("/dashboard?tab=favorites");
          else if (tab === "account") router.push("/dashboard");
        }}
        onPostClick={() => setIsPostModalOpen(true)}
        favoriteCount={favorites.length}
      />

      <PostAdModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}