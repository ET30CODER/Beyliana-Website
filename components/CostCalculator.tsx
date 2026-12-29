'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';
import catalogue from '@/data/specificProducts.json';
import type { Lang } from '@/lib/i18n/routes';
import { goods, kinds, filled, heavySpace, needed, sizes, suggest, taxes, USD_TO_ETB } from '@/lib/landed';
import { whatsappLink } from '@/lib/site';
import { buttonWhatsApp } from '@/lib/ui';

const words = {
  en: {
    fillFirst: 'Fill in the quantities above and we will suggest the size.', unknownSize: 'We cannot know the size of these goods yet:', unknownHelp: 'Choose the closest size below, or add the carton size above.', suggestion: 'Our suggestion', weSuggest: 'We suggest', youChose: 'You chose', full: 'full', veryFull: 'Almost completely full', room: 'There is still room. You can add more goods for almost the same transport cost.', tooSmall: 'Your goods may not fit.', need: 'You may need', packing: 'This is a suggestion. Packing is different in every factory.', cartons: 'I know the carton size', noCartons: 'Remove the carton size', long: 'Long (cm)', wide: 'Wide (cm)', high: 'High (cm)', howManyCartons: 'How many cartons?',
    choose: 'Choose all you need', chooseCars: 'Which cars? Choose all you need', more: 'Show all cars', less: 'Show fewer cars', chosenCount: 'chosen', list: 'Price and quantity', empty: 'Choose one or more products above. They will appear here.', remove: 'Remove', missing: 'Still without a price or quantity, so not in the total:', useTotal: 'I only know the total price', useOne: 'I know the price of one', each: 'each', together: 'All products travel together, so you pay for one transport.', highest: 'We used the highest duty rate for some products. You may pay less.', start: 'Choose what you want to buy. The total cost will appear here.',
    q1: 'What do you want to buy?', q3: 'How big is the order?', cars: 'How many cars?',
    price: { piece: 'Price of one piece, in US dollars', sqm: 'Price of one square metre, in US dollars', pair: 'Price of one pair, in US dollars', machine: 'Price of one machine, in US dollars' },
    many: { piece: 'How many pieces?', sqm: 'How many square metres?', pair: 'How many pairs?', machine: 'How many machines?' },
    unitName: { piece: 'pieces', sqm: 'square metres', pair: 'pairs', machine: 'machines' }, eachUnit: { piece: 'Cost of one piece', sqm: 'Cost of one square metre', pair: 'Cost of one pair', machine: 'Cost of one machine' }, carUnit: 'Cost of one car',
    totalPrice: 'Price of all the goods together, in US dollars',
    example: 'Example', containers: 'How many containers?',
    total: 'Total cost in Ethiopia', about: 'About', birr: 'birr', wait: 'Write the price in China to see the total.', waitMany: 'Now write how many you want to buy.', waitSize: 'Now choose how big the order is.',
    china: 'Price in China', transport: 'Transport', tax: 'Tax in Ethiopia',
    how: 'See how the tax is worked out', base: 'Goods and sea transport', duty: 'Customs duty', excise: 'Excise tax', surtax: 'Surtax', levy: 'Social welfare levy', vat: 'VAT', withholding: 'Withholding tax', rate: 'Birr for one dollar',
    note: 'This is an estimate. Send it to us and we will find the real price for you.', other: 'We used the highest duty rate. Your product may pay less.', ask: 'Send to us on WhatsApp', hello: 'Hi Beyliana, I would like a real price for this.',
  },
  am: {
    fillFirst: 'ከላይ ብዛቱን ያስገቡ፤ የሚበቃዎትን መጠን እንጠቁምዎታለን።', unknownSize: 'የእነዚህን ዕቃዎች መጠን ገና ማወቅ አልቻልንም፦', unknownHelp: 'ከታች የሚቀርበውን መጠን ይምረጡ፤ ወይም ከላይ የካርቶኑን መጠን ያስገቡ።', suggestion: 'የእኛ ምክር', weSuggest: 'የምንመክረው', youChose: 'የመረጡት', full: 'ይሞላል', veryFull: 'ሙሉ በሙሉ ሊሞላ ነው', room: 'ገና ቦታ አለው። በተመሳሳይ የመጓጓዣ ዋጋ ተጨማሪ ዕቃ መጫን ይችላሉ።', tooSmall: 'ዕቃዎ ላይበቃው ይችላል።', need: 'ምናልባት የሚያስፈልግዎ', packing: 'ይህ ምክር ነው፤ አስተሻሸጉ ከፋብሪካ ፋብሪካ ይለያያል።', cartons: 'የካርቶኑን መጠን አውቃለሁ', noCartons: 'የካርቶኑን መጠን አጥፋ', long: 'ርዝመት (ሴ.ሜ)', wide: 'ስፋት (ሴ.ሜ)', high: 'ቁመት (ሴ.ሜ)', howManyCartons: 'ስንት ካርቶን?',
    choose: 'የሚፈልጉትን ሁሉ ይምረጡ', chooseCars: 'የትኞቹን መኪናዎች? የሚፈልጉትን ሁሉ ይምረጡ', more: 'ሁሉንም መኪናዎች አሳይ', less: 'ጥቂት መኪናዎች ብቻ አሳይ', chosenCount: 'ተመርጧል', list: 'ዋጋና ብዛት', empty: 'ከላይ አንድ ወይም ከዚያ በላይ ዕቃ ይምረጡ፤ እዚህ ይመጣሉ።', remove: 'አጥፋ', missing: 'ዋጋ ወይም ብዛት ስላልገባላቸው ድምሩ ውስጥ የሌሉ፦', useTotal: 'የማውቀው ጠቅላላ ዋጋውን ብቻ ነው', useOne: 'የአንዱን ዋጋ አውቃለሁ', each: 'አንዱ', together: 'ሁሉም ዕቃ አንድ ላይ ስለሚጫን የአንድ ጭነት ብቻ ይከፍላሉ።', highest: 'ለአንዳንድ ዕቃዎች ከፍተኛውን የቀረጥ መጠን ተጠቅመናል። ከዚህ ያነሰ ሊከፍሉ ይችላሉ።', start: 'መግዛት የሚፈልጉትን ይምረጡ፤ ጠቅላላ ወጪው እዚህ ይወጣል።',
    q1: 'ምን መግዛት ይፈልጋሉ?', q3: 'ዕቃው ምን ያህል ቦታ ይይዛል?', cars: 'ስንት መኪና?',
    price: { piece: 'የአንዱ ዋጋ በዶላር', sqm: 'የአንድ ካሬ ሜትር ዋጋ በዶላር', pair: 'የአንድ ጥንድ ዋጋ በዶላር', machine: 'የአንድ ማሽን ዋጋ በዶላር' },
    many: { piece: 'ብዛቱ ስንት ነው?', sqm: 'ስንት ካሬ ሜትር?', pair: 'ስንት ጥንድ?', machine: 'ስንት ማሽን?' },
    unitName: { piece: 'ፍሬ', sqm: 'ካሬ ሜትር', pair: 'ጥንድ', machine: 'ማሽን' }, eachUnit: { piece: 'የአንዱ ወጪ', sqm: 'የአንድ ካሬ ሜትር ወጪ', pair: 'የአንድ ጥንድ ወጪ', machine: 'የአንድ ማሽን ወጪ' }, carUnit: 'የአንድ መኪና ወጪ',
    totalPrice: 'የሁሉም ዕቃ ጠቅላላ ዋጋ በዶላር',
    example: 'ለምሳሌ', containers: 'ስንት ኮንቴይነር?',
    total: 'ኢትዮጵያ እስኪደርስ ጠቅላላ ወጪ', about: 'በግምት', birr: 'ብር', wait: 'ጠቅላላውን ለማየት በቻይና ያለውን ዋጋ ያስገቡ።', waitMany: 'አሁን ብዛቱን ያስገቡ።', waitSize: 'አሁን ዕቃው የሚይዘውን ቦታ ይምረጡ።',
    china: 'በቻይና ያለው ዋጋ', transport: 'መጓጓዣ', tax: 'በኢትዮጵያ የሚከፈል ቀረጥና ግብር',
    how: 'ቀረጡ እንዴት እንደተሰላ ይመልከቱ', base: 'ዕቃውና የባሕር መጓጓዣ', duty: 'የጉምሩክ ቀረጥ', excise: 'ኤክሳይዝ ታክስ', surtax: 'ሱር ታክስ', levy: 'የማኅበራዊ ልማት ቀረጥ', vat: 'ቫት', withholding: 'ቅድመ ግብር', rate: 'የአንድ ዶላር ዋጋ በብር',
    note: 'ይህ ግምት ነው። ይላኩልንና ትክክለኛውን ዋጋ እንፈልግልዎታለን።', other: 'ከፍተኛውን የቀረጥ መጠን ተጠቅመናል። የእርስዎ ዕቃ ከዚህ ያነሰ ሊከፍል ይችላል።', ask: 'በዋትስአፕ ይላኩልን', hello: 'ሰላም Beyliana፣ ይህን ዋጋ ማወቅ እፈልጋለሁ።',
  },
  zh: {
    fillFirst: '请在上面填写数量，我们会建议合适的大小。', unknownSize: '以下货物的大小还无法确定：', unknownHelp: '请在下面选择最接近的大小，或在上面填写纸箱尺寸。', suggestion: '我们的建议', weSuggest: '我们建议', youChose: '您选择了', full: '已装', veryFull: '几乎装满', room: '还有空间。您可以多加一些货物，运费几乎不变。', tooSmall: '您的货物可能装不下。', need: '您可能需要', packing: '这只是建议，各工厂的包装不同。', cartons: '我知道纸箱尺寸', noCartons: '删除纸箱尺寸', long: '长（厘米）', wide: '宽（厘米）', high: '高（厘米）', howManyCartons: '多少箱？',
    choose: '选择您需要的所有产品', chooseCars: '哪些车？可以多选', more: '显示所有车型', less: '收起', chosenCount: '已选', list: '价格和数量', empty: '请在上面选择一种或多种产品，它们会出现在这里。', remove: '删除', missing: '以下产品还没有价格或数量，未计入总价：', useTotal: '我只知道总价', useOne: '我知道单价', each: '每单位', together: '所有产品一起运输，只付一次运费。', highest: '部分产品按最高税率计算，实际可能更低。', start: '请选择您想买的产品，总成本会显示在这里。',
    q1: '您想买什么？', q3: '订单有多大？', cars: '需要几辆？',
    price: { piece: '单件价格（美元）', sqm: '每平方米价格（美元）', pair: '每双价格（美元）', machine: '每台价格（美元）' },
    many: { piece: '需要多少件？', sqm: '需要多少平方米？', pair: '需要多少双？', machine: '需要多少台？' },
    unitName: { piece: '件', sqm: '平方米', pair: '双', machine: '台' }, eachUnit: { piece: '单件成本', sqm: '每平方米成本', pair: '每双成本', machine: '每台成本' }, carUnit: '单车成本',
    totalPrice: '所有货物的总价（美元）',
    example: '例如', containers: '需要几个柜？',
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

/* One chosen product. key: group and product, so the same product is never in the order twice. */
type Item = { key: string; productId: string; id: string; mode: 'one' | 'total'; price: string; quantity: string; carton?: Record<Side, string> };
type Side = 'long' | 'wide' | 'high' | 'howManyCartons';
const sides: Side[] = ['long', 'wide', 'high', 'howManyCartons'];
const keyOf = (productId: string, id: string) => `${productId}/${id}`;
const fresh = (productId: string, id: string): Item => ({ key: keyOf(productId, id), productId, id, mode: productId === 'parts' || productId === 'other' || id === 'finishing' ? 'total' : 'one', price: '', quantity: productId === 'car' ? '1' : '' });
const FEW = 9; // cars shown before "Show all cars"

function read(item: Item, lang: Lang) {
  const t = words[lang];
  const isCar = item.productId === 'car';
  const group = goods.find((entry) => entry.id === item.productId)!;
  const kind = (kinds[item.productId] ?? []).find((entry) => entry.id === item.id);
  const byTotal = !isCar && item.mode === 'total';
  const car = cars.find((entry) => entry.id === item.id);
  const count = byTotal ? 1 : Math.max(0, Math.floor(Number(item.quantity) || 0));
  const unit = car ? car.basePriceUsd : Math.max(0, Number(item.price) || 0);
  const unitId = kind?.unit ?? 'piece';
  /* The carton size gives the exact space. Without it we use the usual space of one piece. */
  const side = (name: Side) => Math.max(0, Number(item.carton?.[name]) || 0);
  const inCartons = (side('long') * side('wide') * side('high') * side('howManyCartons')) / 1_000_000;
  const usual = byTotal || !kind ? 0 : kind.cbm * count;
  return {
    isCar, byTotal, count, unit, unitId, name: car ? `${car.make} ${car.model}` : kind![lang], usd: unit * count,
    rate: { duty: kind?.duty ?? group.duty, excise: group.excise, surtax: group.surtax },
    highest: item.productId === 'other' || Boolean(kind?.highest),
    space: car ? car.cbm * count : inCartons > 0 ? (kind?.heavy ? heavySpace(inCartons) : inCartons) : usual, heavy: Boolean(kind?.heavy),
    example: kind?.example ?? [0, 0],
    amount: byTotal ? '' : isCar ? `x ${count}` : `${number(count)} ${t.unitName[unitId]}`,
  };
}

export default function CostCalculator({ lang = 'en' }: { lang?: Lang }) {
  const t = words[lang];
  const [groupId, setGroupId] = useState('car'); // the group that is open now
  const [items, setItems] = useState<Item[]>([]); // everything chosen, from all groups
  const [allCars, setAllCars] = useState(false);
  const [pickedSize, setPickedSize] = useState('');
  const [pickedContainers, setPickedContainers] = useState('');
  const [birrRate, setBirrRate] = useState(String(USD_TO_ETB));

  const all = items.map((item) => ({ ...read(item, lang), key: item.key }));
  const lines = all.filter((line) => line.usd > 0);
  const missing = all.filter((line) => line.usd <= 0);
  const goodsUsd = lines.reduce((sum, line) => sum + line.usd, 0);

  /* Cars have their own transport price. Everything else travels together, and its size comes from the quantities unless the visitor picks one. */
  const together = lines.filter((line) => !line.isCar);
  const needsSize = all.some((line) => !line.isCar);
  const cargo = all.filter((line) => !line.isCar && line.space > 0);
  const unknown = together.filter((line) => line.space <= 0); // priced, but we cannot tell how big it is
  const auto = unknown.length ? null : suggest(cargo);
  const sizeId = pickedSize || auto?.size || '';
  const size = needsSize ? sizes.find((item) => item.id === sizeId) : undefined;
  const inContainers = sizeId === 'c20' || sizeId === 'c40';
  const autoContainers = auto && auto.size === sizeId ? auto.containers : 1;
  const containers = inContainers ? Math.max(1, Math.floor(Number(pickedContainers) || autoContainers)) : 1;

  const full = size && cargo.length && !unknown.length ? filled(cargo, sizeId, containers) : 0;
  const nameOf = (id: string, count: number) => `${count > 1 || id === 'c20' || id === 'c40' ? `${count} x ` : ''}${sizes.find((item) => item.id === id)![lang]}`;
  const enough = full <= 1.001 ? '' : inContainers ? nameOf(sizeId, needed(cargo, sizeId)) : auto ? nameOf(auto.size, auto.containers) : '';
  const isAuto = Boolean(auto) && auto!.size === sizeId && auto!.containers === containers;

  /* Each product pays its share of the transport: by space when we know it, otherwise by price. */
  const known = together.every((line) => line.space > 0);
  const weigh = (line: (typeof lines)[number]) => (known ? line.space : line.usd);
  const whole = together.reduce((sum, line) => sum + weigh(line), 0) || 1;
  const costs = lines.map((line) => {
    const share = line.isCar ? 0 : weigh(line) / whole;
    const sea = line.isCar ? line.space * 150 : (size?.sea ?? 0) * containers * share;
    const local = line.isCar ? line.space * 60 : (size?.local ?? 0) * containers * share;
    const insurance = line.usd * 0.005;
    const cif = line.usd + sea + insurance;
    const tax = taxes(cif, line.rate);
    return { ...line, cif, tax, transport: sea + insurance + local, total: line.usd + sea + insurance + local + tax.total };
  });
  const sum = (pick: (cost: (typeof costs)[number]) => number) => costs.reduce((value, cost) => value + pick(cost), 0);

  const resetSize = () => { setPickedSize(''); setPickedContainers(''); };
  const has = (productId: string, id: string) => items.some((item) => item.key === keyOf(productId, id));
  const toggle = (productId: string, id: string) => { setItems(has(productId, id) ? items.filter((item) => item.key !== keyOf(productId, id)) : [...items, fresh(productId, id)]); resetSize(); };
  const change = (key: string, part: Partial<Item>) => { setItems(items.map((item) => (item.key === key ? { ...item, ...part } : item))); if (!('price' in part) || 'mode' in part) resetSize(); };
  /* A group with only one product in it is chosen at once. */
  const openGroup = (id: string) => { setGroupId(id); if (kinds[id]?.length === 1 && !has(id, kinds[id][0].id)) toggle(id, kinds[id][0].id); };
  const options = groupId === 'car'
    ? cars.filter((car, i) => allCars || i < FEW || has('car', car.id)).map((car) => ({ id: car.id, name: `${car.make} ${car.model}`, price: `$${number(car.basePriceUsd)}` }))
    : (kinds[groupId] ?? []).map((kind) => ({ id: kind.id, name: kind[lang], price: '' }));

  const transport = sum((cost) => cost.transport);
  const taxTotal = sum((cost) => cost.tax.total);
  const total = sum((cost) => cost.total);
  const rate = Number(birrRate) || USD_TO_ETB;
  const birr = (usd: number) => `${number((usd * rate) / 100) === '0' ? number(usd * rate) : number(Math.round((usd * rate) / 100) * 100)} ${t.birr}`;
  const ready = goodsUsd > 0 && (!together.length || Boolean(size));
  const waiting = !items.length ? t.start : goodsUsd > 0 ? t.waitSize : all.some((line) => !line.unit) ? t.wait : t.waitMany;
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
        <fieldset>
          <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">1. {t.q1}</legend>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {goods.map((item) => {
              const count = items.filter((entry) => entry.productId === item.id).length;
              return (
                <button key={item.id} type="button" aria-pressed={item.id === groupId} onClick={() => openGroup(item.id)} className={`relative ${choice(item.id === groupId)}`}>
                  <Icon name={item.icon} className="h-8 w-8 text-[#1d1d1f]" />
                  <span className="mt-2 block text-base font-medium leading-snug text-[#1d1d1f]">{item[lang]}</span>
                  {count > 0 && <span className="absolute right-3 top-3 rounded-full bg-[#0B4AB3] px-2.5 py-0.5 text-sm font-medium text-white">{count}<span className="max-sm:sr-only"> {t.chosenCount}</span></span>}
                </button>
              );
            })}
          </div>
          <div className="mt-7">
            <p id="kind-label" className="text-lg font-medium text-[#1d1d1f]">{groupId === 'car' ? t.chooseCars : t.choose}</p>
            <div role="group" aria-labelledby="kind-label" className="mt-3 flex flex-wrap gap-2.5">
              {options.map((option) => {
                const on = has(groupId, option.id);
                return (
                  <button key={option.id} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(groupId, option.id)} className={`${pill(on)} inline-flex items-center gap-2.5 !pl-3.5 text-left`}>
                    <span aria-hidden="true" className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border-2 ${on ? 'border-[#0B4AB3] bg-[#0B4AB3]' : 'border-gray-400'}`}>{on && <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.500 8.500l3 3 6-6.500" /></svg>}</span>
                    <span>{option.name}{option.price && <span className="ml-2 font-normal text-[#5f5f64]">{option.price}</span>}</span>
                  </button>
                );
              })}
            </div>
            {groupId === 'car' && <button type="button" onClick={() => setAllCars(!allCars)} className="mt-3 min-h-11 font-medium text-[#0B4AB3] hover:underline">{allCars ? t.less : `${t.more} (${cars.length})`}</button>}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">2. {t.list}</legend>
          {!items.length && <p className="mt-3 text-lg text-[#424245]">{t.empty}</p>}
          <ul className="mt-5 space-y-3">
            {items.map((item) => {
              const line = read(item, lang);
              return (
                <li key={item.key} className="rounded-2xl bg-white p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-lg font-semibold text-[#1d1d1f]">{line.name}{line.usd > 0 && !(line.isCar && line.count === 1) && <span className="ml-3 whitespace-nowrap font-normal text-[#5f5f64]">${number(line.usd)}</span>}</p>
                    <button type="button" onClick={() => toggle(item.productId, item.id)} aria-label={`${t.remove}: ${line.name}`} className="-mr-2 -mt-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-2xl leading-none text-[#5f5f64] hover:bg-[#f5f5f7]">×</button>
                  </div>
                  {line.byTotal ? (
                    <label className="mt-2 block text-base text-[#424245]">{t.totalPrice}
                      <input type="number" inputMode="decimal" min={0} step="any" value={item.price} onChange={(event) => change(item.key, { price: event.target.value })} placeholder={`${t.example}: 3000`} className={field} />
                    </label>
                  ) : (
                    <div className={`mt-2 grid items-end gap-3 ${line.isCar ? 'grid-cols-2' : 'sm:grid-cols-2'}`}>
                      {line.isCar
                        ? <p className="text-base text-[#424245]">{t.china}<span className="mt-2 flex h-14 items-center text-xl font-medium text-[#1d1d1f]">${number(line.unit)}</span></p>
                        : <label className="block text-base text-[#424245]">{t.price[line.unitId]}
                            <input type="number" inputMode="decimal" min={0} step="any" value={item.price} onChange={(event) => change(item.key, { price: event.target.value })} placeholder={`${t.example}: ${line.example[0]}`} className={field} />
                          </label>}
                      <label className="block text-base text-[#424245]">{line.isCar ? t.cars : t.many[line.unitId]}
                        <input type="number" inputMode="numeric" min={1} value={item.quantity} onChange={(event) => change(item.key, { quantity: event.target.value })} placeholder={line.isCar ? '1' : `${t.example}: ${line.example[1]}`} className={field} />
                      </label>
                    </div>
                  )}
                  {!line.isCar && <div className="flex flex-wrap gap-x-7"><button type="button" onClick={() => change(item.key, { mode: line.byTotal ? 'one' : 'total', price: '', quantity: '' })} className="mt-2 min-h-11 text-base font-medium text-[#0B4AB3] hover:underline">{line.byTotal ? t.useOne : t.useTotal}</button>
                    <button type="button" aria-expanded={Boolean(item.carton)} onClick={() => change(item.key, { carton: item.carton ? undefined : { long: '', wide: '', high: '', howManyCartons: '' } })} className="mt-2 min-h-11 text-base font-medium text-[#0B4AB3] hover:underline">{item.carton ? t.noCartons : t.cartons}</button></div>}
                  {item.carton && (
                    <div className="mt-1 grid grid-cols-2 items-end gap-3 sm:grid-cols-4">
                      {sides.map((name) => <label key={name} className="block text-base text-[#424245]">{t[name]}
                        <input type="number" inputMode="decimal" min={0} step="any" value={item.carton![name]} onChange={(event) => change(item.key, { carton: { ...item.carton!, [name]: event.target.value } })} className={field} />
                      </label>)}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </fieldset>

        {needsSize && (
          <fieldset>
            <legend className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">3. {t.q3}</legend>
            <div aria-live="polite">
              {full > 0 && size ? (
                <div className="mt-4 rounded-2xl bg-white p-5">
                  <p className="text-lg text-[#1d1d1f]">{isAuto ? t.weSuggest : t.youChose}: <strong className="font-semibold">{nameOf(sizeId, containers)}</strong></p>
                  <div aria-hidden="true" className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200"><div className={`h-full rounded-full ${enough ? 'bg-[#C93C0A]' : 'bg-[#0B4AB3]'}`} style={{ width: `${Math.min(100, full * 100)}%` }} /></div>
                  {enough
                    ? <p className="mt-3 font-medium text-[#A83208]">{t.tooSmall} {t.need}: {enough}.</p>
                    : <p className="mt-3 text-base text-[#424245]">{full > 0.95 ? `${t.veryFull}.` : lang === 'zh' ? `${t.full}约 ${Math.max(5, Math.round(full * 20) * 5)}%。` : lang === 'am' ? `${t.about} ${Math.max(5, Math.round(full * 20) * 5)}% ${t.full}።` : `${t.about} ${Math.max(5, Math.round(full * 20) * 5)}% ${t.full}.`}{inContainers && full < 0.85 ? ` ${t.room}` : ''}</p>}
                  <p className="mt-1 text-sm text-[#5f5f64]">{t.packing}{together.length > 1 ? ` ${t.together}` : ''}</p>
                </div>
              ) : <p className="mt-2 text-lg text-[#424245]">{unknown.length ? `${t.unknownSize} ${unknown.map((line) => line.name).join(', ')}. ${t.unknownHelp}` : t.fillFirst}</p>}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {sizes.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === sizeId} onClick={() => { setPickedSize(item.id); setPickedContainers(''); }} className={choice(item.id === sizeId)}>
                  {auto?.size === item.id && <span className="mb-1.5 rounded-full bg-[#0B4AB3] px-2.5 py-0.5 text-sm font-medium text-white">{t.suggestion}</span>}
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
              {single && single.count > 1 && <p className="mt-2 font-medium text-[#1d1d1f]">{single.isCar ? t.carUnit : t.eachUnit[single.unitId]}: {birr(total / single.count)}</p>}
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
            {missing.length > 0 && <p className="mt-5 rounded-xl bg-[#f5f5f7] p-4 text-base text-[#1d1d1f]">{t.missing} {missing.map((line) => line.name).join(', ')}</p>}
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
