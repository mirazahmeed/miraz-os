import React, { useState } from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { BLOG_POSTS_DATA } from '../../data/portfolioData';
import type { BlogPost } from '../../types';
import { soundFx } from '../../utils/audio';

export const BlogWindow: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleReadPost = (post: BlogPost) => {
    soundFx.playFloppySeek();
    setSelectedPost(post);
  };

  return (
    <RetroWindow
      id="blog"
      menuItems={['File', 'Read', 'Font', 'Help']}
      statusText={`ARTICLES.WRI — ${BLOG_POSTS_DATA.length} document(s) available`}
    >
      <div className="flex flex-col gap-4 font-ui">
        {selectedPost ? (
          /* Reader View */
          <div className="flex flex-col gap-4 animate-in fade-in duration-100">
            <div className="flex items-center justify-between border-b border-[#808080] pb-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setSelectedPost(null);
                }}
                className="win-outset bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-mono text-xs px-3 py-1 active:win-inset flex items-center gap-1"
              >
                <span>←</span>
                <span>Back to All Articles</span>
              </button>
              <div className="font-mono text-xs text-neutral-500">
                {selectedPost.date} • {selectedPost.readTime}
              </div>
            </div>

            <div className="win-inset bg-amber-50/40 p-4 text-neutral-900">
              <div className="mb-4">
                <span className="px-2 py-0.5 win-outset bg-blue-100 text-blue-900 font-mono text-[10px] font-bold">
                  {selectedPost.category}
                </span>
                <h1 className="font-pixel text-lg sm:text-xl font-bold text-neutral-900 mt-2">
                  {selectedPost.title}
                </h1>
              </div>

              {/* Formatted Content */}
              <div className="prose prose-sm max-w-none text-neutral-800 space-y-3 leading-relaxed font-sans text-xs sm:text-sm">
                <div className="whitespace-pre-line font-ui">
                  {selectedPost.content.trim()}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-6 pt-3 border-t border-neutral-300">
                {selectedPost.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 win-outset bg-white text-neutral-800 font-mono text-[10px]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Articles List View */
          <div className="space-y-3">
            <div className="p-3 win-inset bg-neutral-900 text-white font-mono text-xs flex items-center justify-between">
              <div className="text-yellow-300 font-bold flex items-center gap-1.5">
                <span>📰</span>
                <span>ENGINEERING BLOG & ARCHITECTURAL PAPERS</span>
              </div>
              <span className="text-neutral-400 text-[11px]">WRITE.EXE v3.1</span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {BLOG_POSTS_DATA.map((post) => (
                <div
                  key={post.id}
                  className="win-outset bg-neutral-100 p-4 hover:bg-neutral-50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pixel-card"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-1.5 py-0.5 bg-blue-900 text-white font-mono text-[9px] font-bold">
                        {post.category}
                      </span>
                      <span className="text-neutral-500 font-mono text-[11px]">
                        {post.date} • {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-pixel text-sm font-bold text-blue-950 hover:text-blue-700 cursor-pointer">
                      {post.title}
                    </h3>

                    <p className="text-xs text-neutral-700 mt-1 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1 mt-2">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] font-mono text-neutral-500">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleReadPost(post)}
                    className="win-outset bg-blue-700 hover:bg-blue-800 text-white font-pixel text-xs py-2 px-4 active:win-inset shrink-0 font-bold"
                  >
                    READ ARTICLE →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </RetroWindow>
  );
};
