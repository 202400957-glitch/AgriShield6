import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Sprout, 
  Plus, 
  X, 
  MapPin, 
  CheckCircle,
  AlertTriangle,
  HeartCrack
} from 'lucide-react';
import type { CropCategory } from '../types/dashboard';

export const FarmsManagement: React.FC = () => {
  const { farms, addFarm } = useDashboard();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [region, setRegion] = useState('Kenya Rift Valley');
  const [size, setSize] = useState('45');
  const [crop, setCrop] = useState<CropCategory>('Maize (Corn)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addFarm(name, region, parseFloat(size) || 10, crop);
    setName('');
    setIsModalOpen(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Healthy':
        return <CheckCircle size={14} className="text-emerald-500" />;
      case 'Warning':
        return <AlertTriangle size={14} className="text-amber-500" />;
      case 'Critical':
        return <HeartCrack size={14} className="text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition relative">
      
      {/* Header controls matching Screen 2 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Farms Management</h2>
          <p className="text-xs text-slate-500 font-medium mt-1">Configure geographic zones, sizes, crop categories, and inspect health status</p>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 h-10 px-4 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 rounded-xl shadow-sm transition-all cursor-pointer border border-transparent"
        >
          <Plus size={15} />
          <span>Add Monitored Farm</span>
        </button>
      </div>

      {/* Main Content Area */}
      {farms.length === 0 ? (
        
        // Empty State matching Screen 2 EXACTLY
        <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50 dark:bg-slate-900/40 backdrop-blur-xs flex flex-col items-center justify-center py-20 px-8 max-w-4xl mx-auto mt-6 theme-transition">
          <div className="p-4 bg-slate-100 dark:bg-slate-950 rounded-full border border-slate-200 dark:border-slate-850 text-slate-400 dark:text-slate-500 mb-4 theme-transition">
            <Sprout size={28} className="stroke-[1.5]" />
          </div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No monitored farms found</h3>
          <p className="text-[11px] text-slate-500 font-medium mt-1 max-w-xs text-center leading-normal">
            Configure your first farm zone coordinates using the Add Monitored Farm wizard.
          </p>
        </div>

      ) : (

        // List Grid View
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {farms.map((farm) => (
            <div 
              key={farm.id} 
              className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[180px] hover:border-emerald-500/25 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-200/20 theme-transition">
                    {farm.id}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                    {getStatusIcon(farm.status)}
                    <span className="capitalize">{farm.status}</span>
                  </div>
                </div>

                <h4 className="text-sm font-extrabold text-slate-850 dark:text-slate-200 mt-3">{farm.name}</h4>
                <p className="text-[11px] text-slate-550 dark:text-slate-400 mt-1 flex items-center gap-1">
                  <MapPin size={11} />
                  {farm.region}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/80 dark:border-slate-850 pt-3 mt-3 text-[10px] font-bold text-slate-450 dark:text-slate-500 theme-transition">
                <span>Crop: <strong className="text-emerald-600 dark:text-emerald-450 font-extrabold">{farm.crop}</strong></span>
                <span>Size: <strong className="text-slate-700 dark:text-slate-300 font-extrabold">{farm.size} Ha</strong></span>
              </div>
            </div>
          ))}
        </div>

      )}

      {/* Add Farm Wizard Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 theme-transition">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between theme-transition">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Add Monitored Farm</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-655 dark:hover:text-slate-200 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-405 dark:text-slate-450 uppercase font-bold tracking-wider">Farm Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rift Valley Maize plot"
                  className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 theme-transition"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-405 dark:text-slate-450 uppercase font-bold tracking-wider">Hectares Size</label>
                  <input 
                    type="number" 
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 theme-transition"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-405 dark:text-slate-450 uppercase font-bold tracking-wider">Crop category</label>
                  <select 
                    value={crop}
                    onChange={(e) => setCrop(e.target.value as CropCategory)}
                    className="w-full h-10 px-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 theme-transition"
                  >
                    <option value="Maize (Corn)">Maize (Corn)</option>
                    <option value="Cassava">Cassava</option>
                    <option value="Coffee">Coffee</option>
                    <option value="Cocoa">Cocoa</option>
                    <option value="Wheat">Wheat</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-405 dark:text-slate-450 uppercase font-bold tracking-wider">Geographic Region</label>
                <select 
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full h-10 px-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 theme-transition"
                >
                  <option value="Kenya Rift Valley">Kenya Rift Valley</option>
                  <option value="Nigeria South">Nigeria South</option>
                  <option value="Ghana Volta">Ghana Volta</option>
                  <option value="Ethiopia Highlands">Ethiopia Highlands</option>
                  <option value="South Africa Western Cape">South Africa Western Cape</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex justify-end gap-2.5">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="h-10 px-4 text-xs font-bold text-slate-500 bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer border border-transparent"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="h-10 px-4 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors cursor-pointer border border-transparent"
                >
                  Save Coordinates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
