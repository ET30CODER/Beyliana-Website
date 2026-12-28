import SourcingPage, { sourcingPageMeta } from '@/components/pages/SourcingPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => sourcingPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <SourcingPage lang={(await params).lang} />;
}
