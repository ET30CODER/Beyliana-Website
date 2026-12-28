import type { Metadata } from 'next';
import ArticlePage, { articlePageMeta } from '@/components/pages/ArticlePage';
import { posts } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => posts.filter((post) => !post.ownPage).map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => articlePageMeta((await params).slug, 'en');

export default async function Page({ params }: Props) {
  return <ArticlePage slug={(await params).slug} lang="en" />;
}
