/* The guides in one language. Texts are translated; tags, sources and pictures come from the English guide. */
import type { Lang } from '@/lib/i18n/routes';
import { posts, type Post } from '@/lib/posts';
import { postsAm } from '@/lib/postsAm';
import { postsZh } from '@/lib/postsZh';
import { tariffText } from '@/lib/tariffArticle';

export const translationDate = { am: { iso: '2026-12-28', text: 'ታኅሣሥ 19 ቀን 2019 ዓ.ም.' }, zh: { iso: '2026-12-28', text: '2026 年 12 月 28 日' } };

export function guides(lang: Lang): Post[] {
  if (lang === 'en') return posts;
  return posts.map((post) => {
    if (post.ownPage) return { ...post, title: tariffText[lang].title, excerpt: tariffText[lang].meta };
    const local = (lang === 'am' ? postsAm : postsZh).find((item) => item.slug === post.slug);
    // The build stops when a guide is missing or shorter than the English one.
    if (!local || local.sections.length !== post.sections?.length) throw new Error(`Guide incomplete in ${lang}: ${post.slug}`);
    const sections = local.sections.map((section, i) => {
      const english = post.sections![i];
      if (section.paragraphs?.length !== english.paragraphs?.length || section.bullets?.length !== english.bullets?.length || section.table?.rows.length !== english.table?.rows.length || section.links?.length !== english.links?.length) throw new Error(`Guide section differs in ${lang}: ${post.slug} / ${english.heading}`);
      return { ...section, image: english.image && { src: english.image.src, alt: section.heading } };
    });
    return { ...post, ...local, sections };
  });
}
