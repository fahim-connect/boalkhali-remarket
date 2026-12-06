import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "বোয়ালখালী রিমার্কেট | Boalkhali ReMarket — কিনুন, বিক্রি করুন, বিনিময় করুন",
  description: "বোয়ালখালী উপজেলার স্থানীয় কমিউনিটি মার্কেটপ্লেস। ঘরে বসেই আপনার এলাকার মানুষের সাথে পণ্য ক্রয়, বিক্রয়, বিনিময় করুন অথবা বিনামূল্যে দান করুন।",
  keywords: ["Boalkhali", "বোয়ালখালী", "মার্কেটপ্লেস", "ReMarket", "Chattogram", "ক্রয় বিক্রয়", "বিনিময়", "উপহার"],
  authors: [{ name: "Boalkhali ReMarket Team" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "বোয়ালখালী রিমার্কেট — Buy. Sell. Exchange. Reuse.",
    description: "আপনার প্রয়োজনের জিনিস খুঁজুন নিজের এলাকাতেই। বোয়ালখালীর মানুষের জন্য স্থানীয় মার্কেটপ্লেস।",
    type: "website",
    locale: "bn_BD",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#114232",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FBFBF9] text-charcoal-800 antialiased selection:bg-brand-100 selection:text-brand-950">
        {children}
      </body>
    </html>
  );
}
