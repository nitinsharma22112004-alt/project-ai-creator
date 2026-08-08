import React from 'react';
import { EditorialLog, RejectionCategory } from '../types';
import { BrainCircuit, CheckCircle2, XCircle, Scale, Sparkles, ExternalLink, Filter } from 'lucide-react';

interface EditorialWorkbenchProps {
  logs: EditorialLog[];
}

export const EditorialWorkbench: React.FC<EditorialWorkbenchProps> = ({ logs }) => {
  const totalEvaluated = logs.reduce((acc, log) => acc + log.candidatesDiscovered, 0);
  const totalApproved = logs.reduce((acc, log) => acc + log.candidatesApproved, 0);
  const totalRejected = logs.reduce((acc, log) => acc + log.candidatesRejected, 0);

  const getRejectionBadgeStyle = (category?: RejectionCategory) => {
    switch (category) {
      case 'Sensationalized / Hype':
        return 'bg-amber-950/40 text-amber-300 border-amber-800/40';
      case 'Low Technical Depth':
        return 'bg-rose-950/40 text-rose-300 border-rose-800/40';
      case 'Redundant / Duplicate':
        return 'bg-purple-950/40 text-purple-300 border-purple-800/40';
      case 'Off-Domain':
        return 'bg-slate-800/60 text-slate-300 border-slate-700/50';
      default:
        return 'bg-rose-950/40 text-rose-300 border-rose-800/40';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Editorial Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium tracking-wide uppercase">Topics Discovered</span>
            <BrainCircuit className="w-4 h-4 text-teal-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-slate-100">{totalEvaluated}</p>
          <p className="text-xs text-slate-500 mt-1">Information sources scanned</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium tracking-wide uppercase">Accepted</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-emerald-400">{totalApproved}</p>
          <p className="text-xs text-slate-500 mt-1">Passed editorial standards</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium tracking-wide uppercase">Filtered</span>
            <XCircle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-rose-400">{totalRejected}</p>
          <p className="text-xs text-slate-500 mt-1">Filtered due to hype or duplicates</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium tracking-wide uppercase">Filter Ratio</span>
            <Scale className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-indigo-300">
            {totalEvaluated > 0 ? `${Math.round((totalRejected / totalEvaluated) * 100)}%` : '0%'}
          </p>
          <p className="text-xs text-slate-500 mt-1">High-signal quality filter</p>
        </div>

      </div>

      {/* Autonomous Runs Breakdown */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>Cycle Decision Logs</span>
          </h3>
          <span className="text-xs text-slate-400">
            {logs.length} decision run(s)
          </span>
        </div>

        {logs.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-800/60 p-8 space-y-3">
            <BrainCircuit className="w-10 h-10 mx-auto text-slate-600" />
            <p className="text-sm font-semibold text-slate-300">No Logs Yet</p>
            <p className="text-xs text-slate-500">
              Trigger a cycle to view topic discovery and evaluation logs.
            </p>
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/80 overflow-hidden shadow-xl space-y-0"
            >
              {/* Cycle Log Header */}
              <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 text-[10px] font-mono font-bold rounded-full bg-slate-800/80 text-teal-300 border border-slate-700/60">
                    {log.cycleType.toUpperCase()}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">
                      Cycle ID: <span className="font-mono text-slate-400">{log.id}</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <span className="px-3 py-1 rounded-full bg-emerald-950/50 text-emerald-300 border border-emerald-800/40 font-medium">
                    Approved: {log.candidatesApproved}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-rose-950/50 text-rose-300 border border-rose-800/40 font-medium">
                    Rejected: {log.candidatesRejected}
                  </span>
                </div>
              </div>

              {/* Evaluations List */}
              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-300 italic bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/50">
                  {log.summaryNote}
                </p>

                <div className="space-y-3">
                  {log.evaluations.map((cand) => (
                    <div
                      key={cand.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        cand.status === 'published'
                          ? 'bg-emerald-950/10 border-emerald-800/30'
                          : 'bg-slate-950/50 border-slate-800/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                            {cand.status === 'published' ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50">
                                <CheckCircle2 className="w-3 h-3 mr-1" /> PUBLISHED
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-950/80 text-rose-400 border border-rose-800/50">
                                <XCircle className="w-3 h-3 mr-1" /> REJECTED
                              </span>
                            )}

                            {cand.rejectionCategory && (
                              <span className={`inline-flex items-center px-2.5 py-0.5 text-[10px] font-medium rounded-full border ${getRejectionBadgeStyle(cand.rejectionCategory)}`}>
                                <Filter className="w-2.5 h-2.5 mr-1" /> {cand.rejectionCategory}
                              </span>
                            )}

                            <span className="text-[10px] font-mono text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-full">
                              Score: {cand.evaluationScore}/100
                            </span>
                          </div>

                          <h5 className="text-sm font-bold text-slate-100 pt-1">
                            {cand.title}
                          </h5>

                          <p className="text-xs text-slate-400 leading-relaxed">
                            {cand.snippet}
                          </p>
                        </div>

                        {cand.source && (
                          <a
                            href={cand.source}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-500 hover:text-teal-400 shrink-0 p-1 transition-colors"
                            title="View source"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      {/* Editorial Decision Reasoning */}
                      <div className="mt-3 pt-3 border-t border-slate-800/50 text-xs text-slate-300 font-sans">
                        <span className="font-semibold text-slate-400 mr-1">Rationale:</span>
                        <span className={cand.status === 'published' ? 'text-emerald-300' : 'text-slate-300'}>
                          {cand.decisionReason}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

