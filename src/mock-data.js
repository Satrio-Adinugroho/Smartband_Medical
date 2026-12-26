import { addDays, firstAnchors, localTime } from './periods.js';

export const metrics = {
  sweatPh: { name: 'Sweat pH', unit: '', icon: 'drop-half-bottom', group: 'sweat', digits: 2 },
  sweatTemperature: { name: 'Sweat temperature', unit: '°C', icon: 'thermometer', group: 'sweat', digits: 1 },
  sweatFlowRate: { name: 'Sweat flow rate', unit: 'mL/min', icon: 'waves', group: 'sweat', digits: 2 },
  bodyTemperature: { name: 'Body temperature', unit: '°C', icon: 'thermometer-simple', group: 'physiology', digits: 1 },
  heartRate: { name: 'Heart rate', unit: 'bpm', icon: 'heartbeat', group: 'physiology', digits: 0 },
  activityDuration: { name: 'Daily activity duration', unit: 'min', icon: 'sneaker-move', group: 'physiology', digits: 0 },
};

export const demoUser = { name: 'Maya Pratama', firstName: 'Maya', initials: 'MP' };

export function createDemoData(now, today) {
  const monday = firstAnchors(today).weekly;
  const weeklyPh = [6.21, 6.45, 6.39, null, 6.32, 6.65, 6.51];
  const weeklyActivity = [24, 0, 36, null, 29, 43, 32];
  const referenceDays = new Map(weeklyPh.map((value, index) => [
    addDays(monday, index), { ph: value, activity: weeklyActivity[index], index },
  ]));
  const measurements = [];
  const lastSync = now - 60_000;

  function record(metric, day, hour, value, quality = 'valid') {
    const measuredAt = localTime(day, hour);
    if (measuredAt <= lastSync) measurements.push({ metric, measuredAt, value, quality });
  }

  for (let offset = -64; offset <= 0; offset++) {
    const day = addDays(today, offset);
    const example = referenceDays.get(day);
    if (example?.ph === null || (!example && offset < -2 && offset % 8 === -4)) continue;
    if (!example && offset === -15) {
      record('sweatPh', day, '17:10:00', null, 'invalid');
      continue;
    }
    const index = offset + 64;
    const ph = example?.ph ?? 6.22 + ((index * 19) % 40) / 100;
    record('sweatPh', day, '00:05:00', ph - 0.06);
    record('sweatPh', day, '08:15:00', ph + 0.02);
    record('sweatPh', day, '12:35:00', ph - 0.02);
    record('sweatPh', day, '17:10:00', ph + 0.06);
    record('sweatTemperature', day, '17:10:00', 32.1 + (index % 9) / 10);
    record('sweatFlowRate', day, '17:10:00', 0.52 + ((index * 3) % 17) / 100);
    record('bodyTemperature', day, '17:15:00', 36.4 + (index % 5) / 10);
    record('heartRate', day, '17:20:00', 67 + (index % 12));
    record('activityDuration', day, '19:05:00', example?.activity ?? 15 + ((index * 13) % 34));
    if (example?.index === 6) record('sweatPh', day, '19:40:00', 7.41, 'invalid');
  }

  return {
    measurements: measurements.sort((a, b) => b.measuredAt - a.measuredAt),
    device: { connection: 'connected', sync: 'completed', syncedAt: lastSync },
    journal: [],
  };
}
