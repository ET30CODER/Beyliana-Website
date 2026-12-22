import Link from 'next/link';
import { site } from '@/lib/site';

const journey = [
  'Find and check the supplier in China',
  'Inspect the goods before loading',
  'Ship by sea through Djibouti or by air',
  'Clear Ethiopian customs',
  'Deliver to your warehouse',
];

export default function Hero() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section 
        className="relative bg-gradient-to-br from-[#001a4d] via-[#002060] to-[#003080] text-white overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Animated Background Elements - Ethiopia Inspired */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-40 left-20 w-96 h-96 bg-[#F05A28] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-40 right-20 w-[500px] h-[500px] bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          
          {/* TOP BADGE - Ethiopia Specific */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F05A28]/20 backdrop-blur-sm border border-[#F05A28]/40 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-white">
                🇪🇹 Ethiopia's China Import Specialists
              </span>
            </div>
          </div>

          {/* MAIN HEADING - Unique Positioning */}
          <div className="text-center max-w-5xl mx-auto mb-8">
            <h1 
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
            >
              Your Bridge from
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F05A28] to-orange-300">
                Chinese Factories
              </span>
              <br />
              to Ethiopian Markets
            </h1>
          </div>

          {/* SUBHEADLINE - Addresses Ethiopian-Specific Challenges */}
          <p className="text-center text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed px-4">
            We solve Ethiopia's toughest import challenges: <span className="text-white font-semibold">forex shortages</span>, 
            <span className="text-white font-semibold"> customs delays</span>, and <span className="text-white font-semibold">supplier verification</span>. 
            From sourcing in Guangzhou to delivery in Bole, we handle everything with transparent ETB pricing 
            and zero hidden charges.
          </p>

          {/* DUAL CTAs - Action-Oriented */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 px-4">
            <Link 
              href="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Get Free Sourcing Quote
            </Link>
            <Link 
              href="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Landed Cost Calculator
            </Link>
          </div>

          {/* TRUST BULLETS - Ethiopia-Specific Differentiators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto px-4">
            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#F05A28]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Forex Solutions</p>
                <p className="text-xs text-gray-400 mt-1">Navigate Ethiopia's forex requirements</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#F05A28]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Djibouti Corridor</p>
                <p className="text-xs text-gray-400 mt-1">Expert handling via Djibouti Port</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#F05A28]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Factory Verification</p>
                <p className="text-xs text-gray-400 mt-1">On-ground team in Guangzhou</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#F05A28]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Industrial Zone Supply</p>
                <p className="text-xs text-gray-400 mt-1">Raw materials for manufacturers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ===== UNIQUE VALUE PROPOSITION SECTION ===== */}
      <section className="bg-white py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-6">
                Why Ethiopian Businesses Choose Beyliana
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                While others just ship, we <span className="font-semibold text-[#002060]">solve Ethiopia's unique import challenges</span>. 
                From navigating forex regulations to clearing complex customs at Djibouti, we've built our entire 
                operation around the realities of importing to Ethiopia.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏭</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#002060] mb-1">Industrial Zone Specialists</h3>
                    <p className="text-gray-600 text-sm">Supplying raw materials to Bole Lemi, Hawassa, and Eastern Industry Zone manufacturers</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">💱</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#002060] mb-1">Forex & Banking Support</h3>
                    <p className="text-gray-600 text-sm">Guidance on LC requirements, forex allocation, and CBE procedures</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📋</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#002060] mb-1">Customs Compliance</h3>
                    <p className="text-gray-600 text-sm">Expert handling of Ethiopian Customs Commission regulations and documentation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Visual/Stats */}
            <div className="bg-gradient-to-br from-[#002060] to-[#003080] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">
                {site.customerStats.length ? 'Trusted by Ethiopian Importers' : 'From Factory to Your Door'}
              </h3>
              <div className="space-y-4">
                {site.customerStats.length
                  ? site.customerStats.map((stat) => (
                      <div key={stat.label} className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
                        <span className="text-gray-300">{stat.label}</span>
                        <span className="text-2xl font-bold text-[#F05A28]">{stat.value}</span>
                      </div>
                    ))
                  : journey.map((item, index) => (
                      <div key={item} className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
                        <span className="text-xl font-bold text-[#F05A28]">{index + 1}</span>
                        <span className="text-gray-200">{item}</span>
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">$5B+</p>
              <p className="text-sm text-gray-600 font-medium">Annual China-Ethiopia Trade</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">30-45 Days</p>
              <p className="text-sm text-gray-600 font-medium">Sea Freight via Djibouti</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">10-14 Days</p>
              <p className="text-sm text-gray-600 font-medium">Air Freight Delivery</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">All-In</p>
              <p className="text-sm text-gray-600 font-medium">Transparent ETB Pricing</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ALREADY HAVE SUPPLIER SECTION - Unique Angle ===== */}
      <section className="bg-gradient-to-r from-[#002060] to-[#003080] py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-semibold mb-4">
                <span className="text-[#F05A28]">🤝</span>
                <span>Already Working with Chinese Suppliers?</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Let Us Handle the Logistics
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                You've found your supplier. Now let us handle the complex part: navigating Djibouti Port, 
                Ethiopian customs clearance, forex documentation, and delivery to your warehouse in Addis Ababa, 
                Dire Dawa, or any industrial zone.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/shipping-request"
                  className="inline-flex items-center justify-center gap-2 bg-[#F05A28] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#d94e1f] transition-all shadow-lg"
                >
                  Submit Shipping Request
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
                <Link 
                  href="/tools"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white/30 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/20 transition-all"
                >
                  Calculate Landed Cost
                </Link>
              </div>
            </div>

            {/* Right: Benefits List */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-xl font-bold mb-6">What We Handle For You:</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#F05A28] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Supplier Coordination</p>
                    <p className="text-sm text-gray-300">We communicate directly with your Chinese supplier in Mandarin</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#F05A28] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Djibouti Port Clearance</p>
                    <p className="text-sm text-gray-300">Expert handling of port procedures and documentation</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#F05A28] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Ethiopian Customs</p>
                    <p className="text-sm text-gray-300">Complete customs clearance and duty payment</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#F05A28] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Door Delivery</p>
                    <p className="text-sm text-gray-300">Final delivery to your warehouse anywhere in Ethiopia</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}