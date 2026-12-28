import PageHero from '@/components/PageHero';
import RequestForm, { type RequestField } from '@/components/RequestForm';
import { site } from '@/lib/site';
import { t, pageMeta, translateFields } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n/routes';

const path = '/quote';
const title = 'Get a Free Sourcing Quote | Beyliana';
const description = 'Tell Beyliana what you want to import from China to Ethiopia and request a free sourcing quote.';
export const quotePageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const fields: RequestField[] = [
    { name: 'name', label: 'Full name', required: true, half: true, placeholder: 'Your name' },
    { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, half: true, placeholder: '+251...' },
    { name: 'product', label: 'What do you need?', type: 'textarea', required: true, placeholder: 'For example: white floor tiles, 60 x 60 cm' },
    { name: 'quantity', label: 'How many?', required: true, half: true, placeholder: 'For example: 500 pieces' },
    { name: 'link', label: 'Link to the product', type: 'url', placeholder: 'https://' },
    { name: 'budget', label: 'Your budget', half: true, placeholder: 'For example: 10,000 dollars' },
    { name: 'destination', label: 'Your city', half: true, placeholder: 'For example: Addis Ababa' },
];

const steps = [
  { title: 'We read your message', text: 'We ask you if something is not clear.' },
  { title: 'We look in China', text: 'We compare factories, price and quality.' },
  { title: 'You get a price', text: 'You see the price with transport and tax.' },
  { title: 'You decide', text: 'The price is free. You order only if you want to.' },
];

export default function QuotePage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={t('Request a Product', lang)} subtitle={t('Tell us what you need from China. We will look for it.', lang)} />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <RequestForm lang={lang} heading={t('Your product', lang)} intro={t('Hi Beyliana, I would like a sourcing quote.', lang)} fields={translateFields(fields, lang)} />
          </div>
          <aside className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">{t('What happens next', lang)}</h2>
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
