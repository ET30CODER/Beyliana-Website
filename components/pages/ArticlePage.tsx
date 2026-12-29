import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { guides, translationDate } from '@/lib/guides';
import { t, pageMeta } from '@/lib/i18n';
import { htmlLang, to, type Lang } from '@/lib/i18n/routes';
import { site, whatsappLink } from '@/lib/site';
import { buttonLight, textLink } from '@/lib/ui';

const fullTitle = (title: string) => (title.length > 48 ? title : `${title} | Beyliana`);
const pdfLanguage = { en: 'english', am: 'amharic', zh: 'chinese' };
const day = (text: string) => new Date(`${text} 12:00 UTC`).toISOString().slice(0, 10);

export function articlePageMeta(slug: string, lang: Lang) {
  const post = guides(lang).find((item) => item.slug === slug);
  if (!post) return {};
  const meta = pageMeta(`/blog/${slug}`, lang, fullTitle(lang === 'en' && post.seoTitle ? post.seoTitle : post.title), post.excerpt);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article' as const } };
}

export default function ArticlePage({ slug, lang }: { slug: string; lang: Lang }) {
  const post = guides(lang).find((item) => item.slug === slug);
  if (!post) notFound();
  const here = to(`/blog/${slug}`, lang);
  const date = lang !== 'en' ? translationDate[lang] : { iso: day(post.date), text: post.updated ? `updated ${post.updated}` : post.date };
  const byline = lang === 'en' ? `${post.author}, ${date.text}. ${post.readTime}.` : lang === 'am' ? `${t('Beyliana Team', lang)}፣ ${date.text} ${post.readTime}` : `${t('Beyliana Team', lang)}，${date.text}。${post.readTime}。`;

  return (
    <div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, inLanguage: htmlLang[lang], datePublished: date.iso, dateModified: lang === 'en' && post.updated ? day(post.updated) : date.iso, author: { '@id': `${site.url}/#organization` }, publisher: { '@id': `${site.url}/#organization` }, image: `${site.url}/images/share-card.png`, mainEntityOfPage: `${site.url}${here}` }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t('All guides', lang), item: `${site.url}${to('/blog', lang)}` }, { '@type': 'ListItem', position: 2, name: post.title, item: `${site.url}${here}` }] }} />
      <PageHero 
        title={post.title}
        subtitle={post.excerpt}
      />

      <article className="pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="mb-10 border-b border-gray-200 pb-5 text-[#5f5f64]">{byline}</p>

          {post.pdf && <p className="mb-10 print:hidden"><a href={`/downloads/beyliana-import-guide-${pdfLanguage[lang]}.pdf`} className={buttonLight}>{t('Free PDF: download this guide', lang)}</a></p>}

          {post.sections?.map((section, i) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#1d1d1f] mb-4">{section.heading}</h2>
              {section.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={section.image.src} alt={section.image.alt} width={800} height={450} loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'auto' : 'high'} className="mb-5 aspect-video w-full rounded-2xl object-cover" />
              )}
              {section.paragraphs?.map((text) => (
                <p key={text} className="text-[19px] leading-relaxed text-[#424245] mb-4">{text}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-[19px] leading-relaxed text-[#424245]">
                  {section.bullets.map((text) => <li key={text}>{text}</li>)}
                </ul>
              )}
              {section.table && (
                <div tabIndex={0} role="region" aria-label={section.heading} className="mt-5 overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full text-left text-base sm:text-[17px]">
                    <thead className="bg-[#f5f5f7] text-sm text-[#1d1d1f] sm:text-base"><tr>{section.table.head.map((cell) => <th key={cell} className="px-2.5 py-3 font-semibold first:pl-4 sm:px-4">{cell}</th>)}</tr></thead>
                    <tbody className="divide-y divide-gray-200">
                      {section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, n) => <td key={n} className={`px-2.5 py-3.5 first:pl-4 sm:px-4 ${n ? 'font-semibold text-[#1d1d1f]' : 'text-[#424245]'}`}>{cell}</td>)}</tr>)}
                    </tbody>
                  </table>
                </div>
              )}
              {section.links && <p className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-7">{section.links.map((link) => <Link key={link.href} href={to(link.href, lang)} className={textLink}>{link.text} ›</Link>)}</p>}
            </section>
          ))}
          {post.sources && (
            <div className="mt-8 text-sm">
              <h2 className="font-semibold text-[#1d1d1f] mb-2">{t('Sources', lang)}</h2>
              <ul className="space-y-1">
                {post.sources.map((source) => (
                  <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[#0B4AB3] underline">{source.label}</a></li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-semibold text-[#1d1d1f] mb-4">{t('Have a question about this?', lang)}</h3>
            <p className="text-[#424245] mb-6">
              {t('Ask our team in Yiwu or Addis Ababa.', lang)}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappLink(`${t('Hi Beyliana, I read this guide and would like to know more:', lang)} ${post.title}`)} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 bg-[#25D366] text-[#052e16] px-6 py-3 rounded-lg font-semibold hover:bg-[#1EBE5A] transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z"/>
                </svg>
                {t('Ask on WhatsApp', lang)}
              </a>
              <Link 
                href={to('/blog', lang)} 
                className="flex items-center justify-center gap-2 bg-gray-100 text-[#424245] px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all"
              >
                {t('All guides', lang)}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}