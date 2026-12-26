import { dateKey, localTime, spansDay } from './periods.js';

export function usable(reading) {
  return reading.quality === 'valid' && Number.isFinite(reading.value);
}

export function readingsInRange(readings, period) {
  return readings.filter(reading => spansDay(period, reading.measuredAt));
}

export function dailyPoints(readings, period, metric, summarize) {
  const groups = new Map(period.days.map(day => [day, []]));
  for (const reading of readings) {
    if (reading.metric === metric) groups.get(dateKey(reading.measuredAt))?.push(reading);
  }
  return Array.from(groups, ([day, records]) => {
    const valid = records.filter(usable);
    const quality = valid.length ? 'valid' : records.length ? 'invalid' : 'empty';
    return {
      day,
      time: localTime(day),
      value: valid.length ? summarize(valid) : null,
      quality,
      samples: valid.length,
    };
  });
}

function mean(readings) {
  return readings.reduce((total, reading) => total + reading.value, 0) / readings.length;
}

export function monitoringSummary(measurements, period, dataset = 'complete') {
  const unavailableDay = dataset === 'partial' ? period.days.at(-1) : undefined;
  const readings = readingsInRange(measurements, period)
    .filter(reading => dateKey(reading.measuredAt) !== unavailableDay);
  const markUnavailable = points => points.map(point =>
    point.day === unavailableDay ? { ...point, quality: 'unavailable' } : point);
  const coverage = markUnavailable(dailyPoints(readings, period, 'sweatPh', mean));
  const points = period.mode === 'daily'
    ? readings.filter(reading => reading.metric === 'sweatPh').toReversed().map(reading => ({
      day: dateKey(reading.measuredAt),
      time: reading.measuredAt,
      value: usable(reading) ? reading.value : null,
      quality: usable(reading) ? 'valid' : 'invalid',
      samples: usable(reading) ? 1 : 0,
    }))
    : coverage;
  const activity = markUnavailable(dailyPoints(readings, period, 'activityDuration', records => records[0].value));
  const recordedDays = coverage.filter(point => point.quality === 'valid').length;
  return { readings, points, coverage, activity, recordedDays, dataset };
}
