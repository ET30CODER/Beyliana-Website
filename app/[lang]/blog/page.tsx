import GuidesPage, { guidesPageMeta } from '@/components/pages/GuidesPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => guidesPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <GuidesPage lang={(await params).lang} />;
}
