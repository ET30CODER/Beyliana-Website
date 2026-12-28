import type { Metadata } from 'next';
import TariffArticle from '@/components/TariffArticle';
import { tariffText } from '@/lib/tariffArticle';

const path = '/blog/ethiopia-new-customs-tariff-2027';
const { title, meta } = tariffText.en;

export const metadata: Metadata = {
  title, description: meta,
  alternates: { canonical: path, languages: { en: '/blog/ethiopia-new-customs-tariff-2027', am: '/am/customs-tariff-2027' } },
  openGraph: { type: 'article', title, description: meta, url: path, images: ['/images/share-card.png'] },
};

export default function Page() {
  return <TariffArticle lang="en" path={path} />;
}
