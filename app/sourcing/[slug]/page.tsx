import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { products } from '@/lib/products';
import { button, buttonLight } from '@/lib/ui';
import { site, whatsappLink } from '@/lib/site';
import catalogue from '@/data/specificProducts.json';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = products.find((product) => product.slug === slug);
  if (!item) return {};
  return { title: `${item.title} | Beyliana`, description: item.description, alternates: { canonical: `/sourcing/${slug}` }, openGraph: { title: item.title, description: item.description, url: `/sourcing/${slug}`, images: ['/images/share-card.png'] } };
}

const usd = (value: number) => `$${value.toLocaleString('en-US')}`;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const item = products.find((product) => product.slug === slug);
  if (!item) notFound();
  const others = products.filter((product) => product.slug !== slug);
  const cars = slug === 'electric-vehicles' ? catalogue.vehicles.filter((car) => car.powertrain === 'BEV') : [];

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Service', name: item.title, description: item.description, serviceType: `${item.name} sourcing from China`, areaServed: { '@type': 'Country', name: 'Ethiopia' }, provider: { '@id': `${site.url}/#organization` }, url: `${site.url}/sourcing/${slug}` },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
            { '@type': 'ListItem', position: 2, name: 'What we do', item: `${site.url}/sourcing` },
            { '@type': 'ListItem', position: 3, name: item.name, item: `${site.url}/sourcing/${slug}` },
          ] },
        ],
      }} />
      <PageHero title={item.heading} subtitle={item.intro} />
      <div className="mx-auto max-w-4xl space-y-20 px-5 pb-24 text-lg text-[#424245] sm:px-8">
        {slug === 'electric-vehicles' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/images/byd-atto3-hero-720.webp" srcSet="/images/byd-atto3-hero-720.webp 720w, /images/byd-atto3-hero.webp 1200w" sizes="(min-width: 1024px) 576px, 90vw" alt="Blue BYD Atto 3 electric car" width={1200} height={675} className="h-auto w-full" />
        )}
        <section>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-6">{slug === 'yiwu-market' ? 'What you can buy in Yiwu' : slug === 'electric-vehicles' ? 'Where we find your car' : 'Where we source them in China'}</h2>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            {item.where.map((row) => (
              <div key={row.place} className="py-4 sm:grid sm:grid-cols-3 sm:gap-6"><dt className="font-semibold text-[#1d1d1f]">{row.place}</dt><dd className="sm:col-span-2">{row.text}</dd></div>
            ))}
          </dl>
        </section>
        {cars.length > 0 && (
          <section>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-3">Electric models we can look for</h2>
            <p className="mb-6">Starting list prices in China, checked in December 2026. Transport and taxes are extra. We confirm the price for the exact version.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left text-base">
                <thead className="bg-[#f5f5f7] text-[#1d1d1f]"><tr><th className="p-4">Model</th><th className="p-4">Type</th><th className="p-4">Seats</th><th className="p-4 text-right">Price from</th></tr></thead>
                <tbody className="divide-y divide-gray-200">
                  {cars.map((car) => <tr key={car.id}><td className="p-4 font-semibold">{car.model.startsWith(car.make) ? car.model : `${car.make} ${car.model}`}</td><td className="p-4">{car.vehicleType}</td><td className="p-4">{car.seats ?? '–'}</td><td className="p-4 text-right">{usd(car.basePriceUsd)}</td></tr>)}
                </tbody>
              </table>
            </div>
            <Link href="/tools" className="mt-5 inline-block font-semibold text-[#0B4AB3] hover:underline">Estimate the cost in Ethiopia</Link>
          </section>
        )}
        <div className="grid md:grid-cols-2 gap-12">
          <section>
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">What to send us</h2>
            <ul className="list-disc pl-6 space-y-2">{item.send.map((text) => <li key={text}>{text}</li>)}</ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">What we check</h2>
            <ul className="list-disc pl-6 space-y-2">{item.checks.map((text) => <li key={text}>{text}</li>)}</ul>
          </section>
        </div>
        <section>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-5">Good to know for Ethiopia</h2>
          <ul className="list-disc pl-6 space-y-3">{item.ethiopia.map((text) => <li key={text}>{text}</li>)}</ul>
        </section>
        {item.taxes && (
          <section>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-3">Import tax in Ethiopia</h2>
            <p className="mb-6">Rates checked in December 2026, including the new tariff that starts in early January 2027. The last number is all taxes together, compared with the price of the goods and transport.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left text-base">
                <thead className="bg-[#f5f5f7] text-[#1d1d1f]"><tr><th className="p-4">Product</th><th className="p-4">Duty</th><th className="p-4">Also</th><th className="p-4">All taxes</th></tr></thead>
                <tbody className="divide-y divide-gray-200">{item.taxes.map((row) => <tr key={row.item}><td className="p-4 font-semibold">{row.item}</td><td className="p-4">{row.duty}</td><td className="p-4">{row.other}</td><td className="p-4">{row.total}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4"><Link href="/tools" className="font-semibold text-[#0B4AB3] hover:underline">Calculate your own order</Link></p>
          </section>
        )}
        <section>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-6">Questions people ask</h2>
          <div className="space-y-6">{item.faqs.map((faq) => <div key={faq.q}><h3 className="text-xl font-semibold text-[#1d1d1f]">{faq.q}</h3><p className="mt-2">{faq.a}</p></div>)}</div>
        </section>
        <section className="rounded-3xl bg-[#f5f5f7] p-8 text-center sm:p-12">
          <h2 className="text-3xl font-semibold">Tell us what you need</h2>
          <p className="mt-3">Send a photo or a link and we will start looking in China.</p>
          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/quote" className={button}>Request a Product</Link>
            <a href={whatsappLink(`Hi Beyliana, I am looking for: ${item.name}.`)} target="_blank" rel="noopener noreferrer" className={buttonLight}>Ask on WhatsApp</a>
          </div>
        </section>
        <nav aria-label="Other products">
          <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">We also source</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">{others.map((product) => <li key={product.slug}><Link href={`/sourcing/${product.slug}`} className="text-[#0B4AB3] hover:underline">{product.name}</Link></li>)}</ul>
        </nav>
      </div>
    </>
  );
}
