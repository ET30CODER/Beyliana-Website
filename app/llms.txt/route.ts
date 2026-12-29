import { guides } from '@/lib/guides';
import { to } from '@/lib/i18n/routes';
import { posts } from '@/lib/posts';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const line = (title: string, path: string, text: string) => `- [${title}](${site.url}${path}): ${text}`;
  const body = ['# Beyliana', '', '> China sourcing agent for Ethiopian businesses, with offices in Yiwu, China and Addis Ababa, Ethiopia. Beyliana finds suppliers, negotiates prices, inspects goods and arranges delivery to Ethiopia.', '', '## Key facts', `- Registered name: ${site.legalName}`, `- China office: ${site.chinaAddress}`, `- Ethiopia office: ${site.ethiopiaAddress}`, `- WhatsApp in Ethiopia (messages only, no calls): ${site.ethiopiaPhoneDisplay}`, `- Phone and WhatsApp in China: ${site.phoneDisplay}`, `- Email: ${site.email}`, '- Customers: shops, wholesalers, factories, contractors and developers in Ethiopia', '- Buys in: Yiwu, Guangzhou, Foshan and Shenzhen', '- Small orders from several sellers can go in one shipment', '- Usual time from China to Addis Ababa: 4 to 10 days by air cargo, 35 to 60 days for a full container by sea', '- Languages: Amharic, English, Chinese', '', '## Main pages',
    line('About', '/about-us', 'The company, its two offices and how it works'),
    line('What we do', '/sourcing', 'Services and products'), line('FAQ', '/faq', 'Answers about importing from China to Ethiopia'), line('Import cost calculator', '/tools', 'Duty, tax and landed cost for Ethiopia'), line('Contact', '/contact', 'WhatsApp, WeChat, phone, email and offices'), '', '## Products',
    ...products.map((item) => line(item.name, `/sourcing/${item.slug}`, item.description)), '', '## Guides', ...posts.map((post) => line(post.title, `/blog/${post.slug}`, post.excerpt)),
    ...(['am', 'zh'] as const).flatMap((lang) => ['', lang === 'am' ? '## አማርኛ (Amharic)' : '## 中文 (Chinese)', line(lang === 'am' ? 'መነሻ ገጽ' : '首页', to('/', lang), 'Beyliana'), line(lang === 'am' ? 'ጥያቄዎች' : '常见问题', to('/faq', lang), 'FAQ'), line(lang === 'am' ? 'የወጪ ማስያ' : '成本计算器', to('/tools', lang), 'Calculator'), ...guides(lang).map((post) => line(post.title, to(`/blog/${post.slug}`, lang), post.excerpt))]), ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
