'use client';

import { useState } from 'react';
import ShareMessage from '@/components/ShareMessage';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';

/* Usable volume and typical payload are planning figures; real limits vary. */
const containers = [
  { name: '20ft container', cbm: 28, kg: 26000 },
  { name: '40ft container', cbm: 58, kg: 26000 },
  { name: '40ft high cube', cbm: 68, kg: 26000 },
];

const inputs = [
  { key: 'length', label: 'Long (cm)' },
  { key: 'width', label: 'Wide (cm)' },
  { key: 'height', label: 'High (cm)' },
  { key: 'weight', label: 'One carton (kg)' },
  { key: 'cartons', label: 'How many cartons' },
] as const;

const format = (value: number, digits = 1) => new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);

export default function ContainerCalculator({ lang = 'en' }: { lang?: Lang }) {
  const [values, setValues] = useState({ length: '60', width: '40', height: '40', weight: '15', cartons: '100' });
  const number = (key: keyof typeof values) => Math.max(0, Number(values[key]) || 0);
  const cbm = (number('length') * number('width') * number('height') * number('cartons')) / 1_000_000;
  const kg = number('weight') * number('cartons');
  const airKg = Math.max(kg, (cbm * 1_000_000) / 6000);
  const ready = cbm > 0;
  const fit = containers.find((item) => cbm <= item.cbm && kg <= item.kg);
  const advice = !ready
    ? ui('Enter the carton size and number of cartons.', lang)
    : cbm < 13 && kg < 10000
      ? ui('No. Share a container with other people and pay only for your space.', lang)
      : fit
        ? `${ui('Your goods should fit in one container:', lang)} ${ui(fit.name, lang)}`
        : ui('You will need more than one container.', lang);

  return (
    <div className="space-y-6">
      <section className="">
        <p className="mt-1 text-[17px] text-[#424245]">{ui('Ask your supplier for the size and weight of one carton.', lang)}</p>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {inputs.map((item) => (
            <label key={item.key} className="block text-sm font-medium text-[#424245]">
              {ui(item.label, lang)}
              <input type="number" min={0} step="any" value={values[item.key]} onChange={(e) => setValues({ ...values, [item.key]: e.target.value })} className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[#1d1d1f]" />
            </label>
          ))}
        </div>
      </section>
      <section className="">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            [ui('Space needed (CBM)', lang), format(cbm, 2)],
            [ui('Total weight', lang), `${format(kg)} kg`],
            [ui('Weight the airline charges for', lang), `${format(airKg)} kg`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-[#f5f5f7] p-4"><div className="text-sm text-[#424245]">{label}</div><div className="mt-1 text-2xl font-semibold text-[#1d1d1f]">{value}</div></div>
          ))}
        </div>
        <p className="mt-5 rounded-2xl bg-[#f5f5f7] p-5 text-xl font-semibold text-[#1d1d1f]" aria-live="polite">{advice}</p>
        <div className="mt-6 space-y-4">
          {containers.map((item) => {
            const used = Math.max(cbm / item.cbm, kg / item.kg) * 100;
            return (
              <div key={item.name}>
                <div className="flex justify-between text-sm text-[#424245]"><span>{ui(item.name, lang)} ({ui('about', lang)} {item.cbm} CBM)</span><span className="font-semibold">{format(used, 0)}% {ui('full', lang)}</span></div>
                <div className="mt-1 h-2 rounded-full bg-gray-200"><div className={`h-2 rounded-full ${used > 100 ? 'bg-red-500' : 'bg-[#0B4AB3]'}`} style={{ width: `${Math.min(used, 100)}%` }} /></div>
              </div>
            );
          })}
        </div>
        {ready && <ShareMessage message={[ui('Hi Beyliana, I would like a freight quote.', lang), '', `${ui('Cartons', lang)}: ${format(number('cartons'), 0)}`, `${ui('Carton size', lang)}: ${values.length} x ${values.width} x ${values.height} cm`, `${ui('Total', lang)}: ${format(cbm, 2)} CBM, ${format(kg)} kg`].join('\n')} lang={lang} />}
      </section>
    </div>
  );
}
