import React, { createContext, useContext, useState, useEffect } from 'react';
import type { FarmRecord, DiagnosticRecord, OutbreakAlert, WeatherPreset, SystemConfig } from '../types/dashboard';
import { INITIAL_DIAGNOSTICS, INITIAL_ALERTS, WEATHER_PRESETS } from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface DashboardContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  farms: FarmRecord[];
  addFarm: (name: string, region: string, size: number, crop: string) => void;
  diagnostics: DiagnosticRecord[];
  runDiagnostics: (cropType: string, presetName?: string) => void;
  alerts: OutbreakAlert[];
  resolveAlert: (id: string) => void;
  selectedWeather: WeatherPreset;
  setSelectedWeatherByLocation: (location: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  config: SystemConfig;
  updateConfig: (newConfig: Partial<SystemConfig>) => void;
  isScanning: boolean;
  scanResult: { prediction: string; confidence: number; severity: 'None' | 'Medium' | 'High'; remedy: string } | null;
  toasts: Toast[];
  dismissToast: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<string>('Overview');
  const [farms, setFarms] = useState<FarmRecord[]>([]);
  const [diagnostics, setDiagnostics] = useState<DiagnosticRecord[]>(INITIAL_DIAGNOSTICS);
  const [alerts, setAlerts] = useState<OutbreakAlert[]>(INITIAL_ALERTS);
  const [selectedWeather, setSelectedWeather] = useState<WeatherPreset>(WEATHER_PRESETS[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Theme Toggle: Managed globally and persisted in localStorage
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('agrishield-theme');
    return savedTheme === 'dark';
  });
  const [toasts, setToasts] = useState<Toast[]>([]);

  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<{ prediction: string; confidence: number; severity: 'None' | 'Medium' | 'High'; remedy: string } | null>(null);

  const [config, setConfig] = useState<SystemConfig>({
    confidenceThreshold: 90,
    modelName: 'AgriShield-v3.0-Pro',
    scanInterval: 8,
    isSimulating: false // Turn off by default to match visual screenshots state, but toggleable
  });

  const addToast = (message: string, type: 'success' | 'info' | 'warning') => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Apply dark mode styling class to document
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('agrishield-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const setSelectedWeatherByLocation = (location: string) => {
    const preset = WEATHER_PRESETS.find(w => w.location === location);
    if (preset) {
      setSelectedWeather(preset);
    }
  };

  const addFarm = (name: string, region: string, size: number, crop: any) => {
    const newFarm: FarmRecord = {
      id: `FRM-${Math.floor(100 + Math.random() * 900)}`,
      name,
      region,
      size,
      crop,
      status: 'Healthy',
      created: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      coordinates: { lat: 1.35 + Math.random() * 5, lng: 32.5 + Math.random() * 5 }
    };
    setFarms((prev) => [...prev, newFarm]);
    addToast(`Monitored farm "${name}" successfully registered.`, 'success');
  };

  const runDiagnostics = (cropType: string, presetName?: string) => {
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      
      let prediction = 'Healthy Crop';
      let confidence = 96;
      let severity: 'None' | 'Medium' | 'High' = 'None';
      let remedy = 'Maintain current irrigation and standard nutrient feeds. No action required.';

      if (presetName === 'Coffee Rust Spot') {
        prediction = 'Coffee Leaf Rust Detected';
        confidence = 94;
        severity = 'High';
        remedy = 'Apply preventive copper-based fungicides immediately. Prune lower branches for airflow.';
      } else if (presetName === 'Cassava Mosaic') {
        prediction = 'Cassava Mosaic Disease';
        confidence = 91;
        severity = 'Medium';
        remedy = 'Uproot infected stems immediately. Source virus-free stem cuttings for next seeding cycle.';
      } else if (cropType.includes('Maize') && presetName !== 'Healthy Maize') {
        const rolls = Math.random() > 0.5;
        if (rolls) {
          prediction = 'Maize Lethal Necrosis Virus';
          confidence = 88;
          severity = 'High';
          remedy = 'Enforce rotation window using non-grasses. Spray selectively for insect vectors.';
        }
      }

      setScanResult({ prediction, confidence, severity, remedy });

      // Add to diagnostics list
      const newRecord: DiagnosticRecord = {
        id: `DIAG-${Math.floor(8300 + Math.random() * 1000)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        cropType: cropType.split(' ')[0], // Grab first word
        prediction,
        confidence,
        severity
      };
      setDiagnostics((prev) => [newRecord, ...prev]);

      // Trigger toasts notifications
      if (severity !== 'None') {
        addToast(`Pathogen anomaly detected: ${prediction}!`, 'warning');
      } else {
        addToast(`Foliage scan completed: Healthy.`, 'success');
      }

      // If infected, add alert dynamically
      if (severity !== 'None') {
        const newAlert: OutbreakAlert = {
          id: `ALT-${Math.floor(202 + Math.random() * 99)}`,
          title: prediction + ' Flagged',
          timestamp: 'Just now',
          severity: severity === 'High' ? 'High Severity' : 'Medium Severity',
          zone: 'West Sector',
          description: `AI diagnostic flagged ${prediction} anomaly.`
        };
        setAlerts((prev) => [newAlert, ...prev]);
      }
    }, 1500);
  };

  const resolveAlert = (id: string) => {
    setAlerts((prev) => prev.filter(a => a.id !== id));
    addToast(`Outbreak report ${id} has been resolved.`, 'success');
  };

  const updateConfig = (newConfig: Partial<SystemConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }));
  };

  // Background scanning simulation loop
  useEffect(() => {
    if (!config.isSimulating) return;

    const timer = setInterval(() => {
      // Simulate random diagnostics
      const cropsList = ['Maize (Corn)', 'Cassava', 'Coffee', 'Cocoa'];
      const randomCrop = cropsList[Math.floor(Math.random() * cropsList.length)];
      const isAnomalous = Math.random() > 0.6; // 40% anomaly rate
      
      const diagId = `DIAG-${Math.floor(8300 + Math.random() * 1000)}`;
      const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      let prediction = `Healthy ${randomCrop.split(' ')[0]}`;
      let confidence = Math.floor(92 + Math.random() * 7);
      let severity: 'None' | 'Medium' | 'High' = 'None';

      if (isAnomalous) {
        confidence = Math.floor(82 + Math.random() * 12);
        if (randomCrop.startsWith('Maize')) {
          prediction = 'Maize Lethal Necrosis';
          severity = 'High';
        } else if (randomCrop.startsWith('Cassava')) {
          prediction = 'Cassava Mosaic';
          severity = 'Medium';
        } else if (randomCrop.startsWith('Coffee')) {
          prediction = 'Coffee Leaf Rust';
          severity = 'High';
        } else {
          prediction = 'Cocoa Black Pod';
          severity = 'Medium';
        }
      }

      const newRecord: DiagnosticRecord = {
        id: diagId,
        date: dateStr,
        cropType: randomCrop.split(' ')[0],
        prediction,
        confidence,
        severity
      };

      setDiagnostics((prev) => [newRecord, ...prev.slice(0, 19)]);

      if (severity !== 'None' && Math.random() > 0.5) {
        // 50% chance to trigger alert
        const alertId = `ALT-${Math.floor(205 + Math.random() * 99)}`;
        const newAlert: OutbreakAlert = {
          id: alertId,
          title: `${prediction} Detection`,
          timestamp: '1m ago',
          severity: severity === 'High' ? 'High Severity' : 'Medium Severity',
          zone: 'Monitored Fields',
          description: `Telemetry detected ${prediction} signatures.`
        };
        setAlerts((prev) => [newAlert, ...prev]);
        addToast(`Background Scan: Flagged ${prediction}!`, 'warning');
      }

    }, config.scanInterval * 1000);

    return () => clearInterval(timer);
  }, [config.isSimulating, config.scanInterval]);

  return (
    <DashboardContext.Provider
      value={{
        activeTab,
        setActiveTab,
        farms,
        addFarm,
        diagnostics,
        runDiagnostics,
        alerts,
        resolveAlert,
        selectedWeather,
        setSelectedWeatherByLocation,
        searchQuery,
        setSearchQuery,
        isDarkMode,
        toggleTheme,
        config,
        updateConfig,
        isScanning,
        scanResult,
        toasts,
        dismissToast
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
