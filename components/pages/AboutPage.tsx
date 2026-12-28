import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { photos } from '@/lib/photos';
import { site } from '@/lib/site';
import { button, h2, textLink } from '@/lib/ui';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';

const path = '/about-us';
const title = 'About Beyliana | China Sourcing Company for Ethiopia';
const description = 'Beyliana is a sourcing company with offices in Yiwu and Addis Ababa. We buy, check and deliver goods from China for Ethiopian businesses.';
export const aboutPageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const body = 'space-y-5 text-lg leading-relaxed text-[#424245] md:text-xl md:leading-relaxed';
const offices = [
  { name: 'Yiwu, China', text: 'Finds the factories, negotiates the price, checks the goods and prepares them for loading.', address: site.chinaAddress },
  { name: 'Addis Ababa, Ethiopia', text: 'Takes your order, answers your questions and helps until the goods reach you.', address: site.ethiopiaAddress },
];
const cities = [
  { name: 'Yiwu', text: 'Small goods' },
  { name: 'Guangzhou', text: 'Clothes, shoes and bags' },
  { name: 'Foshan', text: 'Furniture and building materials' },
  { name: 'Shenzhen', text: 'Electronics' },
];
const promises = [
  { title: 'You see it before you decide', text: 'We send you photos, samples and the price first.' },
  { title: 'We agree in writing', text: 'Size, material, colour, quantity and price are written down before the order starts.' },
  { title: 'We check before loading', text: 'We count and check the goods while they are still in China.' },
  { title: 'You can visit us', text: 'Come to either office, or join us at the market and the factory.' },
];

export default function AboutPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={t('Your buying team in China.', lang)} subtitle={t('One company with an office in Yiwu and an office in Addis Ababa.', lang)} />
      <div className="mx-auto max-w-4xl space-y-20 px-5 pb-24 sm:px-8">
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {[photos.office, photos.crates].map((item) => <Photo key={item.file} photo={item} lang={lang} eager sizes="(min-width: 900px) 410px, 45vw" className="aspect-square w-full rounded-2xl md:aspect-[4/3] md:rounded-3xl" />)}
        </div>
        <section>
          <h2 className={h2}>{t('Why Beyliana exists', lang)}</h2>
          <div className={`${body} mt-6 max-w-3xl`}>
            <p>{t('Buying from China is hard when you are far away. The factories are many, the language is different, and a photo does not show the real quality.', lang)}</p>
            <p>{t('Ethiopian businesses need someone who knows the factories, speaks Chinese and checks the goods before they leave. That is what we do.', lang)}</p>
          </div>
        </section>
        <section>
          <h2 className={h2}>{t('Two offices, one team', lang)}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {offices.map((item) => (
              <div key={item.name} className="rounded-3xl bg-[#f5f5f7] p-7 md:p-9">
                <h3 className="text-2xl font-semibold text-[#1d1d1f]">{t(item.name, lang)}</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#424245]">{t(item.text, lang)}</p>
                <p className="mt-5 text-base leading-relaxed text-[#5f5f64]">{item.address}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className={h2}>{t('Where we buy', lang)}</h2>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {cities.map((item) => <div key={item.name} className="border-t border-gray-300 pt-4"><dt className="text-xl font-semibold text-[#1d1d1f]">{t(item.name, lang)}</dt><dd className="mt-1 text-[17px] leading-relaxed text-[#424245]">{t(item.text, lang)}</dd></div>)}
          </dl>
        </section>
        <section>
          <h2 className={h2}>{t('How we work with you', lang)}</h2>
          <div className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {promises.map((item) => <div key={item.title}><h3 className="text-xl font-semibold text-[#1d1d1f]">{t(item.title, lang)}</h3><p className="mt-1.5 text-[17px] leading-relaxed text-[#424245]">{t(item.text, lang)}</p></div>)}
          </div>
        </section>
        <section>
          <h2 className={h2}>{t('Company details', lang)}</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200 text-lg">
            {[{ label: 'Registered name', value: site.legalName }, { label: 'Founder', value: t('Beyene Tilahun Mulugeta', lang) }, { label: 'China office', value: site.chinaAddress }, { label: 'Ethiopia office', value: site.ethiopiaAddress }, ...site.registrations].map((row) => (
              <div key={row.label} className="py-4 sm:grid sm:grid-cols-3 sm:gap-6"><dt className="font-semibold text-[#1d1d1f]">{t(row.label, lang)}</dt><dd className="text-[#424245] sm:col-span-2">{row.value}</dd></div>
            ))}
          </dl>
        </section>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-7"><Link href={to('/contact', lang)} className={button}>{t('Talk to us', lang)}</Link><Link href={to('/sourcing', lang)} className={textLink}>{t('See what we do', lang)} ›</Link></div>
      </div>
    </>
  );
}
