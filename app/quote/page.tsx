import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import RequestForm, { type RequestField } from '@/components/RequestForm';
import { site } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/quote' },
  title: 'Get a Free Sourcing Quote | Beyliana',
  description: 'Tell Beyliana what you want to import from China to Ethiopia and request a free sourcing quote.',
};

const fields: RequestField[] = [
    { name: 'name', label: 'Full name', required: true, half: true, placeholder: 'Your name' },
    { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, half: true, placeholder: '+251...' },
    { name: 'email', label: 'Email', type: 'email', half: true, placeholder: 'you@company.com' },
    { name: 'company', label: 'Company', half: true, placeholder: 'Company name' },
    { name: 'category', label: 'Product category', type: 'select', required: true, half: true, options: ['Electric vehicles', 'Building and finishing materials', 'Furniture', 'Machinery', 'Electronics and appliances', 'Textiles and apparel', 'Raw materials', 'Yiwu market goods', 'Other'] },
    { name: 'quantity', label: 'Quantity', required: true, half: true, placeholder: 'e.g. 500 pieces or one 40ft container' },
    { name: 'product', label: 'Product description', type: 'textarea', required: true, placeholder: 'Size, material, model, quality level...' },
    { name: 'link', label: 'Product link', type: 'url', placeholder: 'https:// (Alibaba, 1688 or similar)' },
    { name: 'budget', label: 'Budget', half: true, placeholder: 'e.g. USD 10,000' },
    { name: 'destination', label: 'Delivery city', half: true, placeholder: 'e.g. Addis Ababa' },
];

const steps = [
  { title: 'We review your request', text: 'We check the specification and ask about anything that is unclear.' },
  { title: 'We look for suppliers', text: 'We compare factories on price, quality and reliability.' },
  { title: 'You get a quote', text: 'You see the product price with estimated freight, taxes and delivery.' },
  { title: 'You decide', text: 'The quote is free and there is no obligation to order.' },
];

export default function Page() {
  return (
    <>
      <PageHero title="Request a Product" subtitle="Tell us what you need from China. The more detail you give, the more accurate your quote will be." breadcrumb="Get a Quote" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <RequestForm heading="What should we find for you?" intro="Hi Beyliana, I would like a sourcing quote." fields={fields} />
          </div>
          <aside className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#002060] mb-6">What happens next</h2>
            <ol className="space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#F05A28]/10 text-[#F05A28] font-bold flex items-center justify-center flex-shrink-0">{index + 1}</span>
                  <div>
                    <h3 className="font-bold text-[#002060]">{step.title}</h3>
                    <p className="text-gray-600 mt-1">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-gray-600">
              Prefer email? Write to{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-[#002060] underline break-all">{site.email}</a>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
