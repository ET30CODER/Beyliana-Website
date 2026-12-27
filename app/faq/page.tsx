import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { faqGroups, faqSources } from '@/lib/faqs';
import { whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Importing From China to Ethiopia: FAQ (2026) | Beyliana',
  description: 'Clear answers on importing from China to Ethiopia: import licence, Alibaba and 1688, bank payment, import tax, electric car prices, permits and delivery.',
  alternates: { canonical: '/faq', languages: { en: '/faq', am: '/am/faq' } },
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function FAQPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', dateModified: '2026-12-27', mainEntity: faqGroups.flatMap((group) => group.questions.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } }))) }} />
      <PageHero title="Importing from China to Ethiopia: questions and answers" subtitle="Straight answers about suppliers, licences, payment, tax, electric cars and delivery." />
      <p className="-mt-8 mb-12 text-center"><Link href="/am/faq" lang="am" className="font-medium text-[#0B4AB3] hover:underline">በአማርኛ ያንብቡ ›</Link></p>
      <div className="max-w-6xl mx-auto px-5 pb-24 sm:px-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-14">
        <nav aria-label="Question topics" className="mb-12 lg:mb-0">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-semibold text-[#1d1d1f] mb-3">Topics</h2>
            <ul className="space-y-1">
              {faqGroups.map((group) => <li key={group.id}><a href={`#${group.id}`} className="block py-1.5 text-[#424245] hover:text-[#C93C0A] hover:underline">{group.title}</a></li>)}
            </ul>
            <p className="mt-5 text-sm text-[#424245]">Updated 27 December 2026</p>
          </div>
        </nav>
        <div>
          {faqGroups.map((group) => (
            <section key={group.id} id={group.id} className="mb-14 scroll-mt-24">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1d1d1f] mb-5">{group.title}</h2>
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {group.questions.map((item) => (
                  <details key={item.q} id={slug(item.q)} className="group scroll-mt-24">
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
            <h2 className="text-3xl font-semibold">Did not find your question?</h2>
            <p className="mt-3 text-lg">Ask our team in Yiwu or Addis Ababa.</p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <a href={whatsappLink('Hi Beyliana, I have a question about importing from China.')} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#C93C0A] px-7 py-3.5 text-center text-[17px] font-medium text-white hover:bg-[#A83208]">Ask on WhatsApp</a>
              <Link href="/contact" className="rounded-full border border-[#1d1d1f] px-7 py-3.5 text-center text-[17px] font-medium hover:bg-[#1d1d1f] hover:text-white">Contact us</Link>
            </div>
          </section>
          <section className="mt-12 text-sm text-[#424245]">
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Sources</h2>
            <ul className="space-y-1">{faqSources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline hover:text-[#C93C0A]">{source.label}</a></li>)}</ul>
          </section>
        </div>
      </div>
    </>
  );
}
