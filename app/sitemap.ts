import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about-us', '/services', '/tools', '/blog', '/faq', '/contact', '/quote', '/shipping-request', '/privacy', '/terms', '/zh', '/am'];
  return [...pages, ...posts.map((post) => `/blog/${post.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
