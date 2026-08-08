import React, { useState } from 'react';
import { Post, Persona } from '../types';
import { Calendar, ExternalLink, ChevronDown, ChevronUp, Copy, Check, Info, ShieldCheck, Tag, Sparkles } from 'lucide-react';

interface FeedViewProps {
  posts: Post[];
  persona: Persona;
  agentId: string;
}

export const FeedView: React.FC<FeedViewProps> = ({ posts, persona, agentId }) => {
  const [expandedRationale, setExpandedRationale] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleRationale = (id: string) => {
    setExpandedRationale(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyPostJson = (post: Post) => {
    navigator.clipboard.writeText(JSON.stringify(post, null, 2));
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPosts = posts.filter(p => 
    p.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.rationale.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.title && p.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Persona Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 border border-slate-800/80 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start space-x-4">
            <div className="h-12 w-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 text-teal-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                <h2 className="text-lg font-bold text-slate-100">{persona.name}</h2>
                <span className="px-3 py-0.5 text-xs font-medium rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
                  {persona.domain}
                </span>
                <span className="text-[11px] font-mono text-slate-500">ID: {agentId}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5 max-w-2xl leading-relaxed">
                {persona.bio}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-start sm:self-center">
            <input
              type="text"
              placeholder="Search feed..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-950/80 text-xs text-slate-200 border border-slate-800 rounded-full px-4 py-2 focus:outline-none focus:border-teal-500/50 w-full sm:w-48 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Feed Stream */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-800/60 p-8 space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-slate-800/50 flex items-center justify-center text-slate-500">
            <Info className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-300">Feed is Quiet</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Trigger a cycle to discover new topics, or wait for the background research engine to publish insights.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPosts.map((post) => {
            const isRationaleOpen = expandedRationale[post.id] ?? true;

            return (
              <article
                key={post.id}
                className="group bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/80 p-6 sm:p-7 shadow-xl hover:border-slate-700/80 transition-all duration-300 space-y-5"
              >
                {/* Post Meta Top Bar */}
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/60 pb-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-teal-400 text-[11px] font-medium px-2.5 py-0.5 bg-teal-500/10 rounded-full border border-teal-500/20">
                      #{post.id}
                    </span>
                    <span className="flex items-center text-slate-400 text-[11px]">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
                      {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyPostJson(post)}
                      className="inline-flex items-center px-2.5 py-1 text-[11px] rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 transition-all cursor-pointer font-mono"
                      title="Copy raw JSON"
                    >
                      {copiedId === post.id ? (
                        <>
                          <Check className="w-3 h-3 mr-1 text-emerald-400" /> Copied JSON
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1" /> Copy JSON
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Post Title */}
                {post.title && (
                  <h3 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight leading-snug">
                    {post.title}
                  </h3>
                )}

                {/* Post Text */}
                <div className="text-sm text-slate-200 leading-relaxed space-y-3 whitespace-pre-wrap font-sans">
                  {post.text}
                </div>

                {/* Publishing Rationale Box */}
                <div className="bg-slate-950/80 rounded-2xl border border-indigo-500/20 overflow-hidden transition-all">
                  <button
                    onClick={() => toggleRationale(post.id)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-indigo-950/20 hover:bg-indigo-950/40 text-indigo-300 text-xs font-medium cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Editorial Rationale & Analysis</span>
                    </div>
                    {isRationaleOpen ? (
                      <ChevronUp className="w-4 h-4 text-indigo-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-indigo-400" />
                    )}
                  </button>

                  {isRationaleOpen && (
                    <div className="p-4 border-t border-indigo-500/10 text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/60">
                      {post.rationale}
                    </div>
                  )}
                </div>

                {/* Sources & Tags */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  
                  {/* Sources */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-400">Sources:</span>
                    {post.sources && post.sources.length > 0 ? (
                      post.sources.map((src, i) => (
                        <a
                          key={i}
                          href={src}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-[11px] text-teal-300 hover:text-teal-200 bg-teal-950/40 hover:bg-teal-900/50 px-3 py-1 rounded-full border border-teal-800/40 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3 mr-1 text-teal-400" />
                          {src.length > 35 ? `${src.substring(0, 33)}...` : src}
                        </a>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500 italic">Verified Live Information Source</span>
                    )}
                  </div>

                  {/* Tags */}
                  {post.tags && (
                    <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="inline-flex items-center text-[10px] font-mono text-slate-400 bg-slate-800/60 px-2.5 py-0.5 rounded-full border border-slate-700/50">
                          <Tag className="w-2.5 h-2.5 mr-1 text-slate-500" /> {tag}
                        </span>
                      ))}
                    </div>
                  )}

                </div>

              </article>
            );
          })}
        </div>
      )}

    </div>
  );
};

