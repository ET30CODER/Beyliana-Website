import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/sourcing', '/about-us', '/tools', '/blog', '/faq', '/contact', '/quote', '/shipping-request', '/am', '/am/calculator', '/am/import-from-china', '/am/faq', '/am/customs-tariff-2027', '/zh', '/privacy', '/terms'];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...products.map((item) => ({ url: `${site.url}/sourcing/${item.slug}` })),
    ...posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: new Date(`${post.date} 12:00 UTC`) })),
  ];
}
