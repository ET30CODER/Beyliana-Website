import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import TariffSearch from '@/components/TariffSearch';
import { site, whatsappLink } from '@/lib/site';
import { tariffSources, tariffText } from '@/lib/tariffArticle';
import { buttonWhatsApp, textLink } from '@/lib/ui';

const pdfs = [
  { href: '/downloads/beyliana-customs-tariff-2027-amharic.pdf', name: 'አማርኛ', lang: 'am' },
  { href: '/downloads/beyliana-customs-tariff-2027-english.pdf', name: 'English', lang: 'en' },
  { href: '/downloads/beyliana-customs-tariff-2027-chinese.pdf', name: '中文', lang: 'zh-CN' },
];
const heading = 'text-2xl font-semibold tracking-tight text-[#1d1d1f] md:text-3xl';

export default function TariffArticle({ lang, path }: { lang: 'en' | 'am'; path: string }) {
  const t = tariffText[lang];
  const body = lang === 'am' ? 'leading-loose' : 'leading-relaxed';
  return (
    <article lang={lang}>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: t.title, description: t.meta, inLanguage: lang, datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@id': `${site.url}/#organization` }, publisher: { '@id': `${site.url}/#organization` }, image: `${site.url}/images/share-card.png`, mainEntityOfPage: `${site.url}${path}` }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: t.faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) }} />
      <PageHero title={t.title} subtitle={t.subtitle} />
      <div className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <p className="mb-10 flex flex-wrap justify-between gap-3 border-b border-gray-200 pb-5 text-[#5f5f64]"><span>{t.byline}</span><Link href={t.other.href} lang={lang === 'am' ? 'en' : 'am'} className="font-medium text-[#0B4AB3] hover:underline">{t.other.text}</Link></p>

        <section id="search" className="scroll-mt-24">
          <h2 className={`${heading} mb-5`}>{t.searchTitle}</h2>
          <TariffSearch lang={lang} />
        </section>

        <section id="pdf" className="mt-12 scroll-mt-24 rounded-3xl bg-[#0a1020] p-7 text-white sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.pdfTitle}</h2>
          <p className={`mt-2 text-[17px] text-gray-300 ${body}`}>{t.pdfText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {pdfs.map((pdf) => <a key={pdf.href} href={pdf.href} download lang={pdf.lang} className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[17px] font-medium text-[#0a1020] hover:bg-gray-200">PDF {pdf.name}</a>)}
          </div>
        </section>

        {t.blocks.map((block) => (
          <section key={block.h} className="mt-14">
            <h2 className={heading}>{block.h}</h2>
            {block.p?.map((text) => <p key={text} className={`mt-4 text-[19px] text-[#424245] ${body}`}>{text}</p>)}
            {block.ul && <ul className={`mt-4 list-disc space-y-2 pl-6 text-[19px] text-[#424245] ${body}`}>{block.ul.map((text) => <li key={text}>{text}</li>)}</ul>}
            {block.table && (
              <div tabIndex={0} role="region" aria-label={block.h} className="mt-6 overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-left text-base sm:text-[17px]">
                  <thead className="bg-[#f5f5f7] text-sm sm:text-base text-[#1d1d1f]"><tr>{block.table.head.map((cell) => <th key={cell} className="px-2.5 py-3 font-semibold first:pl-4 sm:px-4">{cell}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-200">
                    {block.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i} className={`px-2.5 py-3.5 first:pl-4 sm:px-4 ${i ? 'whitespace-nowrap font-semibold text-[#1d1d1f]' : 'text-[#424245]'}`}>{cell}</td>)}</tr>)}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        <p className="mt-10"><Link href={lang === 'am' ? '/am/calculator' : '/tools'} className={textLink}>{t.calc} ›</Link></p>

        <section className="mt-14">
          <h2 className={heading}>{t.faqTitle}</h2>
          <div className="mt-6 space-y-8">{t.faqs.map((item) => <div key={item.q}><h3 className="text-xl font-semibold text-[#1d1d1f]">{item.q}</h3><p className={`mt-2 text-[19px] text-[#424245] ${body}`}>{item.a}</p></div>)}</div>
        </section>

        <section className="mt-16 grid items-center gap-8 rounded-3xl bg-[#f5f5f7] p-7 sm:grid-cols-[1fr_13rem] sm:p-10">
          <div>
            <h2 className={heading}>{t.askTitle}</h2>
            <p className={`mt-3 text-[17px] text-[#424245] ${body}`}>{t.askText}</p>
            <a href={whatsappLink(t.waMessage)} target="_blank" rel="noopener noreferrer" className={`${buttonWhatsApp} mt-6`}>{t.wa}</a>
          </div>
          <div className="rounded-2xl bg-white p-4 text-center">
            <p className="font-semibold text-[#1d1d1f]">{t.wechatTitle}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/wechat-qr-clean.svg" alt="Beyliana WeChat QR code" width={280} height={280} loading="lazy" className="mx-auto mt-2 h-auto w-full max-w-52" />
            <p className="mt-2 text-sm leading-relaxed text-[#424245]">{t.wechatText}</p>
          </div>
        </section>

        <section className="mt-12 text-sm text-[#424245]">
          <h2 className="mb-2 font-semibold text-[#1d1d1f]">{t.sources}</h2>
          <ul className="space-y-1">{tariffSources.map((source) => <li key={source.label} lang="en">{source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[#0B4AB3] underline">{source.label}</a> : source.label}</li>)}</ul>
        </section>
      </div>
    </article>
  );
}
