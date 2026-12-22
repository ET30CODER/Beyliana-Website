'use client';

import { useState } from 'react';
import ShareMessage from '@/components/ShareMessage';

/* Usable volume and typical payload are planning figures; real limits vary. */
const containers = [
  { name: '20ft container', cbm: 28, kg: 26000 },
  { name: '40ft container', cbm: 58, kg: 26000 },
  { name: '40ft high cube', cbm: 68, kg: 26000 },
];

const inputs = [
  { key: 'length', label: 'Carton length (cm)' },
  { key: 'width', label: 'Carton width (cm)' },
  { key: 'height', label: 'Carton height (cm)' },
  { key: 'weight', label: 'Weight per carton (kg)' },
  { key: 'cartons', label: 'Number of cartons' },
] as const;

const format = (value: number, digits = 1) => new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);

export default function ContainerCalculator() {
  const [values, setValues] = useState({ length: '60', width: '40', height: '40', weight: '15', cartons: '100' });
  const number = (key: keyof typeof values) => Math.max(0, Number(values[key]) || 0);
  const cbm = (number('length') * number('width') * number('height') * number('cartons')) / 1_000_000;
  const kg = number('weight') * number('cartons');
  const airKg = Math.max(kg, (cbm * 1_000_000) / 6000);
  const ready = cbm > 0;
  const fit = containers.find((item) => cbm <= item.cbm && kg <= item.kg);
  const advice = !ready
    ? 'Enter the carton size and number of cartons.'
    : cbm < 13 && kg < 10000
      ? 'A shared container (LCL) is usually the best starting point.'
      : fit
        ? `Your cargo should fit in one ${fit.name}. Compare that price with LCL.`
        : 'You will probably need more than one container.';

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">CBM and Container Calculator</h2>
        <p className="mt-1 text-sm text-slate-500">Use the carton size from your supplier&apos;s packing list.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {inputs.map((item) => (
            <label key={item.key} className="block text-sm font-medium text-slate-700">
              {item.label}
              <input type="number" min={0} step="any" value={values[item.key]} onChange={(e) => setValues({ ...values, [item.key]: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900" />
            </label>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['Total volume', `${format(cbm, 2)} CBM`],
            ['Total weight', `${format(kg)} kg`],
            ['Air freight chargeable weight', `${format(airKg)} kg`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-50 p-4"><div className="text-sm text-slate-500">{label}</div><div className="mt-1 text-2xl font-bold text-slate-900">{value}</div></div>
          ))}
        </div>
        <p className="mt-5 rounded-xl bg-blue-50 p-4 font-semibold text-blue-900" aria-live="polite">{advice}</p>
        <div className="mt-6 space-y-4">
          {containers.map((item) => {
            const used = Math.max(cbm / item.cbm, kg / item.kg) * 100;
            return (
              <div key={item.name}>
                <div className="flex justify-between text-sm text-slate-700"><span>{item.name} (about {item.cbm} CBM)</span><span className="font-semibold">{format(used, 0)}% full</span></div>
                <div className="mt-1 h-2 rounded-full bg-slate-200"><div className={`h-2 rounded-full ${used > 100 ? 'bg-red-500' : 'bg-blue-600'}`} style={{ width: `${Math.min(used, 100)}%` }} /></div>
              </div>
            );
          })}
        </div>
        {ready && <ShareMessage message={['Hi Beyliana, I would like a freight quote.', '', `Cartons: ${format(number('cartons'), 0)}`, `Carton size: ${values.length} x ${values.width} x ${values.height} cm`, `Total: ${format(cbm, 2)} CBM, ${format(kg)} kg`].join('\n')} />}
        <p className="mt-5 text-xs leading-5 text-slate-500">These are planning figures. Loading space is lost between cartons, and road and port weight limits can be lower.</p>
      </section>
    </div>
  );
}
