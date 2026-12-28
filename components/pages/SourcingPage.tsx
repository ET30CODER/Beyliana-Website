import Link from 'next/link';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { products } from '@/lib/products';
import { site } from '@/lib/site';
import { button, h2, textLink, wrap } from '@/lib/ui';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';

const path = '/sourcing';
const title = 'China Sourcing Services and Products for Ethiopia | Beyliana';
const description = 'What Beyliana does: find factories, negotiate, check quality and deliver to Ethiopia. Electric cars, building materials, furniture, machinery and more.';
export const sourcingPageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const services = [
  { id: 'find', title: 'We find the product', text: 'Send a photo, a link or a description. We look in factories and markets in Yiwu, Guangzhou, Foshan and Shenzhen.' },
  { id: 'verification', title: 'We check the supplier', text: 'We look at the business licence, find out what the company really makes, and visit when the order needs it.' },
  { id: 'negotiation', title: 'We get you a good price', text: 'We negotiate in Chinese and arrange samples, so you know what you are buying.' },
  { id: 'qc', title: 'We check the quality', text: 'Before the goods leave China, we check the number, size, colour and packing. You get photos.' },
  { id: 'consolidation', title: 'We put orders together', text: 'Buying from many sellers? We collect everything, count it and pack it as one order.' },
  { id: 'delivery', title: 'We deliver to Ethiopia', text: 'We arrange transport, customs papers and delivery, and guide you on the bank papers.' },
];

export default function SourcingPage({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'China sourcing for Ethiopian businesses', provider: { '@id': `${site.url}/#organization` }, areaServed: { '@type': 'Country', name: 'Ethiopia' }, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Products', itemListElement: products.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t(item.title, lang), url: `${site.url}${to(`/sourcing/${item.slug}`, lang)}` } })) } }} />
      <PageHero title={t('We buy in China for you.', lang)} subtitle={t('From finding the factory to bringing the goods to Ethiopia, one team does it all.', lang)} />
      <section className={wrap}>
        <h2 className={h2}>{t('What we find', lang)}</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {products.map((item) => (
            <li key={item.slug}>
              <Link href={to(`/sourcing/${item.slug}`, lang)} className="flex h-full items-center gap-5 rounded-3xl bg-[#f5f5f7] p-6 hover:bg-[#ececef] md:p-8">
                <Icon name={item.icon} className="h-10 w-10 flex-shrink-0 text-[#1d1d1f]" />
                <span className="flex-1"><span className="block text-xl font-semibold text-[#1d1d1f]">{t(item.name, lang)}</span><span className="mt-1 block text-[17px] text-[#424245]">{t(item.short, lang)}</span></span>
                <span aria-hidden="true" className="text-2xl text-[#5f5f64]">›</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="services" className={`${wrap} scroll-mt-20 py-20 md:py-28`}>
        <h2 className={h2}>{t('How we help', lang)}</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-24 border-t border-gray-300 pt-5">
              <h3 className="text-xl font-semibold text-[#1d1d1f]">{t(item.title, lang)}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-[#424245]">{t(item.text, lang)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#f5f5f7] px-5 py-20 text-center">
        <h2 className={h2}>{t('Tell us what you need', lang)}</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link href={to('/quote', lang)} className={button}>{t('Request a Product', lang)}</Link>
          <Link href={to('/shipping-request', lang)} className={textLink}>{t('I already have a supplier', lang)} ›</Link>
        </div>
      </section>
    </>
  );
}
