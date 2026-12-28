/* Which pages exist in which language. The menu, the footer and the language switch all use this list. */
export type Lang = 'en' | 'am' | 'zh';
export const langs: Lang[] = ['en', 'am', 'zh'];
/* The pages under app/[lang]. */
export type LangProps = { params: Promise<{ lang: Lang }> };
export const htmlLang: Record<Lang, string> = { en: 'en', am: 'am', zh: 'zh-CN' };

/* English address -> address in the other language, without the /am or /zh in front. */
const same = ['', '/sourcing', '/about-us', '/contact', '/quote', '/shipping-request', '/faq'];
const special: Record<'am' | 'zh', Record<string, string>> = {
  am: { '/tools': '/calculator', '/blog': '/blog', '/blog/ethiopia-new-customs-tariff-2027': '/customs-tariff-2027', '/blog/how-to-import-from-china-to-ethiopia': '/import-from-china' },
  zh: { '/tools': '/calculator' },
};

/* Guides with an Amharic version (lib/postsAm.ts), at /am/blog/... */
export const amharicGuides = [
  'how-to-verify-chinese-supplier',
  'exw-fob-cif-ddp-explained',
  'ethiopia-import-permits-certificates',
  'china-sourcing-agent-ethiopia-guide',
  'buy-from-1688-alibaba-ethiopia',
  'ethiopia-ev-import-boom-2026',
  'yiwu-market-sourcing-guide-ethiopian-traders',
  'apartment-developers-import-finishing-materials',
  'ethiopian-customs-duty-reforms-2026',
  'forex-lc-challenges-ethiopian-importers',
  'djibouti-corridor-shipping-guide',
];
for (const slug of amharicGuides) special.am[`/blog/${slug}`] = `/blog/${slug}`;

/* The address of an English page in another language, or null when we have not translated it. */
export function translated(path: string, lang: Lang): string | null {
  const clean = path === '/' ? '' : path;
  if (lang === 'en') return clean || '/';
  if (same.includes(clean) || clean.startsWith('/sourcing/')) return `/${lang}${clean}`;
  return special[lang][clean] ? `/${lang}${special[lang][clean]}` : null;
}

/* Link to a page in this language. Falls back to English. */
export const to = (path: string, lang: Lang) => translated(path, lang) ?? path;

/* The English address of the page the visitor is on now. */
export function toEnglish(pathname: string): string {
  const match = pathname.match(/^\/(am|zh)(\/.*)?$/);
  if (!match) return pathname;
  const rest = match[2] ?? '';
  const found = Object.entries(special[match[1] as 'am' | 'zh']).find(([, local]) => local === rest);
  return found ? found[0] : rest || '/';
}
