import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/terms' }, title: 'Terms of Service | Beyliana', description: 'The terms for using this website and its tools.' };

const sections = [
  { title: 'Using this website', text: 'This website gives general information about our sourcing, freight and customs services. By using it, you agree to these terms.' },
  { title: 'Estimates are not quotes', text: 'Results from the landed cost calculator and HS code lookup are planning estimates. Prices, freight, exchange rates, duties and taxes change, and customs authorities decide the final classification and value. Do not commit money based on the calculator alone.' },
  { title: 'Quotes and orders', text: 'A binding agreement exists only when both sides confirm the scope, price and payment terms in writing. That written agreement takes priority over the content of this website.' },
  { title: 'Your information', text: 'You are responsible for giving accurate product, value and shipping information, and for holding the licences and permits your import needs.' },
  { title: 'General information', text: 'Articles and answers on this website are not legal, tax or financial advice. Check current rules with your bank, customs broker and the relevant authority before you order.' },
  { title: 'Vehicle images and brands', text: 'Brand names and product images belong to their owners. They are used to identify products and do not mean that the manufacturer endorses us.' },
  { title: 'Changes', text: 'We may update this website and these terms. The date at the top shows the latest version.' },
];

export default function Page() {
  return (
    <>
      <PageHero title="Terms of Service" subtitle="The terms for using this website and its tools." breadcrumb="Terms of Service" />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-700 leading-relaxed">
          <p className="text-sm text-gray-500 mb-10">Last updated: December 22, 2026</p>
          {sections.map((section) => (
            <div key={section.title} className="mb-8">
              <h2 className="text-xl font-bold text-[#002060] mb-2">{section.title}</h2>
              <p>{section.text}</p>
            </div>
          ))}
          <h2 className="text-xl font-bold text-[#002060] mb-2">Contact</h2>
          <p>{site.legalName}, {site.chinaAddress}. Email: <a className="underline text-[#002060]" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
    </>
  );
}
