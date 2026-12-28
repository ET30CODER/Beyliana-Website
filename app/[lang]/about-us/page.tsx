import AboutPage, { aboutPageMeta } from '@/components/pages/AboutPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => aboutPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <AboutPage lang={(await params).lang} />;
}
