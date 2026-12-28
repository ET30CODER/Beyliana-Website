import type { MetadataRoute } from 'next';
import { htmlLang, langs, translated, type Lang } from '@/lib/i18n/routes';
import { posts } from '@/lib/posts';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

// Real pictures only, so Google Images can find them. QR codes and icons are left out.
const pageImages: Record<string, string[]> = {
  '': ['/images/share-card.png', '/images/beyliana-import-sourcing-logo.svg'],
  '/sourcing/electric-vehicles': ['/images/byd-atto3-hero.webp'],
};

const images = (list: string[] = []) => (list.length ? { images: list.map((src) => `${site.url}${src}`) } : {});
const inHtml = (html = '') => [...new Set([...html.matchAll(/<img src="([^"]+)"/g)].map((match) => match[1]))];

/* Each page with its other languages, so search engines show people the right one. */
function entry(path: string, lang: Lang, lastModified: string | Date, pictures: string[] = []) {
  const url = translated(path || '/', lang);
  if (!url) return [];
  const languages = Object.fromEntries(langs.flatMap((item) => { const other = translated(path || '/', item); return other ? [[htmlLang[item], full(other)]] : []; }));
  return [{ url: full(url), lastModified, ...(Object.keys(languages).length > 1 ? { alternates: { languages } } : {}), ...images(pictures) }];
}
const full = (path: string) => `${site.url}${path === '/' ? '' : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/sourcing', ...products.map((item) => `/sourcing/${item.slug}`), '/tools', '/blog', '/faq', '/about-us', '/contact', '/quote', '/shipping-request'];
  const downloads = ['english', 'amharic', 'chinese'].map((lang) => `/downloads/beyliana-customs-tariff-2027-${lang}.pdf`);
  return [
    ...langs.flatMap((lang) => pages.flatMap((path) => entry(path, lang, site.updated, pageImages[path]))),
    ...posts.flatMap((post) => [
      ...entry(`/blog/${post.slug}`, 'en', new Date(`${post.date} 12:00 UTC`), inHtml(post.html)),
      ...entry(`/blog/${post.slug}`, 'am', site.updated),
    ]),
    ...['/privacy', '/terms', ...downloads].map((path) => ({ url: full(path), lastModified: site.updated })),
  ];
}
