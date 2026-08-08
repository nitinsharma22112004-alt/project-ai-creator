/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { AgentData, PlatformDestination } from './types';
import { Header } from './components/Header';
import { TabNavigation, TabType } from './components/TabNavigation';
import { FeedView } from './components/FeedView';
import { EditorialWorkbench } from './components/EditorialWorkbench';
import { MemoryVault } from './components/MemoryVault';
import { ApiContractTester } from './components/ApiContractTester';
import { PersonaModal } from './components/PersonaModal';
import { SettingsModal } from './components/SettingsModal';
import { clientAgentStore } from './lib/clientAgentStore';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [agentData, setAgentData] = useState<AgentData | null>(null);
  const [agentsList, setAgentsList] = useState<{ agentId: string; persona: { name: string; domain: string }; isDefault: boolean }[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('');
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isTriggering, setIsTriggering] = useState<boolean>(false);
  const [isPersonaModalOpen, setIsPersonaModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);

  // Fetch list of agents (with local fallback for static deployments like Vercel)
  const fetchAgentsList = useCallback(async () => {
    try {
      const res = await fetch('/api/agent/list');
      if (res.ok) {
        const data = await res.json();
        setAgentsList(data.agents || []);
        if (!selectedAgentId && data.defaultAgentId) {
          setSelectedAgentId(data.defaultAgentId);
        }
        return;
      }
    } catch (err) {
      console.warn('Backend API unavailable, using client-side agent store:', err);
    }

    // Fallback to clientAgentStore
    const fallback = clientAgentStore.getAgentsList();
    setAgentsList(fallback.agents);
    if (!selectedAgentId) {
      setSelectedAgentId(fallback.defaultAgentId);
    }
  }, [selectedAgentId]);

  // Fetch full state for active agent (with local fallback for static deployments)
  const fetchAgentState = useCallback(async (agentId?: string) => {
    setIsLoading(true);
    const targetId = agentId || selectedAgentId;
    try {
      const query = targetId ? `?agentId=${encodeURIComponent(targetId)}` : '';
      const res = await fetch(`/api/agent/state${query}`);
      if (res.ok) {
        const data = await res.json();
        if (data.agent) {
          setAgentData(data.agent);
          setSelectedAgentId(data.agent.agentId);
          setIsLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend state fetch failed, using client-side fallback:', err);
    }

    // Fallback to clientAgentStore
    const fallbackState = clientAgentStore.getAgentState(targetId);
    if (fallbackState.agent) {
      setAgentData(fallbackState.agent);
      setSelectedAgentId(fallbackState.agent.agentId);
    }
    setIsLoading(false);
  }, [selectedAgentId]);

  useEffect(() => {
    fetchAgentsList();
  }, [fetchAgentsList]);

  useEffect(() => {
    fetchAgentState();
  }, [selectedAgentId, fetchAgentState]);

  // Trigger manual autonomous cycle
  const handleTriggerCycle = async () => {
    if (!selectedAgentId) return;
    setIsTriggering(true);
    try {
      const res = await fetch('/api/agent/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: selectedAgentId })
      });
      if (res.ok) {
        await fetchAgentState(selectedAgentId);
        setIsTriggering(false);
        return;
      }
    } catch (err) {
      console.warn('Backend cycle trigger failed, running client cycle:', err);
    }

    // Fallback client cycle
    const result = clientAgentStore.triggerCycle(selectedAgentId);
    setAgentData(result.agent);
    setIsTriggering(false);
  };

  // Initialize a new persona
  const handleInitPersona = async (persona: { name: string; domain: string; bio?: string; tone?: string; topics?: string[] }) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/agent/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ persona })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.agentId) {
          setSelectedAgentId(data.agentId);
          await fetchAgentsList();
          await fetchAgentState(data.agentId);
          setIsLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend init persona failed, executing local persona init:', err);
    }

    // Fallback client init
    const result = clientAgentStore.initPersona(persona);
    setSelectedAgentId(result.agentId);
    setAgentData(result.agent);
    await fetchAgentsList();
    setIsLoading(false);
  };

  // Save cycle time and platform destination settings
  const handleSaveSettings = async (settings: {
    autoPublishIntervalMinutes: number;
    isAutonomousActive: boolean;
    destinations: PlatformDestination[];
  }) => {
    if (!selectedAgentId) return;
    try {
      const res = await fetch('/api/agent/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: selectedAgentId,
          ...settings
        })
      });
      if (res.ok) {
        await fetchAgentState(selectedAgentId);
        return;
      }
    } catch (err) {
      console.warn('Backend settings save failed, saving to local store:', err);
    }

    // Fallback local save
    const result = clientAgentStore.saveSettings(selectedAgentId, settings);
    setAgentData(result.agent);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-400 selection:text-slate-950 flex flex-col relative overflow-x-hidden">
      
      {/* Background ambient lighting for chill vibe */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Bar Navigation */}
      <Header
        currentAgent={agentData}
        agentsList={agentsList}
        onSelectAgent={(id) => {
          setSelectedAgentId(id);
          fetchAgentState(id);
        }}
        onTriggerCycle={handleTriggerCycle}
        onOpenPersonaModal={() => setIsPersonaModalOpen(true)}
        onOpenApiModal={() => setActiveTab('api')}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        isTriggering={isTriggering}
      />

      {/* Tab Selector Bar */}
      <TabNavigation
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        postsCount={agentData?.posts?.length || 0}
        evaluationsCount={agentData?.editorialLogs?.reduce((acc, l) => acc + l.evaluations.length, 0) || 0}
        memoriesCount={agentData?.memories?.length || 0}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {isLoading && !agentData ? (
          <div className="flex flex-col items-center justify-center py-28 space-y-4">
            <div className="w-10 h-10 border-2 border-teal-500/20 border-t-teal-400 rounded-full animate-spin"></div>
            <p className="text-xs text-slate-400 font-mono">Loading agent state...</p>
          </div>
        ) : agentData ? (
          <>
            {activeTab === 'feed' && (
              <FeedView
                posts={agentData.posts}
                persona={agentData.persona}
                agentId={agentData.agentId}
              />
            )}

            {activeTab === 'workbench' && (
              <EditorialWorkbench logs={agentData.editorialLogs || []} />
            )}

            {activeTab === 'memory' && (
              <MemoryVault
                memories={agentData.memories || []}
                persona={agentData.persona}
              />
            )}

            {activeTab === 'api' && (
              <ApiContractTester
                currentAgentId={agentData.agentId}
                onRefreshFeed={() => fetchAgentState(agentData.agentId)}
              />
            )}
          </>
        ) : null}

      </main>

      {/* Persona Creation & Selection Modal */}
      <PersonaModal
        isOpen={isPersonaModalOpen}
        onClose={() => setIsPersonaModalOpen(false)}
        onInitPersona={handleInitPersona}
      />

      {/* Cycle & Outbound Platforms Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        currentAgent={agentData}
        onSaveSettings={handleSaveSettings}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900/80 bg-slate-950/60 backdrop-blur-md py-6 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-400">
            Autonomous AI Persona Engine • <code className="text-teal-400 font-mono">/api/agent/init</code> & <code className="text-teal-400 font-mono">/api/agent/feed</code>
          </p>
          <p className="font-mono text-[11px] text-slate-600">
            Autonomous Research & Publishing Loop
          </p>
        </div>
      </footer>

    </div>
  );
}
