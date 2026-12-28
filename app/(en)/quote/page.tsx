import QuotePage, { quotePageMeta } from '@/components/pages/QuotePage';

export const metadata = quotePageMeta('en');

export default function Page() {
  return <QuotePage lang="en" />;
}
