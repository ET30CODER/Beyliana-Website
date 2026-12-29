import Link from 'next/link';
import ContainerCalculator from '@/components/ContainerCalculator';
import CostCalculator from '@/components/CostCalculator';
import ImportChecklist from '@/components/ImportChecklist';
import PageHero from '@/components/PageHero';
import StartHere from '@/components/StartHere';
import rates from '@/data/hsCodes.json';
import { taxes } from '@/lib/landed';
import { h2, textLink, wrap } from '@/lib/ui';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';

const path = '/tools';
const title = 'Import Tax and Cost Calculator for Ethiopia | Beyliana';
const description = 'Free and simple. Find out what a product from China will cost in Ethiopia, with transport, customs duty and tax in birr. Also in Amharic.';
export const toolsPageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const more = [
  { id: 'container', title: 'Will my order fill a container?', tool: ContainerCalculator },
  { id: 'checklist', title: 'What should I check before I pay?', tool: ImportChecklist },
];

export default function ToolsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={t('Import tax and cost calculator for Ethiopia', lang)} subtitle={t('Choose your products. See the full cost in birr.', lang)} />
      <div className={wrap}>
        <CostCalculator lang={lang} />
        <div className="pt-20"><StartHere lang={lang} short /></div>

        <section id="rates" className="scroll-mt-24 py-20">
          <h2 className={h2}>{t('How much tax for each product?', lang)}</h2>
          <p className="mt-3 text-lg text-[#424245]">{t('For every 100 birr of goods and transport, this is the tax you pay. This includes the new rates that start in early January 2027.', lang)}</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left text-[17px]">
              <thead className="border-b border-gray-300 text-base text-[#5f5f64]"><tr><th className="py-3 pr-4 font-medium">{t('Product', lang)}</th><th className="py-3 pr-4 font-medium">{t('Customs duty', lang)}</th><th className="py-3 text-right font-medium">{t('All taxes', lang)}</th></tr></thead>
              <tbody className="divide-y divide-gray-200">
                {rates.map((item) => (
                  <tr key={item.hsCode}><td className="py-3.5 pr-4 text-[#1d1d1f]">{t(item.itemName, lang)}<span className="block text-sm text-[#5f5f64]">{t('HS code', lang)} {item.hsCode}</span></td><td className="py-3.5 pr-4 text-[#424245]">{item.duty}%</td><td className="whitespace-nowrap py-3.5 text-right font-semibold text-[#1d1d1f]">{Math.round(taxes(100, item).total)} {t('birr', lang)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-7"><Link href={to('/blog/ethiopia-new-customs-tariff-2027', lang)} className={textLink}>{t('What changed in January 2027', lang)} ›</Link><Link href={to('/blog/ethiopian-customs-duty-reforms-2026', lang)} className={textLink}>{t('Understand the taxes', lang)} ›</Link><Link href={to('/blog/shipping-cost-china-to-ethiopia', lang)} className={textLink}>{t('Shipping prices from China', lang)} ›</Link></p>
        </section>

        <section className="pb-24">
          <h2 className={h2}>{t('More help', lang)}</h2>
          <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
            {more.map((item) => (
              <details key={item.id} id={item.id} className="group scroll-mt-24">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden"><h3 className="text-xl font-semibold text-[#1d1d1f]">{t(item.title, lang)}</h3><span aria-hidden="true" className="text-3xl font-light leading-none text-[#5f5f64] group-open:rotate-45">+</span></summary>
                <div className="pb-8"><item.tool lang={lang} /></div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
