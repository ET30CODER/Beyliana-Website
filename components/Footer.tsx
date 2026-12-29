import Link from 'next/link';
import { t } from '@/lib/i18n';
import { htmlLang, to, translated, type Lang } from '@/lib/i18n/routes';
import { products } from '@/lib/products';
import { phones, whatsappLink, site } from '@/lib/site';

const groups = [
  { title: 'Beyliana', links: [['What We Do', '/sourcing'], ['About', '/about-us'], ['Contact', '/contact'], ['Request a Product', '/quote'], ['Delivery only', '/shipping-request']] },
  { title: 'Help', links: [['Cost Calculator', '/tools'], ['Import Guides', '/blog'], ['Questions', '/faq']] },
];
const languages: [Lang, string][] = [['en', 'English'], ['am', 'አማርኛ'], ['zh', '中文']];
const item = 'inline-block py-1.5 hover:underline';

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t border-gray-200 bg-[#f5f5f7] text-[15px] text-[#424245]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          <div>
            <h2 className="mb-2 font-semibold text-[#1d1d1f]">{t('Products', lang)}</h2>
            <ul>{products.map((product) => <li key={product.slug}><Link href={to(`/sourcing/${product.slug}`, lang)} className={item}>{t(product.name, lang)}</Link></li>)}</ul>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-2 font-semibold text-[#1d1d1f]">{group.title === 'Beyliana' ? group.title : t(group.title, lang)}</h2>
              <ul>{group.links.filter(([, href]) => translated(href, lang)).map(([name, href]) => <li key={href}><Link href={to(href, lang)} className={item}>{t(name, lang)}</Link></li>)}{group.title === 'Help' && languages.filter(([code]) => code !== lang).map(([code, name]) => <li key={code}><Link href={to('/', code)} hrefLang={htmlLang[code]} lang={htmlLang[code]} className={item}>{name}</Link></li>)}</ul>
            </div>
          ))}
          <div className="col-span-2 space-y-3 lg:col-span-1">
            <h2 className="font-semibold text-[#1d1d1f]">{t('Contact', lang)}</h2>
            <p>{phones(lang).map((phone) => <span key={phone.number} className="block">{phone.call ? t(phone.country, lang) : `WhatsApp, ${t(phone.country, lang)}`}: <a href={phone.call ? `tel:+${phone.number}` : whatsappLink(undefined, phone.number)} className={`${item} whitespace-nowrap`}>{phone.display}</a></span>)}<a href={`mailto:${site.email}`} className={`${item} break-all`}>{site.email}</a></p>
            <p>{site.chinaAddress}</p>
            <p>{site.ethiopiaAddress}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-gray-300 pt-6 text-sm">
          <p className="py-1.5">© 2026 {site.legalName}</p>
          <p className="flex gap-6"><Link href={to('/privacy', lang)} className={item}>{t('Privacy', lang)}</Link><Link href={to('/terms', lang)} className={item}>{t('Terms', lang)}</Link></p>
        </div>
      </div>
    </footer>
  );
}
