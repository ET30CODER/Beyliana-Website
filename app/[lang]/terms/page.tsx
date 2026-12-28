import LegalPage, { legalPageMeta } from '@/components/pages/LegalPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => legalPageMeta('terms', (await params).lang);

export default async function Page({ params }: LangProps) {
  return <LegalPage page="terms" lang={(await params).lang} />;
}
