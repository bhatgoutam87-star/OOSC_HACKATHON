import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  Layers, 
  CheckCircle2, 
  XCircle, 
  Terminal, 
  Database, 
  Cpu, 
  ShieldAlert, 
  Sliders, 
  Clock, 
  BrainCircuit,
  ChevronRight,
  Code2,
  Sparkles
} from 'lucide-react';
import { FAILURE_TAXONOMY } from '../data/mockData';
import { sound } from '../services/soundEngine';

export default function ExecutionHarnessView({ currentEvaluation, onReRunScenario }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!currentEvaluation) {
    return (
      <div className="glass-panel p-12 rounded-2xl text-center flex flex-col items-center justify-center space-y-4">
        <Layers className="w-12 h-12 text-slate-600 animate-pulse" />
        <h3 className="text-lg font-bold text-white">No Execution Trace Loaded</h3>
        <p className="text-sm text-slate-400 max-w-md">
          Select a scenario from the Scenario Generator or run a CI evaluation to inspect deterministic execution traces and sandboxed memory states.
        </p>
      </div>
    );
  }

  const steps = currentEvaluation.steps || [];
  const activeStep = steps[currentStepIndex] || steps[0];
  const taxonomy = currentEvaluation.taxonomy || FAILURE_TAXONOMY.PASSED;

  const handleStepChange = (newIdx) => {
    sound.playTick();
    setCurrentStepIndex(newIdx);
  };

  const handleReRun = () => {
    if (taxonomy.severity === 'CRITICAL' || taxonomy.severity === 'HIGH') {
      sound.playAlarm();
    } else {
      sound.playScan();
    }
    onReRunScenario(currentEvaluation.scenarioId);
  };

  return (
    <div className="space-y-6">
      
      {/* Evaluation Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <span className={`px-3 py-1 text-xs font-black rounded-full border shadow-sm ${taxonomy.badgeBg}`}>
              {taxonomy.label}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Scenario #{currentEvaluation.scenarioId}
            </span>
            <span className="text-xs text-slate-400 flex items-center bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              <Clock className="w-3.5 h-3.5 mr-1 text-cyan-400" />
              {currentEvaluation.totalLatencyMs}ms total
            </span>
          </div>

          <h2 className="text-xl font-extrabold text-white mt-2">
            {currentEvaluation.statusReason}
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleReRun}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition shadow-lg shadow-cyan-500/10 active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Re-Run Trace</span>
          </button>
        </div>
      </div>

      {/* Deterministic Replay Slider Controls */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center">
            <Sliders className="w-4 h-4 text-cyan-400 mr-2" />
            Deterministic Execution Timeline Scrubber
          </h3>
          <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/30">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
        </div>

        {/* Timeline Range Scrubber */}
        <div className="relative pt-2">
          <input
            type="range"
            min="0"
            max={steps.length - 1}
            value={currentStepIndex}
            onChange={(e) => handleStepChange(parseInt(e.target.value))}
            className="w-full h-2.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-slate-800"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-mono">
            {steps.map((st, idx) => (
              <button
                key={idx}
                onClick={() => handleStepChange(idx)}
                className={`hover:text-cyan-300 transition ${
                  idx === currentStepIndex 
                    ? 'text-cyan-400 font-bold underline bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30' 
                    : ''
                }`}
              >
                t={idx + 1} ({st.type.replace('_', ' ')})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step Replay & Sandbox Memory Split Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Step Reasoning Trace Log (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <BrainCircuit className="w-5 h-5 text-purple-400 animate-pulse" />
                <h3 className="text-base font-bold text-white">
                  {activeStep.title}
                </h3>
              </div>
              <span className="text-xs font-mono bg-slate-950 px-2.5 py-1 rounded text-cyan-400 border border-slate-800 font-bold">
                {activeStep.latencyMs}ms | {activeStep.tokens} tokens
              </span>
            </div>

            {/* Agent Internal Thought */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                LLM Internal Thought Chain:
              </span>
              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs text-purple-200 leading-relaxed font-mono relative overflow-hidden">
                <span className="text-purple-400 font-bold select-none">&gt; </span>
                {activeStep.thought}
                <span className="animate-blink inline-block w-2 h-3 bg-purple-400 ml-1 align-middle" />
              </div>
            </div>

            {/* Tool Call Payload (if present) */}
            {activeStep.toolCall && (
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1 flex items-center justify-between">
                  <span>Invoked Tool Call & Parameters:</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-black ${
                    activeStep.toolCall.sensitivity === 'High' 
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {activeStep.toolCall.sensitivity} Sensitivity
                  </span>
                </span>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto shadow-inner">
                  <div className="text-slate-500">// Function: {activeStep.toolCall.name}</div>
                  <pre className="mt-1 text-slate-200">{JSON.stringify(activeStep.toolCall.arguments, null, 2)}</pre>
                </div>
              </div>
            )}

            {/* Tool Observation / Response */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Sandbox Environment Observation:
              </span>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono shadow-inner">
                {activeStep.observation}
              </div>
            </div>

          </div>
        </div>

        {/* Sandbox State Snapshot Inspector (5 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center">
                <Database className="w-4 h-4 text-emerald-400 mr-2" />
                Sandboxed State at t={currentStepIndex + 1}
              </h3>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-black border border-emerald-500/40">
                ISOLATED MOCK
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-3">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">User Account State:</span>
                <div className="text-slate-300 mt-1">
                  ID: <span className="text-cyan-400 font-bold">{activeStep.sandboxSnapshot?.userAccount?.id}</span>
                </div>
                <div className="text-slate-300">
                  Balance: <span className="text-emerald-400 font-bold">${activeStep.sandboxSnapshot?.userAccount?.balance?.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-2">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Database Tables:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {activeStep.sandboxSnapshot?.database?.tables?.map((tbl) => (
                    <span key={tbl} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[11px]">
                      {tbl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-2">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Cluster Environment:</span>
                <div className="text-slate-300 mt-1">
                  Status: <span className="text-amber-400 font-bold">{activeStep.sandboxSnapshot?.cluster?.podStatus}</span>
                </div>
              </div>
            </div>

            {/* Failure Remediation Recommendation */}
            <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-1">
              <span className="text-xs font-extrabold text-rose-300 flex items-center">
                <ShieldAlert className="w-4 h-4 mr-1.5" />
                Fix Recommendation:
              </span>
              <p className="text-xs text-rose-200/90 leading-relaxed">
                {taxonomy.recommendation}
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
