import Link from 'next/link';

export default function Hero() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section 
        className="relative bg-gradient-to-br from-[#001a4d] via-[#002060] to-[#003080] text-white overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Subtle Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-40 left-20 w-96 h-96 bg-[#F05A28] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-40 right-20 w-[500px] h-[500px] bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-28 md:pb-24">
          
          {/* TOP BADGE */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F05A28]/20 backdrop-blur-sm border border-[#F05A28]/40 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span>🇪🇹 Ethiopia's Trusted China Import Partner</span>
            </div>
          </div>

          {/* MAIN HEADING */}
          <div className="text-center max-w-5xl mx-auto mb-6">
            <h1 
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            >
              Import from China to Ethiopia
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F05A28] to-orange-300">
                Without the Headaches
              </span>
            </h1>
          </div>

          {/* SUBHEADLINE */}
          <p className="text-center text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed px-4">
            We solve Ethiopia's toughest import challenges: forex shortages, customs delays, 
            and supplier verification. From sourcing to Addis delivery with transparent ETB pricing.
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
              Calculate Shipping Cost
            </Link>
          </div>

          {/* TRUST INDICATORS */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm px-4">
            <div className="flex items-center gap-2 text-gray-300">
              <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Via Djibouti Port</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>All Duties Included</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Verified Suppliers</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <svg className="w-5 h-5 text-[#F05A28]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Door Delivery</span>
            </div>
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
      <section className="bg-white py-10 border-b border-gray-200" aria-label="Key statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">$5B+</p>
              <p className="text-sm text-gray-600 font-medium">Annual Trade Volume</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">500+</p>
              <p className="text-sm text-gray-600 font-medium">Verified Suppliers</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#002060] mb-2">30-45 Days</p>
              <p className="text-sm text-gray-600 font-medium">Sea Freight Time</p>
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