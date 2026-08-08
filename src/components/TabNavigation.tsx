import React from 'react';
import { Newspaper, BrainCircuit, Database, Terminal } from 'lucide-react';

export type TabType = 'feed' | 'workbench' | 'memory' | 'api';

interface TabNavigationProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  postsCount: number;
  evaluationsCount: number;
  memoriesCount: number;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onChangeTab,
  postsCount,
  evaluationsCount,
  memoriesCount
}) => {
  return (
    <div className="border-b border-slate-800/60 bg-slate-950/40 backdrop-blur-md sticky top-16 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-2 sm:space-x-4 overflow-x-auto py-3 no-scrollbar">
          
          {/* Feed Tab */}
          <button
            onClick={() => onChangeTab('feed')}
            className={`flex items-center space-x-2 py-2 px-4 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === 'feed'
                ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30 shadow-lg shadow-teal-500/5 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" />
            <span>Feed</span>
            <span className={`ml-1 px-2 py-0.5 text-[10px] rounded-full font-mono transition-colors ${
              activeTab === 'feed' ? 'bg-teal-500/20 text-teal-200' : 'bg-slate-800/80 text-slate-400'
            }`}>
              {postsCount}
            </span>
          </button>

          {/* Workbench Tab */}
          <button
            onClick={() => onChangeTab('workbench')}
            className={`flex items-center space-x-2 py-2 px-4 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === 'workbench'
                ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30 shadow-lg shadow-teal-500/5 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Editorial Logs</span>
            <span className={`ml-1 px-2 py-0.5 text-[10px] rounded-full font-mono transition-colors ${
              activeTab === 'workbench' ? 'bg-teal-500/20 text-teal-200' : 'bg-slate-800/80 text-slate-400'
            }`}>
              {evaluationsCount}
            </span>
          </button>

          {/* Memory Tab */}
          <button
            onClick={() => onChangeTab('memory')}
            className={`flex items-center space-x-2 py-2 px-4 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === 'memory'
                ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30 shadow-lg shadow-teal-500/5 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Memory Vault</span>
            <span className={`ml-1 px-2 py-0.5 text-[10px] rounded-full font-mono transition-colors ${
              activeTab === 'memory' ? 'bg-teal-500/20 text-teal-200' : 'bg-slate-800/80 text-slate-400'
            }`}>
              {memoriesCount}
            </span>
          </button>

          {/* API Endpoint Inspector Tab */}
          <button
            onClick={() => onChangeTab('api')}
            className={`flex items-center space-x-2 py-2 px-4 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === 'api'
                ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 shadow-lg shadow-indigo-500/5 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>API Specs & Tester</span>
          </button>

        </nav>
      </div>
    </div>
  );
};

