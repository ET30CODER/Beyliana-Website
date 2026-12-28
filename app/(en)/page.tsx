import HomePage, { homePageMeta } from '@/components/pages/HomePage';

export const metadata = homePageMeta('en');

export default function Page() {
  return <HomePage lang="en" />;
}
