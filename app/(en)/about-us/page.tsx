import AboutPage, { aboutPageMeta } from '@/components/pages/AboutPage';

export const metadata = aboutPageMeta('en');

export default function Page() {
  return <AboutPage lang="en" />;
}
