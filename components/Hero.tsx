import Link from 'next/link';

export default function Hero() {
  return (
    <>
      {/* ===== COMPACT HERO SECTION ===== */}
      <section 
        className="relative bg-gradient-to-br from-[#001a4d] via-[#002060] to-[#003080] text-white overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-40 left-20 w-96 h-96 bg-[#F05A28] rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-[500px] h-[500px] bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-28 md:pb-24">
          
          {/* TOP BADGE - Bilingual */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F05A28]/20 backdrop-blur-sm border border-[#F05A28]/40 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-white">
                🇪🇹 Ethiopia's China Import Experts | የኢትዮጵያ ቻይና ምፖርት ባለሙያዎች
              </span>
            </div>
          </div>

          {/* MAIN HEADING */}
          <div className="text-center max-w-5xl mx-auto mb-6">
            <h1 
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-4"
            >
              From China to Ethiopia
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F05A28] to-orange-300">
                ሳይጨነቁ ያስገቡ
              </span>
            </h1>
            <p className="text-xl text-gray-300 italic">
              Import Without Worries | ቻይና ያለ ጋት ያስቡ
            </p>
          </div>

          {/* SUBHEADLINE - Compact */}
          <p className="text-center text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed px-4">
            We handle sourcing, Djibouti shipping, customs clearance & delivery to Addis. 
            Transparent ETB pricing, zero hidden fees.
          </p>

          {/* PRIMARY CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 px-4">
            <Link 
              href="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Free Quote
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link 
              href="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all"
            >
              Calculate Cost
            </Link>
          </div>

          {/* QUICK LINKS - Internal Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm px-4">
            <Link href="/services" className="flex items-center gap-2 text-gray-300 hover:text-[#F05A28] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Our Services
            </Link>
            <Link href="/import-guides" className="flex items-center gap-2 text-gray-300 hover:text-[#F05A28] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Import Guides
            </Link>
            <Link href="/blog" className="flex items-center gap-2 text-gray-300 hover:text-[#F05A28] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Blog
            </Link>
            <Link href="/about-us" className="flex items-center gap-2 text-gray-300 hover:text-[#F05A28] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              About Us
            </Link>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 80L60 70C120 60 240 40 360 35C480 30 600 40 720 45C840 50 960 50 1080 55C1200 60 1320 70 1380 75L1440 80V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ===== COMPACT STATS BAR ===== */}
      <section className="bg-white py-8 border-b border-gray-200" aria-label="Key statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-[#002060]">$5B+</p>
              <p className="text-xs text-gray-600 font-medium">China-Ethiopia Trade</p>
            </div>
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-[#002060]">30-45 Days</p>
              <p className="text-xs text-gray-600 font-medium">Via Djibouti Port</p>
            </div>
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-[#002060]">500+</p>
              <p className="text-xs text-gray-600 font-medium">Verified Suppliers</p>
            </div>
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-[#002060]">100%</p>
              <p className="text-xs text-gray-600 font-medium">Transparent Pricing</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION - Grid with Links ===== */}
      <section className="bg-gray-50 py-16" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 id="services-heading" className="text-3xl md:text-4xl font-bold text-[#002060] mb-4">
              Our Import Services | አገልግሎቶቻችን
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              End-to-end solutions for Ethiopian businesses importing from China
            </p>
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 text-[#F05A28] font-semibold hover:underline mt-2"
            >
              View All Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Service 1: Product Sourcing */}
            <Link href="/services#sourcing" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#F05A28]/30 transition-all">
              <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center mb-4 group-hover:bg-[#F05A28]/20 transition-colors">
                <svg className="w-6 h-6 text-[#002060] group-hover:text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-2">Product Sourcing</h3>
              <p className="text-gray-600 text-sm mb-3">Find verified suppliers in Guangzhou, Chengdu & Yiwu. Factory audits & quality checks.</p>
              <span className="text-[#F05A28] text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                Learn more →
              </span>
            </Link>

            {/* Service 2: Shipping & Logistics */}
            <Link href="/services#shipping" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#F05A28]/30 transition-all">
              <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center mb-4 group-hover:bg-[#F05A28]/20 transition-colors">
                <svg className="w-6 h-6 text-[#002060] group-hover:text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-2">Sea & Air Freight</h3>
              <p className="text-gray-600 text-sm mb-3">Djibouti Port clearance, Addis delivery. Air: 10-14 days, Sea: 30-45 days.</p>
              <span className="text-[#F05A28] text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                Learn more →
              </span>
            </Link>

            {/* Service 3: Customs Clearance */}
            <Link href="/services#customs" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#F05A28]/30 transition-all">
              <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center mb-4 group-hover:bg-[#F05A28]/20 transition-colors">
                <svg className="w-6 h-6 text-[#002060] group-hover:text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-2">Customs Clearance</h3>
              <p className="text-gray-600 text-sm mb-3">Ethiopian Customs Commission compliance, duty payment, documentation.</p>
              <span className="text-[#F05A28] text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                Learn more →
              </span>
            </Link>

            {/* Service 4: Forex Support */}
            <Link href="/import-guides/forex-banking" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#F05A28]/30 transition-all">
              <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center mb-4 group-hover:bg-[#F05A28]/20 transition-colors">
                <svg className="w-6 h-6 text-[#002060] group-hover:text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-2">Forex & Banking</h3>
              <p className="text-gray-600 text-sm mb-3">LC guidance, CBE procedures, forex allocation support.</p>
              <span className="text-[#F05A28] text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                Read Guide →
              </span>
            </Link>

            {/* Service 5: Quality Control */}
            <Link href="/services#inspection" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#F05A28]/30 transition-all">
              <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center mb-4 group-hover:bg-[#F05A28]/20 transition-colors">
                <svg className="w-6 h-6 text-[#002060] group-hover:text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-2">Factory Inspection</h3>
              <p className="text-gray-600 text-sm mb-3">On-ground quality checks in China before shipment.</p>
              <span className="text-[#F05A28] text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                Learn more →
              </span>
            </Link>

            {/* Service 6: Industrial Supply */}
            <Link href="/services#industrial" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#F05A28]/30 transition-all">
              <div className="w-12 h-12 rounded-lg bg-[#002060]/10 flex items-center justify-center mb-4 group-hover:bg-[#F05A28]/20 transition-colors">
                <svg className="w-6 h-6 text-[#002060] group-hover:text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-2">Industrial Zone Supply</h3>
              <p className="text-gray-600 text-sm mb-3">Raw materials for Bole Lemi, Hawassa, Eastern Industry Zone.</p>
              <span className="text-[#F05A28] text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                Learn more →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== IMPORT GUIDES TEASER ===== */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-4">
                Import Guides & Resources
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Learn everything about importing from China to Ethiopia: customs procedures, HS codes, 
                forex requirements, and avoiding common pitfalls.
              </p>
              
              <div className="space-y-3 mb-8">
                <Link href="/import-guides/customs-procedures" className="flex items-center gap-3 text-gray-700 hover:text-[#F05A28] transition-colors group">
                  <svg className="w-5 h-5 text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="group-hover:underline">Ethiopian Customs Procedures</span>
                </Link>
                <Link href="/import-guides/forex-banking" className="flex items-center gap-3 text-gray-700 hover:text-[#F05A28] transition-colors group">
                  <svg className="w-5 h-5 text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="group-hover:underline">Forex & LC Requirements</span>
                </Link>
                <Link href="/import-guides/djibouti-shipping" className="flex items-center gap-3 text-gray-700 hover:text-[#F05A28] transition-colors group">
                  <svg className="w-5 h-5 text-[#F05A28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                  <span className="group-hover:underline">Djibouti Port Shipping Guide</span>
                </Link>
              </div>

              <Link 
                href="/import-guides"
                className="inline-flex items-center gap-2 bg-[#002060] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#001a4d] transition-all"
              >
                Browse All Guides
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Right: Visual Card */}
            <div className="bg-gradient-to-br from-[#002060] to-[#003080] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Free Import Checklist</h3>
              <p className="text-gray-300 mb-6">
                Download our comprehensive 20-point checklist for importing from China to Ethiopia. 
                Avoid costly mistakes and delays.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">HS Code Classification</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Required Documents</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Duty & VAT Calculator</span>
                </div>
              </div>
              <Link 
                href="/import-guides"
                className="inline-flex items-center gap-2 bg-[#F05A28] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#d94e1f] transition-all w-full justify-center"
              >
                Download Free Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOG TEASER ===== */}
      <section className="bg-gray-50 py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-[#002060]">Latest from Our Blog</h2>
            <Link href="/blog" className="text-[#F05A28] font-semibold hover:underline flex items-center gap-2">
              View All Posts
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Blog Post 1 */}
            <Link href="/blog/ethiopia-china-trade-2024" className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="h-48 bg-gradient-to-br from-[#002060] to-[#003080] flex items-center justify-center">
                <span className="text-6xl">🇪🇹🤝🇨🇳</span>
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-2">Trade Insights</p>
                <h3 className="font-bold text-[#002060] mb-2 group-hover:text-[#F05A28] transition-colors">
                  Ethiopia-China Trade Relations 2024
                </h3>
                <p className="text-gray-600 text-sm">
                  Understanding the $5B+ trade relationship and opportunities for Ethiopian businesses...
                </p>
              </div>
            </Link>

            {/* Blog Post 2 */}
            <Link href="/blog/djibouti-port-updates" className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="h-48 bg-gradient-to-br from-[#002060] to-[#003080] flex items-center justify-center">
                <span className="text-6xl"></span>
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-2">Logistics</p>
                <h3 className="font-bold text-[#002060] mb-2 group-hover:text-[#F05A28] transition-colors">
                  Djibouti Port Updates & Delays
                </h3>
                <p className="text-gray-600 text-sm">
                  Latest information on port efficiency, new regulations, and how to avoid delays...
                </p>
              </div>
            </Link>

            {/* Blog Post 3 */}
            <Link href="/blog/top-import-products-2024" className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="h-48 bg-gradient-to-br from-[#002060] to-[#003080] flex items-center justify-center">
                <span className="text-6xl">📦</span>
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-2">Market Analysis</p>
                <h3 className="font-bold text-[#002060] mb-2 group-hover:text-[#F05A28] transition-colors">
                  Top 10 Products to Import in 2024
                </h3>
                <p className="text-gray-600 text-sm">
                  High-demand products in Ethiopia with the best profit margins from China...
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="bg-gradient-to-r from-[#002060] to-[#003080] py-16 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Importing?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get a free consultation and quote for your next shipment from China to Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg"
            >
              Request a Quote
            </Link>
            <a 
              href="https://wa.me/8615258994802"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}