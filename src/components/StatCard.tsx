import React, { useEffect, useState, useMemo } from 'react';
import { ArrowUpRight, ArrowDownRight, Equal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend: string;
  trendDirection: 'up' | 'down' | 'neutral';
  color: 'emerald' | 'cyan' | 'red' | 'yellow';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon: Icon,
  trend,
  trendDirection,
  color,
}) => {
  const [pulse, setPulse] = useState(false);

  // Trigger a brief number glow animation when value updates
  useEffect(() => {
    setPulse(true);
    const timer = setTimeout(() => setPulse(false), 800);
    return () => clearTimeout(timer);
  }, [value]);

  // Generate dynamic sparkline path
  const sparkData = useMemo(() => {
    const seed = label.charCodeAt(0) + label.charCodeAt(label.length - 1);
    const data = [];
    let val = 50;
    for (let i = 0; i < 9; i++) {
      const change = Math.sin(seed + i) * 12 + Math.cos(i * 1.8) * 8;
      val = Math.max(15, Math.min(85, val + change));
      data.push({ pv: Math.round(val) });
    }
    return data;
  }, [label]);

  const colorMap = {
    emerald: {
      text: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      glow: 'glow-emerald',
      iconColor: 'text-emerald-400',
    },
    cyan: {
      text: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      glow: 'glow-teal',
      iconColor: 'text-cyan-400',
    },
    red: {
      text: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      glow: 'glow-red',
      iconColor: 'text-red-400',
    },
    yellow: {
      text: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/20',
      glow: 'glow-teal',
      iconColor: 'text-yellow-400',
    },
  };

  const currentColors = colorMap[color];

  return (
    <div className={`p-5 rounded-2xl border transition-all duration-300 glass-panel glass-panel-hover flex flex-col justify-between h-[160px]`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
        <div className={`p-2 rounded-xl border ${currentColors.bg} ${currentColors.border} ${currentColors.iconColor}`}>
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-2 flex items-baseline justify-between">
        <h3 className={`text-2xl font-extrabold text-slate-100 tracking-tight transition-all duration-300 ${
          pulse ? `${currentColors.text} scale-105 filter drop-shadow-[0_0_6px_rgba(34,197,94,0.4)]` : ''
        }`}>
          {value}
        </h3>
        
        {/* Trend Indicator */}
        <div className="flex items-center gap-1">
          <span className={`text-[10px] font-extrabold flex items-center px-2 py-0.5 rounded-full ${
            trendDirection === 'up'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : trendDirection === 'down'
                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                : 'bg-slate-800 text-slate-400 border border-slate-750'
          }`}>
            {trendDirection === 'up' && <ArrowUpRight size={10} className="mr-0.5" />}
            {trendDirection === 'down' && <ArrowDownRight size={10} className="mr-0.5" />}
            {trendDirection === 'neutral' && <Equal size={10} className="mr-0.5" />}
            {trend}
          </span>
        </div>
      </div>

      {/* Sparkline Area */}
      <div className="h-8 w-full mt-2 relative overflow-hidden opacity-75">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Area
              type="monotone"
              dataKey="pv"
              stroke={color === 'emerald' ? '#10b981' : color === 'cyan' ? '#06b6d4' : color === 'red' ? '#ef4444' : '#eab308'}
              strokeWidth={1.5}
              fillOpacity={0.08}
              fill={color === 'emerald' ? '#10b981' : color === 'cyan' ? '#06b6d4' : color === 'red' ? '#ef4444' : '#eab308'}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
