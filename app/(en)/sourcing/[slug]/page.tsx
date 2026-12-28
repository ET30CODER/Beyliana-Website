import type { Metadata } from 'next';
import ProductPage, { productPageMeta } from '@/components/pages/ProductPage';
import { products } from '@/lib/products';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => productPageMeta((await params).slug, 'en');

export default async function Page({ params }: Props) {
  return <ProductPage slug={(await params).slug} lang="en" />;
}
