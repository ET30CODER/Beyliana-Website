import DeliveryPage, { deliveryPageMeta } from '@/components/pages/DeliveryPage';
import type { LangProps } from '@/lib/i18n/routes';

export const generateMetadata = async ({ params }: LangProps) => deliveryPageMeta((await params).lang);

export default async function Page({ params }: LangProps) {
  return <DeliveryPage lang={(await params).lang} />;
}
