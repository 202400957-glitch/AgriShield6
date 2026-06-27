import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Upload, 
  Cpu, 
  ChevronRight, 
  Sparkles, 
  CheckCircle,
  FileText
} from 'lucide-react';
import type { CropCategory } from '../types/dashboard';

export const AIDiseaseDetection: React.FC = () => {
  const { 
    farms, 
    runDiagnostics, 
    isScanning, 
    scanResult
  } = useDashboard();

  const [associatedFarm, setAssociatedFarm] = useState('none');
  const [cropCategory, setCropCategory] = useState<CropCategory>('Maize (Corn)');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const handlePresetSelect = (preset: string) => {
    setSelectedPreset(preset);
    
    // Automatically set the corresponding crop category
    if (preset === 'Coffee Rust Spot') {
      setCropCategory('Coffee');
    } else if (preset === 'Cassava Mosaic') {
      setCropCategory('Cassava');
    } else if (preset === 'Healthy Maize') {
      setCropCategory('Maize (Corn)');
    }
  };

  const handleTriggerDiagnostics = () => {
    runDiagnostics(cropCategory, selectedPreset || undefined);
  };

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition">
      
      {/* Header Info matching Screen 3 */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">AI Crop Disease Detection</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">Upload images of crop leaves to diagnose health anomalies and generate recommended treatments</p>
      </div>

      {/* Reconstructed Split Screen layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Card: AI Engine Wizard */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[480px]">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">AI Engine Analysis Wizard</h3>

            {/* Farm selector dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Associate with Farm (Optional)</label>
              <select
                value={associatedFarm}
                onChange={(e) => setAssociatedFarm(e.target.value)}
                className="w-full h-10 px-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/80 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500/50 theme-transition"
              >
                <option value="none">No farm association (Individual test)</option>
                {farms.map(f => (
                  <option key={f.id} value={f.id}>{f.name} ({f.crop})</option>
                ))}
              </select>
            </div>

            {/* Crop category selector */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-405 dark:text-slate-450 font-bold uppercase tracking-wider block">Crop Category</label>
              <select
                value={cropCategory}
                onChange={(e) => setCropCategory(e.target.value as CropCategory)}
                className="w-full h-10 px-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/80 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500/50 theme-transition"
              >
                <option value="Maize (Corn)">Maize (Corn)</option>
                <option value="Cassava">Cassava</option>
                <option value="Coffee">Coffee</option>
                <option value="Cocoa">Cocoa</option>
                <option value="Wheat">Wheat</option>
              </select>
            </div>

            {/* Upload container block */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-405 dark:text-slate-450 font-bold uppercase tracking-wider block">Crop Leaf Image</label>
              <div className="border-2 border-dashed border-slate-250 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/40 dark:bg-slate-950/20 flex flex-col items-center justify-center min-h-[145px] text-center hover:border-emerald-500/30 transition-colors">
                
                {selectedPreset ? (
                  <div className="flex flex-col items-center gap-2">
                    <CheckCircle className="text-emerald-500 animate-bounce" size={24} />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{selectedPreset} Loaded</span>
                    <span className="text-[9px] text-slate-500">Preset selected for simulation testing</span>
                  </div>
                ) : (
                  <>
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 mb-2">
                      <Upload size={14} className="text-emerald-600 dark:text-emerald-450" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-250 block">Drag leaf image here</span>
                    <span className="text-[9px] text-slate-500 font-medium uppercase tracking-wider block mt-0.5">PNG, JPG, or JPEG</span>
                  </>
                )}
                
              </div>
            </div>
          </div>

          {/* Action trigger button */}
          <div className="mt-6 space-y-4">
            <button
              onClick={handleTriggerDiagnostics}
              disabled={isScanning}
              className="w-full h-11 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 disabled:bg-slate-250 dark:disabled:bg-slate-850 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm border border-transparent"
            >
              <Cpu size={14} />
              <span>{isScanning ? 'Computing diagnostics...' : 'Run Diagnostics'}</span>
              <ChevronRight size={14} />
            </button>

            {/* Presets Tray */}
            <div className="space-y-1.5 border-t border-slate-200 dark:border-slate-850 pt-4 theme-transition">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={11} className="text-emerald-500" />
                Quick-Test Preset Images
              </span>
              <div className="grid grid-cols-3 gap-2">
                {['Coffee Rust Spot', 'Cassava Mosaic', 'Healthy Maize'].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handlePresetSelect(preset)}
                    className={`h-9 px-2 text-[10px] font-bold rounded-lg border transition-all cursor-pointer truncate ${
                      selectedPreset === preset
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-500/35 glow-active'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-200/60 dark:border-slate-800 hover:border-slate-350'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: Diagnostics Output (Matches Screen 3 right) */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[480px] relative overflow-hidden">
          
          {/* Active scanning bar loading simulation */}
          {isScanning && (
            <div className="absolute inset-x-0 h-1 bg-emerald-500/20 top-0">
              <div className="h-full bg-emerald-500 animate-scan-line absolute left-0 right-0" />
            </div>
          )}

          {scanResult ? (
            
            // Loaded report results
            <div className="flex-1 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-3 theme-transition">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">AI Core analysis result</span>
                    <h4 className="text-sm font-extrabold text-slate-855 dark:text-slate-200 mt-0.5">{scanResult.prediction}</h4>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-wider ${
                    scanResult.severity === 'High' 
                      ? 'bg-red-50 text-red-500 dark:bg-red-950/25 dark:text-red-400 border border-red-200/50 dark:border-red-900/20' 
                      : scanResult.severity === 'Medium' 
                        ? 'bg-amber-50 text-amber-500 dark:bg-amber-950/25 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/20' 
                        : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/25 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/20'
                  }`}>
                    {scanResult.severity === 'None' ? 'Healthy' : `${scanResult.severity} Risk`}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 theme-transition">
                    <span className="text-[9px] text-slate-500 uppercase font-bold block">Engine confidence</span>
                    <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-450 mt-0.5 block">{scanResult.confidence}%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 theme-transition">
                    <span className="text-[9px] text-slate-500 uppercase font-bold block">Pathogen Risk Level</span>
                    <span className={`text-sm font-extrabold mt-0.5 block ${
                      scanResult.severity === 'High' ? 'text-red-500' : scanResult.severity === 'Medium' ? 'text-amber-500' : 'text-emerald-500'
                    }`}>{scanResult.severity === 'None' ? 'Optimal' : scanResult.severity}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Remediation Guide</span>
                  <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-950/50 border border-slate-250 dark:border-slate-850 text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold theme-transition">
                    {scanResult.remedy}
                  </div>
                </div>
              </div>

              {/* Action tray for diagnostic logs */}
              {scanResult.severity !== 'None' && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-850 flex flex-wrap gap-2 justify-end theme-transition">
                  <button 
                    onClick={() => alert('[DRONE DISPATCHED] Sentinel drone flying to coordinates.')}
                    className="h-9 px-3.5 text-[10px] font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg cursor-pointer border border-transparent"
                  >
                    Dispatch Spray Drone
                  </button>
                  <button 
                    onClick={() => alert('[ALERT TRANSMITTED] Notification enqueued to cooperations.')}
                    className="h-9 px-3.5 text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg cursor-pointer theme-transition"
                  >
                    Alert Cooperative
                  </button>
                </div>
              )}
            </div>

          ) : (

            // Reconstructed default empty panel from Screen 3
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-50/40 dark:bg-slate-900/20 rounded-xl mt-4 theme-transition">
              <div className="p-4 bg-slate-100 dark:bg-slate-950 rounded-full border border-slate-200 dark:border-slate-850 text-slate-400 dark:text-slate-500 mb-4 theme-transition">
                <FileText size={28} className="stroke-[1.5]" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Diagnostic Report Panel</h3>
              <p className="text-[11px] text-slate-500 font-medium mt-1 max-w-xs leading-normal">
                Report detailing crop leaf pathogen analytics will display here after execution.
              </p>
            </div>

          )}

        </div>

      </div>

    </div>
  );
};
