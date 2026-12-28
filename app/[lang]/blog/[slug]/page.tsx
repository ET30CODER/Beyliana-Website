import type { Metadata } from 'next';
import ArticlePage, { articlePageMeta } from '@/components/pages/ArticlePage';
import { guideSlugs, type Lang } from '@/lib/i18n/routes';

type Props = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guideSlugs.map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  return articlePageMeta(slug, lang);
}

export default async function Page({ params }: Props) {
  const { slug, lang } = await params;
  return <ArticlePage slug={slug} lang={lang} />;
}
