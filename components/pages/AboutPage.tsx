import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { photos } from '@/lib/photos';
import { site } from '@/lib/site';
import { button, h2, textLink } from '@/lib/ui';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';

const path = '/about-us';
const title = 'About Beyliana | China Sourcing Company for Ethiopia';
const description = 'Beyliana was founded by Beyene Tilahun Mulugeta to help Ethiopian businesses buy from China. Offices in Yiwu and Addis Ababa.';
export const aboutPageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const body = 'space-y-5 text-lg leading-relaxed text-[#424245] md:text-xl md:leading-relaxed';

export default function AboutPage({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Person', '@id': `${site.url}/#founder`, name: 'Beyene Tilahun Mulugeta', jobTitle: 'Founder & Managing Director', worksFor: { '@id': `${site.url}/#organization` } }} />
      <PageHero title={t('Someone on your side in China.', lang)} subtitle={t('Beyliana helps Ethiopian businesses buy well in China.', lang)} />
      <div className="mx-auto max-w-3xl space-y-20 px-5 pb-24 sm:px-8">
        <div className="grid grid-cols-2 gap-4">
          {[photos.office, photos.team].map((item) => <Photo key={item.file} photo={item} lang={lang} eager sizes="(min-width: 768px) 350px, 45vw" className="aspect-square w-full rounded-3xl" />)}
        </div>
        <section>
          <h2 className={h2}>{t('Why we started', lang)}</h2>
          <div className={`${body} mt-6`}>
            <p>{t('Buying from China is hard when you are far away. The factories are many, the language is different, and a photo does not show the real quality.', lang)}</p>
            <p>{t('Ethiopian businesses need someone who knows the factories, speaks Chinese and checks the goods before they leave. That is what we do.', lang)}</p>
          </div>
        </section>
        <section>
          <h2 className={h2}>{t('Our founder', lang)}</h2>
          <div className={`${body} mt-6`}>
            <p><strong className="font-semibold text-[#1d1d1f]">{t('Beyene Tilahun Mulugeta', lang)}</strong> {t('moved to China more than ten years ago as a junior logistics officer. He learned Chinese and how business is done there.', lang)}</p>
            <p>{t('He built relationships with suppliers in Yiwu for small goods, Guangzhou for clothing, Foshan for furniture and building materials, and Shenzhen for electronics.', lang)}</p>
            <p>{t('He has worked with many Ethiopian business owners and importers, and knows the bank papers, the customs rules and the road from Djibouti.', lang)}</p>
          </div>
        </section>
        <section>
          <h2 className={h2}>{t('Company details', lang)}</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200 text-lg">
            {[{ label: 'Registered name', value: site.legalName }, { label: 'China office', value: site.chinaAddress }, { label: 'Ethiopia office', value: site.ethiopiaAddress }, ...site.registrations].map((row) => (
              <div key={row.label} className="py-4 sm:grid sm:grid-cols-3 sm:gap-6"><dt className="font-semibold text-[#1d1d1f]">{t(row.label, lang)}</dt><dd className="text-[#424245] sm:col-span-2">{row.value}</dd></div>
            ))}
          </dl>
        </section>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-7"><Link href={to('/contact', lang)} className={button}>{t('Talk to us', lang)}</Link><Link href={to('/sourcing', lang)} className={textLink}>{t('See what we do', lang)} ›</Link></div>
      </div>
    </>
  );
}
