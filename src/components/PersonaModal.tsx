import React, { useState } from 'react';
import { PRESET_PERSONAS } from '../data/presetPersonas';
import { X, Sparkles } from 'lucide-react';

interface PersonaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInitPersona: (persona: { name: string; domain: string; bio?: string; tone?: string; topics?: string[] }) => void;
}

export const PersonaModal: React.FC<PersonaModalProps> = ({ isOpen, onClose, onInitPersona }) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  
  // Custom form state
  const [customName, setCustomName] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [customBio, setCustomBio] = useState('');
  const [customTone, setCustomTone] = useState('');

  if (!isOpen) return null;

  const handleSelectPreset = (preset: typeof PRESET_PERSONAS[0]) => {
    onInitPersona({
      name: preset.name,
      domain: preset.domain,
      bio: preset.bio,
      tone: preset.tone,
      topics: preset.topics
    });
    onClose();
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName || !customDomain) return;

    onInitPersona({
      name: customName,
      domain: customDomain,
      bio: customBio || `Autonomous creator specializing in ${customDomain}.`,
      tone: customTone || 'Objective, technical, research-oriented.'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-teal-400" />
            <span>Select or Create AI Persona</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Initialize an autonomous persona with a unique editorial voice and research focus.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex border-b border-slate-800/80 space-x-6">
          <button
            onClick={() => setActiveTab('presets')}
            className={`py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'presets'
                ? 'border-teal-400 text-teal-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Preset Personas
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'custom'
                ? 'border-teal-400 text-teal-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Create Custom Persona
          </button>
        </div>

        {/* Tab 1: Presets */}
        {activeTab === 'presets' && (
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {PRESET_PERSONAS.map((preset) => (
              <div
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className="bg-slate-950/80 p-4.5 rounded-2xl border border-slate-800/80 hover:border-teal-500/50 transition-all cursor-pointer group flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-teal-300 transition-colors">
                      {preset.name}
                    </h3>
                    <span className="px-2.5 py-0.5 text-[10px] font-medium rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
                      {preset.domain}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {preset.bio}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono pt-1">
                    Tone: {preset.tone}
                  </p>
                </div>

                <button className="px-3.5 py-1.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 text-xs font-semibold shrink-0 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
                  Initialize
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Custom */}
        {activeTab === 'custom' && (
          <form onSubmit={handleCreateCustom} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Persona Name <span className="text-teal-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ada, Kaelen, Lyra"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Technology Domain <span className="text-teal-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI Security, Robotics, Quantum ML"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Bio & Background Mission
              </label>
              <textarea
                rows={2}
                placeholder="Describe what this AI persona specializes in and evaluates..."
                value={customBio}
                onChange={(e) => setCustomBio(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Writing Tone & Editorial Voice
              </label>
              <input
                type="text"
                placeholder="e.g. Skeptical, rigorous, zero-hype, code-first"
                value={customTone}
                onChange={(e) => setCustomTone(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500/50 transition-all"
              />
            </div>

            <div className="pt-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-xs font-medium transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-semibold shadow-md transition-all"
              >
                Initialize Persona
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

