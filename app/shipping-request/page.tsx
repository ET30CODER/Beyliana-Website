import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import RequestForm, { type RequestField } from '@/components/RequestForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Submit a Shipping Request | Beyliana',
  description: 'Already have a supplier in China? Send your cargo details to Beyliana for freight, customs clearance and delivery to Ethiopia.',
};

const fields: RequestField[] = [
    { name: 'name', label: 'Full name', required: true, half: true, placeholder: 'Your name' },
    { name: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true, half: true, placeholder: '+251...' },
    { name: 'email', label: 'Email', type: 'email', half: true, placeholder: 'you@company.com' },
    { name: 'company', label: 'Company', half: true, placeholder: 'Company name' },
    { name: 'method', label: 'Shipping method', type: 'select', required: true, half: true, options: ['Not sure, please advise', 'Sea: shared container (LCL)', 'Sea: 20ft container', 'Sea: 40ft container', 'Air freight'] },
    { name: 'pickup', label: 'Supplier city in China', required: true, half: true, placeholder: 'e.g. Yiwu, Guangzhou, Foshan' },
    { name: 'goods', label: 'What are you shipping?', type: 'textarea', required: true, placeholder: 'Product type, number of cartons, HS code if you know it' },
    { name: 'weight', label: 'Total weight (kg)', type: 'number', half: true },
    { name: 'volume', label: 'Total volume (CBM)', type: 'number', half: true },
    { name: 'value', label: 'Goods value (USD)', type: 'number', half: true },
    { name: 'ready', label: 'Cargo ready date', type: 'date', half: true },
    { name: 'terms', label: 'Supplier price terms', type: 'select', required: true, half: true, options: ['Not sure', 'EXW', 'FOB', 'CIF', 'Other'] },
    { name: 'destination', label: 'Delivery city', required: true, half: true, placeholder: 'e.g. Addis Ababa' },
];

const steps = [
  { title: 'Commercial invoice or proforma', text: 'It shows the goods, the value and the price terms.' },
  { title: 'Packing list', text: 'Carton count, weight and volume decide the freight cost.' },
  { title: 'Supplier contact', text: 'We can speak with your supplier directly in Mandarin.' },
  { title: 'Import licence and bank details for the LC', text: 'Tell us if you already have these arranged. Do not send account numbers through the form.' },
];

export default function Page() {
  return (
    <>
      <PageHero title="Submit a Shipping Request" subtitle="Already have a supplier? Send us the cargo details and we will handle the journey to Ethiopia." breadcrumb="Shipping Request" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <RequestForm heading="Your cargo details" intro="Hi Beyliana, I would like a shipping quote." fields={fields} />
          </div>
          <aside className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#002060] mb-6">Have these ready if you can</h2>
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
