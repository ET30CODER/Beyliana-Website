import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { faqGroups, faqSources } from '@/lib/faqs';
import { whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Importing From China to Ethiopia: FAQ (2026) | Beyliana',
  description: 'Clear answers on importing from China to Ethiopia: import licence, Alibaba and 1688, bank payment, import tax, electric car prices, permits and delivery.',
  alternates: { canonical: '/faq' },
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function FAQPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', dateModified: '2026-12-27', mainEntity: faqGroups.flatMap((group) => group.questions.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } }))) }} />
      <PageHero title="Importing From China to Ethiopia: Your Questions Answered" subtitle="Straight answers about suppliers, licences, payment, tax, electric cars and delivery." breadcrumb="FAQ" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-14">
        <nav aria-label="Question topics" className="mb-12 lg:mb-0">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-bold text-[#002060] mb-3">Topics</h2>
            <ul className="space-y-1">
              {faqGroups.map((group) => <li key={group.id}><a href={`#${group.id}`} className="block py-1.5 text-gray-700 hover:text-[#C93C0A] hover:underline">{group.title}</a></li>)}
            </ul>
            <p className="mt-5 text-sm text-gray-600">Updated 27 December 2026</p>
          </div>
        </nav>
        <div>
          {faqGroups.map((group) => (
            <section key={group.id} id={group.id} className="mb-14 scroll-mt-24">
              <h2 className="text-2xl md:text-3xl font-bold text-[#002060] mb-4">{group.title}</h2>
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {group.questions.map((item) => (
                  <details key={item.q} id={slug(item.q)} className="group scroll-mt-24">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lg font-bold text-[#002060] group-hover:text-[#C93C0A]">{item.q}</h3>
                      <svg aria-hidden="true" className="h-5 w-5 flex-shrink-0 text-[#C93C0A] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </summary>
                    <div className="pb-5 pr-8 leading-relaxed text-gray-700">
                      <p>{item.a}</p>
                      {item.link && <Link href={item.link.href} className="mt-2 inline-block py-1 font-semibold text-[#002060] underline">{item.link.text}</Link>}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <section className="rounded-2xl bg-[#002060] p-8 text-white sm:p-10">
            <h2 className="text-3xl font-bold">Did not find your question?</h2>
            <p className="mt-3 text-gray-200">Ask our team in Yiwu or Addis Ababa.</p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <a href={whatsappLink('Hi Beyliana, I have a question about importing from China.')} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#C93C0A] px-6 py-3 text-center font-bold hover:bg-[#A83208]">Ask on WhatsApp</a>
              <Link href="/contact" className="rounded-lg border border-white/50 px-6 py-3 text-center font-bold hover:bg-white/10">Contact us</Link>
            </div>
          </section>
          <section className="mt-12 text-sm text-gray-700">
            <h2 className="text-lg font-bold text-[#002060] mb-2">Sources</h2>
            <ul className="space-y-1">{faqSources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline hover:text-[#C93C0A]">{source.label}</a></li>)}</ul>
          </section>
        </div>
      </div>
    </>
  );
}
