import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
   import Footer from "@/components/Footer";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Beyliana Import & Sourcing | China to Ethiopia Logistics",
  description: "Beyliana Import and Sourcing connects businesses with verified suppliers in China, handling sourcing, shipping, and customs clearance to Ethiopia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* This is where the Navbar lives */}
        <Navbar />
        
        {/* This is where your page content will load */}
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}