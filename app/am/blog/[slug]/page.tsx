import type { Metadata } from 'next';
import ArticlePage, { articlePageMeta } from '@/components/pages/ArticlePage';
import { amharicGuides } from '@/lib/i18n/routes';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => amharicGuides.map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => articlePageMeta((await params).slug, 'am');

export default async function Page({ params }: Props) {
  return <ArticlePage slug={(await params).slug} lang="am" />;
}
