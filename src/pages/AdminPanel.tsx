import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Sliders, 
  Cpu, 
  Database, 
  RefreshCw, 
  Play, 
  Pause
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const { config, updateConfig, isDarkMode } = useDashboard();

  const handleToggleSimulation = () => {
    updateConfig({ isSimulating: !config.isSimulating });
  };

  const handleResetDatabase = () => {
    if (confirm('Are you sure you want to flush temporary database records and reload?')) {
      window.location.reload();
    }
  };

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition max-w-4xl">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">System Admin Panel</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">Configure neural engine thresholds, tick triggers, and sandbox variables</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1: AI Parameters */}
        <div className="p-6 rounded-2xl premium-card card-light dark:card-dark space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-200/60 dark:border-slate-850 pb-3 theme-transition">
            <Sliders size={18} className="text-emerald-500" />
            <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200">AI Engine Parameters</h3>
          </div>

          {/* Toggle simulator */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 theme-transition">
            <div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">Auto-Scan Simulator</span>
              <span className="text-[10px] text-slate-405 dark:text-slate-500 block mt-0.5">Generate scans periodically in background</span>
            </div>
            
            <button
              onClick={handleToggleSimulation}
              className={`h-9 px-4 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer ${
                config.isSimulating
                  ? 'bg-red-50 text-red-500 border-red-200/50 hover:bg-red-100'
                  : 'bg-emerald-50 text-emerald-650 dark:bg-emerald-950/20 dark:text-emerald-455 border-emerald-200/50 dark:border-emerald-900/30 hover:bg-emerald-100'
              }`}
            >
              {config.isSimulating ? (
                <>
                  <Pause size={12} className="fill-red-500" />
                  <span>Pause Engine</span>
                </>
              ) : (
                <>
                  <Play size={12} className="fill-emerald-600" />
                  <span>Resume Engine</span>
                </>
              )}
            </button>
          </div>

          {/* Confidence Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-500">
              <span>Confidence Threshold Limit</span>
              <span className="text-emerald-600 dark:text-emerald-450">{config.confidenceThreshold}%</span>
            </div>
            <input 
              type="range" 
              min="75" 
              max="95"
              value={config.confidenceThreshold}
              onChange={(e) => updateConfig({ confidenceThreshold: parseInt(e.target.value) })}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 theme-transition"
            />
            <p className="text-[9.5px] text-slate-450 dark:text-slate-450 leading-relaxed">
              Diagnostic classifications scoring below this ratio are locked from enqueuing outbreak alerts in Overview database feeds.
            </p>
          </div>

          {/* Scan Frequency Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-500">
              <span>Simulated Scan Frequency</span>
              <span className="text-emerald-600 dark:text-emerald-450">{config.scanInterval} seconds</span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="15"
              value={config.scanInterval}
              onChange={(e) => updateConfig({ scanInterval: parseInt(e.target.value) })}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 theme-transition"
            />
            <p className="text-[9.5px] text-slate-455 dark:text-slate-450 leading-relaxed">
              Frequency interval in seconds at which the background sensor simulator ticks and generates crop classifications.
            </p>
          </div>

        </div>

        {/* Card 2: AI Kernel Models */}
        <div className="p-6 rounded-2xl premium-card card-light dark:card-dark space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-200/60 dark:border-slate-850 pb-3 theme-transition">
            <Cpu size={18} className="text-emerald-500" />
            <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200">Neural Network Model</h3>
          </div>

          <div className="space-y-3.5">
            {/* Core Model */}
            <div 
              onClick={() => updateConfig({ modelName: 'AgriShield-v2.1-Core' })}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex justify-between items-start ${
                config.modelName === 'AgriShield-v2.1-Core'
                  ? isDarkMode
                    ? 'bg-emerald-500/10 border-emerald-500/35 glow-active neon-border text-slate-200'
                    : 'bg-emerald-50/50 border-emerald-350 text-slate-800 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200/60 dark:border-slate-850 hover:border-slate-350'
              }`}
            >
              <div>
                <span className="text-xs font-extrabold block text-slate-800 dark:text-slate-200">AgriShield-v2.1-Core</span>
                <span className="text-[9.5px] text-slate-455 dark:text-slate-450 mt-1 block">Lightweight classifier model weight file. Optimized for low computational footprints.</span>
              </div>
            </div>

            {/* Pro Model */}
            <div 
              onClick={() => updateConfig({ modelName: 'AgriShield-v3.0-Pro' })}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex justify-between items-start ${
                config.modelName === 'AgriShield-v3.0-Pro'
                  ? isDarkMode
                    ? 'bg-emerald-500/10 border-emerald-500/35 glow-active neon-border text-slate-200'
                    : 'bg-emerald-50/50 border-emerald-350 text-slate-800 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200/60 dark:border-slate-850 hover:border-slate-350'
              }`}
            >
              <div>
                <span className="text-xs font-extrabold block text-slate-800 dark:text-slate-200">AgriShield-v3.0-Pro</span>
                <span className="text-[9.5px] text-slate-455 dark:text-slate-450 mt-1 block">Heavy multi-spectral analysis kernel. High classification precision ratios.</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Database control row */}
      <div className="p-6 rounded-2xl premium-card card-light dark:card-dark space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-200/60 dark:border-slate-850 pb-3 theme-transition">
          <Database size={18} className="text-emerald-500" />
          <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200">Database & System Clears</h3>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Restore initial parameters</span>
            <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
              Purges all dynamically added farm vectors, deletes diagnostic anomalies registered during diagnostics wizard tests, and restarts the engine memory.
            </p>
          </div>

          <button
            onClick={handleResetDatabase}
            className="h-10 px-4 text-xs font-bold bg-slate-50 hover:bg-slate-100 text-red-500 border border-slate-200 hover:border-red-200 dark:bg-slate-950 dark:border-slate-800 dark:hover:bg-slate-900 rounded-xl transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <RefreshCw size={13} />
            <span>Reset Demo Database</span>
          </button>
        </div>
      </div>

    </div>
  );
};
