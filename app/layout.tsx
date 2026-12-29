import type { Metadata } from "next";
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
  description: "China sourcing agent for Ethiopian businesses. Beyliana finds suppliers, negotiates prices, checks goods and arranges delivery, with offices in Yiwu, China and Addis Ababa, Ethiopia.",
  email: site.email,
  telephone: `+${site.whatsappNumber}`,
  areaServed: { "@type": "Country", name: "Ethiopia" },
  knowsLanguage: ["en", "am", "zh"],
  knowsAbout: ["China product sourcing", "Importing from China to Ethiopia", "Yiwu market", "Supplier checks", "Quality inspection", "Ethiopian import tax"],
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", name: "WhatsApp, Addis Ababa", url: `https://wa.me/${site.ethiopiaNumber}`, areaServed: "ET", availableLanguage: ["Amharic", "English"] },
    { "@type": "ContactPoint", contactType: "sales", telephone: `+${site.whatsappNumber}`, email: site.email, availableLanguage: ["English", "Amharic", "Chinese"] },
  ],
  sameAs: ["https://www.instagram.com/beyliana_group_trading/", "https://www.tiktok.com/@beyliana_group_trading"],
  address: [
    { "@type": "PostalAddress", streetAddress: "Room 2601-51, Zhongfu Building 4, Futian", addressLocality: "Yiwu", addressRegion: "Zhejiang", addressCountry: "CN" },
    { "@type": "PostalAddress", streetAddress: "Kidus Complex, Room KR-G2-07, Kirkos Sub-City", addressLocality: "Addis Ababa", addressCountry: "ET" },
  ],
};
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots: { 'max-image-preview': 'large', 'max-snippet': -1 },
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
      className="h-full antialiased"
      suppressHydrationWarning // 👈 This fixes the hydration warning
    >
      <body className="min-h-full flex flex-col bg-white">
        <JsonLd data={organization} />
        <WeChatProvider value={getWeChat()}>{children}</WeChatProvider>
      </body>
    </html>
  );
}