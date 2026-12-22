import Link from 'next/link';
import { site } from '@/lib/site';

const products = [
  { icon: '🚘', name: 'Electric vehicles', text: 'BYD, Zeekr, Volkswagen ID, Deepal and more' },
  { icon: '🧱', name: 'Building and finishing materials', text: 'Tiles, doors, sanitary ware, steel' },
  { icon: '🛋️', name: 'Furniture', text: 'Homes, offices, hotels and apartments' },
  { icon: '🏗️', name: 'Machinery', text: 'Construction and industrial equipment' },
  { icon: '📱', name: 'Electronics and appliances', text: 'Phones, home appliances, equipment' },
  { icon: '👕', name: 'Textiles and apparel', text: 'Clothing, shoes and fabric' },
  { icon: '🏭', name: 'Raw materials', text: 'Inputs for factories and workshops' },
  { icon: '🛍️', name: 'Yiwu market goods', text: 'Household items, accessories, small commodities' },
];

const steps = [
  { title: 'Tell us what you need', text: 'Send a photo, a link or a specification with your quantity and target price.' },
  { title: 'We find the right factory', text: 'We search, compare and check suppliers, then negotiate in Mandarin.' },
  { title: 'You approve the product', text: 'Review samples, photos and prices before production starts.' },
  { title: 'We inspect and deliver', text: 'We check the goods in China and arrange delivery to Ethiopia.' },
];

const reasons = [
  { title: 'We are in China', text: 'Our office is in Yiwu, close to the markets and factories. We visit suppliers and see products in person.' },
  { title: 'We speak both languages', text: 'We negotiate in Mandarin and keep you updated in the way you do business in Ethiopia.' },
  { title: 'We check before you receive', text: 'Quantity, quality and packaging are inspected before the goods leave China.' },
  { title: 'One team from start to finish', text: 'Sourcing, quality control, documents and delivery stay with the same people.' },
];

const primary = 'inline-flex items-center justify-center bg-[#F05A28] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-colors';

export default function Hero() {
  return (
    <>
      <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-gradient-to-br from-[#001a4d] via-[#002060] to-[#003080] text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <p className="inline-block px-5 py-2 rounded-full bg-[#F05A28]/20 border border-[#F05A28]/40 text-sm font-semibold mb-8">
            China product sourcing for Ethiopian businesses
          </p>
          <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight max-w-5xl mx-auto">
            We source it in China.{' '}
            <span className="text-[#ff8a5c]">You sell it in Ethiopia.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Beyliana finds the right factories, negotiates your price, checks the quality and brings your products to Ethiopia. Our sourcing team is based in Yiwu, with an office in Addis Ababa.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/quote" className={primary}>Request a Product</Link>
            <Link href="/services" className="inline-flex items-center justify-center bg-white/10 border-2 border-white/30 px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-colors">
              See How We Source
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002060]">What we source</h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl">If it is made in China, we can look for it. These are the products our customers ask about most.</p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((item) => (
              <Link key={item.name} href="/quote" className="group rounded-2xl border border-gray-200 bg-gray-50 p-6 hover:border-[#F05A28] hover:bg-white transition-colors">
                <span className="text-4xl" aria-hidden="true">{item.icon}</span>
                <h3 className="mt-4 text-lg font-bold text-[#002060] group-hover:text-[#F05A28]">{item.name}</h3>
                <p className="mt-1 text-gray-600">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#002060] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">How sourcing with us works</h2>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F05A28] text-xl font-bold">{index + 1}</span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-gray-300 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002060]">Why businesses source with Beyliana</h2>
          {site.customerStats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {site.customerStats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="text-gray-600">{stat.label}</dt>
                  <dd className="text-4xl font-bold text-[#F05A28]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-10">
            {reasons.map((item) => (
              <div key={item.title} className="border-t-2 border-[#F05A28] pt-5">
                <h3 className="text-xl font-bold text-[#002060]">{item.title}</h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002060]">What are you looking for?</h2>
          <p className="mt-4 text-lg text-gray-600">Send us a photo or a product link and we will start looking.</p>
          <Link href="/quote" className={`${primary} mt-8`}>Request a Product</Link>
          <p className="mt-6 text-gray-600">
            Already have a supplier?{' '}
            <Link href="/shipping-request" className="font-semibold text-[#002060] underline">We can arrange the delivery</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
