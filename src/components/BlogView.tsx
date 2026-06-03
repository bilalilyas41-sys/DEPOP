/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS, REFERENCES } from '../data';
import { 
  BookOpen, 
  Search, 
  Calendar, 
  Clock, 
  ArrowUpRight, 
  BookMarked,
  Quote,
  ChevronRight
} from 'lucide-react';

interface BlogViewProps {}

export default function BlogView({}: BlogViewProps) {
  const [selectedWeek, setSelectedWeek] = useState<string>('All');
  const [blogSearchQuery, setBlogSearchQuery] = useState<string>('');

  // Filtering posts based on selection and search keywords
  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesWeek = selectedWeek === 'All' ? true : post.week === selectedWeek;
    const matchesQuery = blogSearchQuery === '' ? true : 
      post.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
      post.subtitle.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
      post.content.some(paragraph => paragraph.toLowerCase().includes(blogSearchQuery.toLowerCase()));
    
    return matchesWeek && matchesQuery;
  });

  // Calculate total reading stats
  const totalWordsEstimate = BLOG_POSTS.reduce((sum, p) => sum + p.content.reduce((s, pg) => s + pg.split(' ').length, 0), 0);

  // Helper text highlighter for searched queries
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => 
      regex.test(part) 
        ? <mark key={i} className="bg-amber-100 text-neutral-900 font-bold px-0.5 rounded">{part}</mark> 
        : part
    );
  };

  return (
    <div className="space-y-8" id="blog-view-root">
      {/* Blog Top Header Display */}
      <div className="relative overflow-hidden rounded-3xl bg-neutral-950 text-white p-8 md:p-12 border border-neutral-800" id="blog-hero">
        <div className="absolute inset-0 bg-neutral-900 bg-[linear-gradient(to_right,#31313a_1px,transparent_1px),linear-gradient(to_bottom,#31313a_1px,transparent_1px)] bg-[size:24px_24px] opacity-10" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-block px-2.5 py-0.5 rounded bg-orange-600 text-white font-mono text-[9px] font-black uppercase tracking-widest">
            RAVENSBOURNE ACADEMIC INDIVIDUAL PORTFOLIO
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">
            REFLECTIVE CAMPAIGN JOURNAL
          </h1>
          <p className="text-sm text-neutral-400 font-sans leading-relaxed max-w-2xl">
            A comprehensive 2,000-word scholarly critique analyzing web design principles, visual coding, W3C accessibility guidelines, and search engine optimization. Styled in editorial serif structures.
          </p>

          <div className="flex flex-wrap gap-4 pt-2 text-xs text-neutral-300 font-mono">
            <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 py-1.5 px-3 rounded-lg">
              <BookOpen size={14} className="text-[#E20020]" />
              <span>~{totalWordsEstimate} Academic Words</span>
            </div>
            <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 py-1.5 px-3 rounded-lg">
              <Clock size={14} className="text-orange-500" />
              <span>~40 Mins Total Read</span>
            </div>
            <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 py-1.5 px-3 rounded-lg">
              <BookMarked size={14} className="text-sky-400" />
              <span>Ravensbourne Harvard Referencing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main layout: Timeline side nav + Post details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="blog-layout-grid">
        
        {/* Sidebar Week Selector */}
        <div className="lg:col-span-3 space-y-4 block lg:sticky lg:top-8 h-fit" id="blog-timeline-nav">
          <div className="bg-white rounded-2xl p-4 border border-neutral-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-neutral-800 text-xs uppercase tracking-wider">TIMELINE SELECTOR</h3>
              {selectedWeek !== 'All' && (
                <button 
                  onClick={() => setSelectedWeek('All')}
                  className="text-[9px] text-[#E20020] font-black uppercase"
                >
                  [View All]
                </button>
              )}
            </div>

            {/* Keyword search inside journal */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2 text-neutral-400" size={13} />
              <input 
                type="text" 
                placeholder="Search journal keywords..."
                value={blogSearchQuery}
                onChange={(e) => setBlogSearchQuery(e.target.value)}
                className="w-full pl-7 pr-3 py-1.5 text-[11px] rounded-lg border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-[#E20020] bg-neutral-50"
              />
            </div>

            <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 max-w-full lg:max-h-[300px] lg:overflow-y-auto scrollbar-none" id="timeline-scroll-column">
              <button
                onClick={() => setSelectedWeek('All')}
                className={`w-full text-left p-2 rounded-lg text-xs font-bold transition-all shrink-0 flex justify-between items-center ${selectedWeek === 'All' ? 'bg-[#E20020] text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
              >
                <span>Full Portfolio View</span>
                <ChevronRight size={12} className="opacity-60" />
              </button>
              {BLOG_POSTS.map((post) => (
                <button
                  key={post.week}
                  onClick={() => setSelectedWeek(post.week)}
                  className={`w-full text-left p-2 rounded-lg text-xs font-bold transition-all shrink-0 flex justify-between items-center ${selectedWeek === post.week ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
                >
                  <span className="truncate">{post.week}: {post.title.slice(0, 16)}...</span>
                  <ChevronRight size={12} className="opacity-60" />
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:block bg-[#FBF6F1] rounded-2xl p-4 border border-orange-200">
            <Quote size={20} className="text-[#E20020] opacity-30 mb-1" />
            <p className="text-[10px] text-neutral-600 leading-relaxed italic">
              "Valid markup isn't just a requirement; it is the fundamental bridge that allows human-crafted coding languages to act as indexes for searchable search bots." (Duckett, 2014)
            </p>
          </div>
        </div>

        {/* Readings Pane */}
        <div className="lg:col-span-9 space-y-8" id="blog-readings-pane">
          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-neutral-100">
              <Search className="text-neutral-300 mx-auto mb-2" size={32} />
              <h3 className="font-bold text-neutral-850">No matching reflectives</h3>
              <p className="text-xs text-neutral-500">Try clearing your criteria or typing a simpler keyword query.</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <motion.article 
                layout
                key={post.week} 
                className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-100 shadow-sm space-y-6"
                id={`article-week-${post.week}`}
              >
                {/* Meta details banner */}
                <div className="flex flex-wrap justify-between items-center border-b pb-3 border-neutral-100 gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-neutral-900 text-white text-[9px] font-black uppercase font-mono">
                      {post.week}
                    </span>
                    <span className="text-[10px] text-[#E20020] font-black uppercase tracking-wider font-mono">
                      DIM22104 Unit Module Task
                    </span>
                  </div>
                  <div className="flex gap-4 text-[10px] text-neutral-400 font-mono">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readingTime} read</span>
                  </div>
                </div>

                {/* Typography styling optimized using Display fonts block */}
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-neutral-900 tracking-tight leading-tight uppercase font-sans">
                    {highlightText(post.title, blogSearchQuery)}
                  </h2>
                  <p className="text-xs text-neutral-500 font-mono uppercase italic tracking-wide">
                    {highlightText(post.subtitle, blogSearchQuery)}
                  </p>
                </div>

                {/* Paragraph segments */}
                <div className="space-y-4 text-xs md:text-sm text-neutral-700 leading-relaxed font-serif">
                  {post.content.map((paragraph, idx) => (
                    <p key={idx} className="indent-4 text-justify">
                      {highlightText(paragraph, blogSearchQuery)}
                    </p>
                  ))}
                </div>

                {/* Core lessons panel */}
                <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100 space-y-2">
                  <h4 className="text-xs font-mono font-bold text-neutral-800 uppercase tracking-widest">Key Unit Takeaway Outcomes:</h4>
                  <ul className="list-disc leading-relaxed pl-5 text-xs text-neutral-600 space-y-1">
                    {post.keyLearnings.map((learn, idx) => (
                      <li key={idx} className="font-sans">
                        {highlightText(learn, blogSearchQuery)}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))
          )}

          {/* Bibliography / Academic Reference Section */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-100 shadow-sm space-y-4" id="bibliography">
            <div className="border-b pb-3 border-neutral-100 flex items-center gap-2">
              <BookMarked size={18} className="text-[#E20020]" />
              <h3 className="font-bold text-neutral-900 text-sm md:text-base uppercase tracking-tight">BIBLIOGRAPHY & ACADEMIC REFERENCES</h3>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Mapped fully according to the standard Ravensbourne Harvard Referencing style parameters as described in the Unit DIM22104 assessment outline.
            </p>
            <div className="space-y-4 pt-2">
              {REFERENCES.map((ref, idx) => (
                <div key={idx} className="text-xs font-serif leading-relaxed pl-4 border-l-2 border-orange-500 py-0.5">
                  <strong className="font-sans text-[11px] block text-neutral-800 tracking-tight mb-0.5">{ref.citation}</strong>
                  <span className="text-neutral-600 block">{ref.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
