'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // JSON-LD Schema for SEO (Organization + Dual Offices)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Beyliana Import & Sourcing",
    "url": "https://beyliana-website.vercel.app",
    "logo": "/images/beyliana-import-sourcing-logo.svg",
    "description": "Ethiopia's trusted import partner connecting businesses with verified Chinese manufacturers. End-to-end sourcing, shipping, and customs clearance.",
    "foundingDate": "2024",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+86-152-5899-4802",
      "contactType": "customer service",
      "availableLanguage": ["English", "Amharic", "Mandarin"]
    },
    "sameAs": [
      "https://facebook.com/beyliana",
      "https://linkedin.com/company/beyliana"
    ],
    "location": [
      {
        "@type": "Place",
        "name": "Beyliana China Office",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Chengdu",
          "addressCountry": "CN"
        }
      },
      {
        "@type": "Place",
        "name": "Beyliana Ethiopia Office",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Addis Ababa",
          "addressCountry": "ET"
        }
      }
    ]
  };

  return (
    <>
      {/* JSON-LD Schema for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <footer className="bg-[#001a4d] text-gray-300" role="contentinfo">
        
        {/* ===== TOP CTA BAND (Conversion Optimized) ===== */}
        <div className="bg-gradient-to-r from-[#002060] to-[#003080] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Ready to Import from China?
                </h3>
                <p className="text-gray-300 text-sm md:text-base">
                  Get a free quote in 24 hours. No hidden fees, ever.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <a
                  href="https://wa.me/8615258994802?text=Hello%20Beyliana,%20I%20would%20like%20a%20quote"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#128C7E] transition-all shadow-lg hover:shadow-xl"
                  aria-label="Start WhatsApp chat for a quote"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                  </svg>
                  WhatsApp Us
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-[#F05A28] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#d94e1f] transition-all shadow-lg hover:shadow-xl"
                >
                  Request a Quote
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ===== MAIN FOOTER GRID ===== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            
            {/* COLUMN 1: BRAND (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <Link href="/" className="inline-block" aria-label="Beyliana Home">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold">
                    <span className="text-[#F05A28]">Bey</span>
                    <span className="text-white">liana</span>
                  </span>
                </div>
                <p className="text-xs text-gray-400 tracking-widest mt-1 uppercase">
                  Import · Export · Logistics
                </p>
              </Link>
              
              <p className="text-sm leading-relaxed text-gray-400 max-w-sm">
                Ethiopia's trusted import partner. We connect businesses with verified Chinese manufacturers, handling sourcing, shipping, and customs clearance from factory to your door in Addis Ababa.
              </p>

              {/* Newsletter Signup */}
              <div className="pt-4">
                <p className="text-white font-semibold text-sm mb-3">
                  Get Import Tips & Rate Updates
                </p>
                <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    aria-label="Email for newsletter"
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-[#F05A28] focus:ring-1 focus:ring-[#F05A28]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#F05A28] text-white rounded-lg font-semibold text-sm hover:bg-[#d94e1f] transition-colors"
                    aria-label="Subscribe to newsletter"
                  >
                    Join
                  </button>
                </form>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-2">
                <a href="#" aria-label="Follow us on Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F05A28] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" aria-label="Connect on LinkedIn" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F05A28] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F05A28] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://wa.me/8615258994802" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#25D366] hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z"/></svg>
                </a>
              </div>
            </div>

            {/* COLUMN 2: COMPANY (2 cols) */}
            <div className="lg:col-span-2">
              <nav aria-label="Company links">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
                  Company
                </h3>
                <ul className="space-y-3">
                  <li><Link href="/about-us" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">About Beyliana</Link></li>
                  <li><Link href="/about-us#team" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Our Team</Link></li>
                  <li><Link href="/services" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Services</Link></li>
                  <li><Link href="/contact" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Contact Us</Link></li>
                  <li><Link href="/careers" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Careers</Link></li>
                </ul>
              </nav>
            </div>

            {/* COLUMN 3: SERVICES - SEO KEYWORD RICH (3 cols) */}
            <div className="lg:col-span-3">
              <nav aria-label="Import and logistics services">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
                  Import Services
                </h3>
                <ul className="space-y-3">
                  <li><Link href="/services#sourcing" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Product Sourcing from China</Link></li>
                  <li><Link href="/services#shipping" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Sea & Air Freight to Ethiopia</Link></li>
                  <li><Link href="/services#customs" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Ethiopian Customs Clearance</Link></li>
                  <li><Link href="/services#warehousing" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Warehousing & Distribution</Link></li>
                  <li><Link href="/services#inspection" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Factory Inspection & QC</Link></li>
                  <li><Link href="/tools" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Shipping Cost Calculator</Link></li>
                </ul>
              </nav>
            </div>

            {/* COLUMN 4: RESOURCES + OFFICES (3 cols) */}
            <div className="lg:col-span-3">
              <nav aria-label="Resources and guides">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
                  Resources
                </h3>
                <ul className="space-y-3">
                  <li><Link href="/import-guides" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Import Guides</Link></li>
                  <li><Link href="/blog" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Logistics Blog</Link></li>
                  <li><Link href="/faq" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">FAQs</Link></li>
                  <li><Link href="/hs-code-lookup" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">HS Code Lookup</Link></li>
                  <li><Link href="/sitemap" className="text-gray-400 hover:text-[#F05A28] text-sm transition-colors">Sitemap</Link></li>
                </ul>
              </nav>

              {/* Office Locations - NAP for Local SEO */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                  Global Presence
                </h3>
                <address className="not-italic space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">🇨🇳</span>
                    <div>
                      <p className="text-white font-semibold text-sm">China Office</p>
                      <p className="text-xs text-gray-400">Chengdu / Guangzhou</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">🇪🇹</span>
                    <div>
                      <p className="text-white font-semibold text-sm">Ethiopia Office</p>
                      <p className="text-xs text-gray-400">Addis Ababa, Bole</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <a href="tel:+8615258994802" className="text-white font-bold text-sm hover:text-[#F05A28] transition-colors block">
                      📞 +86 152 5899 4802
                    </a>
                    <a href="mailto:info@beyliana.com" className="text-gray-400 text-xs hover:text-[#F05A28] transition-colors block mt-1">
                      ✉️ info@beyliana.com
                    </a>
                  </div>
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* ===== TRUST BAR ===== */}
        <div className="border-t border-white/10 bg-black/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                <span>Verified Supplier Network</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                <span>All-Inclusive Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                <span>On-Ground Team in China</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                <span>Door-to-Door Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* ===== BOTTOM BAR ===== */}
        <div className="bg-black border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
              <p>
                &copy; {currentYear} <span className="text-gray-400">Beyliana Import & Sourcing</span>. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
                <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
                <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}