import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { productPhotos } from '@/lib/photos';
import JsonLd from '@/components/JsonLd';
import { products } from '@/lib/products';
import { button, buttonLight } from '@/lib/ui';
import { site, whatsappLink } from '@/lib/site';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';
import catalogue from '@/data/specificProducts.json';

export function productPageMeta(slug: string, lang: Lang) {
  const item = products.find((product) => product.slug === slug);
  return item ? pageMeta(`/sourcing/${slug}`, lang, `${t(item.title, lang)} | Beyliana`, t(item.description, lang)) : {};
}

const usd = (value: number) => `$${value.toLocaleString('en-US')}`;

export default function ProductPage({ slug, lang }: { slug: string; lang: Lang }) {
  const item = products.find((product) => product.slug === slug);
  if (!item) notFound();
  const here = to(`/sourcing/${slug}`, lang);
  const others = products.filter((product) => product.slug !== slug);
  const cars = slug === 'electric-vehicles' ? catalogue.vehicles.filter((car) => car.powertrain === 'BEV') : [];

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Service', name: t(item.title, lang), description: t(item.description, lang), serviceType: `${item.name} sourcing from China`, areaServed: { '@type': 'Country', name: 'Ethiopia' }, provider: { '@id': `${site.url}/#organization` }, url: `${site.url}${here}` },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: t('Home', lang), item: `${site.url}${to('/', lang)}` },
            { '@type': 'ListItem', position: 2, name: t('What We Do', lang), item: `${site.url}${to('/sourcing', lang)}` },
            { '@type': 'ListItem', position: 3, name: t(item.name, lang), item: `${site.url}${here}` },
          ] },
        ],
      }} />
      <PageHero title={t(item.heading, lang)} subtitle={t(item.intro, lang)} />
      <div className="mx-auto max-w-4xl space-y-20 px-5 pb-24 text-lg text-[#424245] sm:px-8">
        {slug === 'electric-vehicles' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/images/byd-atto3-hero-720.webp" srcSet="/images/byd-atto3-hero-720.webp 720w, /images/byd-atto3-hero.webp 1200w" sizes="(min-width: 1024px) 576px, 90vw" alt={t('Blue BYD Atto 3 electric car', lang)} width={1200} height={675} className="h-auto w-full" />
        )}
        {slug !== 'electric-vehicles' && productPhotos[slug] && (
          <div className={`grid gap-4 ${productPhotos[slug].length > 1 ? 'grid-cols-2' : ''}`}>
            {productPhotos[slug].map((item, i) => <Photo key={item.file} photo={item} lang={lang} eager={i < 2} sizes={productPhotos[slug].length > 1 ? '(min-width: 900px) 400px, 45vw' : '(min-width: 900px) 830px, 90vw'} className={`w-full rounded-3xl ${productPhotos[slug].length > 1 ? 'aspect-square' : 'aspect-[3/2]'}`} />)}
          </div>
        )}
        <section>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-6">{t(slug === 'yiwu-market' ? 'What you can buy in Yiwu' : slug === 'electric-vehicles' ? 'Where we find your car' : 'Where we source them in China', lang)}</h2>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            {item.where.map((row) => (
              <div key={row.place} className="py-4 sm:grid sm:grid-cols-3 sm:gap-6"><dt className="font-semibold text-[#1d1d1f]">{t(row.place, lang)}</dt><dd className="sm:col-span-2">{t(row.text, lang)}</dd></div>
            ))}
          </dl>
        </section>
        {cars.length > 0 && (
          <section>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-3">{t('Electric models we can look for', lang)}</h2>
            <p className="mb-6">{t('Starting list prices in China, checked in December 2026. Transport and taxes are extra. We confirm the price for the exact version.', lang)}</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left text-base">
                <thead className="bg-[#f5f5f7] text-[#1d1d1f]"><tr><th className="p-4">{t('Model', lang)}</th><th className="p-4">{t('Type', lang)}</th><th className="p-4">{t('Seats', lang)}</th><th className="p-4 text-right">{t('Price from', lang)}</th></tr></thead>
                <tbody className="divide-y divide-gray-200">
                  {cars.map((car) => <tr key={car.id}><td className="p-4 font-semibold">{car.model.startsWith(car.make) ? car.model : `${car.make} ${car.model}`}</td><td className="p-4">{t(car.vehicleType, lang)}</td><td className="p-4">{car.seats ?? '–'}</td><td className="p-4 text-right">{usd(car.basePriceUsd)}</td></tr>)}
                </tbody>
              </table>
            </div>
            <Link href={to('/tools', lang)} className="mt-5 inline-block font-semibold text-[#0B4AB3] hover:underline">{t('Estimate the cost in Ethiopia', lang)}</Link>
          </section>
        )}
        <div className="grid md:grid-cols-2 gap-12">
          <section>
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">{t('What to send us', lang)}</h2>
            <ul className="list-disc pl-6 space-y-2">{item.send.map((text) => <li key={text}>{t(text, lang)}</li>)}</ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">{t('What we check', lang)}</h2>
            <ul className="list-disc pl-6 space-y-2">{item.checks.map((text) => <li key={text}>{t(text, lang)}</li>)}</ul>
          </section>
        </div>
        <section>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-5">{t('Good to know for Ethiopia', lang)}</h2>
          <ul className="list-disc pl-6 space-y-3">{item.ethiopia.map((text) => <li key={text}>{t(text, lang)}</li>)}</ul>
        </section>
        {item.taxes && (
          <section>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-3">{t('Import tax in Ethiopia', lang)}</h2>
            <p className="mb-6">{t('Rates checked in December 2026, including the new tariff that starts in early January 2027. The last number is all taxes together, compared with the price of the goods and transport.', lang)}</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left text-base">
                <thead className="bg-[#f5f5f7] text-[#1d1d1f]"><tr><th className="p-4">{t('Product', lang)}</th><th className="p-4">{t('Duty', lang)}</th><th className="p-4">{t('Also', lang)}</th><th className="p-4">{t('All taxes', lang)}</th></tr></thead>
                <tbody className="divide-y divide-gray-200">{item.taxes.map((row) => <tr key={row.item}><td className="p-4 font-semibold">{t(row.item, lang)}</td><td className="p-4">{row.duty}</td><td className="p-4">{t(row.other, lang)}</td><td className="p-4">{t(row.total, lang)}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4"><Link href={to('/tools', lang)} className="font-semibold text-[#0B4AB3] hover:underline">{t('Calculate your own order', lang)}</Link></p>
          </section>
        )}
        <section>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl mb-6">{t('Questions people ask', lang)}</h2>
          <div className="space-y-6">{item.faqs.map((faq) => <div key={faq.q}><h3 className="text-xl font-semibold text-[#1d1d1f]">{t(faq.q, lang)}</h3><p className="mt-2">{t(faq.a, lang)}</p></div>)}</div>
        </section>
        <section className="rounded-3xl bg-[#f5f5f7] p-8 text-center sm:p-12">
          <h2 className="text-3xl font-semibold">{t('Tell us what you need', lang)}</h2>
          <p className="mt-3">{t('Send a photo or a link and we will start looking in China.', lang)}</p>
          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={to('/quote', lang)} className={button}>{t('Request a Product', lang)}</Link>
            <a href={whatsappLink(`${t('Hi Beyliana, I am looking for:', lang)} ${t(item.name, lang)}`)} target="_blank" rel="noopener noreferrer" className={buttonLight}>{t('Ask on WhatsApp', lang)}</a>
          </div>
        </section>
        <nav aria-label={t('We also source', lang)}>
          <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">{t('We also source', lang)}</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">{others.map((product) => <li key={product.slug}><Link href={to(`/sourcing/${product.slug}`, lang)} className="text-[#0B4AB3] hover:underline">{t(product.name, lang)}</Link></li>)}</ul>
        </nav>
      </div>
    </>
  );
}
