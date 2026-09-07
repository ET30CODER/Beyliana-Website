import Link from 'next/link';

export default function Hero() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section 
        className="relative bg-gradient-to-br from-[#001a4d] via-[#002060] to-[#003080] text-white overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#F05A28] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          
          {/* TOP BADGE */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-gray-200 font-medium">
                Import Partner · Addis Ababa, Ethiopia
              </span>
            </div>
          </div>

          {/* MAIN HEADING - SEO Optimized */}
          <div className="text-center max-w-5xl mx-auto mb-8">
            <h1 
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
            >
              Import from China to Ethiopia
              <br />
              <span className="text-[#F05A28]">Without the Headaches</span>
            </h1>
          </div>

          {/* SUBHEADLINE - Addresses Real Ethiopian Pain Points */}
          <p className="text-center text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed px-4">
            Beyliana gives Ethiopian businesses direct access to verified Chinese manufacturers. 
            We handle sourcing in Mandarin, manage shipping through Djibouti Port, clear Ethiopian customs, 
            and deliver to your Addis Ababa door. <span className="text-white font-semibold">Transparent pricing in ETB, start to finish.</span>
          </p>

          {/* DUAL CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 px-4">
            <Link 
              href="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Start a Sourcing Request
            </Link>
            <Link 
              href="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Calculate Shipping Cost
            </Link>
          </div>

          {/* TRUST BULLETS - Ethiopia-Specific */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4">
            <div className="flex items-center gap-2 text-gray-200">
              <svg className="w-5 h-5 text-[#F05A28] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">Air & sea freight via Djibouti</span>
            </div>
            <div className="flex items-center gap-2 text-gray-200">
              <svg className="w-5 h-5 text-[#F05A28] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">Customs duties included</span>
            </div>
            <div className="flex items-center gap-2 text-gray-200">
              <svg className="w-5 h-5 text-[#F05A28] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">Verified Chinese suppliers</span>
            </div>
            <div className="flex items-center gap-2 text-gray-200">
              <svg className="w-5 h-5 text-[#F05A28] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">Addis Ababa delivery</span>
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

      {/* ===== SECONDARY CTA SECTION (Like Pamoja's "Already have a supplier?") ===== */}
      <section className="bg-gray-50 py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-[#002060]/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#002060]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-[#002060] mb-3">
                  Already have a supplier in China?
                </h2>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  Share their contact details and we'll coordinate with them directly, then handle freight through Djibouti, 
                  Ethiopian customs clearance, and delivery to your Addis Ababa warehouse. Use our shipping calculator to 
                  estimate your total landed cost in ETB.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-shrink-0">
                <Link 
                  href="/tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 border-[#002060] text-[#002060] font-bold hover:bg-[#002060] hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Calculate Cost
                </Link>
                <Link 
                  href="/shipping-request"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#128C7E] transition-all shadow-md"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Submit Shipping Request
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR (Social Proof + SEO) ===== */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">$5B+</p>
              <p className="text-sm text-gray-600 font-medium">Annual China-Ethiopia Trade</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">500+</p>
              <p className="text-sm text-gray-600 font-medium">Verified Chinese Suppliers</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">14 Days</p>
              <p className="text-sm text-gray-600 font-medium">Average Air Freight Time</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">100%</p>
              <p className="text-sm text-gray-600 font-medium">Transparent Pricing</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}