'use client'; // Required for useState (mobile menu toggle)

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LEFT SIDE: LOGO */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" aria-label="Beyliana Home">
              <Image
                src="/images/beyliana-import-sourcing-logo.svg"
                alt="Beyliana Import & Sourcing Logo"
                width={180}
                height={60}
                priority // Loads this image first for maximum speed
                className="h-12 w-auto" // Ensures it scales perfectly
              />
            </Link>
          </div>

          {/* CENTER: DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex space-x-5" aria-label="Main Navigation">
            <Link href="/" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              Home
            </Link>
            <Link href="/about-us" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              About
            </Link>
            <Link href="/services" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              Services
            </Link>
            <Link href="/tools" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              Tools
            </Link>
            <Link href="/import-guides" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              Guides
            </Link>
            <Link href="/blog" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              Blog
            </Link>
            <Link href="/faq" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              FAQ
            </Link>
            <Link href="/contact" className="text-[#002060] hover:text-[#F05A28] font-semibold transition-colors duration-200">
              Contact
            </Link>
          </nav>

          {/* RIGHT SIDE: WHATSAPP, PHONE & CTA BUTTON (Desktop) */}
          <div className="hidden lg:flex items-center space-x-5">
            
            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/8615258994802" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#25D366] hover:text-[#128C7E] transition-colors duration-200 flex items-center gap-2"
              aria-label="Chat on WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
            </a>

            {/* Phone Number */}
            <a 
              href="tel:+8615258994802" 
              className="text-[#002060] font-bold hover:text-[#F05A28] transition-colors duration-200 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +86 152 5899 4802
            </a>

            {/* CTA Button */}
            <Link 
              href="/quote" 
              className="bg-[#F05A28] text-white px-6 py-2.5 rounded-md font-bold hover:bg-[#d94e1f] transition-colors duration-200 shadow-md"
            >
              Get a Quote
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#002060] hover:text-[#F05A28] focus:outline-none p-2"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                // X Icon (Close)
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger Icon (Open)
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link href="/" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/about-us" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              About Us
            </Link>
            <Link href="/services" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              Services
            </Link>
            <Link href="/tools" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              Tools & Calculators
            </Link>
            <Link href="/import-guides" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              Import Guides
            </Link>
            <Link href="/blog" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              Blog
            </Link>
            <Link href="/faq" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              FAQ
            </Link>
            <Link href="/contact" className="block px-3 py-3 text-base font-semibold text-[#002060] hover:bg-gray-50 hover:text-[#F05A28] rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
              Contact
            </Link>
            
            {/* Mobile Contact Actions */}
            <div className="pt-4 border-t border-gray-100 mt-4 flex flex-col gap-3">
              <a 
                href="https://wa.me/8615258994802" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white px-4 py-3 rounded-md font-bold hover:bg-[#128C7E] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                Chat on WhatsApp
              </a>
              <a 
                href="tel:+8615258994802" 
                className="flex items-center justify-center gap-2 w-full border-2 border-[#002060] text-[#002060] px-4 py-3 rounded-md font-bold hover:bg-gray-50 transition-colors"
              >
                📞 Call +86 152 5899 4802
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}