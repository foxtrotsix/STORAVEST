import type { SensorReading, MainController, SensorModule, AnalyticsData, AiStatus, Contact } from '@/lib/types';

const MAIN_CONTROLLERS = [
  'YBA_01', 'YBA_02', 'YBA_03', 'YBA_04',
  'KCD_01', 'KCD_02', 'KCD_03',
  'NRP_01', 'NRP_02', 'NRP_03',
];

const LOCATIONS: Record<string, [number, number]> = {
  YBA_01: [-6.2088, 106.8456],
  YBA_02: [-6.2500, 106.8300],
  YBA_03: [-6.2200, 106.8600],
  YBA_04: [-6.1900, 106.8200],
  KCD_01: [-7.2500, 112.7500],
  KCD_02: [-7.2800, 112.7200],
  KCD_03: [-7.2300, 112.7800],
  NRP_01: [-7.8000, 110.3800],
  NRP_02: [-7.8200, 110.3500],
  NRP_03: [-7.7700, 110.4000],
};

function generateValue(base: number, variance: number, min: number, max: number, random = Math.random): number {
  const val = base + (random() - 0.5) * variance;
  return Math.round(Math.max(min, Math.min(max, val)) * 100) / 100;
}

function seededRandom(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = seed + 0x6d2b79f5 | 0;
    let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
    value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

const PROFILES: Record<string, { humBase: number; tempBase: number; co2Base: number }> = {};
MAIN_CONTROLLERS.forEach((mc, i) => {
  PROFILES[mc] = {
    humBase: [65, 25, 55, 15, 70][i % 5],
    tempBase: [40, 20, 28, 45, 21][i % 5],
    co2Base: [1600, 450, 800, 2100, 700][i % 5],
  };
});

let cachedReadings: SensorReading[] | null = null;
let lastBucket = 0;

const SAMPLE_INTERVAL = 30000;

function generateReadingsAt(time: number): SensorReading[] {
  const readings: SensorReading[] = [];
  const timestamp = new Date(time).toISOString().replace('T', ' ').slice(0, 19);
  const random = seededRandom(time / SAMPLE_INTERVAL);

  for (const mc of MAIN_CONTROLLERS) {
    const profile = PROFILES[mc];
    if (random() < 0.08) {
      readings.push({
        timestamp,
        main_controller_id: 'ID_OFF',
        sensor_module_id: 'ID_OFF',
        humidity: null,
        temperature: null,
        CO2: null,
        refreshable_token: 'ID_OFF',
      });
      continue;
    }

    for (let s = 1; s <= 3; s++) {
      const offline = random() < 0.06;
      readings.push({
        timestamp,
        main_controller_id: mc,
        sensor_module_id: offline ? 'ID_OFF' : `${mc}_0${s}`,
        humidity: offline ? null : generateValue(profile.humBase, 15, 0, 100, random),
        temperature: offline ? null : generateValue(profile.tempBase, 10, -10, 60, random),
        CO2: offline ? null : generateValue(profile.co2Base, 400, 0, 5000, random),
        refreshable_token: token(random),
      });
    }
  }

  return readings;
}

export function getAllReadings(): SensorReading[] {
  const bucket = Math.floor(Date.now() / SAMPLE_INTERVAL) * SAMPLE_INTERVAL;

  if (!cachedReadings) {
    cachedReadings = Array.from({ length: 61 }, (_, i) =>
      generateReadingsAt(bucket - (60 - i) * SAMPLE_INTERVAL)
    ).flat();
  } else {
    for (let time = lastBucket + SAMPLE_INTERVAL; time <= bucket; time += SAMPLE_INTERVAL) {
      cachedReadings.push(...generateReadingsAt(time));
    }
    const cutoff = new Date(bucket - 60 * SAMPLE_INTERVAL).toISOString().replace('T', ' ').slice(0, 19);
    cachedReadings = cachedReadings.filter((reading) => reading.timestamp >= cutoff);
  }

  lastBucket = bucket;
  return cachedReadings;
}

function token(random = Math.random): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let t = '';
  for (let i = 0; i < 10; i++) t += chars[Math.floor(random() * chars.length)];
  return t;
}

function getLatestReadingForMc(mcId: string, readings: SensorReading[]): SensorReading | null {
  for (let i = readings.length - 1; i >= 0; i--) {
    const r = readings[i];
    if (r.main_controller_id === mcId && r.sensor_module_id !== 'ID_OFF') return r;
  }
  return null;
}

function getLatestReadingsForSm(mcId: string, smId: string, readings: SensorReading[]): SensorReading | null {
  for (let i = readings.length - 1; i >= 0; i--) {
    const r = readings[i];
    if (r.main_controller_id === mcId && r.sensor_module_id === smId) return r;
  }
  return null;
}

function isMcOff(mcId: string, readings: SensorReading[]): boolean {
  for (let i = readings.length - 1; i >= readings.length - 10; i--) {
    if (i < 0) break;
    const r = readings[i];
    if (r.main_controller_id === 'ID_OFF') {
      return true;
    }
  }
  return false;
}

type HealthStatus = 'HEALTH' | 'WARNING' | 'DECAY';

function computeHealth(mcId: string, readings: SensorReading[]): HealthStatus {
  const latest = getLatestReadingForMc(mcId, readings);
  if (!latest) return 'DECAY';

  let warningCount = 0;
  let decayCount = 0;

  const mcReadings = readings.filter((r) => r.main_controller_id === mcId);
  for (const r of mcReadings.slice(-20)) {
    if (r.humidity !== null) {
      if (r.humidity < 20 || r.humidity > 80) decayCount++;
      else if (r.humidity < 30 || r.humidity > 70) warningCount++;
    }
    if (r.temperature !== null) {
      if (r.temperature > 45 || r.temperature < 10) decayCount++;
      else if (r.temperature > 38 || r.temperature < 15) warningCount++;
    }
    if (r.CO2 !== null) {
      if (r.CO2 > 2200 || r.CO2 < 200) decayCount++;
      else if (r.CO2 > 1800 || r.CO2 < 400) warningCount++;
    }
  }

  if (decayCount > 10) return 'DECAY';
  if (warningCount > 10) return 'WARNING';
  return 'HEALTH';
}

export function getMainControllers(): MainController[] {
  const readings = getAllReadings();
  return MAIN_CONTROLLERS.map((mc) => {
    const sms: SensorModule[] = [];
    for (let s = 1; s <= 3; s++) {
      const smId = `${mc}_0${s}`;
      const smReading = getLatestReadingsForSm(mc, smId, readings);
      sms.push({
        id: smId,
        name: `Sensor ${s}`,
        humidity: smReading?.humidity ?? null,
        temperature: smReading?.temperature ?? null,
        co2: smReading?.CO2 ?? null,
        token: smReading?.refreshable_token ?? '---',
        lastSeen: smReading?.timestamp ?? '---',
      });
    }
    return {
      id: mc,
      name: mc.replace('_', ' '),
      location: LOCATIONS[mc],
      status: isMcOff(mc, readings) ? 'DISCONNECTED' : 'ACTIVE',
      health: computeHealth(mc, readings),
      sensorModules: sms,
    };
  });
}

export function getAnalyticsData(): AnalyticsData[] {
  const readings = getAllReadings();
  const result: AnalyticsData[] = [];
  const grouped: Record<string, SensorReading[]> = {};
  for (const r of readings) {
    if (r.main_controller_id === 'ID_OFF') continue;
    const key = r.timestamp + '|' + r.main_controller_id;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(r);
  }
  for (const [key, group] of Object.entries(grouped)) {
    const [ts, cid] = key.split('|');
    const valid = group.filter((r) => r.CO2 !== null && r.humidity !== null && r.temperature !== null);
    if (valid.length === 0) continue;
    const avgCO2 = valid.reduce((s, r) => s + r.CO2!, 0) / valid.length;
    const avgHumidity = valid.reduce((s, r) => s + r.humidity!, 0) / valid.length;
    const avgTemperature = valid.reduce((s, r) => s + r.temperature!, 0) / valid.length;
    result.push({
      timestamp: ts,
      controller_id: cid,
      avgCO2: Math.round(avgCO2 * 100) / 100,
      avgHumidity: Math.round(avgHumidity * 100) / 100,
      avgTemperature: Math.round(avgTemperature * 100) / 100,
    });
  }
  return result;
}

export function getAiStatus(): AiStatus {
  const preds = ['STABLE', 'INCREASING', 'DECREASING', 'CRITICAL'] as const;
  return {
    timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    co2Prediction: preds[Math.floor(Math.random() * 4)],
    humidityPrediction: preds[Math.floor(Math.random() * 4)],
    temperaturePrediction: preds[Math.floor(Math.random() * 4)],
    confidence: Math.round((70 + Math.random() * 25) * 100) / 100,
  };
}

const MOCK_CONTACTS: Contact[] = [
  { id: '1', name: 'Agus Salim', role: 'Barn Manager YBA', phone: '+6281234567890', whatsapp: '6281234567890' },
  { id: '2', name: 'Siti Nurhaliza', role: 'Barn Manager KCD', phone: '+6281234567891', whatsapp: '6281234567891' },
  { id: '3', name: 'Budi Hartono', role: 'Barn Manager NRP', phone: '+6281234567892', whatsapp: '6281234567892' },
  { id: '4', name: 'Dewi Lestari', role: 'Operations Lead', phone: '+6281234567893', whatsapp: '6281234567893' },
  { id: '5', name: 'STORAVEST Support', role: '24/7 Technical Support', phone: '+6281234567899', whatsapp: '6281234567899' },
];

export function getContacts(): Contact[] {
  return MOCK_CONTACTS;
}

export function addContact(contact: Contact): Contact[] {
  MOCK_CONTACTS.push(contact);
  return MOCK_CONTACTS;
}

export { MAIN_CONTROLLERS };
