/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, Calendar, Clock, User, ArrowRight, ShieldCheck, Heart, FileText, CheckCircle } from "lucide-react";
import { BlogPost } from "../types";
import { BLOG_POSTS } from "../data";

export default function BlogSection() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");

  const categories = ["All", "Visa Guidance", "Campus Life", "Academic Guidelines"];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    return activeCategoryFilter === "All" || post.category === activeCategoryFilter;
  });

  const activePost = BLOG_POSTS.find((p) => p.id === selectedPostId);

  // Visa documentation requirements quick list sidebar
  const visaDocs = [
    { title: "JW202 / JW101 Form", status: "Provided by University", desc: "Official MoE Study Visa registration sheet. Crucial for embassy clearance." },
    { title: "Embassy Admission Notification", status: "Required Original", desc: "The official letter from your Chinese sponsor." },
    { title: "Foreigner Physical Examination", status: "Within last 6m", desc: "Reports on chest X-Ray, HIV, ECG, and blood groupings stamp." },
    { title: "Non-Criminal Record Cert", status: "Required", desc: "Certified police verification of zero criminal charges." }
  ];

  return (
    <div className="bg-stone-50 py-16" id="blog-guidance-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
        
        {/* Blog header section */}
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fadeIn">
          <span className="text-xs uppercase tracking-widest text-[#6B0D23] font-bold bg-[#6B0D23]/5 px-3.5 py-1.5 rounded-full border border-[#6B0D23]/15">
            Student Guides & Visas
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold mt-4 tracking-tight">
            Visa Guidance & Lifestyle Blogs
          </h2>
          <p className="text-stone-500 text-sm mt-3 leading-relaxed">
            Stay educated regarding local visa conversions, JW202 clearance protocols, bank guarantees, and living indices within major university provinces.
          </p>
        </div>

        {/* Categories selector block */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" id="blog-category-selectors">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`cat-btn-${cat.toLowerCase().replace(" ", "-")}`}
              onClick={() => {
                setActiveCategoryFilter(cat);
                setSelectedPostId(null); // Return to list view
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                activeCategoryFilter === cat && !selectedPostId
                  ? "bg-[#6B0D23] text-white border-b-2 border-[#E5C158] shadow-xs"
                  : "bg-white text-stone-600 hover:text-stone-950 border border-stone-200/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10" id="blog-layout-grid">
          
          {/* Main Content Area: List View or Detail View */}
          <div className="lg:col-span-8 space-y-8" id="blog-main-column">
            {selectedPostId && activePost ? (
              
              /* ============= DETAIL BLOG ARTICLE VIEW ============= */
              <div className="bg-white p-6 sm:p-10 rounded-3xl border border-stone-200/50 shadow-xs space-y-6 animate-fadeIn" id="blog-article-detail">
                <button
                  id="back-to-blogs-btn"
                  onClick={() => setSelectedPostId(null)}
                  className="text-xs font-bold text-[#6B0D23] hover:text-[#4A0514] flex items-center gap-1.5 mb-2 group cursor-pointer"
                >
                  ← Back to Article List
                </button>

                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-[#6B0D23]/5 text-[#6B0D23] px-3 py-1 rounded-full">
                    {activePost.category}
                  </span>
                  <span className="text-xs text-stone-400 font-mono">Published: {activePost.date}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#6B0D23] leading-snug">
                  {activePost.title}
                </h1>

                {/* Author row */}
                <div className="flex items-center gap-3 border-t border-b border-stone-100 py-4" id="article-author-row">
                  <img
                    src={activePost.author.avatarUrl}
                    alt={activePost.author.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#E5C158]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block text-sm font-bold text-stone-900 leading-snug">{activePost.author.name}</span>
                    <span className="text-xs text-stone-400 font-medium">{activePost.author.role}</span>
                  </div>
                </div>

                {/* Body markdown-like render with beautiful spacing */}
                <div className="text-stone-700 text-sm leading-relaxed space-y-4 font-normal" id="article-body-text">
                  {activePost.content.split("\n\n").map((paragraph, index) => {
                    if (paragraph.startsWith("###")) {
                      return (
                        <h4 key={index} className="text-lg font-serif font-bold text-stone-900 pt-3">
                          {paragraph.replace("###", "")}
                        </h4>
                      );
                    } else if (paragraph.startsWith("-")) {
                      return (
                        <ul key={index} className="list-disc pl-5 my-2 space-y-1">
                          {paragraph.split("\n").map((li, i) => (
                            <li key={i}>{li.replace("-", "").trim()}</li>
                          ))}
                        </ul>
                      );
                    } else if (paragraph.startsWith("1.")) {
                      return (
                        <ol key={index} className="list-decimal pl-5 my-2 space-y-1">
                          {paragraph.split("\n").map((li, i) => (
                            <li key={i}>{li.substring(2).trim()}</li>
                          ))}
                        </ol>
                      );
                    }
                    return <p key={index}>{paragraph}</p>;
                  })}
                </div>

                {/* Return button */}
                <div className="pt-6 border-t border-stone-100 flex justify-end">
                  <button
                    id="back-to-list-footer-btn"
                    onClick={() => setSelectedPostId(null)}
                    className="bg-stone-950 text-stone-100 hover:bg-stone-900 rounded-xl px-5 py-2.5 text-[10px] uppercase tracking-wider font-extrabold cursor-pointer transition-all"
                  >
                    Back to Articles
                  </button>
                </div>

              </div>
            ) : (
              
              /* ============= LIST BLOGS ARTICLES VIEW ============= */
              <div className="space-y-6" id="blog-articles-list">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    id={`blog-card-${post.id}`}
                    className="bg-white border border-stone-200/60 p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-md transition-all duration-300 group"
                  >
                    {/* Tiny info card block */}
                    <div className="md:w-3/4 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] font-extrabold tracking-widest bg-[#6B0D23]/5 text-[#6B0D23] px-2.5 py-1 rounded-full uppercase border border-[#6B0D23]/10">
                            {post.category}
                          </span>
                          <span className="text-xs text-stone-400 font-mono flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {post.readTime}
                          </span>
                        </div>

                        <h3
                          id={`blog-title-${post.id}`}
                          onClick={() => setSelectedPostId(post.id)}
                          className="text-lg sm:text-xl font-serif font-extrabold text-stone-900 group-hover:text-[#6B0D23] cursor-pointer transition-colors leading-snug"
                        >
                          {post.title}
                        </h3>

                        <p className="text-xs text-stone-500 leading-relaxed font-normal line-clamp-2">
                          {post.summary}
                        </p>
                      </div>

                      {/* Bio row info */}
                      <div className="flex justify-between items-center border-t border-stone-100 pt-4 mt-6">
                        <div className="flex items-center gap-2">
                          <img
                            src={post.author.avatarUrl}
                            alt={post.author.name}
                            className="w-7 h-7 rounded-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[11px] font-bold text-stone-700">{post.author.name}</span>
                        </div>
                        
                        <button
                          id={`blog-read-${post.id}`}
                          onClick={() => setSelectedPostId(post.id)}
                          className="text-xs font-bold text-[#6B0D23] group-hover:translate-x-1 duration-300 transition-transform flex items-center gap-1 cursor-pointer"
                        >
                          Read Guide <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar Area: Critical Documentation checklist */}
          <div className="lg:col-span-4 space-y-6" id="blog-sidebar">
            <div className="bg-[#6B0D23] text-white p-6 rounded-3xl border border-[#4A0514]/40 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-[#E5C158]" />
                <h4 className="text-base font-serif font-extrabold tracking-wide text-white">Admissions Checklist</h4>
              </div>
              
              <p className="text-xs text-stone-200 mt-2 leading-relaxed font-normal">
                If applying for Clinical Medicine, Engineering, or Ph.D. positions, ensure you satisfy these requirements right away:
              </p>

              <div className="mt-4 space-y-4">
                {visaDocs.map((doc, i) => (
                  <div key={i} className="border-b border-white/10 pb-3 last:border-0 last:pb-0 text-xs text-white">
                    <div className="flex justify-between items-start">
                      <strong className="text-[#E5C158] font-bold">{doc.title}</strong>
                      <span className="text-[8px] bg-[#4A0514] text-stone-200 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">{doc.status}</span>
                    </div>
                    <p className="text-[11px] text-stone-200 mt-1 font-normal leading-snug">
                      {doc.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Counseling Support hotline widget */}
            <div className="bg-white border rounded-3xl p-6 shadow-sm border-stone-100">
              <h4 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Certified Agency Guarantee
              </h4>
              <p className="text-xs text-stone-500 mt-1 pb-3 border-b leading-relaxed">
                Abroad University Dekho handles coordination with the Embassy's Visa section directly to assure mistake-free submissions.
              </p>
              <div className="pt-3 text-[11px] text-stone-400">
                <span>Working hours: 10:00 AM - 7:00 PM CST</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
