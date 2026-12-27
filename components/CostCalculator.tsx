'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';
import catalogue from '@/data/specificProducts.json';
import { goods, sizes, taxes, USD_TO_ETB } from '@/lib/landed';
import { whatsappLink } from '@/lib/site';
import { buttonWhatsApp } from '@/lib/ui';

const words = {
  en: {
    q1: 'What do you want to buy?', q2: 'What is the price in China?', q2car: 'Which car?', q3: 'How big is the order?',
    price: 'Price of one, in US dollars', many: 'How many?', cars: 'How many cars?',
    total: 'Total cost in Ethiopia', about: 'About', birr: 'birr', each: 'Cost of one', wait: 'Write the price in China to see the total.',
    china: 'Price in China', transport: 'Transport', tax: 'Tax in Ethiopia',
    how: 'See how the tax is worked out', base: 'Goods and sea transport', duty: 'Customs duty', excise: 'Excise tax', surtax: 'Surtax', levy: 'Social welfare levy', vat: 'VAT', withholding: 'Withholding tax', rate: 'Birr for one dollar',
    note: 'This is an estimate. Send it to us and we will find the real price for you.', other: 'We used the highest duty rate. Your product may pay less.', ask: 'Send to us on WhatsApp',
  },
  am: {
    q1: 'ምን መግዛት ይፈልጋሉ?', q2: 'በቻይና ዋጋው ስንት ነው?', q2car: 'የትኛውን መኪና?', q3: 'ዕቃው ምን ያህል ቦታ ይይዛል?',
    price: 'የአንዱ ዋጋ በዶላር', many: 'ስንት ነው?', cars: 'ስንት መኪና?',
    total: 'ኢትዮጵያ እስኪደርስ ጠቅላላ ወጪ', about: 'በግምት', birr: 'ብር', each: 'የአንዱ ወጪ', wait: 'ጠቅላላውን ለማየት በቻይና ያለውን ዋጋ ያስገቡ።',
    china: 'በቻይና ያለው ዋጋ', transport: 'መጓጓዣ', tax: 'በኢትዮጵያ የሚከፈል ቀረጥና ግብር',
    how: 'ቀረጡ እንዴት እንደተሰላ ይመልከቱ', base: 'ዕቃውና የባሕር መጓጓዣ', duty: 'የጉምሩክ ቀረጥ', excise: 'ኤክሳይዝ ታክስ', surtax: 'ሱር ታክስ', levy: 'የማኅበራዊ ልማት ቀረጥ', vat: 'ቫት', withholding: 'ቅድመ ግብር', rate: 'የአንድ ዶላር ዋጋ በብር',
    note: 'ይህ ግምት ነው። ይላኩልንና ትክክለኛውን ዋጋ እንፈልግልዎታለን።', other: 'ከፍተኛውን የቀረጥ መጠን ተጠቅመናል። የእርስዎ ዕቃ ከዚህ ያነሰ ሊከፍል ይችላል።', ask: 'በዋትስአፕ ይላኩልን',
  },
};

const field = 'mt-2 h-14 w-full rounded-xl border border-gray-400 bg-white px-4 text-xl text-[#1d1d1f] focus:border-[#0B4AB3] focus:outline-none focus:ring-2 focus:ring-[#0B4AB3]';
const choice = (on: boolean) => `flex flex-col items-start justify-start rounded-2xl border-2 bg-white p-4 text-left ${on ? 'border-[#0B4AB3]' : 'border-transparent hover:border-gray-300'}`;
const cars = catalogue.vehicles;
const number = (value: number) => Math.round(value).toLocaleString('en-US');

export default function CostCalculator({ lang = 'en' }: { lang?: 'en' | 'am' }) {
  const t = words[lang];
  const [productId, setProductId] = useState('car');
  const [carId, setCarId] = useState(cars[0].id);
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [sizeId, setSizeId] = useState('boxes');
  const [birrRate, setBirrRate] = useState(String(USD_TO_ETB));

  const product = goods.find((item) => item.id === productId)!;
  const isCar = productId === 'car';
  const car = cars.find((item) => item.id === carId)!;
  const size = sizes.find((item) => item.id === sizeId)!;
  const count = Math.max(0, Math.floor(Number(quantity) || 0));
  const unit = isCar ? car.basePriceUsd : Math.max(0, Number(price) || 0);
  const goodsUsd = unit * count;
  const sea = isCar ? car.cbm * 150 * count : size.sea;
  const local = isCar ? car.cbm * 60 * count : size.local;
  const insurance = goodsUsd * 0.005;
  const cif = goodsUsd + sea + insurance;
  const tax = taxes(cif, product);
  const transport = sea + insurance + local;
  const total = goodsUsd + transport + tax.total;
  const rate = Number(birrRate) || USD_TO_ETB;
  const birr = (usd: number) => `${number((usd * rate) / 100) === '0' ? number(usd * rate) : number(Math.round((usd * rate) / 100) * 100)} ${t.birr}`;
  const ready = goodsUsd > 0;
  const name = isCar ? `${car.make} ${car.model}` : product[lang];
  const parts = [
    { label: t.china, value: goodsUsd, color: 'bg-[#1d1d1f]' },
    { label: t.transport, value: transport, color: 'bg-[#0B4AB3]' },
    { label: t.tax, value: tax.total, color: 'bg-[#C93C0A]' },
  ];
  const lines = [
    [`${t.base}`, cif], [`${t.duty} ${product.duty}%`, tax.duty], [`${t.excise} ${product.excise}%`, tax.excise], [`${t.surtax} ${product.surtax}%`, tax.surtax],
    [`${t.levy} 3%`, tax.levy], [`${t.vat} 15%`, tax.vat], [`${t.withholding} 3%`, tax.withholding],
  ].filter(([, value], index) => index === 0 || Number(value) > 0 || index === 1) as [string, number][];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-start">
      <div className="space-y-12 rounded-3xl bg-[#f5f5f7] p-5 sm:p-10">
        <fieldset>
          <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">1. {t.q1}</legend>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {goods.map((item) => (
              <button key={item.id} type="button" aria-pressed={item.id === productId} onClick={() => setProductId(item.id)} className={choice(item.id === productId)}>
                <Icon name={item.icon} className="h-8 w-8 text-[#1d1d1f]" />
                <span className="mt-2 block text-base font-medium leading-snug text-[#1d1d1f]">{item[lang]}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">2. {isCar ? t.q2car : t.q2}</legend>
          <div className="mt-4 grid gap-5 sm:grid-cols-[1fr_9rem]">
            {isCar ? (
              <label className="block text-base text-[#424245]">{t.china}
                <select value={carId} onChange={(event) => setCarId(event.target.value)} className={`${field} !text-[17px]`}>
                  {cars.map((item) => <option key={item.id} value={item.id}>{item.make} {item.model}: ${number(item.basePriceUsd)}</option>)}
                </select>
              </label>
            ) : (
              <label className="block text-base text-[#424245]">{t.price}
                <input type="number" inputMode="decimal" min={0} step="any" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="$" className={field} />
              </label>
            )}
            <label className="block text-base text-[#424245]">{isCar ? t.cars : t.many}
              <input type="number" inputMode="numeric" min={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} className={field} />
            </label>
          </div>
        </fieldset>

        {!isCar && (
          <fieldset>
            <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">3. {t.q3}</legend>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {sizes.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === sizeId} onClick={() => setSizeId(item.id)} className={choice(item.id === sizeId)}>
                  <span className="block text-base font-medium text-[#1d1d1f]">{item[lang]}</span>
                  <span className="mt-1 block text-sm text-[#5f5f64]">{lang === 'am' ? item.amHelp : item.enHelp}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <section aria-label={t.total} className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 lg:sticky lg:top-24">
        <h2 className="text-lg font-medium text-[#424245]">{t.total}</h2>
        {ready ? (
          <>
            <div aria-live="polite">
              <p className="mt-1 text-[34px] font-semibold leading-tight tracking-tight text-[#1d1d1f]">{birr(total)}</p>
              <p className="text-[#5f5f64]">{t.about} ${number(total)}</p>
              {count > 1 && <p className="mt-2 font-medium text-[#1d1d1f]">{t.each}: {birr(total / count)}</p>}
            </div>
            <div aria-hidden="true" className="mt-6 flex h-3 gap-0.5 overflow-hidden rounded-full">
              {parts.map((part) => <span key={part.label} className={part.color} style={{ width: `${(part.value / total) * 100}%` }} />)}
            </div>
            <dl className="mt-5 space-y-3">
              {parts.map((part) => (
                <div key={part.label} className="flex items-start justify-between gap-4">
                  <dt className="flex gap-2.5 text-[#424245]"><span aria-hidden="true" className={`mt-1.5 h-3 w-3 flex-shrink-0 rounded-full ${part.color}`} />{part.label}</dt>
                  <dd className="whitespace-nowrap font-medium text-[#1d1d1f]">{birr(part.value)}</dd>
                </div>
              ))}
            </dl>
            <details className="mt-5 border-t border-gray-200 pt-2">
              <summary className="cursor-pointer py-2 font-medium text-[#0B4AB3]">{t.how}</summary>
              <dl className="mt-1 space-y-2 text-sm text-[#424245]">
                {lines.map(([label, value]) => <div key={label} className="flex justify-between gap-4"><dt>{label}</dt><dd className="whitespace-nowrap">{birr(value)}</dd></div>)}
              </dl>
              <label className="mt-4 block text-sm text-[#424245]">{t.rate}
                <input type="number" inputMode="decimal" min={1} step="any" value={birrRate} onChange={(event) => setBirrRate(event.target.value)} className={`${field} h-11 text-base`} />
              </label>
            </details>
            <a href={whatsappLink([lang === 'am' ? 'ሰላም Beyliana፣ ይህን ዋጋ ማወቅ እፈልጋለሁ።' : 'Hi Beyliana, I would like a real price for this.', '', `${name} x ${count}`, isCar ? '' : size[lang], `${t.china}: $${number(goodsUsd)}`, `${t.total}: ${birr(total)}`].filter((line, index) => line || index === 1).join('\n'))} target="_blank" rel="noopener noreferrer" className={`${buttonWhatsApp} mt-6 w-full`}>{t.ask}</a>
            <p className="mt-4 text-sm text-[#5f5f64]">{productId === 'other' ? `${t.other} ` : ''}{t.note}</p>
          </>
        ) : <p className="mt-3 text-xl text-[#1d1d1f]" aria-live="polite">{t.wait}</p>}
      </section>
    </div>
  );
}
