import PageHero from '@/components/PageHero';
import Link from 'next/link';
import BlogGrid from '@/components/BlogGrid';
import { posts } from '@/lib/posts';
import { whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Beyliana Blog | Ethiopia-China Import Insights & Logistics News',
  description: 'Expert insights on importing from China to Ethiopia. EV imports, customs updates, Djibouti logistics, Yiwu sourcing tips, and Ethiopian trade regulations.',
};


export default function BlogPage() {
  const featuredPost = posts.find(post => post.featured);
  const regularPosts = posts.filter(post => !post.featured);

  return (
    <div>
      <PageHero 
        title="Beyliana Insights"
        subtitle="Expert analysis on Ethiopia-China trade, logistics updates, customs reforms, and sourcing strategies from our 12-year team on the ground."
        breadcrumb="Blog"
      />

      {/* FEATURED ARTICLE */}
      {featuredPost && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="text-sm font-bold text-[#F05A28] uppercase tracking-wider">Featured Article</span>
            </div>
            <Link href={`/blog/${featuredPost.slug}`} className="group block">
              <div className="grid lg:grid-cols-2 gap-8 bg-gradient-to-br from-[#002060] to-[#003080] rounded-3xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-center p-12 lg:p-20 bg-white/5">
                  <span className="text-9xl">{featuredPost.icon}</span>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center text-white">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 w-fit ${featuredPost.categoryColor}`}>
                    {featuredPost.category}
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold mb-4 group-hover:text-[#F05A28] transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                    <span className="font-semibold text-white">{featuredPost.author}</span>
                    <span>•</span>
                    <span>{featuredPost.date}</span>
                    <span>•</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[#F05A28] font-bold group-hover:gap-3 transition-all">
                    Read Full Article
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <BlogGrid posts={regularPosts} />

      {/* WHATSAPP CHANNEL CTA (Replaces Newsletter Form for Server Component Safety) */}
      <section className="py-20 bg-gradient-to-br from-[#002060] to-[#003080] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-5xl mb-4 block">💬</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Import Updates on WhatsApp</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ask us to add you to our update list for news on customs changes, freight and sourcing.
          </p>
          <a
            href={whatsappLink("Hi Beyliana, please add me to your import updates list.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#128C7E] transition-all shadow-lg"
          >
            Ask to Join
          </a>
          <p className="text-xs text-gray-400 mt-4">You can ask us to remove you at any time.</p>
        </div>
      </section>
    </div>
  );
}