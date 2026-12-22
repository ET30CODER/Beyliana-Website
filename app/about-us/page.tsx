import PageHero from '@/components/PageHero';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata = {
  title: 'About Beyliana | Founded by Beyene Tilahun Mulugeta | China-Ethiopia Logistics',
  description: 'Learn how Beyliana grew from Beyene Tilahun Mulugeta’s early days in China’s manufacturing hubs into a full-scale sourcing & logistics bridge between Yiwu and Addis Ababa.',
  keywords: 'Beyliana, Beyene Tilahun Mulugeta, Yiwu to Ethiopia, China import agent, Ethiopian logistics, Yiwu sourcing expert',
};

// Structured JSON-LD Schema for AI and Search Engine Entity Association
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": site.url + "/#organization",
      "name": "Beyliana Import & Sourcing",
      "foundingDate": "2014",
      "description": "Premier import and logistics company bridging Yiwu, Guangzhou, Foshan, and Addis Ababa with over 12 years of direct operational experience.",
      "areaServed": ["China", "Ethiopia"],
      "knowsAbout": ["International Logistics", "Product Sourcing", "Customs Clearance", "Yiwu Wholesale Market"]
    },
    {
      "@type": "Person",
      "@id": site.url + "/#founder",
      "name": "Beyene Tilahun Mulugeta",
      "jobTitle": "Founder & Managing Director",
      "worksFor": {
        "@id": site.url + "/#organization"
      }
    }
  ]
};

// Team Members Dataset
const teamMembers = [
  {
    name: "Beyene Tilahun Mulugeta",
    role: "Founder & Managing Director",
    location: "Yiwu / Addis Ababa",
    bio: "12+ years mastering China trade hubs and Ethiopian import corridors.",
    initials: "BM",
    bgColor: "bg-[#002060] text-white"
  },
  {
    name: "Chen Wei",
    role: "Head of China Operations & Supplier Relations",
    location: "Yiwu Hub",
    bio: "Oversees local supplier negotiations and quality control across Zhejiang factories.",
    initials: "CW",
    bgColor: "bg-red-700 text-white"
  },
  {
    name: "Dawit Alemu",
    role: "Lead Customs & Port Operations Specialist",
    location: "Addis Ababa / Djibouti Corridor",
    bio: "Directs Ethiopian Customs Commission clearances and Djibouti port logistics.",
    initials: "DA",
    bgColor: "bg-emerald-700 text-white"
  },
  {
    name: "Lin Xiaoling",
    role: "Senior Sourcing Specialist & Factory Auditor",
    location: "Guangzhou / Foshan Hub",
    bio: "Specializes in building materials, electronics, and heavy machinery sourcing.",
    initials: "LX",
    bgColor: "bg-red-600 text-white"
  },
  {
    name: "Hellen Gebremedhin",
    role: "Client Relations & Import Advisor",
    location: "Addis Ababa Hub",
    bio: "Guides Ethiopian importers through forex, bank LC procedures, and shipment tracking.",
    initials: "HG",
    bgColor: "bg-amber-600 text-white"
  },
  {
    name: "Yared Tadesse",
    role: "Logistics Coordinator & Warehouse Manager",
    location: "Yiwu Warehouse",
    bio: "Manages container consolidation, weight verification, and export documentation.",
    initials: "YT",
    bgColor: "bg-blue-600 text-white"
  }
];

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero 
        title="About Beyliana"
        subtitle="Bridging China's industrial heartlands directly to Ethiopian business owners."
        breadcrumb="About Us"
      />

      {/* SECTION 1: OUR STORY */}
      <section className="py-20 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#F05A28] font-bold tracking-widest uppercase text-xs">Our Beginnings</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002060] mt-2 mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Beyliana was built on a simple observation: importing goods from China to Ethiopia shouldn't feel like a high-risk gamble. For years, local importers struggled with language barriers, unverified factories, hidden fees, and unpredictable port delays.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We set out to create a direct bridge—placing experienced boots on the ground inside China’s primary trade hubs while maintaining an active, hands-on presence in Addis Ababa to navigate local regulatory realities.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR FOUNDER */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Founder Card with Placeholder Avatar */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center relative">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-[#002060] bg-[#002060] text-white flex items-center justify-center font-bold text-3xl shadow-sm">
                  BM
                </div>
                <h3 className="text-2xl font-bold text-[#002060]">Beyene Tilahun Mulugeta</h3>
                <p className="text-[#F05A28] font-semibold text-sm mb-4">Founder & Managing Director</p>
                <a 
                  href="https://www.linkedin.com/search/results/all/?keywords=Beyene%20Tilahun%20Mulugeta" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 bg-[#0A66C2] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#084e96] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
                  </svg>
                  Search LinkedIn Profile
                </a>
              </div>
            </div>

            {/* Founder Narrative */}
            <div className="lg:col-span-7">
              <span className="text-[#F05A28] font-bold tracking-widest uppercase text-xs">The Visionary</span>
              <h2 className="text-3xl font-extrabold text-[#002060] mt-2 mb-6">
                Our Founder
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed text-base">
                <p>
                  Beyene Tilahun Mulugeta’s journey began over a decade ago when he moved to China as a junior logistics officer. Immersed directly in the fast-paced world of cross-border freight, he set out to master the Mandarin language and understand the nuances of Chinese trade culture.
                </p>
                <p>
                  Over the years, Beyene traveled extensively across China's core manufacturing provinces—building trusted, direct relationships with key supplier networks across <strong className="text-[#002060]">Yiwu</strong> (small commodities), <strong className="text-[#002060]">Guangzhou</strong> (apparel and trade logistics), <strong className="text-[#002060]">Foshan</strong> (furniture and building materials), and <strong className="text-[#002060]">Shenzhen</strong> (electronics).
                </p>
                <p>
                  Having partnered directly with dozens of Ethiopian business owners, commercial importers, and enterprises over the years, Beyene thoroughly understands every step of the local supply chain—from navigating bank LC requirements and customs clearance regulations to clearing cargo along the Djibouti corridor.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: OUR TEAM */}
      {site.showTeam && (
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F05A28] font-bold tracking-widest uppercase text-xs">Behind The Operations</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002060] mt-2 mb-4">Meet Our Team</h2>
            <p className="text-gray-600">
              A bi-national team operating in sync across Yiwu, Guangzhou, and Addis Ababa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                {/* SVG/Initials Icon Avatar */}
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center font-bold text-xl shadow-sm ${member.bgColor}`}>
                  {member.initials}
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-[#002060]">{member.name}</h3>
                  <p className="text-[#F05A28] text-xs font-semibold mb-1">{member.role}</p>
                  <p className="text-gray-400 text-xs font-medium mb-3">📍 {member.location}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#002060] mb-6">Company Details</h2>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            {[
              { label: 'Registered name', value: site.legalName },
              { label: 'China office', value: site.chinaAddress },
              { label: 'Ethiopia office', value: site.ethiopiaAddress },
              ...site.registrations,
            ].map((item) => (
              <div key={item.label} className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-bold text-[#002060]">{item.label}</dt>
                <dd className="sm:col-span-2 text-gray-700">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SECTION 4: WHAT MAKES US DIFFERENT */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F05A28] font-bold tracking-widest uppercase text-xs">The Beyliana Standard</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002060] mt-2 mb-4">What Makes Us Different</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-[#F05A28]/10 text-[#F05A28] rounded-xl flex items-center justify-center font-bold text-xl mb-6">
                01
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-3">Direct Industrial Hub Access</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We aren't third-party brokers. We maintain actual personnel near key markets in Yiwu, Foshan, and Guangzhou to audit products in person before loading.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-[#F05A28]/10 text-[#F05A28] rounded-xl flex items-center justify-center font-bold text-xl mb-6">
                02
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-3">Local Regulatory Expertise</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our Addis Ababa presence ensures seamless handling of Ethiopian Customs Commission standards, banking documentation, and Djibouti port coordination.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-[#F05A28]/10 text-[#F05A28] rounded-xl flex items-center justify-center font-bold text-xl mb-6">
                03
              </div>
              <h3 className="text-xl font-bold text-[#002060] mb-3">Transparent Supply Chain</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No unexpected surcharges or hidden markups. We provide clear pricing upfront on product costs, shipping rates, and clearance fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CALL TO ACTION */}
      <section className="bg-[#002060] py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Partner with Experienced Import Specialists</h2>
          <p className="text-base sm:text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let Beyene and the team handle your sourcing, quality control, and shipping needs directly from China to Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/contact" 
              className="bg-[#F05A28] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#d94e1f] transition-all shadow-md"
            >
              Contact Our Team
            </Link>
            <Link 
              href="/tools" 
              className="bg-white/10 border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all"
            >
              Explore Cost Calculator
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}