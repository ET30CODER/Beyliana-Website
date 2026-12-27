import { posts } from '@/lib/posts';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const line = (title: string, path: string, text: string) => `- [${title}](${site.url}${path}): ${text}`;
  const body = ['# Beyliana', '', '> China sourcing agent for Ethiopian businesses, with offices in Yiwu, China and Addis Ababa, Ethiopia. Beyliana finds suppliers, negotiates prices, inspects goods and arranges delivery to Ethiopia.', '', '## Main pages',
    line('What we do', '/sourcing', 'Services and products'), line('FAQ', '/faq', 'Answers about importing from China to Ethiopia'), line('Import cost calculator', '/tools', 'Duty, tax and landed cost for Ethiopia'), line('Contact', '/contact', 'WhatsApp, WeChat, phone, email and offices'), '', '## Products',
    ...products.map((item) => line(item.name, `/sourcing/${item.slug}`, item.description)), '', '## Guides', ...posts.map((post) => line(post.title, `/blog/${post.slug}`, post.excerpt)), ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
