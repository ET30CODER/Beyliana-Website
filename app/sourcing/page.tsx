import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { products } from '@/lib/products';
import { site } from '@/lib/site';
import { button, h2, textLink, wrap } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'China Sourcing Services and Products for Ethiopia | Beyliana',
  description: 'What Beyliana does: find factories, negotiate, check quality and deliver to Ethiopia. Electric cars, building materials, furniture, machinery and more.',
  alternates: { canonical: '/sourcing' },
};

const services = [
  { id: 'find', title: 'We find the product', text: 'Send a photo, a link or a description. We look in factories and markets in Yiwu, Guangzhou, Foshan and Shenzhen.' },
  { id: 'verification', title: 'We check the supplier', text: 'We look at the business licence, find out what the company really makes, and visit when the order needs it.' },
  { id: 'negotiation', title: 'We get you a good price', text: 'We negotiate in Chinese and arrange samples, so you know what you are buying.' },
  { id: 'qc', title: 'We check the quality', text: 'Before the goods leave China, we check the number, size, colour and packing. You get photos.' },
  { id: 'consolidation', title: 'We put orders together', text: 'Buying from many sellers? We collect everything, count it and pack it as one order.' },
  { id: 'delivery', title: 'We deliver to Ethiopia', text: 'We arrange transport, customs papers and delivery, and guide you on the bank papers.' },
];

export default function WhatWeDoPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'China sourcing for Ethiopian businesses', provider: { '@id': `${site.url}/#organization` }, areaServed: { '@type': 'Country', name: 'Ethiopia' }, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Products', itemListElement: products.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item.title, url: `${site.url}/sourcing/${item.slug}` } })) } }} />
      <PageHero title="We buy in China for you." subtitle="From finding the factory to bringing the goods to Ethiopia, one team does it all." />
      <section className={wrap}>
        <h2 className={h2}>What we find</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {products.map((item) => (
            <li key={item.slug}>
              <Link href={`/sourcing/${item.slug}`} className="flex h-full items-center gap-5 rounded-3xl bg-[#f5f5f7] p-6 hover:bg-[#ececef] md:p-8">
                <Icon name={item.icon} className="h-10 w-10 flex-shrink-0 text-[#1d1d1f]" />
                <span className="flex-1"><span className="block text-xl font-semibold text-[#1d1d1f]">{item.name}</span><span className="mt-1 block text-[17px] text-[#424245]">{item.short}</span></span>
                <span aria-hidden="true" className="text-2xl text-[#5f5f64]">›</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="services" className={`${wrap} scroll-mt-20 py-20 md:py-28`}>
        <h2 className={h2}>How we help</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-24 border-t border-gray-300 pt-5">
              <h3 className="text-xl font-semibold text-[#1d1d1f]">{item.title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-[#424245]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#f5f5f7] px-5 py-20 text-center">
        <h2 className={h2}>Tell us what you need</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link href="/quote" className={button}>Request a Product</Link>
          <Link href="/shipping-request" className={textLink}>I already have a supplier ›</Link>
        </div>
      </section>
    </>
  );
}
