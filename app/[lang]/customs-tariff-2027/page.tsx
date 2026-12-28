import TariffPage, { tariffPageMeta } from '@/components/pages/TariffPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => tariffPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <TariffPage lang={(await params).lang} />;
}
