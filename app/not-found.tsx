import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Shell from '@/components/Shell';
import { button } from '@/lib/ui';

export default function NotFound() {
  return (
    <Shell lang="en">
      <PageHero title="We could not find this page." subtitle="It may have moved. Start again from the home page." />
      <p className="pb-24 text-center"><Link href="/" className={button}>Go to the home page</Link></p>
    </Shell>
  );
}
