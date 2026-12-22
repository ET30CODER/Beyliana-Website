import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactFloat from "@/components/ContactFloat";
import { WeChatProvider } from "@/components/WeChatProvider";
import { getWeChat } from "@/lib/wechat";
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
  title: "Beyliana Import & Sourcing | China to Ethiopia Logistics",
  description: "Beyliana Import and Sourcing connects businesses with verified suppliers in China, handling sourcing, shipping, and customs clearance to Ethiopia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html 
      lang="en" 
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning // 👈 This fixes the hydration warning
    >
      <body className="min-h-full flex flex-col bg-white">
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