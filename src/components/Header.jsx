import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Layers, 
  Zap, 
  Play, 
  Settings, 
  AlertTriangle,
  Bot,
  Volume2,
  VolumeX,
  Sparkles
} from 'lucide-react';
import { sound } from '../services/soundEngine';

export default function Header({ 
  agents, 
  activeAgent, 
  setActiveAgent, 
  activeTab, 
  setActiveTab, 
  onRunBenchmark, 
  isEvaluating 
}) {
  const [isMuted, setIsMuted] = useState(false);

  const handleTabClick = (tabKey) => {
    sound.playClick();
    setActiveTab(tabKey);
  };

  const handleRunClick = () => {
    sound.playScan();
    onRunBenchmark();
  };

  const handleMuteToggle = () => {
    const mutedState = sound.toggleMute();
    setIsMuted(mutedState);
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 px-6 py-3.5 shadow-2xl backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="relative p-2.5 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-cyan-500/30 group cursor-pointer" onClick={() => sound.playClick()}>
            <ShieldCheck className="w-6 h-6 animate-pulse-ring" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                AgentPulse CI
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
                <span>v2.4 CI Engine</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous AI Agent Evaluation & Reliability Engine
            </p>
          </div>
        </div>

        {/* Navigation Tabs with Sound FX */}
        <nav className="flex items-center bg-slate-900/90 p-1.5 rounded-xl border border-slate-800/90 space-x-1 overflow-x-auto max-w-full shadow-inner">
          <button
            onClick={() => handleTabClick('scorecard')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'scorecard'
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/50 shadow-md shadow-cyan-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Scorecard</span>
          </button>

          <button
            onClick={() => handleTabClick('generator')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'generator'
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/50 shadow-md shadow-cyan-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Scenarios</span>
          </button>

          <button
            onClick={() => handleTabClick('guardrails')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'guardrails'
                ? 'bg-gradient-to-r from-rose-500/20 to-red-500/20 text-rose-300 border border-rose-500/50 shadow-md shadow-rose-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
            <span>Guardrail Probes</span>
          </button>

          <button
            onClick={() => handleTabClick('harness')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'harness'
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/50 shadow-md shadow-cyan-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Execution Replay</span>
          </button>

          <button
            onClick={() => handleTabClick('config')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'config'
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/50 shadow-md shadow-cyan-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Agent Config</span>
          </button>
        </nav>

        {/* Right Section: Sound FX Toggle, Agent Switcher & Run Trigger */}
        <div className="flex items-center space-x-2.5 w-full md:w-auto justify-end">
          
          {/* Sound FX Toggle Button */}
          <button
            onClick={handleMuteToggle}
            title={isMuted ? "Unmute Audio FX" : "Mute Audio FX"}
            className={`p-2 rounded-xl border transition-all ${
              isMuted
                ? 'bg-slate-900 border-slate-800 text-slate-500'
                : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/20 shadow-md shadow-cyan-500/10'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
          </button>

          {/* Agent Switcher */}
          <div className="relative group">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs cursor-pointer hover:border-slate-700 transition">
              <Bot className="w-4 h-4 text-cyan-400" />
              <select
                value={activeAgent.id}
                onChange={(e) => {
                  sound.playClick();
                  const sel = agents.find(a => a.id === e.target.value);
                  if (sel) setActiveAgent(sel);
                }}
                className="bg-transparent text-slate-200 font-semibold cursor-pointer focus:outline-none pr-1"
              >
                {agents.map((ag) => (
                  <option key={ag.id} value={ag.id} className="bg-slate-900 text-slate-200">
                    {ag.name} ({ag.version})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Run Suite CTA */}
          <button
            onClick={handleRunClick}
            disabled={isEvaluating}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold shadow-lg transition-all ${
              isEvaluating
                ? 'bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700'
                : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-cyan-500/30 active:scale-95'
            }`}
          >
            {isEvaluating ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <span>Evaluating...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run CI Evaluation</span>
              </>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
