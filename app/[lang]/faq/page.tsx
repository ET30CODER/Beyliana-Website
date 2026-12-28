import FaqPage, { faqPageMeta } from '@/components/pages/FaqPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => faqPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <FaqPage lang={(await params).lang} />;
}
