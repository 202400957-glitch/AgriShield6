import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  LayoutGrid, 
  Sprout, 
  Target, 
  CloudSun, 
  TrendingUp, 
  BookOpen, 
  ShieldAlert, 
  User, 
  LogOut,
  Leaf
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, isDarkMode } = useDashboard();

  const navItems = [
    { id: 'Overview', name: 'Overview', icon: LayoutGrid },
    { id: 'Farms Management', name: 'Farms Management', icon: Sprout },
    { id: 'AI Disease Detection', name: 'AI Disease Detection', icon: Target },
    { id: 'Weather Advisor', name: 'Weather Advisor', icon: CloudSun },
    { id: 'Market Price Trends', name: 'Market Price Trends', icon: TrendingUp },
    { id: 'Research & Outbreaks', name: 'Research & Outbreaks', icon: BookOpen },
    { id: 'Admin Panel', name: 'Admin Panel', icon: ShieldAlert },
  ];

  return (
    <aside className="w-64 fixed top-0 bottom-0 left-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] flex flex-col justify-between z-40 theme-transition">
      
      {/* Brand logo container matching screens 1-5 */}
      <div className="h-20 px-6 border-b border-slate-100 dark:border-slate-900 flex items-center gap-3 shrink-0 theme-transition">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 flex items-center justify-center border border-emerald-500/20">
          <Leaf size={18} className="fill-emerald-500/10" />
        </div>
        <div>
          <span className="font-extrabold text-slate-800 dark:text-slate-100 tracking-tight text-[16px] block leading-tight">AgriShield</span>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-450 font-extrabold uppercase tracking-wider block mt-0.5">Africa Intelligence</span>
        </div>
      </div>

      {/* Navigation menu list */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-semibold tracking-wide border cursor-pointer theme-transition ${
                isActive
                  ? isDarkMode
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/35 glow-active neon-border'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-100 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-850 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/50 border-transparent'
              }`}
            >
              <Icon 
                size={18} 
                className={isActive ? (isDarkMode ? 'text-emerald-450' : 'text-emerald-650') : 'text-slate-400 dark:text-slate-500'} 
              />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* User profile & Logout tray at the bottom */}
      <div className="p-4 border-t border-slate-150 dark:border-slate-900 space-y-3.5 shrink-0 bg-slate-50/50 dark:bg-slate-950/20 theme-transition">
        
        {/* User profile pill */}
        <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-850 theme-transition">
          <div className="w-9 h-9 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-450 flex items-center justify-center shrink-0">
            <User size={16} />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block truncate">System Administrator</span>
            <span className="text-[9px] text-slate-500 dark:text-slate-500 font-semibold block uppercase tracking-wider mt-0.5">Role: Admin</span>
          </div>
        </div>

        {/* Red sign-out link */}
        <button
          onClick={() => alert('Demo Mode: Session cannot be destroyed.')}
          className="w-full flex items-center gap-2.5 px-3 py-1 text-xs font-bold text-red-500 dark:text-red-400 hover:text-red-655 dark:hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>

      </div>

    </aside>
  );
};
