/* The guides in one language. The Amharic texts replace the English ones; tags and sources stay the same. */
import type { Lang } from '@/lib/i18n/routes';
import { posts, type Post } from '@/lib/posts';
import { postsAm } from '@/lib/postsAm';
import { tariffText } from '@/lib/tariffArticle';

export const amharicDate = { iso: '2026-12-28', text: 'ታኅሣሥ 19 ቀን 2019 ዓ.ም.' };

export function guides(lang: Lang): Post[] {
  if (lang !== 'am') return posts;
  return posts.flatMap((post) => {
    if (post.ownPage) return [{ ...post, title: tariffText.am.title, excerpt: tariffText.am.meta }];
    const local = postsAm.find((item) => item.slug === post.slug);
    return local ? [{ ...post, ...local, html: undefined }] : [];
  });
}
