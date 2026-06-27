import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Search, Bell, Sun, Moon, Activity } from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    isDarkMode, 
    toggleTheme, 
    alerts 
  } = useDashboard();

  const activeAlertsCount = alerts.length;

  return (
    <header className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] flex items-center justify-between px-8 sticky top-0 z-35 theme-transition">
      
      {/* Search Input Box */}
      <div className="relative w-80">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400 dark:text-slate-550">
          <Search size={15} />
        </span>
        <input
          type="text"
          placeholder="Search crop indices, farms, articles"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-10 pl-10 pr-4 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 placeholder-slate-450 dark:placeholder-slate-500 border border-slate-200/60 dark:border-slate-800 focus:outline-none focus:border-emerald-500/50 theme-transition"
        />
      </div>

      {/* Action Tray */}
      <div className="flex items-center gap-5">
        
        {/* Status Pill matching screen tags */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-450 theme-transition">
          <Activity size={12} className="text-emerald-500 animate-pulse" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
            Engine Status: <strong className="text-emerald-600 dark:text-emerald-400">Online</strong>
          </span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 theme-transition cursor-pointer"
          title="Toggle Light/Dark Theme"
        >
          {isDarkMode ? <Sun size={15} className="text-amber-500" /> : <Moon size={15} />}
        </button>

        {/* Notifications Icon with dynamic badge */}
        <button
          onClick={() => alert(`Active reports needing review: ${activeAlertsCount}`)}
          className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 theme-transition relative cursor-pointer"
        >
          <Bell size={15} />
          {activeAlertsCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-white dark:border-slate-900 animate-pulse" />
          )}
        </button>

        {/* User context indicator */}
        <div className="flex flex-col text-right theme-transition">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">System</span>
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block -mt-0.5">Admin</span>
        </div>

      </div>
    </header>
  );
};
