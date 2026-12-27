import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { posts } from '@/lib/posts';
import JsonLd from '@/components/JsonLd';
import { site, whatsappLink } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return post ? { title: post.title.length > 48 ? post.title : `${post.title} | Beyliana`, description: post.excerpt, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: 'article', title: post.title, description: post.excerpt, url: `/blog/${slug}`, images: ['/images/share-card.png'] } } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, datePublished: new Date(`${post.date} 12:00 UTC`).toISOString().slice(0, 10), author: { '@id': `${site.url}/#organization` }, publisher: { '@id': `${site.url}/#organization` }, image: `${site.url}/images/share-card.png`, mainEntityOfPage: `${site.url}/blog/${slug}` }} />
      <PageHero 
        title={post.title}
        subtitle={`By ${post.author} • ${post.date} • ${post.readTime}`}
        breadcrumb="Blog"
      />

      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-8 ${post.categoryColor}`}>
            {post.category}
          </span>

          {post.html && (
            <div dangerouslySetInnerHTML={{ __html: post.html }} />
          )}
          {post.sections?.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#002060] mb-4">{section.heading}</h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className="text-lg text-gray-700 leading-relaxed mb-4">{text}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-700 leading-relaxed">
                  {section.bullets.map((text) => <li key={text}>{text}</li>)}
                </ul>
              )}
            </section>
          ))}
          {post.sources && (
            <div className="mt-8 text-sm">
              <h2 className="font-bold text-[#002060] mb-2">Sources</h2>
              <ul className="space-y-1">
                {post.sources.map((source) => (
                  <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">{source.label}</a></li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-[#002060] mb-4">Have a question about this?</h3>
            <p className="text-gray-600 mb-6">
              Share this article with your network or reach out to our team directly for a personalized sourcing consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappLink(`Hi Beyliana, I read your article "${post.title}" and would like to know more.`)} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 bg-[#25D366] text-[#052e16] px-6 py-3 rounded-lg font-bold hover:bg-[#1EBE5A] transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z"/>
                </svg>
                Discuss on WhatsApp
              </a>
              <Link 
                href="/blog" 
                className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-all"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}