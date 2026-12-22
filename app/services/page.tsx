import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'Our Import & Logistics Services | Beyliana',
  description: 'End-to-end import services from China to Ethiopia. Product sourcing, sea & air freight, customs clearance, and quality control.',
};

const services = [
  {
    id: 'sourcing',
    title: 'Product Sourcing & Verification',
    description: 'We find the right factories on platforms like 1688 and Pinduoduo, negotiate in Mandarin, and verify supplier legitimacy to protect your capital.',
    icon: '🔍',
    features: ['Factory Audits', 'Price Negotiation', 'Sample Collection'],
  },
  {
    id: 'freight',
    title: 'Sea & Air Freight Logistics',
    description: 'Reliable shipping via the Djibouti corridor for sea freight, or direct air cargo to Bole International Airport. We handle all transit documentation.',
    icon: '🚢',
    features: ['FCL & LCL Sea Freight', 'Air Cargo to Addis', 'Djibouti Port Handling'],
  },
  {
    id: 'customs',
    title: 'Ethiopian Customs Clearance',
    description: 'Navigating the Ethiopian Customs Commission can be complex. We handle all documentation, duty calculations, and clearance procedures seamlessly.',
    icon: '📋',
    features: ['HS Code Classification', 'Duty & VAT Payment', 'Document Preparation'],
  },
  {
    id: 'qc',
    title: 'Quality Control & Inspection',
    description: 'Our on-ground team in China inspects your goods before they are loaded. We ensure what you ordered is exactly what gets shipped.',
    icon: '✅',
    features: ['Pre-shipment Inspection', 'Loading Supervision', 'Quality Reports'],
  },
  {
    id: 'forex',
    title: 'Forex & Banking Guidance',
    description: 'We guide you through Ethiopia’s forex allocation process, Letter of Credit (LC) requirements, and Commercial Bank of Ethiopia procedures.',
    icon: '💱',
    features: ['LC Documentation', 'CBE Procedures', 'Forex Allocation Support'],
  },
  {
    id: 'delivery',
    title: 'Door-to-Door Delivery',
    description: 'From the port of Djibouti or Bole Airport, we truck your goods safely to your warehouse in Addis Ababa or any regional industrial zone.',
    icon: '🚚',
    features: ['Addis Ababa Delivery', 'Regional Transport', 'Warehousing Options'],
  },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero 
        title="Our Import Services"
        subtitle="Comprehensive, end-to-end solutions for importing from China to Ethiopia. Transparent pricing, zero hidden fees."
        breadcrumb="Services"
      />

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id} 
                id={service.id}
                className="scroll-mt-24 bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-[#F05A28]/30 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-[#002060] mb-3 group-hover:text-[#F05A28] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-[#F05A28] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002060] mb-4">How We Work</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">A simple, transparent 4-step process to get your goods from China to Ethiopia.</p>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Tell us what you need to import.' },
              { step: '02', title: 'Sourcing & Quote', desc: 'We find suppliers and give you a landed cost.' },
              { step: '03', title: 'Shipping & Customs', desc: 'We handle freight and Ethiopian clearance.' },
              { step: '04', title: 'Delivery', desc: 'Goods arrive at your door in Addis.' },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="text-4xl font-bold text-[#F05A28] mb-2">{item.step}</div>
                <h3 className="text-xl font-bold text-[#002060] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#002060] py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your next import?</h2>
          <p className="text-xl text-gray-300 mb-8">Get a free, no-obligation quote for your sourcing or shipping needs.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/quote" className="bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg">
              Request a Quote
            </Link>
            <a href="https://wa.me/8615258994802" target="_blank" rel="noopener noreferrer" className="bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}