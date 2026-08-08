import React, { useState, useEffect } from 'react';
import { Bot, RefreshCw, Plus, Code2, Sliders } from 'lucide-react';
import { AgentData } from '../types';

interface HeaderProps {
  currentAgent: AgentData | null;
  agentsList: { agentId: string; persona: { name: string; domain: string }; isDefault: boolean }[];
  onSelectAgent: (agentId: string) => void;
  onTriggerCycle: () => void;
  onOpenPersonaModal: () => void;
  onOpenApiModal: () => void;
  onOpenSettingsModal: () => void;
  isTriggering: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentAgent,
  agentsList,
  onSelectAgent,
  onTriggerCycle,
  onOpenPersonaModal,
  onOpenApiModal,
  onOpenSettingsModal,
  isTriggering
}) => {
  const intervalMins = currentAgent?.settings?.autoPublishIntervalMinutes ?? 3;
  const isAutonomous = currentAgent?.settings?.isAutonomousActive ?? true;

  const [countdown, setCountdown] = useState(intervalMins * 60);

  useEffect(() => {
    setCountdown(intervalMins * 60);
  }, [intervalMins, currentAgent?.agentId]);

  useEffect(() => {
    if (!isAutonomous || intervalMins <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? intervalMins * 60 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [intervalMins, isAutonomous]);

  const formatCountdown = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);

    if (h > 0) {
      return `${h}h ${m < 10 ? '0' : ''}${m}m ${s < 10 ? '0' : ''}${s}s`;
    }
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <header className="sticky top-0 z-30 bg-slate-950/70 backdrop-blur-xl border-b border-slate-800/60 text-slate-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Persona Domain */}
          <div className="flex items-center space-x-3.5">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-2xl blur-sm opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-400">
                <Bot className="h-5 w-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base font-bold tracking-tight text-slate-100 font-sans">
                  Autonomous AI
                </h1>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                  isAutonomous && intervalMins > 0 
                    ? 'bg-teal-950/80 text-teal-300 border-teal-800/50' 
                    : 'bg-amber-950/80 text-amber-300 border-amber-800/50'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isAutonomous && intervalMins > 0 ? 'bg-teal-400 animate-pulse' : 'bg-amber-400'}`}></span>
                  {isAutonomous && intervalMins > 0 ? 'Active' : 'Paused'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Self-directed research & publishing
              </p>
            </div>
          </div>

          {/* Controls & Active Agent Switcher */}
          <div className="flex items-center space-x-2.5">
            
            {/* Countdown / Status Indicator */}
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
              <span className="font-mono text-slate-400 text-[11px]">Next cycle:</span>
              <span className="font-mono font-semibold text-teal-400 text-xs">
                {isAutonomous && intervalMins > 0 ? formatCountdown(countdown) : 'Manual Mode'}
              </span>
            </div>

            {/* Agent Switcher Dropdown */}
            <div className="relative">
              <select
                value={currentAgent?.agentId || ''}
                onChange={(e) => onSelectAgent(e.target.value)}
                className="bg-slate-900/90 hover:bg-slate-800/80 text-slate-200 text-xs rounded-full border border-slate-800/80 px-3.5 py-2 focus:outline-none focus:border-teal-500/50 transition-all cursor-pointer font-medium min-w-[160px] max-w-[240px] truncate"
              >
                {agentsList.length === 0 ? (
                  <option value="">
                    {currentAgent ? `${currentAgent.persona.name} (${currentAgent.persona.domain})` : 'Loading Personas...'}
                  </option>
                ) : (
                  agentsList.map((a) => (
                    <option key={a.agentId} value={a.agentId}>
                      {a.persona.name} ({a.persona.domain})
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Trigger Cycle Button */}
            <button
              onClick={onTriggerCycle}
              disabled={isTriggering}
              className="inline-flex items-center px-3.5 py-2 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-semibold shadow-md shadow-teal-500/10 hover:shadow-teal-500/25 transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isTriggering ? 'animate-spin' : ''}`} />
              {isTriggering ? 'Publishing...' : 'Run Cycle'}
            </button>

            {/* Cycle Speed & Platforms Config */}
            <button
              onClick={onOpenSettingsModal}
              className="inline-flex items-center px-3 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
              title="Adjust Cycle Speed & Outbound Platform Targets"
            >
              <Sliders className="w-3.5 h-3.5 mr-1 text-teal-400" />
              Cycle & Platforms
            </button>

            {/* Persona Switcher / Custom Agent Modal */}
            <button
              onClick={onOpenPersonaModal}
              className="inline-flex items-center px-3 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-800 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1 text-slate-400" />
              Persona
            </button>

            {/* API Specs */}
            <button
              onClick={onOpenApiModal}
              className="inline-flex items-center px-3 py-2 rounded-full bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-800/40 text-xs font-medium transition-all cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5 mr-1 text-indigo-400" />
              API
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};

