import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardHome } from './pages/DashboardHome';
import { FarmsManagement } from './pages/FarmsManagement';
import { AIDiseaseDetection } from './pages/AIDiseaseDetection';
import { WeatherAdvisor } from './pages/WeatherAdvisor';
import { MarketPriceTrends } from './pages/MarketPriceTrends';
import { ResearchOutbreaks } from './pages/ResearchOutbreaks';
import { AdminPanel } from './pages/AdminPanel';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import './App.css';

function DashboardContent() {
  const { activeTab, toasts, dismissToast, isDarkMode } = useDashboard();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'Overview':
        return <DashboardHome />;
      case 'Farms Management':
        return <FarmsManagement />;
      case 'AI Disease Detection':
        return <AIDiseaseDetection />;
      case 'Weather Advisor':
        return <WeatherAdvisor />;
      case 'Market Price Trends':
        return <MarketPriceTrends />;
      case 'Research & Outbreaks':
        return <ResearchOutbreaks />;
      case 'Admin Panel':
        return <AdminPanel />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className={`min-h-screen flex theme-transition ${
      isDarkMode ? 'dark bg-[#020617] text-slate-100' : 'bg-[#ffffff] text-slate-900'
    }`}>
      
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Panel Content Container */}
      <div className="flex-1 pl-64 flex flex-col min-w-0">
        
        {/* Main Header */}
        <Header />

        {/* Dynamic Viewport View */}
        <main className="flex-1 fade-in-theme">
          {renderActivePage()}
        </main>

      </div>

      {/* Toast Notification Tray (bottom right) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0">
        {toasts?.map((toast: { id: string; message: string; type: 'success' | 'info' | 'warning' }) => (
          <div
            key={toast.id}
            className={`p-4.5 rounded-2xl border flex gap-3 items-start justify-between animate-in slide-in-from-bottom duration-300 theme-transition ${
              isDarkMode 
                ? 'bg-slate-900/80 backdrop-blur-lg border-slate-800 text-slate-100 shadow-[0_0_20px_rgba(0,0,0,0.4)]' 
                : 'bg-white border-slate-200 text-slate-800 shadow-sm'
            }`}
          >
            <div className="flex gap-2.5 items-start">
              <div className="mt-0.5 shrink-0">
                {toast.type === 'success' && <CheckCircle size={16} className="text-emerald-500" />}
                {toast.type === 'warning' && <AlertTriangle size={16} className="text-amber-500" />}
                {toast.type === 'info' && <Info size={16} className="text-blue-500" />}
              </div>
              <div>
                <p className="text-xs font-bold leading-normal">{toast.message}</p>
              </div>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="p-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-655 dark:hover:text-slate-200 cursor-pointer theme-transition border border-transparent"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
