'use client';

import { useState } from 'react';

const groups = [
  { title: 'Before you pay', items: ['Supplier business licence checked', 'Sample or specification approved in writing', 'HS code confirmed with a customs broker', 'Import permits and product rules checked', 'Payment method agreed with your bank'] },
  { title: 'Before loading', items: ['Goods inspected and counted', 'Packing photos and carton marks received', 'Invoice and packing list match each other', 'Certificate of origin requested', 'Insurance arranged'] },
  { title: 'Before arrival in Djibouti', items: ['Bill of lading says "in transit to Ethiopia"', 'Consignee name and address are correct', 'Bank documents are ready', 'Customs broker has all documents', 'Truck and unloading place arranged'] },
];
const total = groups.reduce((sum, group) => sum + group.items.length, 0);

export default function ImportChecklist() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900">Import Checklist</h2>
        <span className="text-sm font-semibold text-blue-700" aria-live="polite">{done.length} of {total} done</span>
      </div>
      <p className="mt-1 text-sm text-slate-500">Your ticks are cleared when you leave this page. Print it to keep a copy.</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {groups.map((group) => (
          <fieldset key={group.title}>
            <legend className="font-bold text-[#002060]">{group.title}</legend>
            {group.items.map((item) => (
              <label key={item} className="mt-3 flex items-start gap-3 text-sm text-slate-700">
                <input type="checkbox" checked={done.includes(item)} onChange={() => setDone((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])} className="mt-0.5 h-5 w-5 accent-blue-600" />
                {item}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <button type="button" onClick={() => window.print()} className="mt-6 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 print:hidden">Print checklist</button>
    </section>
  );
}
