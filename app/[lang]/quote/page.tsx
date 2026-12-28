import QuotePage, { quotePageMeta } from '@/components/pages/QuotePage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => quotePageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <QuotePage lang={(await params).lang} />;
}
