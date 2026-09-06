import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white border-t-4 border-[#F05A28]">
      {/* MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* COLUMN 1: BRAND & SOCIAL */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <div className="text-2xl font-bold text-white flex items-center gap-2">
                {/* Fallback text logo if image fails */}
                <span className="text-[#F05A28]">Bey</span>liana
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner for seamless import and export logistics between China and Ethiopia. We handle sourcing, shipping, and customs so you can focus on growth.
            </p>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/" className="hover:text-[#F05A28] transition-colors">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-[#F05A28] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#F05A28] transition-colors">Our Services</Link></li>
              <li><Link href="/tools" className="hover:text-[#F05A28] transition-colors">Shipping Tools</Link></li>
              <li><Link href="/contact" className="hover:text-[#F05A28] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* COLUMN 3: RESOURCES */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Resources</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/import-guides" className="hover:text-[#F05A28] transition-colors">Import Guides</Link></li>
              <li><Link href="/blog" className="hover:text-[#F05A28] transition-colors">Logistics Blog</Link></li>
              <li><Link href="/faq" className="hover:text-[#F05A28] transition-colors">FAQs</Link></li>
              <li><Link href="/quote" className="hover:text-[#F05A28] transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* COLUMN 4: GLOBAL PRESENCE */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Offices</h3>
            <ul className="space-y-6 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🇳</span>
                <div>
                  <p className="text-white font-semibold">China Office</p>
                  <p className="text-sm">Chengdu / Guangzhou, China</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🇪🇹</span>
                <div>
                  <p className="text-white font-semibold">Ethiopia Office</p>
                  <p className="text-sm">Addis Ababa, Ethiopia</p>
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
      <div className="bg-black py-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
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