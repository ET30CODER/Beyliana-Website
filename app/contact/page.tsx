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
  { name: 'phone', label: 'Phone, WhatsApp or WeChat', required: true, placeholder: '+251...' },
  { name: 'category', label: 'I am interested in', type: 'select', required: true, options: ['Product sourcing', 'Electric vehicles', 'Building and finishing materials', 'Machinery', 'Factory visit or quality check', 'Delivery to Ethiopia', 'I am a supplier in China', 'Something else'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'What product are you looking for? How many?' },
];

const offices = [
  { name: 'China Office', role: 'Product sourcing, factory visits and quality control', address: site.chinaAddress, hours: 'Mon-Sat, 9:00 AM - 6:00 PM (China time)' },
  { name: 'Ethiopia Office', role: 'Customer service, orders and local delivery', address: site.ethiopiaAddress, hours: 'Mon-Sat, 8:30 AM - 5:30 PM (Ethiopia time)' },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Talk to us." subtitle="Scan a code to chat, call us, or write a message." />
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-6">Chat with us</h2>
            <div className="grid sm:grid-cols-2 gap-5 items-start">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                <h3 className="text-xl font-semibold text-[#1d1d1f]">WhatsApp</h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/whatsapp-qr.svg" alt="QR code that opens a WhatsApp chat with Beyliana" className="mx-auto mt-4 w-52 h-auto" />
                <p className="mt-4 font-semibold text-[#1d1d1f]">{site.phoneDisplay}</p>
                <p className="mt-2 text-sm text-[#424245]">Scan with your phone camera to open the chat.</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full rounded-full bg-[#25D366] px-4 py-3 font-semibold text-[#052e16]">Open WhatsApp</a>
              </div>
              <WeChatCard />
            </div>
            <dl className="mt-6 space-y-3 text-[#424245]">
              <div><dt className="inline font-semibold text-[#1d1d1f]">Email: </dt><dd className="inline"><a className="underline break-all" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt className="inline font-semibold text-[#1d1d1f]">Phone: </dt><dd className="inline"><a className="underline" href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></dd></div>
              {site.paymentMethods.length > 0 && (
                <div><dt className="inline font-semibold text-[#1d1d1f]">Payment methods: </dt><dd className="inline">{site.paymentMethods.join(', ')}</dd></div>
              )}
            </dl>
          </div>
          <RequestForm heading="Send us a message" intro="Hi Beyliana, I have a question." fields={fields} />
        </div>
      </section>
      <section className="bg-[#f5f5f7] py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-8 text-center">Our Offices</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {offices.map((office) => (
              <div key={office.name} className="rounded-3xl bg-white p-8">
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-2">{office.name}</h3>
                <p className="text-[#424245] mb-4">{office.role}</p>
                <p className="text-sm text-[#424245]"><strong>Address:</strong> {office.address}</p>
                <p className="text-sm text-[#424245] mt-2"><strong>Hours:</strong> {office.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
