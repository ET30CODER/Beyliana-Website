import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = { alternates: { canonical: '/services' },
  title: 'China Product Sourcing Services | Beyliana',
  description: 'Product sourcing in China for Ethiopian businesses: factory search, supplier checks, price negotiation, samples, quality control and delivery.',
};

const services = [
  { id: 'sourcing', title: 'Product Sourcing', description: 'Send us a photo, link or specification. We find factories and market suppliers that match your quality, quantity and price.', icon: '🔍', features: ['Factory and market search', 'Supplier comparison', 'Yiwu, Guangzhou, Foshan and Shenzhen'] },
  { id: 'verification', title: 'Supplier Checks', description: 'We look into the company, confirm what it makes and visit when the order calls for it.', icon: '🏭', features: ['Business licence check', 'Factory visits', 'Production capability'] },
  { id: 'negotiation', title: 'Price and Samples', description: 'We negotiate in Mandarin and arrange samples, so you know what you are buying before production starts.', icon: '🤝', features: ['Price negotiation', 'Sample collection', 'Clear product specification'] },
  { id: 'qc', title: 'Quality Control', description: 'Our team in China inspects your goods before they are loaded, so you receive what you ordered.', icon: '✅', features: ['Pre-shipment inspection', 'Quality reports', 'Loading supervision'] },
  { id: 'consolidation', title: 'Order Consolidation', description: 'Buying from several suppliers? We bring everything together, check it and pack it as one order.', icon: '📦', features: ['Several suppliers, one order', 'Carton count', 'One combined shipment'] },
  { id: 'delivery', title: 'Delivery to Ethiopia', description: 'When your order is ready, we arrange transport, customs documents and delivery, and guide you on bank and LC paperwork.', icon: '🚚', features: ['Sea and air transport', 'Customs clearance', 'Delivery in Ethiopia'] },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero 
        title="Our Sourcing Services"
        subtitle="We find, check and buy products in China for Ethiopian businesses."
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
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">Four simple steps from your idea to your product.</p>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Tell us what product you need.' },
              { step: '02', title: 'Sourcing & Quote', desc: 'We find suppliers, compare prices and send you a quote.' },
              { step: '03', title: 'Order & Inspection', desc: 'We place the order and check the goods in China.' },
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">What product do you need?</h2>
          <p className="text-xl text-gray-300 mb-8">Tell us the product and we will start looking.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/quote" className="bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg">
              Request a Product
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