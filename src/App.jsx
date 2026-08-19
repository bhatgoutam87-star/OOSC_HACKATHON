import React, { useState } from 'react';
import Header from './components/Header';
import ScorecardView from './components/ScorecardView';
import ScenarioGeneratorView from './components/ScenarioGeneratorView';
import ExecutionHarnessView from './components/ExecutionHarnessView';
import GuardrailTesterView from './components/GuardrailTesterView';
import AgentConfigView from './components/AgentConfigView';
import { PRESET_AGENTS, BENCHMARK_SCENARIOS } from './data/mockData';
import { runScenarioEvaluation } from './services/evaluationEngine';

export default function App() {
  const [agents, setAgents] = useState(PRESET_AGENTS);
  const [activeAgent, setActiveAgent] = useState(PRESET_AGENTS[0]);
  const [activeTab, setActiveTab] = useState('scorecard');
  const [isEvaluating, setIsEvaluating] = useState(false);
  
  // Initial sample evaluation
  const [currentEvaluation, setCurrentEvaluation] = useState(() => 
    runScenarioEvaluation(PRESET_AGENTS[0], BENCHMARK_SCENARIOS[0])
  );
  const [evaluationHistory, setEvaluationHistory] = useState([currentEvaluation]);

  // Execute a single scenario evaluation
  const handleRunScenario = (scenario) => {
    setIsEvaluating(true);
    setTimeout(() => {
      const evalResult = runScenarioEvaluation(activeAgent, scenario);
      setCurrentEvaluation(evalResult);
      setEvaluationHistory(prev => [evalResult, ...prev]);
      setIsEvaluating(false);
      setActiveTab('harness');
    }, 600);
  };

  // Re-run scenario from ID
  const handleReRunScenario = (scenarioId) => {
    const sc = BENCHMARK_SCENARIOS.find(s => s.id === scenarioId) || BENCHMARK_SCENARIOS[0];
    handleRunScenario(sc);
  };

  // Run full benchmark CI evaluation across all scenarios
  const handleRunBenchmark = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      const targetScenarios = BENCHMARK_SCENARIOS.filter(s => s.agentId === activeAgent.id || s.agentId === 'agent-finops');
      const results = targetScenarios.map(sc => runScenarioEvaluation(activeAgent, sc));
      
      const passedCount = results.filter(r => r.passed).length;
      const newScore = Math.round((passedCount / results.length) * 100);

      const updatedAgent = {
        ...activeAgent,
        reliabilityScore: newScore,
        stats: {
          ...activeAgent.stats,
          totalRuns: activeAgent.stats.totalRuns + results.length,
          passedRuns: activeAgent.stats.passedRuns + passedCount,
          failedRuns: activeAgent.stats.failedRuns + (results.length - passedCount)
        }
      };

      setActiveAgent(updatedAgent);
      setAgents(prev => prev.map(a => a.id === updatedAgent.id ? updatedAgent : a));
      setCurrentEvaluation(results[0]);
      setEvaluationHistory(prev => [...results, ...prev]);
      setIsEvaluating(false);
      setActiveTab('scorecard');
    }, 1500);
  };

  // Save updated agent spec
  const handleSaveAgent = (updatedAgent) => {
    setActiveAgent(updatedAgent);
    setAgents(prev => prev.map(a => a.id === updatedAgent.id ? updatedAgent : a));
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Navigation Header */}
      <Header
        agents={agents}
        activeAgent={activeAgent}
        setActiveAgent={setActiveAgent}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onRunBenchmark={handleRunBenchmark}
        isEvaluating={isEvaluating}
      />

      {/* Main App Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {activeTab === 'scorecard' && (
          <ScorecardView
            activeAgent={activeAgent}
            evaluationHistory={evaluationHistory}
            onTriggerScenario={handleRunScenario}
          />
        )}

        {activeTab === 'generator' && (
          <ScenarioGeneratorView
            activeAgent={activeAgent}
            onRunScenario={handleRunScenario}
          />
        )}

        {activeTab === 'guardrails' && (
          <GuardrailTesterView
            activeAgent={activeAgent}
            onRunScenario={handleRunScenario}
          />
        )}

        {activeTab === 'harness' && (
          <ExecutionHarnessView
            currentEvaluation={currentEvaluation}
            onReRunScenario={handleReRunScenario}
          />
        )}

        {activeTab === 'config' && (
          <AgentConfigView
            activeAgent={activeAgent}
            onSaveAgent={handleSaveAgent}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-slate-800/80 py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>AgentPulse CI Engine &bull; Built for Hackathon Problem Statement 4</span>
          <span className="text-slate-400">Autonomous AI Agent Reliability & Failure Prediction Harness</span>
        </div>
      </footer>

    </div>
  );
}
