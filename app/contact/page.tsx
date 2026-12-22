import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import RequestForm, { type RequestField } from '@/components/RequestForm';
import WeChatCard from '@/components/WeChatCard';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/contact' },
  title: 'Contact Us: WhatsApp, WeChat and Email | Beyliana',
  description: 'Talk to Beyliana about sourcing products from China. Reach us on WhatsApp, WeChat, phone or email.',
};

const fields: RequestField[] = [
  { name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
  { name: 'phone', label: 'Phone, WhatsApp or WeChat', required: true, half: true, placeholder: '+251...' },
  { name: 'email', label: 'Email', type: 'email', half: true, placeholder: 'you@company.com' },
  { name: 'category', label: 'I am interested in', type: 'select', required: true, options: ['Product sourcing', 'Electric vehicles', 'Building and finishing materials', 'Machinery', 'Factory visit or quality check', 'Delivery to Ethiopia', 'I am a supplier in China', 'Something else'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'What product are you looking for? How many?' },
];

const offices = [
  { flag: '🇨🇳', name: 'China Office', role: 'Product sourcing, factory visits and quality control', address: site.chinaAddress, hours: 'Mon-Sat, 9:00 AM - 6:00 PM (China time)' },
  { flag: '🇪🇹', name: 'Ethiopia Office', role: 'Customer service, orders and local delivery', address: site.ethiopiaAddress, hours: 'Mon-Sat, 8:30 AM - 5:30 PM (Ethiopia time)' },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Tell Us What You Need" subtitle="Looking for a product, a factory or a better price? Talk to our sourcing team in Yiwu and Addis Ababa." breadcrumb="Contact Us" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#002060] mb-6">Chat with us</h2>
            <div className="grid sm:grid-cols-2 gap-5 items-start">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                <h3 className="text-xl font-bold text-[#002060]">WhatsApp</h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/whatsapp-qr.svg" alt="QR code that opens a WhatsApp chat with Beyliana" className="mx-auto mt-4 w-52 h-auto" />
                <p className="mt-4 font-bold text-gray-900">{site.phoneDisplay}</p>
                <p className="mt-2 text-sm text-gray-600">Scan with your phone camera to open the chat.</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full rounded-lg bg-[#25D366] px-4 py-3 font-bold text-[#052e16]">Open WhatsApp</a>
              </div>
              <WeChatCard />
            </div>
            <dl className="mt-6 space-y-3 text-gray-700">
              <div><dt className="inline font-bold text-[#002060]">Email: </dt><dd className="inline"><a className="underline break-all" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt className="inline font-bold text-[#002060]">Phone: </dt><dd className="inline"><a className="underline" href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></dd></div>
              {site.paymentMethods.length > 0 && (
                <div><dt className="inline font-bold text-[#002060]">Payment methods: </dt><dd className="inline">{site.paymentMethods.join(', ')}</dd></div>
              )}
            </dl>
          </div>
          <RequestForm heading="Send us a message" intro="Hi Beyliana, I have a question." fields={fields} />
        </div>
      </section>
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#002060] mb-8 text-center">Our Offices</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {offices.map((office) => (
              <div key={office.name} className="bg-white p-8 rounded-2xl border border-gray-200">
                <div className="text-4xl mb-4">{office.flag}</div>
                <h3 className="text-2xl font-bold text-[#002060] mb-2">{office.name}</h3>
                <p className="text-gray-600 mb-4">{office.role}</p>
                <p className="text-sm text-gray-700"><strong>Address:</strong> {office.address}</p>
                <p className="text-sm text-gray-700 mt-2"><strong>Hours:</strong> {office.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
