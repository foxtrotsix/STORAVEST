export interface SensorReading {
  timestamp: string;
  main_controller_id: string;
  sensor_module_id: string;
  humidity: number | null;
  temperature: number | null;
  CO2: number | null;
  refreshable_token: string;
}

export type ControllerStatus = 'ACTIVE' | 'DISCONNECTED';
export type HealthStatus = 'HEALTH' | 'WARNING' | 'DECAY';

export interface MainController {
  id: string;
  name: string;
  location: [number, number];
  status: ControllerStatus;
  health: HealthStatus;
  sensorModules: SensorModule[];
}

export interface SensorModule {
  id: string;
  name: string;
  humidity: number | null;
  temperature: number | null;
  co2: number | null;
  token: string;
  lastSeen: string;
}

export interface AnalyticsData {
  timestamp: string;
  controller_id: string;
  avgCO2: number;
  avgHumidity: number;
  avgTemperature: number;
}

export type AiPrediction = 'STABLE' | 'INCREASING' | 'DECREASING' | 'CRITICAL';

export interface AiStatus {
  timestamp: string;
  co2Prediction: AiPrediction;
  humidityPrediction: AiPrediction;
  temperaturePrediction: AiPrediction;
  confidence: number;
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
  whatsapp: string;
}
