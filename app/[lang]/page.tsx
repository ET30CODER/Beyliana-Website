import HomePage, { homePageMeta } from '@/components/pages/HomePage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => homePageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <HomePage lang={(await params).lang} />;
}
