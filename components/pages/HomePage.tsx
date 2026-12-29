import Link from 'next/link';
import Container, { type Goods } from '@/components/Container';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import StartHere from '@/components/StartHere';
import { photos, productPhotos } from '@/lib/photos';
import { products } from '@/lib/products';
import { site, whatsappLink } from '@/lib/site';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';
import { button, buttonWhatsApp, h2, textLink, wrap } from '@/lib/ui';

const path = '/';
const title = 'China Sourcing Agent for Ethiopia | Beyliana';
const description = 'Beyliana sources products in China for Ethiopian businesses. Office in Yiwu and Addis Ababa. Factory search, price negotiation, quality checks and delivery.';
export const homePageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

/* What comes out of the container, in the order of components/container/scene.js. */
const goods = [['electric-vehicles', 'Electric cars'], ['machinery', 'Machines'], ['furniture', 'Furniture'], ['building-materials', 'Tiles'], ['raw-materials', 'Steel'], ['yiwu-market', 'Home goods']];
const work = [
  { photo: photos.bales, text: 'Packed and ready to leave' },
  { photo: photos.crates, text: 'Heavy goods, tied down' },
  { photo: photos.loading, text: 'Loading a container' },
  { photo: photos.tubes, text: 'Steel in the warehouse' },
  { photo: photos.jewellery, text: 'Choosing in Yiwu' },
];

const steps = [
  { title: 'Tell us what you need', text: 'Send a photo, a link, or just explain it.' },
  { title: 'We find it in China', text: 'We compare factories and get you a good price.' },
  { title: 'You say yes', text: 'You see photos, samples and the price first.' },
  { title: 'We check and deliver', text: 'We check the goods, then send them to Ethiopia.' },
];

/* Direct answers, so people and AI search see at once what we do. */
const answers = [
  { q: 'What is Beyliana?', a: 'Beyliana is a China sourcing agent for businesses in Ethiopia. We find the supplier, negotiate the price, check the goods and arrange delivery. We have an office in Yiwu and an office in Addis Ababa.' },
  { q: 'Can I order a small quantity?', a: 'Yes, for many products. Sellers in Yiwu often sell by the carton, and we can put goods from several sellers into one shipment. Goods made to order need a larger quantity.' },
  { q: 'How long does it take to reach Addis Ababa?', a: 'Air cargo usually takes 4 to 10 days. A full container by sea usually takes 35 to 60 days. If the goods must be made first, add the production time.' },
  { q: 'How much does a sourcing agent cost?', a: 'Fees published in the market are usually 5% to 10% of the order, and less for large orders. Tell us what you need, and you will see our price before you decide.' },
];

export default function HomePage({ lang }: { lang: Lang }) {
  const items: Goods[] = goods.map(([slug, name]) => ({ href: to(`/sourcing/${slug}`, lang), name: t(name, lang) }));
  return (
    <>
      {/* The name Google shows above our results. It is read from the English home page. */}
      {lang === 'en' && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`, name: 'Beyliana', alternateName: ['Beyliana Trading', 'beyliana.com'], url: `${site.url}/`, publisher: { '@id': `${site.url}/#organization` } }} />}
      <section className="isolate overflow-hidden bg-[#0a1020] bg-[radial-gradient(ellipse_at_70%_60%,#24365c,#0a1020_65%)] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-10 pt-14 sm:px-8 md:pt-20 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:py-16">
          <div className="text-center lg:text-left">
            <h1>
              <span className="block text-sm font-semibold uppercase tracking-[.14em] text-gray-300">{t('China sourcing agent for Ethiopia', lang)}</span>{' '}
              <span className="mt-5 block text-[42px] font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-[64px]">{t('We source it in China. You sell it in Ethiopia.', lang)}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl lg:mx-0">{t('We find the factory, get you a good price, check the quality and bring the goods to you.', lang)}</p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link href={to('/quote', lang)} className={button}>{t('Request a Product', lang)}</Link>
              <Link href={to('/sourcing', lang)} className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-[17px] font-medium text-white hover:bg-white hover:text-[#0a1020]">{t('See what we do', lang)}</Link>
            </div>
          </div>
          <Container goods={items} words={{ open: t('Open the container', lang), close: t('Close the container', lang), again: t('Play again', lang), checked: t('Everything is checked', lang), hint: t('Drag to turn it', lang) }} />
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <h2 className={`${h2} text-center`}>{t('What can we find for you?', lang)}</h2>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {products.map((item) => (
            <li key={item.slug}>
              <Link href={to(`/sourcing/${item.slug}`, lang)} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[#f5f5f7] hover:bg-[#ececef]">
                {productPhotos[item.slug]
                  ? <span className="block aspect-[4/3] overflow-hidden"><Photo photo={productPhotos[item.slug][0]} lang={lang} sizes="(min-width: 768px) 270px, 45vw" className="h-full w-full transition-transform duration-500 group-hover:scale-105" /></span>
                  : <span className="flex aspect-[4/3] items-center justify-center bg-[#e8e8ed]"><Icon name={item.icon} className="h-14 w-14 text-[#1d1d1f]" /></span>}
                <span className="p-4 text-lg font-semibold leading-snug text-[#1d1d1f] md:p-6">{t(item.name, lang)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f5f5f7] py-20 md:py-28">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>{t('How it works', lang)}</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="text-5xl font-semibold text-[#C93C0A]">{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-[#1d1d1f]">{t(step.title, lang)}</h3>
                <p className="mt-1.5 text-[17px] leading-relaxed text-[#424245]">{t(step.text, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} pt-20 md:pt-28`}><StartHere lang={lang} /></section>

      <section className={`${wrap} pt-20 md:pt-28`}>
        <h2 className={h2}>{t('From our work', lang)}</h2>
        <p className="mt-3 text-lg text-[#424245] md:text-[21px]">{t('Real photos. Real goods.', lang)}</p>
        {/* One large photo and four small ones. Everything is visible, nothing scrolls sideways. */}
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {work.map((item, i) => (
            <li key={item.text} className={`relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl ${i ? '' : 'col-span-2 md:row-span-2'}`}>
              <Photo photo={item.photo} lang={lang} sizes={i ? '(min-width: 768px) 270px, 45vw' : '(min-width: 768px) 560px, 90vw'} className="h-full w-full" />
              <p className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-12 font-medium text-white ${i ? 'text-[15px] leading-snug' : 'text-lg md:px-6 md:pb-5 md:text-xl'}`}>{t(item.text, lang)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-20 md:pt-28`}>
        <div className="flex flex-col items-start gap-7 rounded-3xl bg-[#0a1020] p-8 text-white md:flex-row md:items-center md:justify-between md:p-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-[40px] md:leading-[1.1]">{t('Know the full cost first', lang)}</h2>
            <p className="mt-3 max-w-xl text-balance text-lg leading-relaxed text-gray-300">{t('See an estimate of the price, transport and tax in birr, before you buy.', lang)}</p>
          </div>
          <Link href={to('/tools', lang)} className="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-white px-7 py-3.5 text-[17px] font-medium text-[#0a1020] hover:bg-gray-200">{t('Open the calculator', lang)}</Link>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className={h2}>{t('A real office in China. A real office in Addis Ababa.', lang)}</h2>
            <Photo photo={photos.office} lang={lang} sizes="(min-width: 768px) 500px, 90vw" className="mt-8 aspect-[4/3] w-full rounded-3xl" />
          </div>
          <div className="space-y-7 text-[17px] leading-relaxed text-[#424245]">
            <p><strong className="block text-xl font-semibold text-[#1d1d1f]">{t('Yiwu, China', lang)}</strong>{site.chinaAddress}</p>
            <p><strong className="block text-xl font-semibold text-[#1d1d1f]">{t('Addis Ababa, Ethiopia', lang)}</strong>{site.ethiopiaAddress}</p>
            <Link href={to('/about-us', lang)} className={textLink}>{t('About Beyliana', lang)} ›</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-20 md:py-28">
        <div className={wrap}>
          <h2 className={h2}>{t('Short answers', lang)}</h2>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {answers.map((item) => <div key={item.q}><h3 className="text-xl font-semibold text-[#1d1d1f]">{t(item.q, lang)}</h3><p className="mt-2 text-[17px] leading-relaxed text-[#424245]">{t(item.a, lang)}</p></div>)}
          </div>
          <p className="mt-12 flex flex-col gap-3 sm:flex-row sm:gap-8"><Link href={to('/blog/china-sourcing-agent-ethiopia-guide', lang)} className={textLink}>{t('How to choose a sourcing agent', lang)} ›</Link><Link href={to('/faq', lang)} className={textLink}>{t('All questions', lang)} ›</Link></p>
        </div>
      </section>

      <section className="px-5 py-20 text-center md:py-28">
        <h2 className={h2}>{t('What are you looking for?', lang)}</h2>
        <p className="mt-4 text-lg text-[#424245] md:text-[21px]">{t('Send us a photo. We will start looking.', lang)}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={whatsappLink(t('Hi Beyliana, I am looking for a product from China.', lang))} target="_blank" rel="noopener noreferrer" className={buttonWhatsApp}>{t('Send on WhatsApp', lang)}</a>
          <Link href={to('/contact', lang)} className={textLink}>{t('WeChat, phone and email', lang)} ›</Link>
        </div>
      </section>
    </>
  );
}
