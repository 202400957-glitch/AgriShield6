import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { WEATHER_PRESETS } from '../data/mockData';
import { 
  CloudSun, 
  CloudRain, 
  Sun, 
  Wind, 
  Thermometer, 
  Droplets,
  CheckCircle,
  AlertTriangle,
  FlameKindling
} from 'lucide-react';

export const WeatherAdvisor: React.FC = () => {
  const { selectedWeather, setSelectedWeatherByLocation, isDarkMode } = useDashboard();
  
  // Selection index for forecast days highlights
  const [activeDayIdx, setActiveDayIdx] = useState(0);

  const getConditionIcon = (condition: string, size = 24) => {
    const cond = condition.toLowerCase();
    if (cond.includes('shower') || cond.includes('rain') || cond.includes('thunder')) {
      return <CloudRain size={size} className="text-blue-500" />;
    } else if (cond.includes('cloud') || cond.includes('overcast')) {
      return <CloudSun size={size} className="text-slate-400" />;
    } else {
      return <Sun size={size} className="text-amber-500" />;
    }
  };

  const getMoistureStatusStyles = (status: string) => {
    if (status.includes('Optimal')) {
      return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450 border border-emerald-200/50 dark:border-emerald-900/30';
    } else if (status.includes('Warning')) {
      return 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450 border border-amber-200/50 dark:border-amber-900/30';
    } else {
      return 'bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-450 border border-red-200/50 dark:border-red-900/30';
    }
  };

  const getMoistureIcon = (status: string) => {
    if (status.includes('Optimal')) {
      return <CheckCircle size={14} className="text-emerald-500" />;
    } else if (status.includes('Warning')) {
      return <AlertTriangle size={14} className="text-amber-500" />;
    } else {
      return <FlameKindling size={14} className="text-red-500 animate-pulse" />;
    }
  };

  return (
    <div className="p-8 space-y-8 bg-[#ffffff] dark:bg-[#020617] min-h-[calc(100vh-80px)] theme-transition">
      
      {/* Header Info matching Screen 5 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Weather & Smart Irrigation Advisor</h2>
          <p className="text-xs text-slate-500 font-medium mt-1">Location-based climate tracking and smart moisture recommendations for African agricultural zones</p>
        </div>

        {/* Preset Selector dropdown on top right */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Region Preset:</span>
          <select
            value={selectedWeather.location}
            onChange={(e) => setSelectedWeatherByLocation(e.target.value)}
            className="h-10 text-xs rounded-xl bg-white dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 px-3.5 focus:outline-none focus:border-emerald-500/50 shadow-sm cursor-pointer theme-transition"
          >
            {WEATHER_PRESETS.map((preset) => (
              <option key={preset.location} value={preset.location}>Default presets ({preset.location.split(',')[0]})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Weather split cards grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weather box (Col Span 2) */}
        <div className="lg:col-span-2 rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-450 uppercase tracking-wider">
                {selectedWeather.regionName}
              </span>
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                @ {selectedWeather.coords}
              </span>
            </div>
            
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 mt-2">{selectedWeather.location}</h3>
          </div>

          <div className="flex items-center gap-6 my-4">
            <div className="p-4 rounded-full bg-slate-50 dark:bg-slate-950/60 border border-slate-200/40 text-slate-700 theme-transition">
              {getConditionIcon(selectedWeather.condition, 45)}
            </div>
            <div>
              <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight block">
                {selectedWeather.temp}
              </span>
              <span className="text-xs text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider block mt-0.5">
                {selectedWeather.condition}
              </span>
            </div>
          </div>

          {/* Details row */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-850 flex flex-wrap gap-x-6 gap-y-2 items-center text-[10px] font-bold text-slate-500 uppercase tracking-wider theme-transition">
            <div className="flex items-center gap-1">
              <Thermometer size={12} className="text-slate-400" />
              <span>Ambient Temp: <strong>{selectedWeather.temp}</strong></span>
            </div>
            <div className="flex items-center gap-1">
              <Droplets size={12} className="text-slate-400" />
              <span>Humidity: <strong>{selectedWeather.humidity}%</strong></span>
            </div>
            <div className="flex items-center gap-1">
              <Wind size={12} className="text-slate-400" />
              <span>Wind Speed: <strong>{selectedWeather.windSpeed} km/h</strong></span>
            </div>
          </div>
        </div>

        {/* Smart Irrigation Advisor */}
        <div className="rounded-2xl premium-card card-light dark:card-dark p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Droplets size={15} className="text-emerald-500" />
              Smart Irrigation advisor
            </h3>
            
            <div className="mt-3.5 space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <span>Soil Moisture Level</span>
                <span className="text-emerald-600 dark:text-emerald-450 font-extrabold">{selectedWeather.soilMoisture}%</span>
              </div>
              
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden theme-transition">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                  style={{ width: `${selectedWeather.soilMoisture}%` }} 
                />
              </div>
            </div>
          </div>

          <div className="mt-3.5 space-y-3">
            <div className={`p-2.5 rounded-xl flex items-center gap-2 text-[10px] font-bold theme-transition ${getMoistureStatusStyles(selectedWeather.irrigationStatus)}`}>
              {getMoistureIcon(selectedWeather.irrigationStatus)}
              <span>{selectedWeather.irrigationStatus} • {selectedWeather.irrigationDetails}</span>
            </div>
            
            <div className="p-3 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-200/60 dark:border-slate-850 rounded-xl text-[10px] leading-normal font-semibold text-slate-500 theme-transition">
              <span className="text-slate-405 dark:text-slate-500 block uppercase font-bold text-[8.5px] tracking-wider mb-0.5">Recommendation details</span>
              {selectedWeather.irrigationDetails.includes('Optimal')
                ? `Soil moisture is adequate (${selectedWeather.soilMoisture}%). No immediate watering is needed. Inspect soil conditions again in 48 hours.`
                : selectedWeather.irrigationDetails.includes('deficit')
                  ? `Moisture deficit flagged. Execute system irrigation grid controls immediately. Crop health index might suffer decay if dry spell exceeds 72 hours.`
                  : `Plan standard watering schedule. Water at sunrise/sunset window to maximize moisture conservation indices.`
              }
            </div>
          </div>
        </div>

      </div>

      {/* 7-Day Regional Climate Forecast Card */}
      <div className="rounded-2xl premium-card card-light dark:card-dark p-6 space-y-5">
        <div>
          <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200">7-Day Regional Climate Forecast</h3>
          <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Climate metrics compiled across local sensor fields</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {selectedWeather.forecast.map((dayForecast, idx) => {
            const isToday = idx === activeDayIdx;
            return (
              <div
                key={dayForecast.day}
                onClick={() => setActiveDayIdx(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer text-center space-y-3.5 ${
                  isToday
                    ? isDarkMode
                      ? 'bg-emerald-500/10 border-emerald-500/35 glow-active neon-border text-slate-200 scale-102 border'
                      : 'bg-emerald-500/5 border-emerald-500/35 text-slate-800 scale-102 shadow-[0_0_15px_-5px_rgba(34,197,94,0.12)] border'
                    : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200/55 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:border-slate-350 hover:bg-slate-50'
                }`}
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider block">{dayForecast.day}</span>
                
                <div className="flex items-center justify-center p-2 rounded-full bg-white dark:bg-slate-900 w-10 h-10 mx-auto shadow-xs border border-slate-100/50 dark:border-slate-850 theme-transition">
                  {getConditionIcon(dayForecast.condition, 16)}
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-extrabold block text-slate-800 dark:text-slate-200">{dayForecast.temp}</span>
                  <span className="text-[9px] text-slate-500 font-medium block truncate max-w-full">{dayForecast.condition}</span>
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-850 text-[9px] font-bold text-slate-400 space-y-0.5 theme-transition">
                  <span className="block">Precip: {dayForecast.precip}</span>
                  <span className="block">Humid: {dayForecast.humid}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
