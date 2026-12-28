/* Which pages exist in which language. The menu, the footer and the language switch all use this list. */
export type Lang = 'en' | 'am' | 'zh';
export const langs: Lang[] = ['en', 'am', 'zh'];
/* The pages under app/[lang]. */
export type LangProps = { params: Promise<{ lang: Lang }> };
export const htmlLang: Record<Lang, string> = { en: 'en', am: 'am', zh: 'zh-CN' };

/* English address -> address in the other language, without the /am or /zh in front. */
const same = ['', '/sourcing', '/about-us', '/contact', '/quote', '/shipping-request', '/faq', '/blog', '/privacy', '/terms'];
const special: Record<string, string> = {
  '/tools': '/calculator',
  '/blog/ethiopia-new-customs-tariff-2027': '/customs-tariff-2027',
  '/blog/how-to-import-from-china-to-ethiopia': '/import-from-china',
};

/* The other guides, at /am/blog/... and /zh/blog/... Texts: lib/postsAm.ts and lib/postsZh.ts. */
export const guideSlugs = [
  'shipping-cost-china-to-ethiopia',
  'import-business-ethiopia',
  'what-ethiopia-imports-from-china',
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
for (const slug of guideSlugs) special[`/blog/${slug}`] = `/blog/${slug}`;

/* The address of an English page in another language, or null when we have not translated it. */
export function translated(path: string, lang: Lang): string | null {
  const clean = path === '/' ? '' : path;
  if (lang === 'en') return clean || '/';
  if (same.includes(clean) || clean.startsWith('/sourcing/')) return `/${lang}${clean}`;
  return special[clean] ? `/${lang}${special[clean]}` : null;
}

/* Link to a page in this language. Falls back to English. */
export function to(path: string, lang: Lang) {
  const [page, part] = path.split('#');
  return `${translated(page, lang) ?? page}${part ? `#${part}` : ''}`;
}

/* The English address of the page the visitor is on now. */
export function toEnglish(pathname: string): string {
  const match = pathname.match(/^\/(am|zh)(\/.*)?$/);
  if (!match) return pathname;
  const rest = match[2] ?? '';
  const found = Object.entries(special).find(([, local]) => local === rest);
  return found ? found[0] : rest || '/';
}
