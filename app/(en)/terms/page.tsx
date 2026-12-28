import LegalPage, { legalPageMeta } from '@/components/pages/LegalPage';

export const metadata = legalPageMeta('terms', 'en');

export default function Page() {
  return <LegalPage page="terms" lang="en" />;
}
