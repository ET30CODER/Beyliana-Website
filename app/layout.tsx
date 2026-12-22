import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactFloat from "@/components/ContactFloat";
import { WeChatProvider } from "@/components/WeChatProvider";
import { getWeChat } from "@/lib/wechat";
import JsonLd from "@/components/JsonLd";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: "Beyliana",
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/images/beyliana-import-sourcing-logo.svg`,
  description: "China sourcing agent for Ethiopian businesses, with offices in Yiwu and Addis Ababa.",
  email: site.email,
  telephone: `+${site.whatsappNumber}`,
  areaServed: ["Ethiopia", "China"],
  address: [
    { "@type": "PostalAddress", streetAddress: "Room 2601-51, Zhongfu Building 4, Futian", addressLocality: "Yiwu", addressRegion: "Zhejiang", addressCountry: "CN" },
    { "@type": "PostalAddress", streetAddress: "Kidus Complex, Room KR-G2-07, Kirkos Sub-City", addressLocality: "Addis Ababa", addressCountry: "ET" },
  ],
};
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: {
    images: [{ url: "/images/share-card.png", width: 1200, height: 630 }],
    siteName: "Beyliana", type: "website", locale: "en_US" },
  title: "Beyliana | China Product Sourcing for Ethiopia",
  description: "Beyliana sources products in China for Ethiopian businesses: factory search, supplier checks, price negotiation, quality control and delivery.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html 
      lang="en" 
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning // 👈 This fixes the hydration warning
    >
      <body className="min-h-full flex flex-col bg-white">
        <JsonLd data={organization} />
        <WeChatProvider value={getWeChat()}>
        <Navbar />
        
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
        <ContactFloat />
        </WeChatProvider>
        
      </body>
    </html>
  );
}