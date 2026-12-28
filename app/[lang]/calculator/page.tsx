import ToolsPage, { toolsPageMeta } from '@/components/pages/ToolsPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => toolsPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <ToolsPage lang={(await params).lang} />;
}
