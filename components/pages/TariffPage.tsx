import TariffArticle from '@/components/TariffArticle';
import { pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';
import { tariffText } from '@/lib/tariffArticle';

const path = '/blog/ethiopia-new-customs-tariff-2027';
export function tariffPageMeta(lang: Lang) {
  const meta = pageMeta(path, lang, tariffText[lang].title, tariffText[lang].meta);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article' as const } };
}

export default function TariffPage({ lang }: { lang: Lang }) {
  return <TariffArticle lang={lang} path={to(path, lang)} />;
}
