import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';
import { button, h2, textLink } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'About Beyliana | China Sourcing Company for Ethiopia',
  description: 'Beyliana was founded by Beyene Tilahun Mulugeta to help Ethiopian businesses buy from China. Offices in Yiwu and Addis Ababa.',
  alternates: { canonical: '/about-us' },
};

const body = 'space-y-5 text-lg leading-relaxed text-[#424245] md:text-xl md:leading-relaxed';

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Person', '@id': `${site.url}/#founder`, name: 'Beyene Tilahun Mulugeta', jobTitle: 'Founder & Managing Director', worksFor: { '@id': `${site.url}/#organization` } }} />
      <PageHero title="Someone on your side in China." subtitle="Beyliana helps Ethiopian businesses buy well in China." />
      <div className="mx-auto max-w-3xl space-y-20 px-5 pb-24 sm:px-8">
        <section>
          <h2 className={h2}>Why we started</h2>
          <div className={`${body} mt-6`}>
            <p>Buying from China is hard when you are far away. The factories are many, the language is different, and a photo does not show the real quality.</p>
            <p>Ethiopian businesses need someone who knows the factories, speaks Chinese and checks the goods before they leave. That is what we do.</p>
          </div>
        </section>
        <section>
          <h2 className={h2}>Our founder</h2>
          <div className={`${body} mt-6`}>
            <p><strong className="font-semibold text-[#1d1d1f]">Beyene Tilahun Mulugeta</strong> moved to China more than ten years ago as a junior logistics officer. He learned Chinese and how business is done there.</p>
            <p>He built relationships with suppliers in Yiwu for small goods, Guangzhou for clothing, Foshan for furniture and building materials, and Shenzhen for electronics.</p>
            <p>He has worked with many Ethiopian business owners and importers, and knows the bank papers, the customs rules and the road from Djibouti.</p>
          </div>
        </section>
        <section>
          <h2 className={h2}>Company details</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200 text-lg">
            {[{ label: 'Registered name', value: site.legalName }, { label: 'China office', value: site.chinaAddress }, { label: 'Ethiopia office', value: site.ethiopiaAddress }, ...site.registrations].map((row) => (
              <div key={row.label} className="py-4 sm:grid sm:grid-cols-3 sm:gap-6"><dt className="font-semibold text-[#1d1d1f]">{row.label}</dt><dd className="text-[#424245] sm:col-span-2">{row.value}</dd></div>
            ))}
          </dl>
        </section>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-7"><Link href="/contact" className={button}>Talk to us</Link><Link href="/sourcing" className={textLink}>See what we do ›</Link></div>
      </div>
    </>
  );
}
