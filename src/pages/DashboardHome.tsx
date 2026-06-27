import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Sprout, 
  Users, 
  Target, 
  AlertTriangle, 
  ShieldAlert,
  CheckCircle2,
  FileCheck
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  Legend,
  CartesianGrid
} from 'recharts';

export const DashboardHome: React.FC = () => {
  const { 
    farms, 
    diagnostics, 
    alerts, 
    resolveAlert,
    isDarkMode
  } = useDashboard();

  // Dynamic calculations to match Screen 1 stats
  const totalFarms = farms.length;
  const farmersCount = 1 + farms.length;
  const predictionsCount = diagnostics.length;
  
  const diseaseReportsCount = alerts.filter(a => a.severity !== 'Info').length;
  const highRiskFarmsCount = farms.filter(f => f.status === 'Critical').length + alerts.filter(a => a.severity === 'High Severity').length;

  // Chart data from Screen 1
  const healthTrendData = [
    { month: 'Jan', value: 88 },
    { month: 'Feb', value: 86 },
    { month: 'Mar', value: 84 },
    { month: 'Apr', value: 90 },
    { month: 'May', value: 92 },
    { month: 'Jun', value: 91 },
  ];

  // Screen 4 Monthly Diagnostic bar chart data
  const monthlyDiagnosticData = [
    { month: 'Mar', runs: 45, alerts: 12 },
    { month: 'Apr', runs: 62, alerts: 18 },
    { month: 'May', runs: 88, alerts: 20 },
    { month: 'Jun', runs: 106, alerts: 22 },
  ];

  // Pathogens donut calculation
  const donutData = useMemo(() => {
    if (alerts.length === 0) {
      return [{ name: 'No Active Outbreaks (100%)', value: 100, color: '#10b981' }];
    }
    
    // Group alerts by title/disease
    const counts: Record<string, number> = {};
    alerts.forEach(a => {
      counts[a.title] = (counts[a.title] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({
      name: `${name} (${Math.round((value / alerts.length) * 100)}%)`,
      value,
      color: name.includes('Rust') ? '#f59e0b' : name.includes('Whitefly') ? '#ef4444' : '#3b82f6'
    }));
  }, [alerts]);

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition">
      
      {/* Title block */}
      <div className="theme-transition">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Agricultural Intelligence Overview</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">Real-time crop disease diagnostic feed, coordinates, and market indexes</p>
      </div>

      {/* KPI Cards (Matches Screen 1 layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        
        {/* Card 1: Total Farms */}
        <div className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[115px]">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Farms</span>
            <Sprout size={16} className="text-emerald-500" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{totalFarms}</h3>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
              <CheckCircle2 size={11} />
              Area monitored
            </span>
          </div>
        </div>

        {/* Card 2: Farmers */}
        <div className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[115px]">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Farmers</span>
            <Users size={16} className="text-slate-500 dark:text-slate-450" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{farmersCount}</h3>
            <span className="text-[10px] font-bold text-slate-500 mt-1 block">Active connections</span>
          </div>
        </div>

        {/* Card 3: AI Predictions */}
        <div className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[115px]">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">AI Predictions</span>
            <Target size={16} className="text-blue-500" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{predictionsCount}</h3>
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 mt-1 block">98.2% Avg Confidence</span>
          </div>
        </div>

        {/* Card 4: Disease Reports */}
        <div className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[115px]">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Disease Reports</span>
            <AlertTriangle size={16} className="text-amber-500" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{diseaseReportsCount}</h3>
            <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-1 block">Requires attention</span>
          </div>
        </div>

        {/* Card 5: High Risk Farms */}
        <div className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[115px]">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">High Risk Farms</span>
            <ShieldAlert size={16} className="text-red-500" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{highRiskFarmsCount}</h3>
            <span className="text-[10px] font-bold text-red-650 dark:text-red-400 mt-1 block">Immediate action</span>
          </div>
        </div>

      </div>

      {/* Map and Area Chart Row (Screen 1) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Map panel (Col Span 2) */}
        <div className="lg:col-span-2 rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col min-h-[380px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Interactive Outbreak Map</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Select a country to filter agricultural intelligence</p>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center relative mt-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl p-4 border border-slate-200/60 dark:border-slate-800 theme-transition">
            {/* SVG Africa outline matching visual map */}
            <svg viewBox="0 0 200 200" className="w-48 h-48 opacity-85 dark:opacity-60 text-slate-300 dark:text-slate-700 fill-slate-100 dark:fill-slate-900 theme-transition">
              <path d="M72,30 C90,20 120,25 130,40 C140,55 125,75 130,85 C135,95 150,90 155,100 C160,110 145,120 135,135 C125,150 115,165 110,180 C105,190 98,185 92,175 C86,165 80,150 78,140 C76,130 65,122 55,115 C45,108 40,95 45,85 C50,75 42,65 48,55 C54,45 60,40 72,30 Z" className="stroke-slate-250 dark:stroke-slate-800 stroke-[1.5]" />
              {/* Highlight Pins */}
              {farms.length > 0 && (
                <circle cx="110" cy="115" r="4" className="fill-red-500 animate-pulse stroke-white stroke-2" />
              )}
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xs rounded-xl theme-transition">
              <div className="p-3 rounded-full bg-slate-50 dark:bg-slate-950 text-slate-405 border border-slate-200/60 dark:border-slate-800 theme-transition">
                <Target size={20} />
              </div>
              <p className="text-xs font-bold text-slate-750 dark:text-slate-200 mt-2">
                {farms.length === 0 ? 'No countries configured' : `${farms.length} Farm Coordinates Loaded`}
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5 max-w-xs leading-normal">
                {farms.length === 0 ? 'No countries have been configured yet.' : 'Map is matching configured coordinate sectors.'}
              </p>
            </div>
          </div>
        </div>

        {/* Vitality trend Area Chart (Col Span 3) */}
        <div className="lg:col-span-3 rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Crop Health Index Trend</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Monitored crop vitality tracker (%)</p>
          </div>

          <div className="h-[260px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="vitalityColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis domain={[60, 100]} stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : '#ffffff', 
                    borderColor: isDarkMode ? '#1e293b' : '#e2e8f0', 
                    borderRadius: '12px',
                    backdropFilter: isDarkMode ? 'blur(12px)' : 'none',
                    color: isDarkMode ? '#f8fafc' : '#0f172a',
                    boxShadow: isDarkMode ? '0 0 15px -3px rgba(34, 197, 94, 0.1)' : '0 1px 3px rgba(0, 0, 0, 0.05)'
                  }}
                  itemStyle={{ fontSize: '11px', color: isDarkMode ? '#f8fafc' : '#0f172a' }}
                />
                <Area type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2.5} fillOpacity={1} fill="url(#vitalityColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Secondary Chart & Alerts Row (Screen 4 Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Donut Chart panel */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <span className="text-[9px] font-bold text-slate-450 dark:text-slate-400 block uppercase tracking-wider">Hover highlighted countries to inspect metadata</span>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">Disease Distribution Ratio</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">pathogens share index</p>
          </div>

          <div className="h-[200px] w-full flex items-center justify-center my-2 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Active</span>
              <span className="text-[13px] font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                {alerts.length === 0 ? 'Clear' : `${alerts.length} Incidents`}
              </span>
            </div>
          </div>

          {/* Legends list */}
          <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-850 pt-3 theme-transition">
            {donutData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="truncate max-w-[190px]">{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bar chart panel */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Monthly Diagnostic Volume</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Inferences compiled by AI engine</p>
          </div>

          <div className="h-[210px] w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyDiagnosticData} margin={{ top: 10, right: 0, left: -30, bottom: 0 }}>
                <CartesianGrid stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : '#ffffff', 
                    borderColor: isDarkMode ? '#1e293b' : '#e2e8f0', 
                    borderRadius: '12px',
                    color: isDarkMode ? '#f8fafc' : '#0f172a' 
                  }}
                />
                <Legend verticalAlign="bottom" height={24} iconType="circle" wrapperStyle={{ fontSize: '9px', fontWeight: 'bold' }} />
                <Bar name="Disease Alerts" dataKey="alerts" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                <Bar name="Total Runs" dataKey="runs" fill="#22c55e" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Outbreak warning ticker */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Outbreak & Anomaly Alerts</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Real-time agricultural warning stream</p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3.5 my-3.5 pr-1">
            {alerts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-center py-10">
                <CheckCircle2 size={24} className="text-emerald-500 mb-2 opacity-80" />
                <span className="text-xs font-bold">All Fields Clean</span>
                <span className="text-[9px] mt-0.5">No anomaly vectors detected.</span>
              </div>
            ) : (
              alerts.map((alert) => {
                // Apply critical/warning pulse glows in dark mode
                let glowClass = '';
                if (isDarkMode) {
                  glowClass = alert.severity === 'High Severity' ? 'glow-critical' : 'glow-warning';
                }
                return (
                  <div 
                    key={alert.id}
                    className={`p-3.5 rounded-xl border border-slate-250 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/25 flex items-start gap-3 relative group theme-transition ${glowClass}`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 ${
                      alert.severity === 'High Severity' 
                        ? 'bg-red-50 text-red-500 dark:bg-red-950/20 dark:text-red-400 border border-red-150 dark:border-red-900/35' 
                        : 'bg-amber-50 text-amber-500 dark:bg-amber-950/20 dark:text-amber-405 border border-amber-150 dark:border-amber-900/35'
                    }`}>
                      <AlertTriangle size={15} />
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 truncate">{alert.title}</h4>
                        <span className="text-[9px] text-slate-400 font-bold shrink-0">{alert.timestamp}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">{alert.description}</p>
                      
                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex gap-1.5 text-[8.5px] font-bold uppercase tracking-wider">
                          <span className="px-1.5 py-0.5 rounded bg-slate-200/50 dark:bg-slate-800 text-slate-500 dark:text-slate-450 border border-slate-200/20">
                            {alert.zone}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded-full ${
                            alert.severity === 'High Severity' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                          }`}>
                            {alert.severity}
                          </span>
                        </div>
                        
                        <button 
                          onClick={() => resolveAlert(alert.id)}
                          className="text-[8.5px] font-bold text-slate-450 hover:text-emerald-500 dark:hover:text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer uppercase tracking-wider"
                        >
                          Resolve
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

      {/* Bottom Row: Diagnostic Logs & Uploaded samples (Screen 4 Bottom) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Logs Table (Col Span 2) */}
        <div className="lg:col-span-2 rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Recent AI Diagnosis Output</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Telemetry logs of recent diagnostic runs</p>
          </div>

          <div className="flex-1 mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-850 text-[10px] font-extrabold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                  <th className="py-2.5">Date</th>
                  <th className="py-2.5">Crop Type</th>
                  <th className="py-2.5">AI Prediction</th>
                  <th className="py-2.5">Confidence</th>
                  <th className="py-2.5 text-right">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/50 dark:divide-slate-850/50 text-xs font-semibold text-slate-700 dark:text-slate-350">
                {diagnostics.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-55/20 dark:hover:bg-slate-900/20">
                    <td className="py-3 text-slate-400 dark:text-slate-500 text-[11px] font-bold">{log.date}</td>
                    <td className="py-3 text-slate-800 dark:text-slate-200">{log.cropType}</td>
                    <td className="py-3">{log.prediction}</td>
                    <td className="py-3 font-extrabold text-emerald-600 dark:text-emerald-450">{log.confidence}%</td>
                    <td className="py-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-wider ${
                        log.severity === 'High' 
                          ? 'bg-red-50 text-red-500 dark:bg-red-950/25 dark:text-red-400 border border-red-200/50 dark:border-red-900/30' 
                          : log.severity === 'Medium' 
                            ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/25 dark:text-amber-405 border border-amber-200/50 dark:border-amber-900/30' 
                            : 'bg-emerald-50 text-emerald-650 dark:bg-emerald-950/25 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/30'
                      }`}>
                        {log.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Uploaded Samples feed */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col min-h-[300px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Latest Uploaded Samples</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Recent diagnostic leaf visuals</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-5">
            {/* Sample Item 1 */}
            <div className="p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 flex flex-col justify-between h-[155px] text-left theme-transition">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
                  <FileCheck size={14} />
                </div>
                <span className="px-1.5 py-0.5 rounded text-[8.5px] font-extrabold uppercase bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200/55 dark:border-emerald-900/20">
                  NONE
                </span>
              </div>
              <div className="mt-4">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold block uppercase tracking-wider">Maize</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block mt-0.5">Healthy Maize</span>
              </div>
            </div>

            {/* Sample Item 2 */}
            <div className="p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 flex flex-col justify-between h-[155px] text-left theme-transition">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
                  <FileCheck size={14} />
                </div>
                <span className="px-1.5 py-0.5 rounded text-[8.5px] font-extrabold uppercase bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200/55 dark:border-emerald-900/20">
                  NONE
                </span>
              </div>
              <div className="mt-4">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold block uppercase tracking-wider">Maize</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block mt-0.5">Healthy Maize</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
