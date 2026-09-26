import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'Beyliana Blog | Ethiopia-China Import Insights & Logistics News',
  description: 'Expert insights on importing from China to Ethiopia. EV imports, customs updates, Djibouti logistics, Yiwu sourcing tips, and Ethiopian trade regulations.',
};

const blogPosts = [
  {
    slug: 'ethiopia-ev-import-boom-2026',
    category: 'Electric Vehicles',
    categoryColor: 'bg-green-100 text-green-800',
    title: 'The EV Revolution: Why Ethiopian Importers Are Flocking to BYD, Leopard & Zeekr',
    excerpt: 'Ethiopia\'s ban on gasoline vehicle imports has triggered an unprecedented surge in Chinese EV imports. We analyze the market trends, duty exemptions, and why brands like BYD Atto 3 and Leopard 5 are dominating Addis Ababa\'s roads in 2026.',
    author: 'Beyliana Trade Desk',
    date: 'September 20, 2026',
    readTime: '8 min read',
    featured: true,
    icon: '⚡',
  },
  {
    slug: 'djibouti-corridor-shipping-guide',
    category: 'Logistics',
    categoryColor: 'bg-blue-100 text-blue-800',
    title: 'Djibouti to Addis: The Complete 2026 Shipping Corridor Guide for Ethiopian Importers',
    excerpt: 'From port congestion to transit bonds, the Djibouti-Ethiopia corridor is the lifeline of Ethiopian trade. Learn the latest updates on port efficiency, new rail freight options, and how to avoid costly delays at Modjo Dry Port.',
    author: 'Beyliana Logistics Team',
    date: 'September 15, 2026',
    readTime: '10 min read',
    featured: false,
    icon: '🚢',
  },
  {
    slug: 'ethiopian-customs-duty-reforms-2026',
    category: 'Customs & Tax',
    categoryColor: 'bg-amber-100 text-amber-800',
    title: 'Ethiopian Customs Commission 2026: New Duty Rates, Surtax Changes & What Importers Must Know',
    excerpt: 'The Ethiopian Customs Commission has rolled out significant tariff adjustments this year. We break down the new duty brackets for construction materials, textiles, and electronics—and how they impact your landed costs.',
    author: 'Beyliana Customs Experts',
    date: 'September 10, 2026',
    readTime: '12 min read',
    featured: false,
    icon: '📋',
  },
  {
    slug: 'yiwu-market-sourcing-guide-ethiopian-traders',
    category: 'Sourcing',
    categoryColor: 'bg-purple-100 text-purple-800',
    title: 'Inside Yiwu: The Ultimate Sourcing Guide for Ethiopian Traders (From a 12-Year Resident)',
    excerpt: 'Yiwu International Trade City is the world\'s largest small commodities market. Our Yiwu-based team shares insider tips on finding reliable suppliers, negotiating in Mandarin, avoiding scams, and consolidating shipments for Ethiopian buyers.',
    author: 'Beyliana Yiwu Office',
    date: 'September 5, 2026',
    readTime: '15 min read',
    featured: false,
    icon: '🏭',
  },
  {
    slug: 'apartment-developers-import-finishing-materials',
    category: 'Construction',
    categoryColor: 'bg-orange-100 text-orange-800',
    title: 'How Ethiopian Apartment Developers Are Cutting Costs by Importing Finishing Materials from China',
    excerpt: 'With Addis Ababa\'s real estate boom, developers are bypassing local suppliers and importing ceramics, bathroom fixtures, doors, and steel directly from China. We show you how a 40ft container can save you up to 40% on finishing costs.',
    author: 'Beyliana Trade Desk',
    date: 'August 28, 2026',
    readTime: '9 min read',
    featured: false,
    icon: '',
  },
  {
    slug: 'forex-lc-challenges-ethiopian-importers',
    category: 'Finance',
    categoryColor: 'bg-red-100 text-red-800',
    title: 'Navigating Ethiopia\'s Forex Crisis: LCs, Priority Sectors & Smart Strategies for Importers',
    excerpt: 'Foreign currency shortages remain Ethiopia\'s biggest import challenge. We explain the latest National Bank directives, priority sector allocations, and practical workarounds that experienced importers are using to keep their supply chains moving.',
    author: 'Beyliana Finance Team',
    date: 'August 20, 2026',
    readTime: '11 min read',
    featured: false,
    icon: '💱',
  },
];

export default function BlogPage() {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <main>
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

      {/* ALL ARTICLES GRID */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#002060]">Latest Insights</h2>
              <p className="text-gray-600 mt-2">Stay ahead of Ethiopia's import landscape</p>
            </div>
            <div className="hidden sm:flex gap-2">
              {['All', 'Logistics', 'Customs', 'EVs', 'Sourcing'].map((tag, i) => (
                <button 
                  key={tag} 
                  type="button"
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    i === 0 ? 'bg-[#002060] text-white' : 'bg-white text-gray-600 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#002060]/5 to-[#F05A28]/5 group-hover:from-[#002060]/10 group-hover:to-[#F05A28]/10 transition-all"></div>
                  <span className="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">{post.icon}</span>
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${post.categoryColor}`}>
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#002060] mb-3 group-hover:text-[#F05A28] transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                      <p className="font-semibold text-gray-700">{post.author}</p>
                      <p>{post.date} • {post.readTime}</p>
                    </div>
                    <span className="text-[#F05A28] font-bold text-sm group-hover:translate-x-1 transition-transform">
                      Read →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP CHANNEL CTA (Replaces Newsletter Form for Server Component Safety) */}
      <section className="py-20 bg-gradient-to-br from-[#002060] to-[#003080] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-5xl mb-4 block">💬</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Importers WhatsApp Channel</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join 2,000+ Ethiopian importers who receive daily updates on customs changes, freight rates, and sourcing opportunities.
          </p>
          <a
            href="https://wa.me/8615258994802?text=Hi Beyliana, please add me to your Importers WhatsApp Channel!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#128C7E] transition-all shadow-lg"
          >
            Join WhatsApp Channel
          </a>
          <p className="text-xs text-gray-400 mt-4">No spam. Unsubscribe anytime. We respect your inbox.</p>
        </div>
      </section>
    </main>
  );
}