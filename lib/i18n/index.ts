/* Translations for whole pages. Use this in server components only; client components use lib/i18n/ui. */
import type { Metadata } from 'next';
import type { RequestField } from '@/components/RequestForm';
import { pageText } from '@/lib/i18n/pages';
import { productText } from '@/lib/i18n/products';
import { htmlLang, langs, translated, type Lang } from '@/lib/i18n/routes';
import { uiText } from '@/lib/i18n/ui';

/* A missing translation stops the build, so the three languages always have the same content. */
export function t(text: string, lang: Lang): string {
  if (lang === 'en' || !/[A-Za-z]/.test(text) || text.startsWith('https:')) return text;
  const found = pageText[text] ?? productText[text] ?? uiText[text];
  if (!found) throw new Error(`Missing translation: ${text}`);
  return found[lang === 'am' ? 0 : 1];
}

/* Title, description, own address and the same page in the other languages. */
export function pageMeta(path: string, lang: Lang, title: string, description: string): Metadata {
  const languages: Record<string, string> = {};
  for (const item of langs) { const url = translated(path, item); if (url) languages[htmlLang[item]] = url; }
  if (Object.keys(languages).length > 1) languages['x-default'] = path;
  const url = translated(path, lang) ?? path;
  return { title, description, alternates: { canonical: url, languages }, openGraph: { siteName: 'Beyliana', title, description, url, images: ['/images/share-card.png'] } };
}

export const translateFields = (fields: RequestField[], lang: Lang): RequestField[] => fields.map((field) => ({
  ...field, label: t(field.label, lang), placeholder: field.placeholder && t(field.placeholder, lang), options: field.options?.map((option) => t(option, lang)),
}));
