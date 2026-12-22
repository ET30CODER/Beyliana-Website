import Link from 'next/link';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-[#001a4d] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Beyliana</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              We source products in China for Ethiopian businesses, from finding the factory to checking the quality and delivering your order.
            </p>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about-us" className="hover:text-[#F05A28] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#F05A28] transition-colors">Our Services</Link></li>
              <li><Link href="/contact" className="hover:text-[#F05A28] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services#sourcing" className="hover:text-[#F05A28] transition-colors">Product Sourcing</Link></li>
              <li><Link href="/services#qc" className="hover:text-[#F05A28] transition-colors">Quality Control</Link></li>
              <li><Link href="/services#delivery" className="hover:text-[#F05A28] transition-colors">Delivery to Ethiopia</Link></li>
              <li><Link href="/tools" className="hover:text-[#F05A28] transition-colors">Cost Calculator</Link></li>
            </ul>
          </div>

          {/* Resources & Contact Column */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog" className="hover:text-[#F05A28] transition-colors">Blog & Insights</Link></li>
              <li><Link href="/faq" className="hover:text-[#F05A28] transition-colors">FAQ</Link></li>
            </ul>
            
            <div className="mt-6 space-y-3">
              <h4 className="text-white font-bold uppercase tracking-wider text-sm">Contact</h4>
              <p className="text-sm text-gray-400">
                <span className="font-semibold text-white">China:</span> {site.chinaAddress}
              </p>
              <p className="text-sm text-gray-400">
                <span className="font-semibold text-white">Ethiopia:</span> {site.ethiopiaAddress}
              </p>
              <p className="text-sm text-gray-400">{site.phoneDisplay}</p>
              <a href={`mailto:${site.email}`} className="block text-sm text-gray-400 break-all hover:text-[#F05A28]">{site.email}</a>
            </div>
          </div>
        </div>

        <nav aria-label="Products we source" className="border-t border-gray-800 py-6 text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {products.map((item) => <li key={item.slug}><Link href={`/sourcing/${item.slug}`} className="hover:text-[#F05A28]">{item.name}</Link></li>)}
          </ul>
        </nav>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© 2026 Yiwu Beyliana Trading Company Limited. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}