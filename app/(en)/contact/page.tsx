import ContactPage, { contactPageMeta } from '@/components/pages/ContactPage';

export const metadata = contactPageMeta('en');

export default function Page() {
  return <ContactPage lang="en" />;
}
