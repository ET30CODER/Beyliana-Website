import ArticlePage, { articlePageMeta } from '@/components/pages/ArticlePage';

const slug = 'how-to-import-from-china-to-ethiopia';
export const metadata = articlePageMeta(slug, 'am');

export default function Page() {
  return <ArticlePage slug={slug} lang="am" />;
}
