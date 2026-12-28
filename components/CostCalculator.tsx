'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';
import catalogue from '@/data/specificProducts.json';
import type { Lang } from '@/lib/i18n/routes';
import { goods, kinds, sizes, suggest, taxes, USD_TO_ETB } from '@/lib/landed';
import { whatsappLink } from '@/lib/site';
import { buttonWhatsApp } from '@/lib/ui';

const words = {
  en: {
    q1: 'What do you want to buy?', q2: 'What is the price in China?', q2car: 'Which car?', q3: 'How big is the order?',
    kind: 'Which one?', cars: 'How many cars?',
    knowOne: 'I know the price of one', knowTotal: 'I know the total price',
    price: { piece: 'Price of one piece, in US dollars', sqm: 'Price of one square metre, in US dollars', pair: 'Price of one pair, in US dollars', machine: 'Price of one machine, in US dollars' },
    many: { piece: 'How many pieces?', sqm: 'How many square metres?', pair: 'How many pairs?', machine: 'How many machines?' },
    unitName: { piece: 'pieces', sqm: 'square metres', pair: 'pairs', machine: 'machines' }, eachUnit: { piece: 'Cost of one piece', sqm: 'Cost of one square metre', pair: 'Cost of one pair', machine: 'Cost of one machine' }, carUnit: 'Cost of one car',
    totalPrice: 'Price of all the goods together, in US dollars', totalHelp: 'Good for mixed goods, for example different clothes in one order.',
    example: 'Example', allGoods: 'for all the goods', containers: 'How many containers?', chosen: 'We chose this size from your quantity. You can change it.', unsure: 'Not sure? Choose the closest one.',
    total: 'Total cost in Ethiopia', about: 'About', birr: 'birr', wait: 'Write the price in China to see the total.', waitMany: 'Now write how many you want to buy.', waitSize: 'Now choose how big the order is.',
    china: 'Price in China', transport: 'Transport', tax: 'Tax in Ethiopia',
    how: 'See how the tax is worked out', base: 'Goods and sea transport', duty: 'Customs duty', excise: 'Excise tax', surtax: 'Surtax', levy: 'Social welfare levy', vat: 'VAT', withholding: 'Withholding tax', rate: 'Birr for one dollar',
    note: 'This is an estimate. Send it to us and we will find the real price for you.', other: 'We used the highest duty rate. Your product may pay less.', ask: 'Send to us on WhatsApp', hello: 'Hi Beyliana, I would like a real price for this.',
  },
  am: {
    q1: 'ምን መግዛት ይፈልጋሉ?', q2: 'በቻይና ዋጋው ስንት ነው?', q2car: 'የትኛውን መኪና?', q3: 'ዕቃው ምን ያህል ቦታ ይይዛል?',
    kind: 'የትኛውን?', cars: 'ስንት መኪና?',
    knowOne: 'የአንዱን ዋጋ አውቃለሁ', knowTotal: 'ጠቅላላ ዋጋውን አውቃለሁ',
    price: { piece: 'የአንዱ ዋጋ በዶላር', sqm: 'የአንድ ካሬ ሜትር ዋጋ በዶላር', pair: 'የአንድ ጥንድ ዋጋ በዶላር', machine: 'የአንድ ማሽን ዋጋ በዶላር' },
    many: { piece: 'ብዛቱ ስንት ነው?', sqm: 'ስንት ካሬ ሜትር?', pair: 'ስንት ጥንድ?', machine: 'ስንት ማሽን?' },
    unitName: { piece: 'ፍሬ', sqm: 'ካሬ ሜትር', pair: 'ጥንድ', machine: 'ማሽን' }, eachUnit: { piece: 'የአንዱ ወጪ', sqm: 'የአንድ ካሬ ሜትር ወጪ', pair: 'የአንድ ጥንድ ወጪ', machine: 'የአንድ ማሽን ወጪ' }, carUnit: 'የአንድ መኪና ወጪ',
    totalPrice: 'የሁሉም ዕቃ ጠቅላላ ዋጋ በዶላር', totalHelp: 'የተለያዩ ዕቃዎችን አንድ ላይ ከገዙ ይህ ይሻላል፤ ለምሳሌ የተለያዩ ልብሶች።',
    example: 'ለምሳሌ', allGoods: 'ለሁሉም ዕቃ', containers: 'ስንት ኮንቴይነር?', chosen: 'ይህን መጠን የመረጥነው በብዛቱ መሠረት ነው። መቀየር ይችላሉ።', unsure: 'እርግጠኛ ካልሆኑ የሚቀርበውን ይምረጡ።',
    total: 'ኢትዮጵያ እስኪደርስ ጠቅላላ ወጪ', about: 'በግምት', birr: 'ብር', wait: 'ጠቅላላውን ለማየት በቻይና ያለውን ዋጋ ያስገቡ።', waitMany: 'አሁን ብዛቱን ያስገቡ።', waitSize: 'አሁን ዕቃው የሚይዘውን ቦታ ይምረጡ።',
    china: 'በቻይና ያለው ዋጋ', transport: 'መጓጓዣ', tax: 'በኢትዮጵያ የሚከፈል ቀረጥና ግብር',
    how: 'ቀረጡ እንዴት እንደተሰላ ይመልከቱ', base: 'ዕቃውና የባሕር መጓጓዣ', duty: 'የጉምሩክ ቀረጥ', excise: 'ኤክሳይዝ ታክስ', surtax: 'ሱር ታክስ', levy: 'የማኅበራዊ ልማት ቀረጥ', vat: 'ቫት', withholding: 'ቅድመ ግብር', rate: 'የአንድ ዶላር ዋጋ በብር',
    note: 'ይህ ግምት ነው። ይላኩልንና ትክክለኛውን ዋጋ እንፈልግልዎታለን።', other: 'ከፍተኛውን የቀረጥ መጠን ተጠቅመናል። የእርስዎ ዕቃ ከዚህ ያነሰ ሊከፍል ይችላል።', ask: 'በዋትስአፕ ይላኩልን', hello: 'ሰላም Beyliana፣ ይህን ዋጋ ማወቅ እፈልጋለሁ።',
  },
  zh: {
    q1: '您想买什么？', q2: '在中国的价格是多少？', q2car: '哪款车？', q3: '订单有多大？',
    kind: '具体是哪一种？', cars: '需要几辆？',
    knowOne: '我知道单价', knowTotal: '我知道总价',
    price: { piece: '单件价格（美元）', sqm: '每平方米价格（美元）', pair: '每双价格（美元）', machine: '每台价格（美元）' },
    many: { piece: '需要多少件？', sqm: '需要多少平方米？', pair: '需要多少双？', machine: '需要多少台？' },
    unitName: { piece: '件', sqm: '平方米', pair: '双', machine: '台' }, eachUnit: { piece: '单件成本', sqm: '每平方米成本', pair: '每双成本', machine: '每台成本' }, carUnit: '单车成本',
    totalPrice: '所有货物的总价（美元）', totalHelp: '适合混合采购，例如一个订单里有多种服装。',
    example: '例如', allGoods: '（全部货物）', containers: '需要几个柜？', chosen: '我们根据数量选择了这个大小，您可以更改。', unsure: '不确定？请选最接近的。',
    total: '到埃塞俄比亚的总成本', about: '约', birr: '比尔', wait: '输入在中国的价格即可查看总价。', waitMany: '现在请输入购买数量。', waitSize: '现在请选择订单大小。',
    china: '在中国的价格', transport: '运输', tax: '埃塞俄比亚税费',
    how: '查看税费计算方法', base: '货值和海运费', duty: '关税', excise: '消费税', surtax: '附加税', levy: '社会福利税', vat: '增值税', withholding: '预扣税', rate: '1 美元兑换比尔',
    note: '这是估算。发给我们，我们为您找到真实价格。', other: '我们使用了最高税率，您的产品可能更低。', ask: '用 WhatsApp 发给我们', hello: '您好 Beyliana，我想了解这个的真实价格。',
  },
};

const field = 'mt-2 h-14 w-full rounded-xl border border-gray-400 bg-white px-4 text-xl text-[#1d1d1f] focus:border-[#0B4AB3] focus:outline-none focus:ring-2 focus:ring-[#0B4AB3]';
const choice = (on: boolean) => `flex flex-col items-start justify-start rounded-2xl border-2 bg-white p-4 text-left ${on ? 'border-[#0B4AB3]' : 'border-transparent hover:border-gray-300'}`;
const pill = (on: boolean) => `min-h-11 rounded-full border-2 bg-white px-5 py-2 text-base font-medium text-[#1d1d1f] ${on ? 'border-[#0B4AB3]' : 'border-transparent hover:border-gray-300'}`;
const cars = catalogue.vehicles;
const number = (value: number) => Math.round(value).toLocaleString('en-US');

export default function CostCalculator({ lang = 'en' }: { lang?: Lang }) {
  const t = words[lang];
  const [productId, setProductId] = useState('car');
  const [carId, setCarId] = useState(cars[0].id);
  const [kindId, setKindId] = useState('');
  const [mode, setMode] = useState<'one' | 'total'>('one');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [pickedSize, setPickedSize] = useState('');
  const [pickedContainers, setPickedContainers] = useState('');
  const [birrRate, setBirrRate] = useState(String(USD_TO_ETB));

  const isCar = productId === 'car';
  const group = goods.find((item) => item.id === productId)!;
  const options = kinds[productId] ?? [];
  const kind = options.find((item) => item.id === kindId) ?? options[0];
  const product = { ...group, duty: kind?.duty ?? group.duty };
  const byTotal = !isCar && mode === 'total';
  const car = cars.find((item) => item.id === carId)!;
  const count = byTotal ? 1 : Math.max(0, Math.floor(Number(quantity) || 0));
  const unit = isCar ? car.basePriceUsd : Math.max(0, Number(price) || 0);
  const goodsUsd = unit * count;

  /* The order size comes from the quantity, unless the visitor picks one. */
  const auto = kind && !byTotal ? suggest(kind, count) : null;
  const sizeId = pickedSize || auto?.size || '';
  const size = sizes.find((item) => item.id === sizeId);
  const inContainers = sizeId === 'c20' || sizeId === 'c40';
  const autoContainers = auto && auto.size === sizeId ? auto.containers : 1;
  const containers = inContainers ? Math.max(1, Math.floor(Number(pickedContainers) || autoContainers)) : 1;
  const sea = isCar ? car.cbm * 150 * count : (size?.sea ?? 0) * containers;
  const local = isCar ? car.cbm * 60 * count : (size?.local ?? 0) * containers;

  const chooseProduct = (id: string) => {
    if (id === productId) return;
    setProductId(id); setKindId(''); setPrice(''); setQuantity(id === 'car' ? '1' : ''); setPickedSize(''); setPickedContainers('');
    setMode(id === 'parts' || id === 'other' ? 'total' : 'one');
  };
  const chooseKind = (id: string) => { setKindId(id); setPrice(''); setQuantity(''); setPickedSize(''); setPickedContainers(''); };
  const chooseMode = (next: 'one' | 'total') => { setMode(next); setPrice(''); setQuantity(''); setPickedSize(''); setPickedContainers(''); };
  const insurance = goodsUsd * 0.005;
  const cif = goodsUsd + sea + insurance;
  const tax = taxes(cif, product);
  const transport = sea + insurance + local;
  const total = goodsUsd + transport + tax.total;
  const rate = Number(birrRate) || USD_TO_ETB;
  const birr = (usd: number) => `${number((usd * rate) / 100) === '0' ? number(usd * rate) : number(Math.round((usd * rate) / 100) * 100)} ${t.birr}`;
  const ready = goodsUsd > 0 && (isCar || Boolean(size));
  const waiting = !unit ? t.wait : !count ? t.waitMany : t.waitSize;
  const name = isCar ? `${car.make} ${car.model}` : byTotal || !kind ? product[lang] : kind[lang];
  const orderLine = byTotal ? name : isCar ? `${name} x ${count}` : `${name}: ${number(count)} ${t.unitName[kind.unit]}`;
  const sizeLine = isCar || !size ? '' : `${size[lang]}${containers > 1 ? ` x ${containers}` : ''}`;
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
              <button key={item.id} type="button" aria-pressed={item.id === productId} onClick={() => chooseProduct(item.id)} className={choice(item.id === productId)}>
                <Icon name={item.icon} className="h-8 w-8 text-[#1d1d1f]" />
                <span className="mt-2 block text-base font-medium leading-snug text-[#1d1d1f]">{item[lang]}</span>
              </button>
            ))}
          </div>
          {options.length > 1 && (
            <div className="mt-7">
              <p id="kind-label" className="text-lg font-medium text-[#1d1d1f]">{t.kind}</p>
              <div role="group" aria-labelledby="kind-label" className="mt-3 flex flex-wrap gap-2.5">
                {options.map((item) => <button key={item.id} type="button" aria-pressed={item.id === kind.id} onClick={() => chooseKind(item.id)} className={pill(item.id === kind.id)}>{item[lang]}</button>)}
              </div>
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">2. {isCar ? t.q2car : t.q2}</legend>
          {isCar ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-[1fr_9rem]">
              <label className="block text-base text-[#424245]">{t.china}
                <select value={carId} onChange={(event) => setCarId(event.target.value)} className={`${field} !text-[17px]`}>
                  {cars.map((item) => <option key={item.id} value={item.id}>{item.make} {item.model}: ${number(item.basePriceUsd)}</option>)}
                </select>
              </label>
              <label className="block text-base text-[#424245]">{t.cars}
                <input type="number" inputMode="numeric" min={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} className={field} />
              </label>
            </div>
          ) : (
            <>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button type="button" aria-pressed={!byTotal} onClick={() => chooseMode('one')} className={pill(!byTotal)}>{t.knowOne}</button>
                <button type="button" aria-pressed={byTotal} onClick={() => chooseMode('total')} className={pill(byTotal)}>{t.knowTotal}</button>
              </div>
              {byTotal ? (
                <label className="mt-6 block text-base text-[#424245]">{t.totalPrice}
                  <input type="number" inputMode="decimal" min={0} step="any" value={price} onChange={(event) => setPrice(event.target.value)} placeholder={`${t.example}: 3000`} className={field} />
                  <span className="mt-2 block">{t.totalHelp}</span>
                </label>
              ) : (
                <>
                  <div className="mt-6 grid items-end gap-5 sm:grid-cols-2">
                    <label className="block text-base text-[#424245]">{t.price[kind.unit]}
                      <input type="number" inputMode="decimal" min={0} step="any" value={price} onChange={(event) => setPrice(event.target.value)} placeholder={`${t.example}: ${kind.example[0]}`} className={field} />
                    </label>
                    <label className="block text-base text-[#424245]">{t.many[kind.unit]}
                      <input type="number" inputMode="numeric" min={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder={`${t.example}: ${kind.example[1]}`} className={field} />
                    </label>
                  </div>
                  {goodsUsd > 0 && <p className="mt-4 text-lg text-[#1d1d1f]">{number(count)} {t.unitName[kind.unit]} × ${unit.toLocaleString('en-US')} = <strong className="font-semibold">${number(goodsUsd)}</strong> {t.allGoods}</p>}
                </>
              )}
            </>
          )}
        </fieldset>

        {!isCar && (
          <fieldset>
            <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">3. {t.q3}</legend>
            <p className="mt-2 text-base text-[#424245]">{auto && !pickedSize ? t.chosen : t.unsure}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {sizes.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === sizeId} onClick={() => { setPickedSize(item.id); setPickedContainers(''); }} className={choice(item.id === sizeId)}>
                  <span className="block text-base font-medium text-[#1d1d1f]">{item[lang]}</span>
                  <span className="mt-1 block text-sm text-[#5f5f64]">{item[`${lang}Help`]}</span>
                </button>
              ))}
            </div>
            {inContainers && (
              <label className="mt-5 block max-w-xs text-base text-[#424245]">{t.containers}
                <input type="number" inputMode="numeric" min={1} value={pickedContainers || String(containers)} onChange={(event) => setPickedContainers(event.target.value)} className={field} />
              </label>
            )}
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
              {count > 1 && <p className="mt-2 font-medium text-[#1d1d1f]">{isCar ? t.carUnit : t.eachUnit[kind.unit]}: {birr(total / count)}</p>}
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
            <a href={whatsappLink([t.hello, '', orderLine, sizeLine, `${t.china}: $${number(goodsUsd)}`, `${t.total}: ${birr(total)}`].filter((line, index) => line || index === 1).join('\n'))} target="_blank" rel="noopener noreferrer" className={`${buttonWhatsApp} mt-6 w-full`}>{t.ask}</a>
            <p className="mt-4 text-sm text-[#5f5f64]">{productId === 'other' ? `${t.other} ` : ''}{t.note}</p>
          </>
        ) : <p className="mt-3 text-xl text-[#1d1d1f]" aria-live="polite">{waiting}</p>}
      </section>
    </div>
  );
}
