'use client';

import { useDeferredValue, useState } from 'react';
import data from '@/data/tariff2027.json';
import type { Lang } from '@/lib/i18n/routes';

type Row = { g: string; en: string; am: string; zh: string; k: string; r: [number, string[]][] };
const rows = data as unknown as Row[];

const words = {
  en: {
    label: 'Write your product or HS code', placeholder: 'Example: solar, excavator, 8429', try: 'Try:', tries: ['Solar', 'Excavator', 'Electric car', 'Hybrid', 'Washing machine', 'Sewing', 'Steel', 'Phone'],
    free: 'Free', depends: 'depends on the type', same: 'Not in this letter, so the letter does not change it', codes: 'HS codes', found: 'found', show: 'Show all products in the letter',
    none: 'We did not find this product in the letter. Products that are not in the letter keep their old rate. Send us a photo on WhatsApp and we will check it for you.',
    groups: { machines: 'Machines', solar: 'Solar and electrical', cars: 'Cars and trucks', steel: 'Steel', plastic: 'Plastic, packaging and glass', home: 'Washing machines, computer items and tools', same: 'Common products that are not in this letter' } as Record<string, string>,
  },
  am: {
    label: 'የዕቃውን ስም ወይም HS ኮድ ይጻፉ', placeholder: 'ለምሳሌ፦ ሶላር፣ ኤክስካቫተር፣ 8429', try: 'ይሞክሩ፦', tries: ['ሶላር', 'ኤክስካቫተር', 'ኤሌክትሪክ መኪና', 'ሃይብሪድ', 'ማጠቢያ', 'ስፌት', 'ብረት', 'ስልክ'],
    free: 'ነፃ', depends: 'እንደ ዓይነቱ ይለያያል', same: 'በዚህ ደብዳቤ ውስጥ የለም፤ ስለዚህ ደብዳቤው አይቀይረውም', codes: 'HS ኮዶች', found: 'ተገኝቷል', show: 'በደብዳቤው ያሉትን ሁሉንም ዕቃዎች ይመልከቱ',
    none: 'ይህን ዕቃ በደብዳቤው ውስጥ አላገኘነውም። በደብዳቤው የሌሉ ዕቃዎች በቀድሞው መጠን ይቀጥላሉ። ፎቶውን በዋትስአፕ ይላኩልን፤ እናረጋግጥልዎታለን።',
    groups: { machines: 'ማሽነሪዎች', solar: 'ሶላርና ኤሌክትሪክ', cars: 'መኪናና የጭነት ተሽከርካሪ', steel: 'ብረት', plastic: 'ፕላስቲክ፣ ማሸጊያና መስታወት', home: 'ማጠቢያ ማሽን፣ የኮምፒውተር ዕቃና መሣሪያ', same: 'በዚህ ደብዳቤ የሌሉ የተለመዱ ዕቃዎች' } as Record<string, string>,
  },
  zh: {
    label: '输入产品名称或 HS 编码', placeholder: '例如：太阳能、挖掘机、8429', try: '试试：', tries: ['太阳能', '挖掘机', '电动汽车', '混合动力', '洗衣机', '缝纫', '钢', '手机'],
    free: '免税', depends: '视类型而定', same: '信中没有该产品，因此税率不因此信改变', codes: 'HS 编码', found: '项结果', show: '查看信中的全部产品',
    none: '在信中没有找到该产品。未列入信中的产品维持原税率。请通过微信或 WhatsApp 发来照片，我们帮您查。',
    groups: { machines: '机械', solar: '太阳能和电气', cars: '汽车和卡车', steel: '钢材', plastic: '塑料、包装和玻璃', home: '洗衣机、电脑产品和工具', same: '不在信中的常见产品' } as Record<string, string>,
  },
};

/* Amharic letters that sound the same are treated as one, so different spellings still match. */
const families: [number, number][] = [[0x1210, 0x1200], [0x1280, 0x1200], [0x1220, 0x1230], [0x12d0, 0x12a0], [0x1340, 0x1338]];
const plain = (text: string) => Array.from(text.toLowerCase()).map((letter) => {
  let code = letter.charCodeAt(0);
  for (const [from, to] of families) if (code >= from && code < from + 8) code = to + (code - from);
  if (code === 0x1203) code = 0x1200;
  if (code === 0x12a3) code = 0x12a0;
  return String.fromCharCode(code);
}).join('');
const index = rows.map((row) => ({ row, text: ` ${plain(`${row.en} ${row.am} ${row.zh} ${row.k}`).replace(/[(),:፣፦、：，（）-]/g, ' ')}`, name: { en: plain(row.en), am: plain(row.am), zh: plain(row.zh) }, codes: row.r.flatMap(([, codes]) => codes) }));
const dotted = (code: string) => `${code.slice(0, 4)}.${code.slice(4)}`;

/* English words match from their first letter, so "tile" does not find "textile". Amharic words can have a prefix, so they match anywhere. */
const has = (text: string, part: string) => text.includes(/^[a-z0-9]/.test(part) ? ` ${part}` : part);

function search(query: string, lang: Lang) {
  const digits = query.replace(/[.\s-]/g, '');
  if (/^\d{4,}$/.test(digits)) return index.filter((item) => item.codes.some((code) => code.startsWith(digits) || digits.startsWith(code))).map((item) => item.row);
  const parts = plain(query).split(/[\s,፣、，]+/).filter(Boolean).map((part) => (part.length > 4 && /^[a-z]+s$/.test(part) ? part.slice(0, -1) : part));
  if (!parts.length) return [];
  const place = (name: string) => { const at = name.indexOf(parts[0]); return at < 0 ? 999 : at; };
  return index.filter((item) => parts.every((part) => has(item.text, part))).sort((a, b) => place(a.name[lang]) - place(b.name[lang])).map((item) => item.row);
}

export default function TariffSearch({ lang = 'en' }: { lang?: Lang }) {
  const t = words[lang];
  const [query, setQuery] = useState('');
  const asked = useDeferredValue(query).trim();
  const results = search(asked, lang);
  const rate = (duty: number) => (duty ? `${duty}%` : t.free);

  const line = (row: Row, withCodes: boolean) => (
    <li key={row.en} className="flex items-start justify-between gap-5 py-4">
      <div className="min-w-0">
        <p className="text-[17px] font-medium leading-snug text-[#1d1d1f]">{row[lang]}</p>
        {row.g === 'same' && <p className="mt-1 text-sm text-[#5f5f64]">{t.same}</p>}
        {row.r.length > 1 && <p className="mt-1 text-sm text-[#5f5f64]">{t.depends}</p>}
        {withCodes && row.g !== 'same' && (
          <details className="mt-1 text-sm text-[#5f5f64]">
            <summary className="cursor-pointer py-1">{t.codes}</summary>
            {row.r.map(([duty, codes]) => <p key={duty} className="mt-1 leading-relaxed">{row.r.length > 1 && <strong className="font-semibold">{rate(duty)}: </strong>}{codes.map(dotted).join(', ')}</p>)}
          </details>
        )}
      </div>
      <p className="flex-shrink-0 whitespace-nowrap text-2xl font-semibold text-[#1d1d1f]">{row.r.map(([duty]) => rate(duty)).join(' / ')}</p>
    </li>
  );

  return (
    <div>
      <div className="rounded-3xl bg-[#f5f5f7] p-5 sm:p-8">
        <label className="block text-lg font-medium text-[#1d1d1f]">{t.label}
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.placeholder} autoComplete="off" className="mt-3 h-14 w-full rounded-xl border border-gray-400 bg-white px-4 text-xl font-normal text-[#1d1d1f] focus:border-[#0B4AB3] focus:outline-none focus:ring-2 focus:ring-[#0B4AB3]" />
        </label>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-base text-[#424245]">{t.try}</span>
          {t.tries.map((word) => <button key={word} type="button" onClick={() => setQuery(word)} className="min-h-10 rounded-full bg-white px-4 text-base text-[#1d1d1f] hover:bg-gray-200">{word}</button>)}
        </div>
        <div aria-live="polite">
          {(asked.length > 1 || (lang === 'zh' && results.length > 0)) && (results.length
            ? <><p className="mt-6 text-base text-[#424245]">{results.length} {t.found}</p><ul className="mt-1 divide-y divide-gray-300">{results.slice(0, 25).map((row) => line(row, true))}</ul></>
            : <p className="mt-6 text-[17px] leading-relaxed text-[#1d1d1f]">{t.none}</p>)}
        </div>
      </div>
      <details className="mt-5">
        <summary className="cursor-pointer py-2 text-[17px] font-medium text-[#0B4AB3]">{t.show}</summary>
        {Object.entries(t.groups).map(([id, title]) => (
          <section key={id} className="mt-8">
            <h3 className="text-xl font-semibold text-[#1d1d1f]">{title}</h3>
            <ul className="mt-2 divide-y divide-gray-200 border-y border-gray-200">{rows.filter((row) => row.g === id).map((row) => line(row, false))}</ul>
          </section>
        ))}
      </details>
    </div>
  );
}
