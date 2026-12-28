'use client';

import { useState } from 'react';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';

const groups = [
  { title: 'Before you pay', items: ['Supplier business licence checked', 'Sample or specification approved in writing', 'Customs duty for the product checked', 'Permit checked, if the product needs one', 'Payment method agreed with your bank'] },
  { title: 'Before loading', items: ['Goods inspected and counted', 'Photos of the packing received', 'Invoice and packing list show the same numbers', 'Certificate of origin asked for', 'Insurance arranged'] },
  { title: 'Before arrival in Djibouti', items: ['Bill of lading says "in transit to Ethiopia"', 'Your name and address are correct on the papers', 'Bank documents are ready', 'Your clearing agent has all the papers', 'Truck and unloading place arranged'] },
];
const total = groups.reduce((sum, group) => sum + group.items.length, 0);

export default function ImportChecklist({ lang = 'en' }: { lang?: Lang }) {
  const [done, setDone] = useState<string[]>([]);
  return (
    <section className="">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-[#0B4AB3]" aria-live="polite">{done.length} / {total} {ui('done', lang)}</span>
      </div>
      <p className="mt-1 text-sm text-[#424245]">{ui('Your ticks are cleared when you leave this page. Print it to keep a copy.', lang)}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {groups.map((group) => (
          <fieldset key={group.title}>
            <legend className="font-semibold text-[#1d1d1f]">{ui(group.title, lang)}</legend>
            {group.items.map((item) => (
              <label key={item} className="mt-3 flex items-start gap-3 text-[17px] text-[#424245]">
                <input type="checkbox" checked={done.includes(item)} onChange={() => setDone((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])} className="mt-0.5 h-5 w-5 accent-[#0B4AB3]" />
                {ui(item, lang)}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <button type="button" onClick={() => window.print()} className="mt-6 rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-[#424245] print:hidden">{ui('Print checklist', lang)}</button>
    </section>
  );
}
