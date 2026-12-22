import type { Metadata } from 'next';
import Hero from '@/components/Hero';

export const metadata: Metadata = {
  title: 'China Sourcing Agent for Ethiopia | Beyliana',
  description: 'Beyliana sources products in China for Ethiopian businesses. Office in Yiwu and Addis Ababa. Factory search, price negotiation, quality checks and delivery.',
  alternates: { canonical: '/', languages: { en: '/', am: '/am', 'zh-CN': '/zh', 'x-default': '/' } },
};

export default function Home() {
  return (
    <>
      <Hero />
    </>
  );
}