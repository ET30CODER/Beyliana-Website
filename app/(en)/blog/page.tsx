import GuidesPage, { guidesPageMeta } from '@/components/pages/GuidesPage';

export const metadata = guidesPageMeta('en');

export default function Page() {
  return <GuidesPage lang="en" />;
}
