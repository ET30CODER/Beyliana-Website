import type { ReactNode } from 'react';
import Shell from '@/components/Shell';
import type { Lang } from '@/lib/i18n/routes';

/* Every main page in Amharic and Chinese. The pages themselves are shared with English in components/pages. */
export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: 'am' }, { lang: 'zh' }];

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  return <Shell lang={(await params).lang as Lang}>{children}</Shell>;
}
