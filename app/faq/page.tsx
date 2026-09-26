import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'FAQ: Importing from China to Ethiopia | Beyliana',
  description: 'Frequently asked questions about importing from China to Ethiopia. Learn about shipping costs, customs duties, supplier verification, and logistics from our 12-year experts.',
};

const faqCategories = [
  {
    title: 'The Import Process & Regulations',
    icon: '📋',
    questions: [
      {
        q: 'How can I import products from China to Ethiopia?',
        a: 'The typical process involves: 1) Finding and verifying a Chinese supplier, 2) Confirming product specifications and HS codes, 3) Agreeing on Incoterms and payment, 4) Checking Ethiopian import requirements, 5) Arranging payment through approved banking channels, 6) Inspecting goods in China, 7) Shipping via air or sea, and 8) Clearing customs in Ethiopia. Beyliana handles this entire end-to-end process for you.'
      },
      {
        q: 'What documents do I need to import goods from China to Ethiopia?',
        a: 'Common import documentation includes a commercial invoice, packing list, bill of lading or airway bill, certificate of origin, and customs declaration. Additional permits may be required depending on the product (e.g., electronics, vehicles, or chemicals). The Ethiopian Customs Commission Trade Portal allows you to check specific requirements by HS code.'
      },
      {
        q: 'Do I need an import license to import from China to Ethiopia?',
        a: 'Yes, commercial imports generally require formal registration, a valid import license, and adherence to National Bank of Ethiopia foreign-exchange procedures. Requirements vary by product, so we always recommend verifying current regulations with your bank and the relevant authorities before placing a significant order.'
      },
      {
        q: 'What products can I import from China to Ethiopia?',
        a: 'China is a major source for Ethiopian businesses, supplying machinery, electronics, furniture, construction materials, vehicle parts, and textiles. However, not every product can be imported under the same conditions. Some items are restricted or require specific conformity certificates. Always verify the product\'s HS code and regulatory status before ordering.'
      }
    ]
  },
  {
    title: 'Shipping & Logistics',
    icon: '🚢',
    questions: [
      {
        q: 'How long does shipping from China to Ethiopia take?',
        a: 'Transit time depends on the method. For sea freight, cargo travels from China to the Port of Djibouti, then overland to Ethiopia. This sea leg typically takes 20–35 days, with total door-to-door time being longer once production and customs clearance are included. Air freight is much faster, typically taking 3–8 days from departure to Bole International Airport.'
      },
      {
        q: 'Is it cheaper to ship from China to Ethiopia by air or sea?',
        a: 'For most large and heavy commercial shipments, sea freight is significantly cheaper per unit of cargo. Air freight is faster but more expensive, making it suitable for smaller, lightweight, high-value, or urgently required shipments. Always compare the total landed cost, not just the freight rate.'
      },
      {
        q: 'Does all sea freight from China to Ethiopia go through Djibouti?',
        a: 'Yes. Because Ethiopia is landlocked, sea cargo destined for Ethiopia must enter through an external port. Djibouti is the principal maritime gateway for Ethiopian trade, with cargo then transported inland by road or rail to Modjo Dry Port and finally to Addis Ababa or your specific location.'
      },
      {
        q: 'Can I ship small quantities (LCL) from China to Ethiopia?',
        a: 'Absolutely. You do not need a full container to import. Less than Container Load (LCL) sea freight allows you to share container space with other cargo, making it highly economical for smaller shipments. Air freight and express courier are also viable options for samples or very small, urgent orders.'
      }
    ]
  },
  {
    title: 'Costs, Taxes & Calculations',
    icon: '💰',
    questions: [
      {
        q: 'How much does it cost to ship from China to Ethiopia?',
        a: 'There is no single price. Costs depend on the shipping method, weight, volume (CBM), product type, origin city in China, and destination in Ethiopia. Published rates fluctuate based on global fuel prices and capacity. We highly recommend using our free Landed Cost Calculator or contacting us for a shipment-specific quotation.'
      },
      {
        q: 'How much is import duty in Ethiopia for goods from China?',
        a: 'There is no single rate. Ethiopian customs duty depends on the product\'s HS code and can range from 0% to 35%. Additionally, other taxes may apply, including Excise Tax (for specific goods), 15% VAT, Surtax, and Withholding Tax. The exact amount must be calculated using the correct HS classification.'
      },
      {
        q: 'How do I calculate the total landed cost of importing?',
        a: 'A simplified formula is: Product Cost + China-side Charges + International Freight + Insurance + Customs Duty + Applicable Taxes + Djibouti/Inland Transportation + Clearing Charges + Local Delivery = Landed Cost. A $1,000 product in China can cost significantly more by the time it reaches your warehouse in Addis Ababa.'
      },
      {
        q: 'What is the cheapest way to import from China to Ethiopia?',
        a: 'The cheapest method depends on your cargo volume and weight. For small shipments, LCL sea freight is often most economical. For large volumes, FCL (Full Container Load) reduces the cost per cubic meter. Always compare the final delivered cost in Ethiopia, not just the Chinese supplier\'s FOB price.'
      }
    ]
  },
  {
    title: 'Supplier Verification & Risk Management',
    icon: '🛡️',
    questions: [
      {
        q: 'How do I find a reliable supplier in China?',
        a: 'Supplier verification is critical. Before placing a large order, check the supplier\'s business license, confirm they actually manufacture the product, request detailed specifications, ask for samples, and consider a video factory inspection or independent audit. A low product price is not a bargain if the quality is poor or the supplier is fraudulent.'
      },
      {
        q: 'Can I buy products from Alibaba and import them to Ethiopia?',
        a: 'Yes, but buying online is only one part of the process. Do not assume an Alibaba supplier\'s quoted price includes transportation, Ethiopian customs clearance, taxes, or delivery to Addis Ababa. Always verify the supplier, confirm Incoterms, and calculate your complete landed cost before making any payment.'
      },
      {
        q: 'What is the difference between FOB, CIF, EXW, and DDP?',
        a: 'These are Incoterms defining buyer/seller responsibilities. EXW means you handle everything from the factory door. FOB means the seller loads it onto the ship, and you handle the rest. CIF means the seller pays for freight and insurance to the destination port, but you handle import clearance. DDP means the seller handles everything, including delivery and duties (rare for Ethiopia). Understanding these is vital for comparing quotes.'
      },
      {
        q: 'Should I inspect products in China before shipping them to Ethiopia?',
        a: 'For any significant commercial order, yes. Pre-shipment inspection checks quantity, dimensions, materials, functionality, and packaging. Returning defective products from Ethiopia to China is expensive and complicated. Catching issues in China saves time, money, and stress.'
      },
      {
        q: 'What are the biggest mistakes first-time importers make?',
        a: 'Common mistakes include: looking only at the supplier\'s product price, ignoring Ethiopian customs taxes, using the wrong HS code, failing to check import restrictions, choosing unverified suppliers, and underestimating inland transportation from Djibouti. The golden rule is: Know your landed cost before you place the order.'
      }
    ]
  }
];

export default function FAQPage() {
  return (
    <main>
      <PageHero 
        title="Frequently Asked Questions"
        subtitle="Expert answers to the most common questions about importing from China to Ethiopia. Save time, avoid costly mistakes, and import with confidence."
        breadcrumb="FAQ"
      />

      {/* CTA BANNER FOR CALCULATOR */}
      <section className="py-12 bg-[#002060] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Stop Guessing Your Import Costs</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Don't rely on generic estimates. Use our free, interactive Landed Cost Calculator to get an instant, accurate breakdown of customs duties, freight, and total costs for your specific product.
          </p>
          <Link 
            href="/tools" 
            className="inline-block bg-[#F05A28] text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg"
          >
            Try the Free Calculator →
          </Link>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h2 className="text-2xl font-bold text-[#002060]">{category.title}</h2>
              </div>
              
              <div className="space-y-4">
                {category.questions.map((item, qIndex) => (
                  <details 
                    key={qIndex} 
                    className="group bg-gray-50 rounded-xl border border-gray-200 open:bg-white open:shadow-md open:border-[#F05A28]/30 transition-all duration-300"
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                      <span className="font-bold text-[#002060] text-lg pr-4">{item.q}</span>
                      <span className="flex-shrink-0 ml-4 text-[#F05A28] transition-transform duration-300 group-open:rotate-180">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#002060] mb-4">Still Have Questions?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Our team in Yiwu and Addis Ababa has 12 years of experience solving complex import challenges. Reach out to us for a free, no-obligation consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg">
              Contact Our Team
            </Link>
            <a href="https://wa.me/8615258994802" target="_blank" rel="noopener noreferrer" className="bg-white border-2 border-[#002060] text-[#002060] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#002060] hover:text-white transition-all">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}