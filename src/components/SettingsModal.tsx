import React, { useState, useEffect } from 'react';
import { X, Clock, Share2, Check, AlertCircle, Send, Radio, Zap, Shield, Globe, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { AgentData, PlatformDestination } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAgent: AgentData | null;
  onSaveSettings: (settings: {
    autoPublishIntervalMinutes: number;
    isAutonomousActive: boolean;
    destinations: PlatformDestination[];
  }) => Promise<void>;
}

const DEFAULT_DESTINATIONS: PlatformDestination[] = [
  {
    id: 'dest_x',
    type: 'x_twitter',
    name: 'Twitter / X Feed',
    enabled: false,
    webhookUrl: '',
    apiKey: '',
    lastStatus: 'idle'
  },
  {
    id: 'dest_linkedin',
    type: 'linkedin',
    name: 'LinkedIn Publishing Endpoint',
    enabled: false,
    webhookUrl: '',
    apiKey: '',
    lastStatus: 'idle'
  },
  {
    id: 'dest_slack',
    type: 'slack',
    name: 'Slack / Discord Channel Webhook',
    enabled: false,
    webhookUrl: '',
    apiKey: '',
    lastStatus: 'idle'
  },
  {
    id: 'dest_custom',
    type: 'webhook',
    name: 'Custom Webhook (Zapier / N8N / Make)',
    enabled: false,
    webhookUrl: '',
    apiKey: '',
    lastStatus: 'idle'
  }
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  currentAgent,
  onSaveSettings
}) => {
  const [intervalHours, setIntervalHours] = useState<number>(0.05); // stored in hours
  const [customHoursInput, setCustomHoursInput] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [destinations, setDestinations] = useState<PlatformDestination[]>(DEFAULT_DESTINATIONS);
  
  // Custom platform creation state
  const [showAddCustomPlatform, setShowAddCustomPlatform] = useState<boolean>(false);
  const [customPlatformName, setCustomPlatformName] = useState<string>('');
  const [customPlatformUrl, setCustomPlatformUrl] = useState<string>('');
  const [customPlatformKey, setCustomPlatformKey] = useState<string>('');

  const [isSaving, setIsSaving] = useState(false);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<{ id: string; success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (currentAgent?.settings) {
      const mins = currentAgent.settings.autoPublishIntervalMinutes ?? 3;
      const hrs = mins / 60;
      setIntervalHours(hrs);
      setIsActive(currentAgent.settings.isAutonomousActive ?? true);

      // Check if current hours matches a preset
      const presetValues = [0, 0.05, 0.5, 1, 2, 4, 6, 12, 24];
      if (!presetValues.includes(Number(hrs.toFixed(2)))) {
        setIsCustom(true);
        setCustomHoursInput(hrs.toString());
      } else {
        setIsCustom(false);
      }
      
      if (currentAgent.settings.destinations && currentAgent.settings.destinations.length > 0) {
        setDestinations(currentAgent.settings.destinations);
      } else {
        setDestinations(DEFAULT_DESTINATIONS);
      }
    }
  }, [currentAgent]);

  if (!isOpen) return null;

  const handleAddCustomPlatform = () => {
    if (!customPlatformName.trim() || !customPlatformUrl.trim()) return;

    const newDest: PlatformDestination = {
      id: `custom_plat_${Date.now()}`,
      type: 'webhook',
      name: customPlatformName.trim(),
      enabled: true,
      webhookUrl: customPlatformUrl.trim(),
      apiKey: customPlatformKey.trim() || undefined,
      lastStatus: 'idle'
    };

    setDestinations(prev => [...prev, newDest]);
    setCustomPlatformName('');
    setCustomPlatformUrl('');
    setCustomPlatformKey('');
    setShowAddCustomPlatform(false);
  };

  const handleRemoveDestination = (id: string) => {
    setDestinations(prev => prev.filter(d => d.id !== id));
  };

  const handleToggleDestination = (id: string) => {
    setDestinations(prev =>
      prev.map(d => (d.id === id ? { ...d, enabled: !d.enabled } : d))
    );
  };

  const handleUpdateDestinationField = (id: string, field: 'webhookUrl' | 'apiKey', value: string) => {
    setDestinations(prev =>
      prev.map(d => (d.id === id ? { ...d, [field]: value } : d))
    );
  };

  const handleTestWebhook = async (dest: PlatformDestination) => {
    if (!dest.webhookUrl) {
      setTestResult({ id: dest.id, success: false, message: 'Please enter a Webhook URL first.' });
      return;
    }

    setTestingId(dest.id);
    setTestResult(null);

    try {
      const res = await fetch('/api/agent/test-webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          webhookUrl: dest.webhookUrl,
          apiKey: dest.apiKey,
          platformType: dest.type,
          platformName: dest.name
        })
      });

      const data = await res.json();
      if (data.success) {
        setTestResult({ id: dest.id, success: true, message: data.message || 'Connected successfully!' });
      } else {
        setTestResult({ id: dest.id, success: false, message: data.error || 'Failed to reach endpoint' });
      }
    } catch (err: any) {
      setTestResult({ id: dest.id, success: false, message: err.message || 'Connection error' });
    } finally {
      setTestingId(null);
    }
  };

  const handleSelectPreset = (hours: number) => {
    setIsCustom(false);
    setIntervalHours(hours);
  };

  const handleCustomInputChange = (val: string) => {
    setCustomHoursInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed >= 0) {
      setIntervalHours(parsed);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      let finalHours = intervalHours;
      if (isCustom) {
        const parsed = parseFloat(customHoursInput);
        if (!isNaN(parsed) && parsed >= 0) {
          finalHours = parsed;
        }
      }

      // Convert hours to minutes for server processing
      const intervalMinutes = Math.max(0, finalHours * 60);

      await onSaveSettings({
        autoPublishIntervalMinutes: intervalMinutes,
        isAutonomousActive: isActive,
        destinations
      });
      onClose();
    } catch (err) {
      console.error('Failed to save settings:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const hourPresets = [
    { hours: 0.05, label: '0.05 Hours (3m Demo)' },
    { hours: 0.5, label: '0.5 Hours (30m)' },
    { hours: 1, label: '1 Hour' },
    { hours: 2, label: '2 Hours' },
    { hours: 4, label: '4 Hours' },
    { hours: 6, label: '6 Hours' },
    { hours: 12, label: '12 Hours' },
    { hours: 24, label: '24 Hours (1 Day)' },
    { hours: 0, label: 'Manual Only' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Cycle Speed & Outbound Platforms</h2>
              <p className="text-xs text-slate-400">Configure autonomous timer intervals and external target destinations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section 1: Cycle Time & Autonomous Toggle */}
        <div className="bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <Zap className="w-4 h-4 text-teal-400" />
              <h3 className="text-sm font-semibold">Autonomous Publishing Loop</h3>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-medium text-slate-300">
                Cycle Refresh Frequency (In Hours)
              </label>
              <span className="text-[11px] font-mono text-teal-400">
                {intervalHours === 0
                  ? 'Manual Mode'
                  : isCustom
                  ? `Custom: ${intervalHours} Hour(s) (~${Math.round(intervalHours * 60)} mins)`
                  : `${intervalHours} Hour(s) (~${Math.round(intervalHours * 60)} mins)`}
              </span>
            </div>

            {/* Presets Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
              {hourPresets.map((opt) => (
                <button
                  key={opt.hours}
                  type="button"
                  onClick={() => handleSelectPreset(opt.hours)}
                  className={`px-3 py-2 rounded-xl text-xs font-mono font-medium border transition-all cursor-pointer text-center ${
                    !isCustom && intervalHours === opt.hours
                      ? 'bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              
              {/* Custom Hours Button */}
              <button
                type="button"
                onClick={() => {
                  setIsCustom(true);
                  if (!customHoursInput) setCustomHoursInput(intervalHours > 0 ? intervalHours.toString() : '1');
                }}
                className={`px-3 py-2 rounded-xl text-xs font-mono font-medium border transition-all cursor-pointer text-center ${
                  isCustom
                    ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                ⚙️ Custom Hours Slot
              </button>
            </div>

            {/* Custom Input Field when Custom selected */}
            {isCustom && (
              <div className="p-3 bg-indigo-950/30 border border-indigo-500/30 rounded-xl mt-2 flex items-center space-x-3">
                <div className="flex-1">
                  <label className="block text-[11px] font-mono text-indigo-300 mb-1">
                    Specify Custom Time Slot (In Hours):
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      placeholder="e.g. 1.5, 3, 8, 48"
                      value={customHoursInput}
                      onChange={(e) => handleCustomInputChange(e.target.value)}
                      className="w-full bg-slate-900 border border-indigo-500/40 rounded-lg px-3 py-1.5 text-xs text-indigo-200 font-mono focus:outline-none focus:border-indigo-400"
                    />
                    <span className="text-xs font-mono text-indigo-300 font-bold shrink-0">
                      Hours
                    </span>
                  </div>
                </div>
                <div className="text-right text-[11px] font-mono text-indigo-400/80 shrink-0">
                  ={Math.round((parseFloat(customHoursInput) || 0) * 60)} minutes
                </div>
              </div>
            )}

            <p className="text-[11px] text-slate-500 mt-2 font-mono">
              {intervalHours > 0
                ? `Agent will discover topics and evaluate quality every ${intervalHours} hour(s) (${Math.round(intervalHours * 60)} minutes).`
                : 'Autonomous background daemon paused. Posts will only generate when manually triggered.'}
            </p>
          </div>
        </div>

        {/* Section 2: Outbound Platforms */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Share2 className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-semibold">Outbound Platform Destinations</h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAddCustomPlatform(!showAddCustomPlatform)}
              className="inline-flex items-center px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 text-xs font-mono font-medium transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              {showAddCustomPlatform ? 'Cancel' : 'Add Custom Platform Link'}
            </button>
          </div>
          <p className="text-xs text-slate-400">
            Provide webhook URLs or API keys to automatically push published posts directly to external social platforms, bots, or custom backends.
          </p>

          {/* Form to Add Favorite / Custom Platform */}
          {showAddCustomPlatform && (
            <div className="p-4 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-200">Add Your Favorite Platform Destination</span>
                <button
                  type="button"
                  onClick={() => setShowAddCustomPlatform(false)}
                  className="text-slate-400 hover:text-slate-200 text-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-indigo-300 mb-1">
                    Platform Name / Service Title *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. My Telegram Bot, Threads, Dev.to"
                    value={customPlatformName}
                    onChange={(e) => setCustomPlatformName(e.target.value)}
                    className="w-full bg-slate-900 border border-indigo-500/40 rounded-xl px-3 py-1.5 text-xs text-indigo-100 font-sans focus:outline-none focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-indigo-300 mb-1">
                    Webhook URL / Post Endpoint Link *
                  </label>
                  <input
                    type="url"
                    placeholder="https://your-favorite-platform.com/api/webhook"
                    value={customPlatformUrl}
                    onChange={(e) => setCustomPlatformUrl(e.target.value)}
                    className="w-full bg-slate-900 border border-indigo-500/40 rounded-xl px-3 py-1.5 text-xs text-indigo-100 font-mono focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-indigo-300 mb-1">
                  Optional API Key / Bearer Secret Token
                </label>
                <input
                  type="password"
                  placeholder="Optional secret token for authentication"
                  value={customPlatformKey}
                  onChange={(e) => setCustomPlatformKey(e.target.value)}
                  className="w-full bg-slate-900 border border-indigo-500/40 rounded-xl px-3 py-1.5 text-xs text-indigo-100 font-mono focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddCustomPlatform(false)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-mono cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddCustomPlatform}
                  disabled={!customPlatformName.trim() || !customPlatformUrl.trim()}
                  className="px-4 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-bold font-mono transition-all cursor-pointer disabled:opacity-40"
                >
                  + Add Destination
                </button>
              </div>
            </div>
          )}

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                className={`p-4 rounded-2xl border transition-all ${
                  dest.enabled
                    ? 'bg-slate-950 border-teal-500/30'
                    : 'bg-slate-950/40 border-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${dest.enabled ? 'bg-teal-400' : 'bg-slate-600'}`}></span>
                    <span className="text-xs font-bold text-slate-200">{dest.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => handleRemoveDestination(dest.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Remove Destination"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={dest.enabled}
                        onChange={() => handleToggleDestination(dest.id)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>
                </div>

                {dest.enabled && (
                  <div className="mt-3 space-y-2 pt-2 border-t border-slate-800/60">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1 font-mono">
                        Webhook URL / Post Target API
                      </label>
                      <input
                        type="url"
                        placeholder="https://hooks.zapier.com/hooks/catch/... or https://discord.com/api/webhooks/..."
                        value={dest.webhookUrl || ''}
                        onChange={(e) => handleUpdateDestinationField(dest.id, 'webhookUrl', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-teal-500/50"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex-1 mr-2">
                        <input
                          type="password"
                          placeholder="Optional Bearer Token / API Secret"
                          value={dest.apiKey || ''}
                          onChange={(e) => handleUpdateDestinationField(dest.id, 'apiKey', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1 text-[11px] text-slate-300 font-mono focus:outline-none focus:border-teal-500/50"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleTestWebhook(dest)}
                        disabled={testingId === dest.id}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-mono font-medium transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                      >
                        {testingId === dest.id ? 'Testing...' : 'Test Webhook'}
                      </button>
                    </div>

                    {testResult && testResult.id === dest.id && (
                      <div className={`text-[11px] font-mono mt-1 flex items-center ${testResult.success ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {testResult.success ? <Check className="w-3 h-3 mr-1 shrink-0" /> : <AlertCircle className="w-3 h-3 mr-1 shrink-0" />}
                        {testResult.message}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end space-x-3 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="px-5 py-2 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-semibold shadow-md shadow-teal-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSaving ? 'Saving Configuration...' : 'Save Settings'}
          </button>
        </div>

      </div>
    </div>
  );
};
