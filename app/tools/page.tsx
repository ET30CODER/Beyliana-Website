import type { Metadata } from 'next';
import Link from 'next/link';
import ContainerCalculator from '@/components/ContainerCalculator';
import CostCalculator from '@/components/CostCalculator';
import ImportChecklist from '@/components/ImportChecklist';
import PageHero from '@/components/PageHero';
import rates from '@/data/hsCodes.json';
import { taxes } from '@/lib/landed';
import { h2, textLink, wrap } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Import Tax and Cost Calculator for Ethiopia | Beyliana',
  description: 'Free and simple. Find out what a product from China will cost in Ethiopia, with transport, customs duty and tax in birr. Also in Amharic.',
  alternates: { canonical: '/tools', languages: { en: '/tools', am: '/am/calculator' } },
};

const more = [
  { id: 'container', title: 'Will my order fill a container?', content: <ContainerCalculator /> },
  { id: 'checklist', title: 'What should I check before I pay?', content: <ImportChecklist /> },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero title="What will it cost in Ethiopia?" subtitle="Answer three simple questions. See the full cost in birr." />
      <div className={wrap}>
        <p className="-mt-6 mb-8 text-center"><Link href="/am/calculator" lang="am" className={textLink}>በአማርኛ ይጠቀሙ ›</Link></p>
        <CostCalculator />

        <section id="rates" className="scroll-mt-24 py-20">
          <h2 className={h2}>How much tax for each product?</h2>
          <p className="mt-3 text-lg text-[#424245]">For every 100 birr of goods and transport, this is the tax you pay. This includes the new rates that start in early January 2027.</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left text-[17px]">
              <thead className="border-b border-gray-300 text-base text-[#5f5f64]"><tr><th className="py-3 pr-4 font-medium">Product</th><th className="py-3 pr-4 font-medium">Customs duty</th><th className="py-3 text-right font-medium">All taxes</th></tr></thead>
              <tbody className="divide-y divide-gray-200">
                {rates.map((item) => (
                  <tr key={item.hsCode}><td className="py-3.5 pr-4 text-[#1d1d1f]">{item.itemName}<span className="block text-sm text-[#5f5f64]">HS code {item.hsCode}</span></td><td className="py-3.5 pr-4 text-[#424245]">{item.duty}%</td><td className="whitespace-nowrap py-3.5 text-right font-semibold text-[#1d1d1f]">{Math.round(taxes(100, item).total)} birr</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-7"><Link href="/blog/ethiopia-new-customs-tariff-2027" className={textLink}>What changed in January 2027 ›</Link><Link href="/blog/ethiopian-customs-duty-reforms-2026" className={textLink}>Understand the taxes ›</Link></p>
        </section>

        <section className="pb-24">
          <h2 className={h2}>More help</h2>
          <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
            {more.map((item) => (
              <details key={item.id} id={item.id} className="group scroll-mt-24">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden"><h3 className="text-xl font-semibold text-[#1d1d1f]">{item.title}</h3><span aria-hidden="true" className="text-3xl font-light leading-none text-[#5f5f64] group-open:rotate-45">+</span></summary>
                <div className="pb-8">{item.content}</div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
