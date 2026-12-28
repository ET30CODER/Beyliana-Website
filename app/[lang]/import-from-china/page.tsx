import ArticlePage, { articlePageMeta } from '@/components/pages/ArticlePage';
import type { LangProps } from '@/lib/i18n/routes';

const slug = 'how-to-import-from-china-to-ethiopia';
export const generateMetadata = async ({ params }: LangProps) => articlePageMeta(slug, (await params).lang);

export default async function Page({ params }: LangProps) {
  return <ArticlePage slug={slug} lang={(await params).lang} />;
}
