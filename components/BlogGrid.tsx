'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Post } from '@/lib/posts';

export default function BlogGrid({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState<string>('All');
  const tags = ['All', ...new Set(posts.map((post) => post.tag))];
  const visible = active === 'All' ? posts : posts.filter((post) => post.tag === active);

  return (
    <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#002060]">Latest Insights</h2>
              <p className="text-gray-600 mt-2">Stay ahead of Ethiopia's import landscape</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active === tag}
                  onClick={() => setActive(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    active === tag ? 'bg-[#002060] text-white' : 'bg-white text-gray-600 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((post) => (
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
  );
}
