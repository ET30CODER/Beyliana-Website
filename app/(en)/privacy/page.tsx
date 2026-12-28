import LegalPage, { legalPageMeta } from '@/components/pages/LegalPage';

export const metadata = legalPageMeta('privacy', 'en');

export default function Page() {
  return <LegalPage page="privacy" lang="en" />;
}
