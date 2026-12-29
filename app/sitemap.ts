import type { MetadataRoute } from 'next';
import { htmlLang, langs, translated, type Lang } from '@/lib/i18n/routes';
import { photos, productPhotos, type Photo } from '@/lib/photos';
import { posts, type Post } from '@/lib/posts';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

const src = (photo: Photo) => `/images/real/${photo.file}-${photo.large ? 960 : 480}.webp`;
// Real pictures only, so Google Images can find them. QR codes and icons are left out.
const pageImages: Record<string, string[]> = {
  '': ['/images/share-card.png', '/images/beyliana-import-sourcing-logo.svg', ...[photos.bales, photos.crates, photos.loading, photos.tubes].map(src)],
  '/sourcing/electric-vehicles': ['/images/byd-atto3-hero.webp'],
  '/about-us': [src(photos.office), src(photos.crates)],
  '/shipping-request': [src(photos.bales)],
  ...Object.fromEntries(Object.entries(productPhotos).filter(([slug]) => slug !== 'electric-vehicles').map(([slug, list]) => [`/sourcing/${slug}`, list.map(src)])),
};

const images = (list: string[] = []) => (list.length ? { images: list.map((src) => `${site.url}${src}`) } : {});
const inPost = (post: Post) => (post.sections ?? []).flatMap((section) => (section.image ? [section.image.src] : []));

/* Each page with its other languages, so search engines show people the right one. */
function entry(path: string, lang: Lang, lastModified: string | Date, pictures: string[] = []) {
  const url = translated(path || '/', lang);
  if (!url) return [];
  const languages = Object.fromEntries(langs.flatMap((item) => { const other = translated(path || '/', item); return other ? [[htmlLang[item], full(other)]] : []; }));
  return [{ url: full(url), lastModified, ...(Object.keys(languages).length > 1 ? { alternates: { languages } } : {}), ...images(pictures) }];
}
const full = (path: string) => `${site.url}${path === '/' ? '' : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/sourcing', ...products.map((item) => `/sourcing/${item.slug}`), '/tools', '/blog', '/faq', '/about-us', '/contact', '/quote', '/shipping-request', '/privacy', '/terms'];
  const downloads = ['english', 'amharic', 'chinese'].flatMap((lang) => [`/downloads/beyliana-customs-tariff-2027-${lang}.pdf`, `/downloads/beyliana-import-guide-${lang}.pdf`]);
  return [
    ...langs.flatMap((lang) => pages.flatMap((path) => entry(path, lang, site.updated, pageImages[path]))),
    ...posts.flatMap((post) => [
      ...entry(`/blog/${post.slug}`, 'en', new Date(`${post.updated ?? post.date} 12:00 UTC`), inPost(post)),
      ...entry(`/blog/${post.slug}`, 'am', site.updated, inPost(post)),
      ...entry(`/blog/${post.slug}`, 'zh', site.updated, inPost(post)),
    ]),
    ...downloads.map((path) => ({ url: full(path), lastModified: site.updated })),
  ];
}
