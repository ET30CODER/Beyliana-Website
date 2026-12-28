import PageHero from '@/components/PageHero';
import { pageMeta, t } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n/routes';
import { site } from '@/lib/site';

const pages = {
  privacy: { title: 'Privacy Policy', description: 'What information this website uses and what happens to it.', sections: [
  { title: 'Information you give us', text: 'When you use a form, you may enter your name, phone number, email address, company and details of your order or cargo. The form turns these details into a message. You choose whether to send it by WhatsApp, WeChat or email. This website does not save your form entries in a database.' },
  { title: 'How we use it', text: 'We use the details you send us to answer your request, prepare quotes, arrange sourcing or shipping, and keep the business records we are required to keep.' },
  { title: 'Who may receive it', text: 'To carry out your order we may need to share relevant details with suppliers, freight carriers, customs brokers, banks and government authorities. We do not sell your personal information.' },
  { title: 'Chat apps and hosting', text: 'Messages you send through WhatsApp or WeChat are also covered by the privacy policy of that app. This website is hosted by Vercel, which processes technical information such as IP addresses to deliver and protect the site. We use the country of your connection only to offer the page in Amharic or Chinese. Your choice is remembered in your own browser.' },
  { title: 'The cost calculator', text: 'The figures you enter in the calculator are sent to our server to work out the estimate. They are not saved with your name or contact details.' },
  { title: 'Your choices', text: 'You can ask us what personal information we hold about you, and ask us to correct or delete it. We may have to keep some records where the law requires it.' },
] },
  terms: { title: 'Terms of Service', description: 'The terms for using this website and its tools.', sections: [
  { title: 'Using this website', text: 'This website gives general information about our sourcing, freight and customs services. By using it, you agree to these terms.' },
  { title: 'Estimates are not quotes', text: 'Results from the landed cost calculator and HS code lookup are planning estimates. Prices, freight, exchange rates, duties and taxes change, and customs authorities decide the final classification and value. Do not commit money based on the calculator alone.' },
  { title: 'Quotes and orders', text: 'A binding agreement exists only when both sides confirm the scope, price and payment terms in writing. That written agreement takes priority over the content of this website.' },
  { title: 'Your information', text: 'You are responsible for giving accurate product, value and shipping information, and for holding the licences and permits your import needs.' },
  { title: 'General information', text: 'Articles and answers on this website are not legal, tax or financial advice. Check current rules with your bank, customs broker and the relevant authority before you order.' },
  { title: 'Vehicle images and brands', text: 'Brand names and product images belong to their owners. They are used to identify products and do not mean that the manufacturer endorses us.' },
  { title: 'Changes', text: 'We may update this website and these terms. The date at the top shows the latest version.' },
] },
};
export const legalPageMeta = (page: keyof typeof pages, lang: Lang) => pageMeta(`/${page}`, lang, `${t(pages[page].title, lang)} | Beyliana`, t(pages[page].description, lang));

export default function LegalPage({ page, lang }: { page: keyof typeof pages; lang: Lang }) {
  const { title, description, sections } = pages[page];
  return (
    <>
      <PageHero title={t(title, lang)} subtitle={t(description, lang)} />
      <section className="bg-white pb-24">
        <div className="mx-auto max-w-3xl px-5 text-[17px] leading-relaxed text-[#424245] sm:px-8">
          <p className="mb-10 border-b border-gray-200 pb-5 text-[#5f5f64]">{t('Last updated: December 28, 2026', lang)}</p>
          {sections.map((section) => (
            <div key={section.title} className="mb-8">
              <h2 className="mb-2 text-xl font-semibold text-[#1d1d1f]">{t(section.title, lang)}</h2>
              <p>{t(section.text, lang)}</p>
            </div>
          ))}
          <h2 className="mb-2 text-xl font-semibold text-[#1d1d1f]">{t('Contact', lang)}</h2>
          <p>{site.legalName}, {site.chinaAddress}. <a className="text-[#1d1d1f] underline" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
    </>
  );
}
