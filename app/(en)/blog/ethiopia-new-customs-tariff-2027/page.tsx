import TariffPage, { tariffPageMeta } from '@/components/pages/TariffPage';

export const metadata = tariffPageMeta('en');

export default function Page() {
  return <TariffPage lang="en" />;
}
