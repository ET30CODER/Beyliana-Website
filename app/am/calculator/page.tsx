import type { Metadata } from 'next';
import Link from 'next/link';
import CostCalculator from '@/components/CostCalculator';
import PageHero from '@/components/PageHero';
import { textLink, wrap } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'የቀረጥና የወጪ ማስያ፦ ከቻይና ወደ ኢትዮጵያ | Beyliana',
  description: 'ከቻይና የሚገዙት ዕቃ ኢትዮጵያ እስኪደርስ ስንት እንደሚያስወጣ በብር ይወቁ። መጓጓዣ፣ የጉምሩክ ቀረጥና ግብርን ያካትታል። በነፃ።',
  alternates: { canonical: '/am/calculator', languages: { en: '/tools', am: '/am/calculator' } },
};

export default function AmharicCalculator() {
  return (
    <div lang="am">
      <PageHero title="ኢትዮጵያ እስኪደርስ ስንት ያስወጣል?" subtitle="ሦስት ቀላል ጥያቄዎችን ይመልሱ። ጠቅላላ ወጪውን በብር ይመልከቱ።" />
      <div className={`${wrap} pb-24`}>
        <CostCalculator lang="am" />
        <p className="mt-10"><Link href="/am/import-from-china" className={textLink}>ከቻይና ዕቃ እንዴት ማስመጣት ይቻላል? ›</Link></p>
        <p className="mt-2"><Link href="/am/customs-tariff-2027" className={textLink}>አዲሱ የጉምሩክ ታሪፍ፦ ዕቃዎን ይፈልጉ ›</Link></p>
      </div>
    </div>
  );
}
