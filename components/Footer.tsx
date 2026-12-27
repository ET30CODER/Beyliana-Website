import Link from 'next/link';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

const groups = [
  { title: 'Beyliana', links: [['What We Do', '/sourcing'], ['About', '/about-us'], ['Contact', '/contact'], ['Request a Product', '/quote'], ['Delivery only', '/shipping-request']] },
  { title: 'Help', links: [['Cost Calculator', '/tools'], ['Import Guides', '/blog'], ['Questions', '/faq'], ['አማርኛ', '/am'], ['中文', '/zh']] },
];
const item = 'inline-block py-1.5 hover:underline';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-[#f5f5f7] text-[15px] text-[#424245]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          <div>
            <h2 className="mb-2 font-semibold text-[#1d1d1f]">Products</h2>
            <ul>{products.map((product) => <li key={product.slug}><Link href={`/sourcing/${product.slug}`} className={item}>{product.name}</Link></li>)}</ul>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-2 font-semibold text-[#1d1d1f]">{group.title}</h2>
              <ul>{group.links.map(([name, href]) => <li key={href}><Link href={href} className={item}>{name}</Link></li>)}</ul>
            </div>
          ))}
          <div className="col-span-2 space-y-3 lg:col-span-1">
            <h2 className="font-semibold text-[#1d1d1f]">Contact</h2>
            <p><a href={`tel:+${site.whatsappNumber}`} className={item}>{site.phoneDisplay}</a><br /><a href={`mailto:${site.email}`} className={`${item} break-all`}>{site.email}</a></p>
            <p>{site.chinaAddress}</p>
            <p>{site.ethiopiaAddress}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-gray-300 pt-6 text-sm">
          <p className="py-1.5">© 2026 {site.legalName}</p>
          <p className="flex gap-6"><Link href="/privacy" className={item}>Privacy</Link><Link href="/terms" className={item}>Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
