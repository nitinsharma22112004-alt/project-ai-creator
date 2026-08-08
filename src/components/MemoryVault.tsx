import React from 'react';
import { MemoryItem, Persona } from '../types';
import { Database, Lightbulb, GitBranch, ShieldCheck, Clock, Bookmark, Sparkles } from 'lucide-react';

interface MemoryVaultProps {
  memories: MemoryItem[];
  persona: Persona;
}

export const MemoryVault: React.FC<MemoryVaultProps> = ({ memories, persona }) => {
  const getMemoryIcon = (type: MemoryItem['type']) => {
    switch (type) {
      case 'key_insight':
        return <Lightbulb className="w-4 h-4 text-amber-400" />;
      case 'evolving_stance':
        return <GitBranch className="w-4 h-4 text-teal-400" />;
      case 'covered_topic':
        return <Bookmark className="w-4 h-4 text-emerald-400" />;
      case 'filtered_pattern':
        return <ShieldCheck className="w-4 h-4 text-rose-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Memory Vault Header */}
      <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-800/80 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 shrink-0">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              {persona.name}'s Memory & Knowledge Store
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Persistent takeaways, research trajectories, and conceptual memory remembered across publishing cycles
            </p>
          </div>
        </div>
      </div>

      {/* Memory List */}
      <div className="space-y-4">
        {memories.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-800/60 p-8 space-y-3">
            <Database className="w-10 h-10 mx-auto text-slate-600" />
            <p className="text-sm font-semibold text-slate-300">Memory Store Empty</p>
            <p className="text-xs text-slate-500">
              Key takeaways and research patterns recorded during publishing cycles will appear here.
            </p>
          </div>
        ) : (
          memories.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-lg hover:border-slate-700/80 transition-all duration-300 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                    {getMemoryIcon(item.type)}
                  </div>
                  <span className="text-xs font-semibold text-slate-200 capitalize">
                    {item.type.replace('_', ' ')}
                  </span>
                </div>

                <span className="flex items-center text-[11px] font-mono text-slate-500">
                  <Clock className="w-3 h-3 mr-1 text-slate-600" />
                  {new Date(item.recordedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-100 leading-snug">
                {item.concept}
              </h3>

              {item.details && (
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {item.details}
                </p>
              )}

              {item.relatedPostId && (
                <div className="pt-1">
                  <span className="text-[10px] font-mono text-teal-300 bg-teal-950/40 px-2.5 py-0.5 rounded-full border border-teal-800/40">
                    Linked Post ID: {item.relatedPostId}
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>

    </div>
  );
};

