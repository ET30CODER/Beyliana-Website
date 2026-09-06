import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#002060] text-gray-300">
      {/* MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* COLUMN 1: BRAND & SOCIAL */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              {/* Note: If your logo is dark, you might need a white version for the footer. 
                  For now, we use the standard one. You can swap it later! */}
              <Image
                src="/images/beyliana-import-sourcing-logo.svg"
                alt="Beyliana Import & Sourcing"
                width={160}
                height={50}
                className="h-10 w-auto brightness-0 invert" // Makes logo white for dark background
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner for seamless import and export logistics between China and Ethiopia. We handle sourcing, shipping, and customs so you can focus on growth.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-[#F05A28] transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-[#F05A28] transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://wa.me/8615258994802" aria-label="WhatsApp" className="text-gray-400 hover:text-[#F05A28] transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:text-[#F05A28] transition-colors">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-[#F05A28] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#F05A28] transition-colors">Our Services</Link></li>
              <li><Link href="/tools" className="hover:text-[#F05A28] transition-colors">Shipping Tools</Link></li>
              <li><Link href="/contact" className="hover:text-[#F05A28] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* COLUMN 3: RESOURCES (SEO GOLDMINE) */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><Link href="/import-guides" className="hover:text-[#F05A28] transition-colors">Import Guides</Link></li>
              <li><Link href="/blog" className="hover:text-[#F05A28] transition-colors">Logistics Blog</Link></li>
              <li><Link href="/faq" className="hover:text-[#F05A28] transition-colors">FAQs</Link></li>
              <li><Link href="/quote" className="hover:text-[#F05A28] transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* COLUMN 4: GLOBAL PRESENCE */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Offices</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <span className="text-[#F05A28] text-xl">🇨🇳</span>
                <div>
                  <p className="text-white font-semibold">China Office</p>
                  <p className="text-sm text-gray-400">Chengdu / Guangzhou, China</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F05A28] text-xl">🇹</span>
                <div>
                  <p className="text-white font-semibold">Ethiopia Office</p>
                  <p className="text-sm text-gray-400">Addis Ababa, Ethiopia</p>
                </div>
              </li>
              <li className="pt-2 border-t border-gray-700">
                <p className="text-sm text-gray-400 mb-1">Call / WhatsApp:</p>
                <a href="tel:+8615258994802" className="text-white font-bold hover:text-[#F05A28] transition-colors">
                  +86 152 5899 4802
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 bg-[#001540]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Beyliana Import & Sourcing. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}