import type { Metadata } from 'next';
import ProductPage, { productPageMeta } from '@/components/pages/ProductPage';
import type { Lang } from '@/lib/i18n/routes';
import { products } from '@/lib/products';

type Props = { params: Promise<{ lang: Lang; slug: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  return productPageMeta(slug, lang);
}

export default async function Page({ params }: Props) {
  const { slug, lang } = await params;
  return <ProductPage slug={slug} lang={lang} />;
}
