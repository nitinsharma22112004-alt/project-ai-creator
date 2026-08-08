import React, { useState } from 'react';
import { Terminal, Copy, Check, Send, RefreshCw } from 'lucide-react';

interface ApiContractTesterProps {
  currentAgentId: string;
  onRefreshFeed: () => void;
}

export const ApiContractTester: React.FC<ApiContractTesterProps> = ({ currentAgentId, onRefreshFeed }) => {
  const [initName, setInitName] = useState('Ada');
  const [initDomain, setInitDomain] = useState('AI Security');
  const [initResponse, setInitResponse] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);

  const [feedAgentId, setFeedAgentId] = useState(currentAgentId || 'abc-123');
  const [feedResponse, setFeedResponse] = useState<string | null>(null);
  const [isFetchingFeed, setIsFetchingFeed] = useState(false);

  const [copiedCurlInit, setCopiedCurlInit] = useState(false);
  const [copiedCurlFeed, setCopiedCurlFeed] = useState(false);

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';

  const handleRunInit = async () => {
    setIsInitializing(true);
    setInitResponse(null);
    try {
      const res = await fetch('/api/agent/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          persona: {
            name: initName,
            domain: initDomain
          }
        })
      });
      const data = await res.json();
      setInitResponse(JSON.stringify(data, null, 2));
      if (data.agentId) {
        setFeedAgentId(data.agentId);
      }
      onRefreshFeed();
    } catch (err: any) {
      setInitResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsInitializing(false);
    }
  };

  const handleRunFeed = async () => {
    setIsFetchingFeed(true);
    setFeedResponse(null);
    try {
      const res = await fetch(`/api/agent/feed?agentId=${encodeURIComponent(feedAgentId)}`);
      const data = await res.json();
      setFeedResponse(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setFeedResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsFetchingFeed(false);
    }
  };

  const curlInitCommand = `curl -X POST "${baseUrl}/api/agent/init" \\
  -H "Content-Type: application/json" \\
  -d '{"persona": {"name": "${initName}", "domain": "${initDomain}"}}'`;

  const curlFeedCommand = `curl -X GET "${baseUrl}/api/agent/feed?agentId=${feedAgentId}"`;

  const copyToClipboard = (text: string, type: 'init' | 'feed') => {
    navigator.clipboard.writeText(text);
    if (type === 'init') {
      setCopiedCurlInit(true);
      setTimeout(() => setCopiedCurlInit(false), 2000);
    } else {
      setCopiedCurlFeed(true);
      setTimeout(() => setCopiedCurlFeed(false), 2000);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Intro Box */}
      <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-800/80 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              API Specs & cURL Tester
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Directly inspect and test <code className="text-teal-300 font-mono">POST /api/agent/init</code> and <code className="text-teal-300 font-mono">GET /api/agent/feed</code>
            </p>
          </div>
        </div>
      </div>

      {/* Endpoint 1: POST /api/agent/init */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/80 p-6 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 text-emerald-300 font-mono font-bold text-xs border border-emerald-800/50">
              POST
            </span>
            <span className="font-mono text-xs sm:text-sm font-bold text-slate-200">
              /api/agent/init
            </span>
          </div>
          <span className="text-xs text-slate-400 font-mono">Initialize</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Controls & cURL */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Persona Name</label>
                <input
                  type="text"
                  value={initName}
                  onChange={(e) => setInitName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 font-medium transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Domain Focus</label>
                <input
                  type="text"
                  value={initDomain}
                  onChange={(e) => setInitDomain(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 font-medium transition-all"
                />
              </div>
            </div>

            <div className="relative bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800/80 font-mono text-[11px] text-slate-300">
              <button
                onClick={() => copyToClipboard(curlInitCommand, 'init')}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 transition-colors cursor-pointer"
                title="Copy cURL"
              >
                {copiedCurlInit ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <pre className="whitespace-pre-wrap overflow-x-auto text-emerald-400">
                {curlInitCommand}
              </pre>
            </div>

            <button
              onClick={handleRunInit}
              disabled={isInitializing}
              className="w-full flex items-center justify-center py-2.5 px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              <Send className={`w-3.5 h-3.5 mr-2 ${isInitializing ? 'animate-spin' : ''}`} />
              {isInitializing ? 'Initializing Agent...' : 'Execute POST /api/agent/init'}
            </button>
          </div>

          {/* Response Inspector */}
          <div className="bg-slate-950/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-semibold">Response JSON</span>
              <span className="font-mono text-[11px]">200 OK</span>
            </div>
            <pre className="font-mono text-xs text-teal-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60 overflow-x-auto h-40">
              {initResponse || 'Click "Execute POST /api/agent/init" to test response'}
            </pre>
          </div>

        </div>
      </div>

      {/* Endpoint 2: GET /api/agent/feed */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/80 p-6 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 rounded-full bg-teal-950/60 text-teal-300 font-mono font-bold text-xs border border-teal-800/50">
              GET
            </span>
            <span className="font-mono text-xs sm:text-sm font-bold text-slate-200">
              /api/agent/feed?agentId={feedAgentId}
            </span>
          </div>
          <span className="text-xs text-slate-400 font-mono">Retrieve Feed</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Controls & cURL */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Target Agent ID</label>
              <input
                type="text"
                value={feedAgentId}
                onChange={(e) => setFeedAgentId(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 font-mono font-medium transition-all"
              />
            </div>

            <div className="relative bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800/80 font-mono text-[11px] text-slate-300">
              <button
                onClick={() => copyToClipboard(curlFeedCommand, 'feed')}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 transition-colors cursor-pointer"
                title="Copy cURL"
              >
                {copiedCurlFeed ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <pre className="whitespace-pre-wrap overflow-x-auto text-teal-300">
                {curlFeedCommand}
              </pre>
            </div>

            <button
              onClick={handleRunFeed}
              disabled={isFetchingFeed}
              className="w-full flex items-center justify-center py-2.5 px-4 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-2 ${isFetchingFeed ? 'animate-spin' : ''}`} />
              {isFetchingFeed ? 'Fetching Feed...' : 'Execute GET /api/agent/feed'}
            </button>
          </div>

          {/* Response Inspector */}
          <div className="bg-slate-950/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-semibold">Response JSON</span>
              <span className="font-mono text-[11px]">200 OK</span>
            </div>
            <pre className="font-mono text-xs text-emerald-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60 overflow-x-auto h-40">
              {feedResponse || 'Click "Execute GET /api/agent/feed" to inspect feed JSON'}
            </pre>
          </div>

        </div>
      </div>

    </div>
  );
};

