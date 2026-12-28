import type { MetadataRoute } from 'next';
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

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/sourcing', '/about-us', '/tools', '/blog', '/faq', '/contact', '/quote', '/shipping-request', '/am', '/am/calculator', '/am/import-from-china', '/am/faq', '/am/customs-tariff-2027', '/zh', '/privacy', '/terms'];
  const downloads = ['english', 'amharic', 'chinese'].map((lang) => `/downloads/beyliana-customs-tariff-2027-${lang}.pdf`);
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, lastModified: site.updated, ...images(pageImages[path]) })),
    ...products.map((item) => ({ url: `${site.url}/sourcing/${item.slug}`, lastModified: site.updated, ...images(pageImages[`/sourcing/${item.slug}`]) })),
    ...posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: new Date(`${post.date} 12:00 UTC`), ...images(inHtml(post.html)) })),
    ...downloads.map((path) => ({ url: `${site.url}${path}`, lastModified: site.updated })),
  ];
}
