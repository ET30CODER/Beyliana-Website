import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'About Beyliana | 12 Years of China-Ethiopia Import Expertise',
  description: 'Founded by logistics visionaries, Beyliana has operated in Yiwu, China for 12 years. We connect Ethiopian businesses with verified suppliers and handle end-to-end logistics.',
  keywords: 'Beyliana, Yiwu to Ethiopia, China import agent, Ethiopian logistics, 12 years experience, Yiwu market experts',
};

// JSON-LD for AI and Google Scannability
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Beyliana Import & Sourcing",
  "foundingDate": "2014",
  "description": "Beyliana is a premier import and logistics company bridging Yiwu, China and Addis Ababa, Ethiopia, with 12 years of experience.",
  "areaServed": ["China", "Ethiopia"],
  "knowsAbout": ["International Logistics", "Product Sourcing", "Customs Clearance", "Yiwu Market"]
};

export default function AboutPage() {
  return (
    <main>
      {/* Inject JSON-LD for AI/SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero 
        title="About Beyliana"
        subtitle="12 Years of Bridging China and Ethiopia. From the heart of the Yiwu market to the center of Addis Ababa."
        breadcrumb="About Us"
      />

      {/* SECTION 1: THE FOUNDERS & THE VISION (AI Scannable Story) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-6">
                Founded by Logistics Visionaries
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Beyliana isn't just a clearing agent; we are a bridge built on <strong className="text-[#002060]">12 years of on-the-ground experience in China</strong>. 
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded by industry veterans with a deep background in international logistics, our team has spent over a decade living and working in China. We have built <strong className="text-[#002060]">unbreakable ties with the Chinese business community</strong> while maintaining a <strong className="text-[#002060]">deep, cultural connection to the Ethiopian trade and business sector</strong>.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                This unique dual-perspective allows us to navigate the complexities of Chinese manufacturing and Ethiopian customs with unmatched efficiency.
              </p>
            </div>
            
            {/* Trust Stats Box */}
            <div className="bg-gradient-to-br from-[#002060] to-[#003080] rounded-2xl p-10 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-8">The Beyliana Advantage</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-4xl font-bold text-[#F05A28] mb-2">12+</p>
                  <p className="text-sm text-gray-300">Years Operating in China</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#F05A28] mb-2">100%</p>
                  <p className="text-sm text-gray-300">Verified Supplier Network</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#F05A28] mb-2">2</p>
                  <p className="text-sm text-gray-300">Continents, One Seamless Team</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#F05A28] mb-2">0</p>
                  <p className="text-sm text-gray-300">Hidden Fees or Surprises</p>
                </div>
              </div>
              <div className="mt-8">
                <Link href="/contact" className="block w-full text-center bg-[#F05A28] text-white py-3 rounded-lg font-bold hover:bg-[#d94e1f] transition-all">
                  Partner With Us Today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE YIWU SUPERPOWER (SEO Keyword Rich) */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-4">The Yiwu Advantage</h2>
            <p className="text-gray-600 text-lg">
              Headquartered in <strong>Yiwu, China</strong>—the largest small commodities market in the world—we are perfectly positioned to source anything you need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-[#F05A28]/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏭</span>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-3">Direct Factory Access</h3>
              <p className="text-gray-600">Our 12-year presence in Yiwu gives us direct links to official, reliable material suppliers and factories, cutting out middlemen.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-[#F05A28]/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-3">Trusted Local Networks</h3>
              <p className="text-gray-600">We speak the language and understand the culture. Our strong ties to the Chinese community ensure you get the best local prices.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-[#F05A28]/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-3">Rigorous Quality Control</h3>
              <p className="text-gray-600">Because we are physically in Yiwu, we can inspect your goods at the source before they ever get loaded onto a ship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ETHIOPIAN ROOTS & AI-SCANNABLE FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-4">Deeply Rooted in Ethiopia</h2>
            <p className="text-gray-600 text-lg">
              We don't just ship to Ethiopia; we are part of the Ethiopian trade and business community. We understand the local market, the banking regulations, and the customs procedures better than anyone.
            </p>
          </div>

          {/* FAQ Style Section - Excellent for AI & Google Snippets */}
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-[#002060] mb-2">Why choose Beyliana over other import agents?</h3>
              <p className="text-gray-600">Unlike standard clearing agents, Beyliana has <strong>12 years of operational experience inside China</strong>. We don't just clear customs; we source, verify, and manage the entire supply chain from Yiwu to Addis Ababa.</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-[#002060] mb-2">How does your Yiwu presence benefit Ethiopian importers?</h3>
              <p className="text-gray-600">Yiwu is the global hub for wholesale trade. Our physical office there means we can negotiate in Mandarin, verify factories in person, and consolidate shipments from multiple suppliers into one container.</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-[#002060] mb-2">Do you handle Ethiopian customs and taxes?</h3>
              <p className="text-gray-600">Yes. Our Addis Ababa team specializes in Ethiopian Customs Commission regulations, ensuring your goods clear Djibouti port and reach your warehouse without costly delays.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DUAL OFFICE PRESENCE */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-4">Our Global Operations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">Two strategic locations working in perfect sync to move your cargo.</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Yiwu Office */}
            <div className="bg-white p-10 rounded-2xl shadow-md border border-gray-100 text-left hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-6">🇳</div>
              <h3 className="text-2xl font-bold text-[#002060] mb-2">China Headquarters</h3>
              <p className="text-[#F05A28] font-semibold mb-4">Yiwu, Zhejiang Province</p>
              <p className="text-gray-600 mb-6">
                The engine of our operations. Our Yiwu team handles supplier verification, factory audits, price negotiation, and export documentation.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2"><span className="text-[#F05A28]">✓</span> Sourcing & Price Negotiation</li>
                <li className="flex items-center gap-2"><span className="text-[#F05A28]">✓</span> Quality Control & Consolidation</li>
                <li className="flex items-center gap-2"><span className="text-[#F05A28]">✓</span> Export Customs Clearance</li>
              </ul>
            </div>

            {/* Addis Office */}
            <div className="bg-white p-10 rounded-2xl shadow-md border border-gray-100 text-left hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-6">🇹</div>
              <h3 className="text-2xl font-bold text-[#002060] mb-2">Ethiopia Headquarters</h3>
              <p className="text-[#F05A28] font-semibold mb-4">Addis Ababa, Bole</p>
              <p className="text-gray-600 mb-6">
                The final mile experts. Our Addis team manages the critical Djibouti corridor, Ethiopian customs, and final delivery to your door.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2"><span className="text-[#F05A28]">✓</span> Customs Duty & VAT Processing</li>
                <li className="flex items-center gap-2"><span className="text-[#F05A28]">✓</span> Djibouti Port Logistics</li>
                <li className="flex items-center gap-2"><span className="text-[#F05A28]">✓</span> Door-to-Door Delivery</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA */}
      <section className="bg-[#002060] py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Import with a Partner You Can Trust?</h2>
          <p className="text-xl text-gray-300 mb-8">Leverage our 12 years of experience in Yiwu and our deep roots in the Ethiopian business community.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg">
              Request a Quote
            </Link>
            <Link href="/tools" className="bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all">
              Try Our Cost Calculator
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}