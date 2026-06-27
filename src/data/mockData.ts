import type { WeatherPreset, DiagnosticRecord, OutbreakAlert } from '../types/dashboard';

export const INITIAL_DIAGNOSTICS: DiagnosticRecord[] = [
  {
    id: 'DIAG-8291',
    date: 'Jun 26',
    cropType: 'Maize',
    prediction: 'Healthy Maize',
    confidence: 95,
    severity: 'None'
  },
  {
    id: 'DIAG-8290',
    date: 'Jun 26',
    cropType: 'Maize',
    prediction: 'Healthy Maize',
    confidence: 95,
    severity: 'None'
  }
];

export const INITIAL_ALERTS: OutbreakAlert[] = [
  {
    id: 'ALT-201',
    title: 'Rust Outbreak Alert',
    timestamp: '2h ago',
    severity: 'High Severity',
    zone: 'East Zone',
    description: 'High risk weather signals CLR spreading in Coffee zones.'
  },
  {
    id: 'ALT-200',
    title: 'Cassava Whitefly Vector Surge',
    timestamp: '1d ago',
    severity: 'Medium Severity',
    zone: 'Coastal Plain',
    description: 'Whitefly populations rising. CMD alerts active.'
  }
];

export const WEATHER_PRESETS: WeatherPreset[] = [
  {
    location: 'Kampala, Uganda',
    regionName: 'EAST AFRICA (MONSOON ZONE)',
    coords: '0.34, 32.58',
    temp: '21.6°C',
    condition: 'Showers',
    humidity: 58,
    windSpeed: 12,
    soilMoisture: 49.2,
    irrigationStatus: 'Moisture Optimal',
    irrigationDetails: 'No immediate irrigation required for Maize.',
    forecast: [
      { day: 'MON', temp: '28.3°C', condition: 'Partly Cloudy', precip: '4%', humid: '44%' },
      { day: 'TUE', temp: '28.3°C', condition: 'Partly Cloudy', precip: '10%', humid: '46%' },
      { day: 'WED', temp: '27.8°C', condition: 'Partly Cloudy', precip: '20%', humid: '62%' },
      { day: 'THU', temp: '22°C', condition: 'Windy', precip: '7%', humid: '47%' },
      { day: 'FRI', temp: '28.1°C', condition: 'Thunderstorms', precip: '82%', humid: '92%' },
      { day: 'SAT', temp: '22.9°C', condition: 'Thunderstorms', precip: '15%', humid: '93%' },
      { day: 'SUN', temp: '25.8°C', condition: 'Showers', precip: '8%', humid: '72%' }
    ]
  },
  {
    location: 'Lagos, Nigeria',
    regionName: 'WEST AFRICA (COASTAL BASIN)',
    coords: '6.52, 3.37',
    temp: '29.4°C',
    condition: 'Humid / Sunny',
    humidity: 78,
    windSpeed: 18,
    soilMoisture: 32.1,
    irrigationStatus: 'Moisture Warning',
    irrigationDetails: 'Mild moisture warning. Plan irrigation within 24 hours for Cassava crops.',
    forecast: [
      { day: 'MON', temp: '30.1°C', condition: 'Sunny', precip: '12%', humid: '75%' },
      { day: 'TUE', temp: '31.2°C', condition: 'Sunny', precip: '8%', humid: '70%' },
      { day: 'WED', temp: '29.8°C', condition: 'Partly Cloudy', precip: '25%', humid: '79%' },
      { day: 'THU', temp: '28.5°C', condition: 'Showers', precip: '60%', humid: '85%' },
      { day: 'FRI', temp: '29.0°C', condition: 'Partly Cloudy', precip: '40%', humid: '80%' },
      { day: 'SAT', temp: '30.5°C', condition: 'Sunny', precip: '15%', humid: '72%' },
      { day: 'SUN', temp: '31.0°C', condition: 'Sunny', precip: '10%', humid: '68%' }
    ]
  },
  {
    location: 'Addis Ababa, Ethiopia',
    regionName: 'EAST AFRICA (HIGHLAND REGION)',
    coords: '9.03, 38.74',
    temp: '18.2°C',
    condition: 'Overcast',
    humidity: 65,
    windSpeed: 9,
    soilMoisture: 58.4,
    irrigationStatus: 'Moisture Optimal',
    irrigationDetails: 'High baseline soil moisture. Zero watering necessary for Coffee trees.',
    forecast: [
      { day: 'MON', temp: '19.5°C', condition: 'Cloudy', precip: '15%', humid: '62%' },
      { day: 'TUE', temp: '18.8°C', condition: 'Overcast', precip: '22%', humid: '68%' },
      { day: 'WED', temp: '17.4°C', condition: 'Light Rain', precip: '70%', humid: '85%' },
      { day: 'THU', temp: '18.0°C', condition: 'Cloudy', precip: '30%', humid: '75%' },
      { day: 'FRI', temp: '19.2°C', condition: 'Partly Cloudy', precip: '10%', humid: '60%' },
      { day: 'SAT', temp: '20.1°C', condition: 'Sunny intervals', precip: '5%', humid: '58%' },
      { day: 'SUN', temp: '18.5°C', condition: 'Cloudy', precip: '20%', humid: '64%' }
    ]
  },
  {
    location: 'Cape Town, South Africa',
    regionName: 'SOUTHERN AFRICA (MEDITERRANEAN)',
    coords: '-33.92, 18.42',
    temp: '15.3°C',
    condition: 'Windy / Sunny',
    humidity: 50,
    windSpeed: 28,
    soilMoisture: 24.5,
    irrigationStatus: 'Moisture Deficient',
    irrigationDetails: 'Moisture deficit detected. Trigger crop irrigation sequence immediately for Wheat fields.',
    forecast: [
      { day: 'MON', temp: '16.0°C', condition: 'Sunny', precip: '2%', humid: '48%' },
      { day: 'TUE', temp: '15.5°C', condition: 'Partly Cloudy', precip: '15%', humid: '52%' },
      { day: 'WED', temp: '14.2°C', condition: 'Showers', precip: '80%', humid: '88%' },
      { day: 'THU', temp: '13.8°C', condition: 'Windy / Rain', precip: '95%', humid: '92%' },
      { day: 'FRI', temp: '14.5°C', condition: 'Cloudy', precip: '20%', humid: '70%' },
      { day: 'SAT', temp: '16.2°C', condition: 'Sunny', precip: '0%', humid: '50%' },
      { day: 'SUN', temp: '17.0°C', condition: 'Sunny', precip: '0%', humid: '45%' }
    ]
  }
];

export const MAP_COUNTRIES = [
  { id: 'KEN', name: 'Kenya', farmsCount: 0, healthy: true },
  { id: 'NGA', name: 'Nigeria', farmsCount: 0, healthy: true },
  { id: 'GHA', name: 'Ghana', farmsCount: 0, healthy: true },
  { id: 'ETH', name: 'Ethiopia', farmsCount: 0, healthy: true },
  { id: 'ZAF', name: 'South Africa', farmsCount: 0, healthy: true }
];
