import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  CartesianGrid
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, BarChart2 } from 'lucide-react';

export const MarketPriceTrends: React.FC = () => {
  const { isDarkMode } = useDashboard();

  const priceHistoryData = [
    { month: 'Jul', Maize: 280, Coffee: 1450, Cocoa: 2100, Cassava: 95 },
    { month: 'Aug', Maize: 295, Coffee: 1480, Cocoa: 2150, Cassava: 92 },
    { month: 'Sep', Maize: 310, Coffee: 1520, Cocoa: 2200, Cassava: 98 },
    { month: 'Oct', Maize: 305, Coffee: 1510, Cocoa: 2180, Cassava: 104 },
    { month: 'Nov', Maize: 290, Coffee: 1490, Cocoa: 2250, Cassava: 110 },
    { month: 'Dec', Maize: 320, Coffee: 1550, Cocoa: 2320, Cassava: 115 },
    { month: 'Jan', Maize: 340, Coffee: 1580, Cocoa: 2380, Cassava: 122 },
    { month: 'Feb', Maize: 355, Coffee: 1610, Cocoa: 2420, Cassava: 118 },
    { month: 'Mar', Maize: 360, Coffee: 1650, Cocoa: 2480, Cassava: 125 },
    { month: 'Apr', Maize: 345, Coffee: 1620, Cocoa: 2510, Cassava: 121 },
    { month: 'May', Maize: 330, Coffee: 1640, Cocoa: 2580, Cassava: 128 },
    { month: 'Jun', Maize: 350, Coffee: 1680, Cocoa: 2650, Cassava: 135 }
  ];

  const commodities = [
    { name: 'Coffee (Arabica)', price: '$3,680 / MT', change: '+4.8%', up: true, color: '#f59e0b' },
    { name: 'Cocoa (Bulk)', price: '$2,650 / MT', change: '+12.4%', up: true, color: '#a855f7' },
    { name: 'Maize (White)', price: '$350 / MT', change: '-2.1%', up: false, color: '#22c55e' },
    { name: 'Cassava (Tuber)', price: '$135 / MT', change: '+1.5%', up: true, color: '#3b82f6' }
  ];

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Market Price Trends</h2>
        <p className="text-xs text-slate-500 font-medium mt-1">International and regional market price index logs for monitored crop classifications</p>
      </div>

      {/* Commodity Pricing cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {commodities.map((crop) => (
          <div key={crop.name} className="p-5 rounded-2xl premium-card card-light dark:card-dark flex flex-col justify-between h-[125px]">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">{crop.name}</span>
              <DollarSign size={15} style={{ color: crop.color }} />
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <h3 className="text-xl font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">{crop.price}</h3>
              <span className={`text-[10px] font-bold flex items-center px-1.5 py-0.5 rounded-full ${
                crop.up 
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/25 dark:text-emerald-450' 
                  : 'bg-red-50 text-red-500 dark:bg-red-950/25 dark:text-red-400'
              }`}>
                {crop.up ? <TrendingUp size={10} className="mr-0.5" /> : <TrendingDown size={10} className="mr-0.5" />}
                {crop.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recharts Pricing Matrix */}
      <div className="rounded-2xl premium-card card-light dark:card-dark p-6 space-y-5">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
          <BarChart2 size={16} className="text-emerald-500" />
          12-Month Market Value Index (USD/MT)
        </h3>

        <div className="h-[320px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceHistoryData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : '#ffffff', 
                  borderColor: isDarkMode ? '#1e293b' : '#e2e8f0', 
                  borderRadius: '12px',
                  color: isDarkMode ? '#f8fafc' : '#0f172a' 
                }}
              />
              <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
              <Line type="monotone" dataKey="Coffee" stroke="#f59e0b" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Cocoa" stroke="#a855f7" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Maize" stroke="#22c55e" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Cassava" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
