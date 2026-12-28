import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { faqGroups, faqSources } from '@/lib/faqs';
import { faqsAm } from '@/lib/faqsAm';
import { faqsZh } from '@/lib/faqsZh';
import { t, pageMeta } from '@/lib/i18n';
import { htmlLang, to, type Lang } from '@/lib/i18n/routes';
import { whatsappLink } from '@/lib/site';

const title = 'Importing From China to Ethiopia: FAQ (2026) | Beyliana';
const description = 'Clear answers on importing from China to Ethiopia: import licence, Alibaba and 1688, bank payment, import tax, electric car prices, permits and delivery.';
export const faqPageMeta = (lang: Lang) => pageMeta('/faq', lang, t(title, lang), t(description, lang));

/* The same questions in every language. The build stops when one is missing. */
function translatedFaqs(lang: Lang) {
  const local = lang === 'am' ? faqsAm : lang === 'zh' ? faqsZh : null;
  return faqGroups.map((group, g) => {
    if (local && local[g]?.items.length !== group.questions.length) throw new Error(`Questions missing in ${lang}: ${group.title}`);
    return {
      id: group.id, title: local ? local[g].title : group.title,
      items: group.questions.map((item, i) => {
        const [q, a, text] = local ? local[g].items[i] : [item.q, item.a, item.link?.text];
        if (item.link && !text) throw new Error(`Link text missing in ${lang}: ${q}`);
        // Keep the English question as the address (#...), so shared links work in every language.
        return { key: slug(item.q), q, a, link: item.link && text ? { href: to(item.link.href, lang), text } : undefined };
      }),
    };
  });
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function FaqPage({ lang }: { lang: Lang }) {
  const groups = translatedFaqs(lang);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: htmlLang[lang], dateModified: '2026-12-27', mainEntity: groups.flatMap((group) => group.items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } }))) }} />
      <PageHero title={t('Importing from China to Ethiopia: questions and answers', lang)} subtitle={t('Straight answers about suppliers, licences, payment, tax, electric cars and delivery.', lang)} />
      <div className="max-w-6xl mx-auto px-5 pb-24 sm:px-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-14">
        <nav aria-label={t('Topics', lang)} className="mb-12 lg:mb-0">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-semibold text-[#1d1d1f] mb-3">{t('Topics', lang)}</h2>
            <ul className="space-y-1">
              {groups.map((group) => <li key={group.id}><a href={`#${group.id}`} className="block py-1.5 text-[#424245] hover:text-[#C93C0A] hover:underline">{group.title}</a></li>)}
            </ul>
            <p className="mt-5 text-sm text-[#424245]">{t('Updated 27 December 2026', lang)}</p>
          </div>
        </nav>
        <div>
          {groups.map((group) => (
            <section key={group.id} id={group.id} className="mb-14 scroll-mt-24">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1d1d1f] mb-5">{group.title}</h2>
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {group.items.map((item) => (
                  <details key={item.q} id={item.key} className="group scroll-mt-24">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lg font-semibold text-[#1d1d1f] group-hover:text-[#C93C0A]">{item.q}</h3>
                      <svg aria-hidden="true" className="h-5 w-5 flex-shrink-0 text-[#C93C0A] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </summary>
                    <div className="pb-5 pr-8 text-[17px] leading-relaxed text-[#424245]">
                      <p>{item.a}</p>
                      {item.link && <Link href={item.link.href} className="mt-2 inline-block py-1 font-medium text-[#0B4AB3] hover:underline">{item.link.text}</Link>}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <section className="rounded-2xl bg-[#f5f5f7] p-8 sm:p-10">
            <h2 className="text-3xl font-semibold">{t('Did not find your question?', lang)}</h2>
            <p className="mt-3 text-lg">{t('Ask our team in Yiwu or Addis Ababa.', lang)}</p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <a href={whatsappLink(t('Hi Beyliana, I have a question about importing from China.', lang))} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#C93C0A] px-7 py-3.5 text-center text-[17px] font-medium text-white hover:bg-[#A83208]">{t('Ask on WhatsApp', lang)}</a>
              <Link href={to('/contact', lang)} className="rounded-full border border-[#1d1d1f] px-7 py-3.5 text-center text-[17px] font-medium hover:bg-[#1d1d1f] hover:text-white">{t('Contact us', lang)}</Link>
            </div>
          </section>
          <section className="mt-12 text-sm text-[#424245]">
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">{t('Sources', lang)}</h2>
            <ul className="space-y-1">{faqSources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline hover:text-[#C93C0A]">{source.label}</a></li>)}</ul>
          </section>
        </div>
      </div>
    </>
  );
}
