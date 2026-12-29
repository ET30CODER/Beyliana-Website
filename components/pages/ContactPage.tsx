import PageHero from '@/components/PageHero';
import RequestForm, { type RequestField } from '@/components/RequestForm';
import WeChatCard from '@/components/WeChatCard';
import { phones, site, whatsappLink } from '@/lib/site';
import { t, pageMeta, translateFields } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n/routes';

const path = '/contact';
const title = 'Contact Us: WhatsApp, WeChat and Email | Beyliana';
const description = 'Talk to Beyliana about sourcing products from China. Reach us on WhatsApp, WeChat, phone or email.';
export const contactPageMeta = (lang: Lang) => pageMeta(path, lang, t(title, lang), t(description, lang));

const fields: RequestField[] = [
  { name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
  { name: 'phone', label: 'Phone, WhatsApp or WeChat', required: true, placeholder: '+251...' },
  { name: 'category', label: 'I am interested in', type: 'select', required: true, options: ['Product sourcing', 'Electric vehicles', 'Building and finishing materials', 'Machinery', 'Factory visit or quality check', 'Delivery to Ethiopia', 'I am a supplier in China', 'Something else'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'What product are you looking for? How many?' },
];

const offices = [
  { name: 'China Office', role: 'Product sourcing, factory visits and quality control', address: site.chinaAddress, phone: site.phoneDisplay, whatsapp: '', hours: 'Mon-Sat, 9:00 AM - 6:00 PM (China time)' },
  { name: 'Ethiopia Office', role: 'Customer service, orders and local delivery', address: site.ethiopiaAddress, phone: site.ethiopiaPhoneDisplay, whatsapp: site.ethiopiaNumber, hours: 'Every day, 9:00 AM - 5:00 PM (Ethiopia time)' },
];

export default function ContactPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={t('Talk to us.', lang)} subtitle={t('Scan a code to chat, call us, or write a message.', lang)} />
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-6">{t('Chat with us', lang)}</h2>
            <div className="grid sm:grid-cols-2 gap-5 items-start">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                <h3 className="text-xl font-semibold text-[#1d1d1f]">{t('WhatsApp', lang)}</h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/whatsapp-qr.svg" alt={t('QR code that opens a WhatsApp chat with Beyliana', lang)} className="mx-auto mt-4 w-52 h-auto" />
                <p className="mt-4 font-semibold text-[#1d1d1f]">{t('China', lang)}<br /><span className="whitespace-nowrap">{site.phoneDisplay}</span></p>
                <p className="mt-2 text-sm text-[#424245]">{t('Scan with your phone camera to open the chat.', lang)}</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full rounded-full bg-[#25D366] px-4 py-3 font-semibold text-[#052e16]">{t('Open WhatsApp', lang)}</a>
              </div>
              <WeChatCard lang={lang} />
            </div>
            <dl className="mt-6 space-y-3 text-[#424245]">
              <div><dt className="inline font-semibold text-[#1d1d1f]">{t('Email', lang)}: </dt><dd className="inline"><a className="underline break-all" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              {phones(lang).map((phone) => <div key={phone.number}><dt className="inline font-semibold text-[#1d1d1f]">{t(phone.country, lang)}: </dt><dd className="inline">{phone.call ? <a className="inline-block py-1 underline" href={`tel:+${phone.number}`}>{phone.display}</a> : phone.display} · <a className="inline-block py-1 underline" href={whatsappLink(undefined, phone.number)} target="_blank" rel="noopener noreferrer">{t('WhatsApp', lang)}</a></dd></div>)}
              {site.paymentMethods.length > 0 && (
                <div><dt className="inline font-semibold text-[#1d1d1f]">{t('Payment methods', lang)}: </dt><dd className="inline">{site.paymentMethods.join(', ')}</dd></div>
              )}
            </dl>
          </div>
          <RequestForm lang={lang} heading={t('Send us a message', lang)} intro={t('Hi Beyliana, I have a question.', lang)} fields={translateFields(fields, lang)} />
        </div>
      </section>
      <section className="bg-[#f5f5f7] py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-8 text-center">{t('Our Offices', lang)}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {offices.map((office) => (
              <div key={office.name} className="rounded-3xl bg-white p-8">
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-2">{t(office.name, lang)}</h3>
                <p className="text-[#424245] mb-4">{t(office.role, lang)}</p>
                <p className="text-sm text-[#424245]"><strong>{t('Address:', lang)}</strong> {office.address}</p>
                <p className="text-sm text-[#424245] mt-2"><strong>{t(office.whatsapp ? 'WhatsApp' : 'Phone', lang)}:</strong> <a className="underline" href={office.whatsapp ? whatsappLink(undefined, office.whatsapp) : `tel:${office.phone.replace(/ /g, '')}`}>{office.phone}</a></p>
                <p className="text-sm text-[#424245] mt-2"><strong>{t('Hours:', lang)}</strong> {office.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
