'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/Icon';
import catalogue from '@/data/specificProducts.json';
import type { Lang } from '@/lib/i18n/routes';
import { goods, kinds, sizes, suggest, taxes, USD_TO_ETB } from '@/lib/landed';
import { whatsappLink } from '@/lib/site';
import { buttonWhatsApp } from '@/lib/ui';

const words = {
  en: {
    add: 'Add another product to this order', order: 'Your order', addHelp: 'Added. Now choose the next product, or see the total for the whole order.', remove: 'Remove', change: 'Change', together: 'All products travel together, so you pay for one transport.', each: 'each', highest: 'We used the highest duty rate for some products. You may pay less.', 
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
    add: 'ሌላ ዕቃ ይጨምሩ', order: 'የእርስዎ ትዕዛዝ', addHelp: 'ተጨምሯል። ቀጣዩን ዕቃ ይምረጡ ወይም የሁሉንም ድምር ይመልከቱ።', remove: 'አጥፋ', change: 'ቀይር', together: 'ሁሉም ዕቃ አንድ ላይ ስለሚጫን የአንድ ጭነት ብቻ ይከፍላሉ።', each: 'አንዱ', highest: 'ለአንዳንድ ዕቃዎች ከፍተኛውን የቀረጥ መጠን ተጠቅመናል። ከዚህ ያነሰ ሊከፍሉ ይችላሉ።', 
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
    add: '再加一种产品', order: '您的订单', addHelp: '已添加。请选择下一种产品，或查看整个订单的总价。', remove: '删除', change: '修改', together: '所有产品一起运输，只付一次运费。', each: '每单位', highest: '部分产品按最高税率计算，实际可能更低。', 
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

/* One product in the order, as the visitor typed it. */
type Item = { key: number; productId: string; carId: string; kindId: string; mode: 'one' | 'total'; price: string; quantity: string };
const blank = (key: number, productId: string, kindId = ''): Item => ({ key, productId, carId: cars[0].id, kindId, mode: productId === 'parts' || productId === 'other' ? 'total' : 'one', price: '', quantity: productId === 'car' ? '1' : '' });

function read(item: Item, lang: Lang) {
  const t = words[lang];
  const isCar = item.productId === 'car';
  const group = goods.find((entry) => entry.id === item.productId)!;
  const options = kinds[item.productId] ?? [];
  const kind = options.find((entry) => entry.id === item.kindId) ?? options[0];
  const byTotal = !isCar && item.mode === 'total';
  const car = cars.find((entry) => entry.id === item.carId)!;
  const count = byTotal ? 1 : Math.max(0, Math.floor(Number(item.quantity) || 0));
  const unit = isCar ? car.basePriceUsd : Math.max(0, Number(item.price) || 0);
  const name = isCar ? `${car.make} ${car.model}` : byTotal || !kind ? group[lang] : kind[lang];
  return {
    isCar, options, kind, byTotal, count, unit, name, usd: unit * count,
    rate: { duty: (!byTotal && kind?.duty) || group.duty, excise: group.excise, surtax: group.surtax },
    highest: item.productId === 'other' || (!byTotal && Boolean(kind?.highest)),
    space: isCar ? car.cbm * count : byTotal ? 0 : kind.cbm * count, heavy: Boolean(!byTotal && kind?.heavy),
    amount: byTotal ? '' : isCar ? `x ${count}` : `${number(count)} ${t.unitName[kind.unit]}`,
  };
}

export default function CostCalculator({ lang = 'en' }: { lang?: Lang }) {
  const t = words[lang];
  const [saved, setSaved] = useState<Item[]>([]);
  const [draft, setDraft] = useState<Item>(blank(1, 'car'));
  const [pickedSize, setPickedSize] = useState('');
  const [pickedContainers, setPickedContainers] = useState('');
  const [birrRate, setBirrRate] = useState(String(USD_TO_ETB));
  const top = useRef<HTMLDivElement>(null);

  const { productId, carId, price, quantity } = draft;
  const now = read(draft, lang);
  const { isCar, options, kind, byTotal, count, unit } = now;
  const lines = [...saved, ...(now.usd > 0 ? [draft] : [])].map((item) => ({ ...read(item, lang), key: item.key }));
  const goodsUsd = lines.reduce((sum, line) => sum + line.usd, 0);

  /* Cars have their own transport price. Everything else travels together, and its size comes from the quantities unless the visitor picks one. */
  const together = lines.filter((line) => !line.isCar);
  const needsSize = together.length > 0 || !isCar;
  const auto = suggest(together);
  const sizeId = pickedSize || auto?.size || '';
  const size = needsSize ? sizes.find((item) => item.id === sizeId) : undefined;
  const inContainers = sizeId === 'c20' || sizeId === 'c40';
  const autoContainers = auto && auto.size === sizeId ? auto.containers : 1;
  const containers = inContainers ? Math.max(1, Math.floor(Number(pickedContainers) || autoContainers)) : 1;

  /* Each product pays its share of the transport: by space when we know it, otherwise by price. */
  const known = together.every((line) => line.space > 0);
  const weigh = (line: (typeof lines)[number]) => (known ? line.space : line.usd);
  const all = together.reduce((sum, line) => sum + weigh(line), 0) || 1;
  const costs = lines.map((line) => {
    const share = line.isCar ? 0 : weigh(line) / all;
    const sea = line.isCar ? line.space * 150 : (size?.sea ?? 0) * containers * share;
    const local = line.isCar ? line.space * 60 : (size?.local ?? 0) * containers * share;
    const insurance = line.usd * 0.005;
    const cif = line.usd + sea + insurance;
    const tax = taxes(cif, line.rate);
    return { ...line, cif, tax, transport: sea + insurance + local, total: line.usd + sea + insurance + local + tax.total };
  });
  const sum = (pick: (cost: (typeof costs)[number]) => number) => costs.reduce((value, cost) => value + pick(cost), 0);

  const resetSize = () => { setPickedSize(''); setPickedContainers(''); };
  const chooseProduct = (id: string) => { if (id !== productId) { setDraft(blank(draft.key, id)); resetSize(); } };
  const chooseKind = (id: string) => { setDraft({ ...draft, kindId: id, price: '', quantity: '' }); resetSize(); };
  const chooseMode = (mode: 'one' | 'total') => { setDraft({ ...draft, mode, price: '', quantity: '' }); resetSize(); };
  const change = (part: Partial<Item>) => setDraft({ ...draft, ...part });
  const show = () => requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

  /* Keep the finished product and offer the next one from the same group that is not in the order yet. */
  const add = () => {
    const list = [...saved, draft];
    const next = options.find((item) => !list.some((line) => line.productId === productId && (line.kindId || options[0].id) === item.id));
    setSaved(list);
    setDraft({ ...blank(Math.max(...list.map((item) => item.key)) + 1, productId, isCar ? '' : next?.id ?? ''), ...(isCar ? { quantity: '' } : {}) });
    resetSize(); show();
  };
  const edit = (item: Item) => { setSaved([...saved.filter((line) => line.key !== item.key), ...(now.usd > 0 ? [draft] : [])]); setDraft(item); resetSize(); show(); };
  const remove = (key: number) => { setSaved(saved.filter((line) => line.key !== key)); resetSize(); };

  const transport = sum((cost) => cost.transport);
  const taxTotal = sum((cost) => cost.tax.total);
  const total = sum((cost) => cost.total);
  const rate = Number(birrRate) || USD_TO_ETB;
  const birr = (usd: number) => `${number((usd * rate) / 100) === '0' ? number(usd * rate) : number(Math.round((usd * rate) / 100) * 100)} ${t.birr}`;
  const ready = goodsUsd > 0 && (!together.length || Boolean(size));
  const waiting = goodsUsd > 0 ? t.waitSize : !unit ? t.wait : t.waitMany;
  const single = costs.length === 1 ? costs[0] : null;
  const sizeLine = !size || !together.length ? '' : `${size[lang]}${containers > 1 ? ` x ${containers}` : ''}`;
  const parts = [
    { label: t.china, value: goodsUsd, color: 'bg-[#1d1d1f]' },
    { label: t.transport, value: transport, color: 'bg-[#0B4AB3]' },
    { label: t.tax, value: taxTotal, color: 'bg-[#C93C0A]' },
  ];
  /* The percentage is shown only when every product pays the same one. */
  const percent = (key: 'duty' | 'excise' | 'surtax') => (costs.every((cost) => cost.rate[key] === costs[0].rate[key]) && costs.length ? ` ${costs[0].rate[key]}%` : '');
  const taxLines = ([
    [t.base, sum((cost) => cost.cif)], [`${t.duty}${percent('duty')}`, sum((cost) => cost.tax.duty)], [`${t.excise}${percent('excise')}`, sum((cost) => cost.tax.excise)], [`${t.surtax}${percent('surtax')}`, sum((cost) => cost.tax.surtax)],
    [`${t.levy} 3%`, sum((cost) => cost.tax.levy)], [`${t.vat} 15%`, sum((cost) => cost.tax.vat)], [`${t.withholding} 3%`, sum((cost) => cost.tax.withholding)],
  ] as [string, number][]).filter(([, value], index) => index < 2 || value > 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-start">
      <div className="space-y-12 rounded-3xl bg-[#f5f5f7] p-5 sm:p-10">
        <div ref={top} className={`scroll-mt-24 ${saved.length ? '' : 'hidden'}`}>
          <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">{t.order}</h2>
          <ul className="mt-4 divide-y divide-gray-200 rounded-2xl bg-white px-5">
            {saved.map((item) => {
              const line = read(item, lang);
              return (
                <li key={item.key} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-3">
                  <span className="text-lg font-medium text-[#1d1d1f]">{line.name}<span className="block text-base font-normal text-[#5f5f64]">{line.amount ? `${line.amount}, ` : ''}${number(line.usd)}</span></span>
                  <span className="flex gap-1 text-base font-medium">
                    <button type="button" onClick={() => edit(item)} aria-label={`${t.change}: ${line.name}`} className="min-h-11 px-3 text-[#0B4AB3] hover:underline">{t.change}</button>
                    <button type="button" onClick={() => remove(item.key)} aria-label={`${t.remove}: ${line.name}`} className="min-h-11 px-3 text-[#424245] hover:underline">{t.remove}</button>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-base text-[#424245]" aria-live="polite">{saved.length ? t.addHelp : ''}</p>
        </div>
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
                <select value={carId} onChange={(event) => change({ carId: event.target.value })} className={`${field} !text-[17px]`}>
                  {cars.map((item) => <option key={item.id} value={item.id}>{item.make} {item.model}: ${number(item.basePriceUsd)}</option>)}
                </select>
              </label>
              <label className="block text-base text-[#424245]">{t.cars}
                <input type="number" inputMode="numeric" min={1} value={quantity} onChange={(event) => change({ quantity: event.target.value })} className={field} />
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
                  <input type="number" inputMode="decimal" min={0} step="any" value={price} onChange={(event) => change({ price: event.target.value })} placeholder={`${t.example}: 3000`} className={field} />
                  <span className="mt-2 block">{t.totalHelp}</span>
                </label>
              ) : (
                <>
                  <div className="mt-6 grid items-end gap-5 sm:grid-cols-2">
                    <label className="block text-base text-[#424245]">{t.price[kind.unit]}
                      <input type="number" inputMode="decimal" min={0} step="any" value={price} onChange={(event) => change({ price: event.target.value })} placeholder={`${t.example}: ${kind.example[0]}`} className={field} />
                    </label>
                    <label className="block text-base text-[#424245]">{t.many[kind.unit]}
                      <input type="number" inputMode="numeric" min={1} value={quantity} onChange={(event) => change({ quantity: event.target.value })} placeholder={`${t.example}: ${kind.example[1]}`} className={field} />
                    </label>
                  </div>
                  {now.usd > 0 && <p className="mt-4 text-lg text-[#1d1d1f]">{number(count)} {t.unitName[kind.unit]} × ${unit.toLocaleString('en-US')} = <strong className="font-semibold">${number(now.usd)}</strong> {t.allGoods}</p>}
                </>
              )}
            </>
          )}
          {now.usd > 0 && <button type="button" onClick={add} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#0B4AB3] bg-white px-6 py-2.5 text-[17px] font-medium text-[#0B4AB3] hover:bg-[#0B4AB3] hover:text-white sm:w-auto"><span aria-hidden="true" className="text-2xl font-light leading-none">+</span>{t.add}</button>}
        </fieldset>

        {needsSize && (
          <fieldset>
            <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">3. {t.q3}</legend>
            <p className="mt-2 text-base text-[#424245]">{auto && !pickedSize ? t.chosen : t.unsure}{together.length > 1 ? ` ${t.together}` : ''}</p>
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
              {single && single.count > 1 && <p className="mt-2 font-medium text-[#1d1d1f]">{single.isCar ? t.carUnit : t.eachUnit[single.kind.unit]}: {birr(total / single.count)}</p>}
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
            {costs.length > 1 && (
              <ul className="mt-5 space-y-3 border-t border-gray-200 pt-5">
                {costs.map((cost) => (
                  <li key={cost.key} className="flex items-start justify-between gap-4">
                    <span className="font-medium text-[#1d1d1f]">{cost.name}<span className="block text-sm font-normal text-[#5f5f64]">{cost.amount}</span></span>
                    <span className="whitespace-nowrap text-right font-medium text-[#1d1d1f]">{birr(cost.total)}{cost.count > 1 && <span className="block text-sm font-normal text-[#5f5f64]">{t.each} {birr(cost.total / cost.count)}</span>}</span>
                  </li>
                ))}
              </ul>
            )}
            <details className="mt-5 border-t border-gray-200 pt-2">
              <summary className="cursor-pointer py-2 font-medium text-[#0B4AB3]">{t.how}</summary>
              <dl className="mt-1 space-y-2 text-sm text-[#424245]">
                {taxLines.map(([label, value]) => <div key={label} className="flex justify-between gap-4"><dt>{label}</dt><dd className="whitespace-nowrap">{birr(value)}</dd></div>)}
              </dl>
              <label className="mt-4 block text-sm text-[#424245]">{t.rate}
                <input type="number" inputMode="decimal" min={1} step="any" value={birrRate} onChange={(event) => setBirrRate(event.target.value)} className={`${field} h-11 text-base`} />
              </label>
            </details>
            <a href={whatsappLink([t.hello, '', ...costs.map((cost) => `${cost.name}${cost.amount ? `: ${cost.amount}` : ''}${costs.length > 1 ? `, $${number(cost.usd)}` : ''}`), sizeLine, `${t.china}: $${number(goodsUsd)}`, `${t.total}: ${birr(total)}`].filter((line, index) => line || index === 1).join('\n'))} target="_blank" rel="noopener noreferrer" className={`${buttonWhatsApp} mt-6 w-full`}>{t.ask}</a>
            <p className="mt-4 text-sm text-[#5f5f64]">{costs.some((cost) => cost.highest) ? `${single ? t.other : t.highest} ` : ''}{t.note}</p>
          </>
        ) : <p className="mt-3 text-xl text-[#1d1d1f]" aria-live="polite">{waiting}</p>}
      </section>
    </div>
  );
}
