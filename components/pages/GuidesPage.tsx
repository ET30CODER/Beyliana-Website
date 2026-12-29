import Link from 'next/link';
import PageHero from '@/components/PageHero';
import StartHere from '@/components/StartHere';
import { guides } from '@/lib/guides';
import { t, pageMeta } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';
import { h2 } from '@/lib/ui';

const title = 'Import Guides: Buying From China for Ethiopia | Beyliana';
const description = 'Simple guides on importing from China to Ethiopia: finding suppliers, bank payment, import tax, permits, Yiwu market, 1688 and electric cars.';
export const guidesPageMeta = (lang: Lang) => pageMeta('/blog', lang, t(title, lang), t(description, lang));

const start = 'how-to-import-from-china-to-ethiopia';
const topics = [
  { title: 'Buying in China', tags: ['Sourcing'] },
  { title: 'Tax, papers and payment', tags: ['Customs', 'Finance', 'Logistics'] },
];

export default function GuidesPage({ lang }: { lang: Lang }) {
  const posts = guides(lang);
  const first = posts.find((post) => post.slug === start)!;
  const rest = posts.filter((post) => post.slug !== start);
  const known = topics.flatMap((topic) => topic.tags);
  const groups = [...topics.map((topic) => ({ title: topic.title, items: rest.filter((post) => topic.tags.includes(post.tag)) })), { title: 'More', items: rest.filter((post) => !known.includes(post.tag)) }].filter((group) => group.items.length);
  return (
    <>
      <PageHero title={t('Learn how to import.', lang)} subtitle={t('Short, simple guides. Start with the first one.', lang)} />
      <div className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
        <Link href={to(`/blog/${first.slug}`, lang)} className="block rounded-3xl bg-[#f5f5f7] p-8 hover:bg-[#ececef] md:p-12">
          <p className="font-medium text-[#C93C0A]">{t('Start here', lang)}</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl">{first.title}</h2>
          <p className="mt-3 max-w-2xl text-lg text-[#424245]">{first.excerpt}</p>
        </Link>
        <div className="mt-6"><StartHere lang={lang} short /></div>
        {groups.map((group) => (
          <section key={group.title} className="mt-16">
            <h2 className={h2}>{t(group.title, lang)}</h2>
            <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
              {group.items.map((post) => (
                <li key={post.slug}><Link href={to(`/blog/${post.slug}`, lang)} className="group flex items-center gap-6 py-6"><span className="flex-1"><span className="block text-xl font-semibold text-[#1d1d1f] group-hover:underline">{post.title}</span><span className="mt-1.5 block text-[17px] leading-relaxed text-[#424245]">{post.excerpt}</span></span><span aria-hidden="true" className="text-2xl text-[#5f5f64]">›</span></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
