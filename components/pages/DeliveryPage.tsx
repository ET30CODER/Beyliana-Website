import Link from 'next/link';
import Photo from '@/components/Photo';
import { photos } from '@/lib/photos';
import PageHero from '@/components/PageHero';
import RequestForm, { type RequestField } from '@/components/RequestForm';
import { site } from '@/lib/site';
import { t, pageMeta, translateFields } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';
import { textLink } from '@/lib/ui';

const path = '/shipping-request';
const title = 'Shipping Agent From China to Ethiopia | Beyliana';
const description = 'Already bought in China? We collect from your supplier, check the goods and ship them to Ethiopia by sea or air. Ask for a price to Addis Ababa or your city.';
export const deliveryPageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const fields: RequestField[] = [
    { name: 'name', label: 'Full name', required: true, half: true, placeholder: 'Your name' },
    { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, half: true, placeholder: '+251...' },
    { name: 'method', label: 'Shipping method', type: 'select', required: true, half: true, options: ['Not sure, please advise', 'Sea: shared container (LCL)', 'Sea: 20ft container', 'Sea: 40ft container', 'Air freight'] },
    { name: 'pickup', label: 'Supplier city in China', required: true, half: true, placeholder: 'e.g. Yiwu, Guangzhou, Foshan' },
    { name: 'goods', label: 'What did you buy?', type: 'textarea', required: true, placeholder: 'Product type, number of cartons, HS code if you know it' },
    { name: 'weight', label: 'Total weight (kg)', type: 'number', half: true },
    { name: 'volume', label: 'Total volume (CBM)', type: 'number', half: true },
    { name: 'value', label: 'Goods value (USD)', type: 'number', half: true },
    { name: 'ready', label: 'Ready date', type: 'date', half: true },
    { name: 'terms', label: 'Supplier price terms', type: 'select', required: true, half: true, options: ['Not sure', 'EXW', 'FOB', 'CIF', 'Other'] },
    { name: 'destination', label: 'Delivery city', required: true, half: true, placeholder: 'e.g. Addis Ababa' },
];

const steps = [
  { title: 'Commercial invoice or proforma', text: 'It shows the goods, the value and the price terms.' },
  { title: 'Packing list', text: 'Carton count, weight and volume decide the freight cost.' },
  { title: 'Supplier contact', text: 'We can speak with your supplier directly in Mandarin.' },
  { title: 'Import licence and bank details for the LC', text: 'Tell us if you already have these arranged.' },
];

export default function DeliveryPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={t('Already have a supplier?', lang)} subtitle={t('Tell us what you bought. We will arrange the delivery to Ethiopia.', lang)} />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <RequestForm lang={lang} heading={t('Your order details', lang)} intro={t('Hi Beyliana, I would like a shipping quote.', lang)} fields={translateFields(fields, lang)} />
          </div>
          <aside className="lg:col-span-2">
            <Photo photo={photos.bales} lang={lang} sizes="(min-width: 1024px) 420px, 90vw" className="mb-10 aspect-[4/3] w-full rounded-3xl" />
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">{t('Have these ready if you can', lang)}</h2>
            <ol className="space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="w-8 flex-shrink-0 text-3xl font-semibold leading-none text-[#C93C0A]">{index + 1}</span>
                  <div>
                    <h3 className="font-semibold text-[#1d1d1f]">{t(step.title, lang)}</h3>
                    <p className="text-[#424245] mt-1">{t(step.text, lang)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8"><Link href={to('/blog/shipping-cost-china-to-ethiopia', lang)} className={textLink}>{t('Shipping prices from China', lang)} ›</Link></p>
            <p className="mt-8 text-[#424245]">
              {t('Prefer email? Write to', lang)}{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-[#1d1d1f] underline break-all">{site.email}</a>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
