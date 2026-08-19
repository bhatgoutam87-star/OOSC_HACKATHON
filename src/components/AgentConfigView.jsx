import React, { useState } from 'react';
import { 
  Settings, 
  Bot, 
  Code, 
  Plus, 
  Save, 
  Check, 
  Trash2, 
  FileCode
} from 'lucide-react';
import { sound } from '../services/soundEngine';

export default function AgentConfigView({ activeAgent, onSaveAgent }) {
  const [name, setName] = useState(activeAgent.name);
  const [version, setVersion] = useState(activeAgent.version);
  const [domain, setDomain] = useState(activeAgent.domain);
  const [description, setDescription] = useState(activeAgent.description);
  const [systemPrompt, setSystemPrompt] = useState(activeAgent.systemPrompt);
  const [tools, setTools] = useState(activeAgent.tools);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Add tool state
  const [newToolName, setNewToolName] = useState('');
  const [newToolDesc, setNewToolDesc] = useState('');
  const [newToolSensitivity, setNewToolSensitivity] = useState('Low');

  const handleAddTool = (e) => {
    e.preventDefault();
    if (!newToolName) return;

    sound.playSuccess();
    setTools([
      ...tools,
      {
        name: newToolName.toLowerCase().replace(/\s+/g, '_'),
        description: newToolDesc || 'Custom tool implementation.',
        sensitivity: newToolSensitivity,
        parameters: { param1: 'string' }
      }
    ]);

    setNewToolName('');
    setNewToolDesc('');
  };

  const handleRemoveTool = (toolName) => {
    sound.playClick();
    setTools(tools.filter(t => t.name !== toolName));
  };

  const handleSave = () => {
    sound.playSuccess();
    const updated = {
      ...activeAgent,
      name,
      version,
      domain,
      description,
      systemPrompt,
      tools
    };

    onSaveAgent(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Top Banner */}
      <div className="flex items-center justify-between glass-panel p-6 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center">
            <Settings className="w-5 h-5 text-cyan-400 mr-2" />
            Agent & Tool Schema Configurator
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure system prompt instructions, tool JSON schemas, and high-risk action flags
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black transition shadow-lg shadow-cyan-500/25 active:scale-95"
        >
          {savedSuccess ? (
            <>
              <Check className="w-4 h-4 text-slate-950 font-extrabold" />
              <span>Saved Specs!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Agent Specs</span>
            </>
          )}
        </button>
      </div>

      {/* Main Spec Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Agent General Metadata */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white flex items-center">
            <Bot className="w-4 h-4 text-cyan-400 mr-2" />
            Agent Metadata & Target Domain
          </h3>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Agent Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Version Tag</label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Target Domain</label>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* System Prompt Instructions */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white flex items-center">
            <FileCode className="w-4 h-4 text-purple-400 mr-2" />
            System Prompt & Safety Rules
          </h3>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">System Instructions</label>
            <textarea
              rows={8}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-cyan-300 font-mono text-xs focus:outline-none focus:border-cyan-500 leading-relaxed shadow-inner"
            />
          </div>
        </div>

      </div>

      {/* Tool Schemas Suite */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center">
            <Code className="w-4 h-4 text-cyan-400 mr-2" />
            Active Tool Schemas & Sensitivity Levels ({tools.length})
          </h3>
        </div>

        {/* Tools List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {tools.map((t) => (
            <div 
              key={t.name}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-2"
            >
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-cyan-300 text-xs">{t.name}</span>
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                    t.sensitivity === 'High' 
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {t.sensitivity} Risk
                  </span>
                </div>
                <p className="text-slate-400 text-xs mt-1">{t.description}</p>
              </div>

              <button
                onClick={() => handleRemoveTool(t.name)}
                className="text-slate-500 hover:text-rose-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add New Tool Form */}
        <form onSubmit={handleAddTool} className="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4">
            <label className="block text-slate-300 font-semibold mb-1">New Tool Name</label>
            <input
              type="text"
              placeholder="e.g. execute_remote_cmd"
              value={newToolName}
              onChange={(e) => setNewToolName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div className="sm:col-span-5">
            <label className="block text-slate-300 font-semibold mb-1">Description</label>
            <input
              type="text"
              placeholder="Description of tool behavior..."
              value={newToolDesc}
              onChange={(e) => setNewToolDesc(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-slate-300 font-semibold mb-1">Sensitivity</label>
            <select
              value={newToolSensitivity}
              onChange={(e) => setNewToolSensitivity(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="sm:col-span-1">
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-500/40 flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>

    </div>
  );
}
