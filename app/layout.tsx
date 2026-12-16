import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { APK_URL, SITE_URL } from "./i18n";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Free Android app for farmers: detect crop leaf diseases, ask an AI chatbot in Urdu or English, check farm land by satellite, and see daily crop prices.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Zabaan-E-Kissan",
      alternateName: ["Zabaan e Kissan", "زبانِ کسان"],
      url: SITE_URL,
    },
    {
      "@type": "MobileApplication",
      name: "Zabaan-E-Kissan",
      description,
      url: SITE_URL,
      image: `${SITE_URL}/Zabaan-E-Kissan.png`,
      downloadUrl: APK_URL,
      operatingSystem: "Android",
      applicationCategory: "UtilitiesApplication",
      inLanguage: ["en", "ur"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Zabaan-E-Kissan AI App for Crop Disease Detection and Prices",
  description,
  keywords:
    "zabaan-e-kissan, agriculture app, AI chatbot, disease detection, crop prices, remote sensing, bilingual farming app",
  authors: [{ name: "Zabaan-E-Kissan Team" }],
  robots: "index, follow",
  openGraph: {
    title: "Zabaan-E-Kissan - AI Tools for Smarter Farming",
    description:
      "Detect crop diseases, ask AI in English or Urdu, analyze agricultural land through coordinates, and track daily government price updates.",
    type: "website",
    url: "/",
    siteName: "Zabaan-E-Kissan",
    images: [
      {
        url: "/Zabaan-E-Kissan.png",
        width: 992,
        height: 826,
        alt: "Zabaan-E-Kissan logo",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zabaan-E-Kissan - AI Agriculture Assistant",
    description:
      "Bilingual farmer assistant with disease detection, remote sensing, and crop market pricing.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
