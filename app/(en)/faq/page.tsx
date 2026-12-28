import FaqPage, { faqPageMeta } from '@/components/pages/FaqPage';

export const metadata = faqPageMeta('en');

export default function Page() {
  return <FaqPage lang="en" />;
}
