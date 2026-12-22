import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/privacy' }, title: 'Privacy Policy | Beyliana', description: 'What information this website uses and what happens to it.' };

const sections = [
  { title: 'Information you give us', text: 'When you use a form, you may enter your name, phone number, email address, company and details of your order or cargo. The form turns these details into a message. You choose whether to send it by WhatsApp, WeChat or email. This website does not save your form entries in a database.' },
  { title: 'How we use it', text: 'We use the details you send us to answer your request, prepare quotes, arrange sourcing or shipping, and keep the business records we are required to keep.' },
  { title: 'Who may receive it', text: 'To carry out your order we may need to share relevant details with suppliers, freight carriers, customs brokers, banks and government authorities. We do not sell your personal information.' },
  { title: 'Chat apps and hosting', text: 'Messages you send through WhatsApp or WeChat are also covered by the privacy policy of that app. This website is hosted by Vercel, which processes technical information such as IP addresses to deliver and protect the site.' },
  { title: 'The cost calculator', text: 'The figures you enter in the calculator are sent to our server to work out the estimate. They are not saved with your name or contact details.' },
  { title: 'Your choices', text: 'You can ask us what personal information we hold about you, and ask us to correct or delete it. We may have to keep some records where the law requires it.' },
];

export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="What information this website uses and what happens to it." breadcrumb="Privacy Policy" />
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
