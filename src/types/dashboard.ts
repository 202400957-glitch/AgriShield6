export type CropCategory = 'Maize (Corn)' | 'Cassava' | 'Coffee' | 'Cocoa' | 'Wheat';

export type RegionalZone = 
  | 'Kenya Rift Valley' 
  | 'Nigeria South' 
  | 'Ghana Volta' 
  | 'Ethiopia Highlands' 
  | 'South Africa Western Cape';

export interface FarmRecord {
  id: string;
  name: string;
  region: string;
  size: number; // Hectares
  crop: CropCategory;
  status: 'Healthy' | 'Warning' | 'Critical';
  created: string;
  coordinates: { lat: number; lng: number };
}

export interface DiagnosticRecord {
  id: string;
  date: string;
  cropType: string;
  prediction: string;
  confidence: number; // e.g. 95%
  severity: 'None' | 'Medium' | 'High';
}

export interface OutbreakAlert {
  id: string;
  title: string;
  timestamp: string; // e.g. "2h ago"
  severity: 'High Severity' | 'Medium Severity' | 'Info';
  zone: string;
  description: string;
}

export interface WeatherPreset {
  location: string;
  regionName: string;
  coords: string;
  temp: string;
  condition: string;
  humidity: number;
  windSpeed: number;
  soilMoisture: number;
  irrigationStatus: 'Moisture Optimal' | 'Moisture Warning' | 'Moisture Deficient';
  irrigationDetails: string;
  forecast: {
    day: string;
    temp: string;
    condition: string;
    precip: string;
    humid: string;
  }[];
}

export interface SystemConfig {
  confidenceThreshold: number;
  modelName: 'AgriShield-v2.1-Core' | 'AgriShield-v3.0-Pro';
  scanInterval: number;
  isSimulating: boolean;
}
