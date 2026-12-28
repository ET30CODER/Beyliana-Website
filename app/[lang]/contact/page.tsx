import ContactPage, { contactPageMeta } from '@/components/pages/ContactPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => contactPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <ContactPage lang={(await params).lang} />;
}
