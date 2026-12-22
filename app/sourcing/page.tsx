import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { products } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Products We Source From China for Ethiopia | Beyliana',
  description: 'Electric cars, building materials, furniture, machinery, electronics, clothing, raw materials and Yiwu market goods, sourced in China for Ethiopian businesses.',
  alternates: { canonical: '/sourcing' },
};

export default function SourcingPage() {
  return (
    <>
      <PageHero title="What We Source" subtitle="Products from Chinese factories and markets for businesses in Ethiopia." breadcrumb="What We Source" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid sm:grid-cols-2 gap-6">
        {products.map((item) => (
          <Link key={item.slug} href={`/sourcing/${item.slug}`} className="group rounded-2xl border border-gray-200 bg-gray-50 p-7 hover:border-[#F05A28] hover:bg-white">
            <span className="text-4xl" aria-hidden="true">{item.icon}</span>
            <h2 className="mt-3 text-2xl font-bold text-[#002060] group-hover:text-[#F05A28]">{item.name}</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">{item.intro}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
