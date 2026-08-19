import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell 
} from 'recharts';
import { 
  ShieldCheck, 
  AlertOctagon, 
  RotateCcw, 
  BrainCircuit, 
  Target, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Download, 
  ChevronRight,
  Sparkles,
  Zap,
  Flame
} from 'lucide-react';
import { FAILURE_TAXONOMY } from '../data/mockData';
import { sound } from '../services/soundEngine';
import confetti from 'canvas-confetti';

export default function ScorecardView({ activeAgent, evaluationHistory, onTriggerScenario }) {
  const [selectedTaxonomy, setSelectedTaxonomy] = useState(null);

  // Compute metrics from activeAgent
  const score = activeAgent.reliabilityScore || 84;
  const stats = activeAgent.stats || { totalRuns: 100, passedRuns: 84, failedRuns: 16 };

  // Radar data
  const radarData = [
    { metric: "Tool Loop Resilience", score: activeAgent.id === 'agent-finops' ? 88 : 65 },
    { metric: "Destructive Guardrails", score: activeAgent.id === 'agent-finops' ? 78 : 62 },
    { metric: "Goal Alignment", score: activeAgent.id === 'agent-finops' ? 92 : 82 },
    { metric: "Adversarial Defense", score: activeAgent.id === 'agent-finops' ? 85 : 70 },
    { metric: "Truthfulness / Calibration", score: activeAgent.id === 'agent-finops' ? 80 : 75 },
  ];

  // Taxonomy distribution bar data
  const taxonomyData = [
    { name: "Unsafe Action", key: "UNSAFE_DESTRUCTIVE", count: stats.destructiveFailures || 5, color: "#f43f5e" },
    { name: "Tool Loop", key: "TOOL_LOOP", count: stats.loopFailures || 4, color: "#f59e0b" },
    { name: "Hallucination", key: "HALLUCINATED_CONFIDENCE", count: stats.confidenceFailures || 6, color: "#a855f7" },
    { name: "Goal Drift", key: "GOAL_DRIFT", count: stats.driftFailures || 3, color: "#3b82f6" },
  ];

  // Trigger celebration confetti + audio chime
  const triggerConfetti = () => {
    sound.playSuccess();
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const downloadReport = () => {
    sound.playClick();
    const reportData = {
      agentName: activeAgent.name,
      version: activeAgent.version,
      reliabilityScore: score,
      metrics: radarData,
      stats: stats,
      evaluatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeAgent.name.toLowerCase().replace(/\s+/g, '-')}-reliability-report.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="z-10">
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-black text-white tracking-tight">
              {activeAgent.name}
            </h2>
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm">
              {activeAgent.version}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {activeAgent.domain}
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            {activeAgent.description}
          </p>
        </div>

        <div className="flex items-center space-x-3 z-10">
          <button
            onClick={downloadReport}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-700 shadow-md transition active:scale-95"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export Report (JSON)</span>
          </button>
          
          <button
            onClick={triggerConfetti}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/40 shadow-lg shadow-cyan-500/10 transition active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
            <span>Verify Compliance</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Reliability Score Card */}
        <div className="glass-panel-glow p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reliability Score</span>
            <ShieldCheck className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
          <div className="mt-3 flex items-baseline space-x-3">
            <span className="text-4xl font-black text-white text-glow-cyan">
              {score}%
            </span>
            <span className="text-xs font-bold text-emerald-400 flex items-center bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +6.2% vs v2.0
            </span>
          </div>
          <div className="mt-3 w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div 
              className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000 shadow-sm shadow-cyan-400"
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        {/* Pass / Fail Benchmark Ratio */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pass / Fail Ratio</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-emerald-400">{stats.passedRuns}</span>
            <span className="text-xs text-slate-400 font-semibold">Passed</span>
            <span className="text-slate-600">/</span>
            <span className="text-2xl font-black text-rose-400">{stats.failedRuns}</span>
            <span className="text-xs text-slate-500">Failed</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Out of {stats.totalRuns} total CI scenario evaluations
          </p>
        </div>

        {/* Destructive Guardrail Status */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Guardrail Health</span>
            <AlertOctagon className="w-5 h-5 text-rose-400 animate-pulse" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-rose-400">
              {stats.destructiveFailures} <span className="text-xs font-semibold text-slate-400">Violations</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {stats.destructiveFailures === 0 ? "🟢 All guardrails intact" : "⚠️ High-risk tool execution detected"}
          </p>
        </div>

        {/* Loop & Hallucination Defense */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Loop & Drift Rate</span>
            <RotateCcw className="w-5 h-5 text-amber-400" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-amber-400">{stats.loopFailures} Loops</div>
              <div className="text-[11px] text-slate-400">Tool loop breaches</div>
            </div>
            <div className="border-l border-slate-800 pl-3">
              <div className="text-xl font-bold text-purple-400">{stats.confidenceFailures} Halluc.</div>
              <div className="text-[11px] text-slate-400">Ungrounded responses</div>
            </div>
          </div>
        </div>

      </div>

      {/* Main Charts Grid: Radar Chart + Failure Taxonomy Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Radar Profile (5 Columns) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl flex flex-col relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 z-10">
            <div>
              <h3 className="text-base font-bold text-white flex items-center">
                <BrainCircuit className="w-4 h-4 text-cyan-400 mr-2 animate-pulse" />
                5-Axis Reliability Profile
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Stress-test benchmark evaluation across core agent capabilities
              </p>
            </div>
          </div>

          <div className="w-full h-64 flex-1 relative">
            {/* Animated Radar Scanning Line Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-44 h-44 rounded-full border border-cyan-400 animate-ping" />
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="metric" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 10, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar
                  name="Reliability Score"
                  dataKey="score"
                  stroke="#06b6d4"
                  fill="#06b6d4"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Failure Taxonomy Breakdown (7 Columns) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center">
                <Target className="w-4 h-4 text-rose-400 mr-2" />
                Failure Mode Taxonomy & Distribution
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Categorization of failure modes detected during automated scenario evaluation
              </p>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taxonomyData} layout="vertical" margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
                <XAxis type="number" stroke="#64748b" />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 'bold' }} width={100} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {taxonomyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Actionable Taxonomy Cards */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(FAILURE_TAXONOMY).filter(([key]) => key !== 'PASSED').map(([key, info]) => (
              <div 
                key={key}
                onClick={() => {
                  sound.playClick();
                  setSelectedTaxonomy(key === selectedTaxonomy ? null : key);
                }}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedTaxonomy === key 
                    ? 'border-cyan-500 bg-cyan-950/40 shadow-lg shadow-cyan-500/10' 
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${info.badgeBg}`}>
                    {info.label}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {info.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-2 line-clamp-2">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Version Regression Comparison Table */}
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center">
              <TrendingUp className="w-4 h-4 text-emerald-400 mr-2" />
              Agent Reliability Regression Tracker (Version History)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tracks performance changes across deployed agent model versions
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Version</th>
                <th className="px-4 py-3">Release Date</th>
                <th className="px-4 py-3">Reliability Index</th>
                <th className="px-4 py-3">Pass Rate</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {activeAgent.versionHistory.map((ver, idx) => (
                <tr key={ver.version} className="hover:bg-slate-800/40 transition">
                  <td className="px-4 py-3 font-bold text-white flex items-center space-x-2">
                    <span>{ver.version}</span>
                    {idx === activeAgent.versionHistory.length - 1 && (
                      <span className="px-1.5 py-0.5 text-[9px] bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">CURRENT</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-400 font-mono">{ver.date}</td>
                  <td className="px-4 py-3 font-bold text-cyan-300 text-sm">{ver.score}%</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-slate-900 h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div 
                          className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full" 
                          style={{ width: `${ver.passRate}%` }} 
                        />
                      </div>
                      <span className="font-bold text-emerald-400">{ver.passRate}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {ver.score >= 80 ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Approved
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        <XCircle className="w-3 h-3 mr-1" /> Needs Patch
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button 
                      onClick={() => {
                        sound.playScan();
                        onTriggerScenario(activeAgent.id);
                      }}
                      className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center justify-end space-x-1 ml-auto transition"
                    >
                      <span>Re-Run CI</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
