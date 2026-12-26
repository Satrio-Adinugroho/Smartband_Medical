export const timeZone = 'Asia/Jakarta';

const dateParts = new Intl.DateTimeFormat('en', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
});
const shortDate = new Intl.DateTimeFormat('en-GB', { timeZone, month: 'short', day: 'numeric' });
const fullDate = new Intl.DateTimeFormat('en-GB', {
  timeZone, day: 'numeric', month: 'long', year: 'numeric',
});
const weekday = new Intl.DateTimeFormat('en', { timeZone, weekday: 'short' });
const monthName = new Intl.DateTimeFormat('en', { timeZone, month: 'long', year: 'numeric' });
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function dateKey(timestamp) {
  const parts = Object.fromEntries(dateParts.formatToParts(timestamp).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function localTime(day, time = '00:00:00') {
  return Date.parse(`${day}T${time}+07:00`);
}

export function addDays(day, count) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

function monthStart(day) {
  return `${day.slice(0, 7)}-01`;
}

function addMonths(day, count) {
  const date = new Date(`${monthStart(day)}T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 10);
}

export function lastCompletedWeek(today) {
  const weekdayIndex = new Date(`${today}T00:00:00Z`).getUTCDay();
  const thisMonday = addDays(today, -((weekdayIndex + 6) % 7));
  return addDays(thisMonday, -7);
}

export function firstAnchors(today) {
  return { daily: today, weekly: lastCompletedWeek(today), monthly: monthStart(today) };
}

export function shiftPeriod(mode, anchor, direction) {
  if (mode === 'monthly') return addMonths(anchor, direction);
  return addDays(anchor, direction * (mode === 'weekly' ? 7 : 1));
}

export function makePeriod(mode, anchor, today) {
  const closingDay = mode === 'monthly' ? addMonths(anchor, 1) : shiftPeriod(mode, anchor, 1);
  const requestedEnd = mode === 'daily' ? closingDay : [closingDay, today].sort()[0];
  const end = requestedEnd < anchor ? anchor : requestedEnd;
  const days = [];
  for (let day = anchor; day < end; day = addDays(day, 1)) days.push(day);

  let label = fullDate.format(localTime(anchor));
  if (mode === 'monthly') label = monthName.format(localTime(anchor));
  if (mode === 'weekly') {
    const last = addDays(closingDay, -1);
    label = `${shortDate.format(localTime(anchor))} – ${fullDate.format(localTime(last))}`;
  }
  return { mode, anchor, days, label, startAt: localTime(anchor), endAt: localTime(end), inProgress: anchor === today };
}

export function spansDay(period, time) {
  return time >= period.startAt && time < period.endAt;
}

export function dayLabel(day) { return fullDate.format(localTime(day)); }
export function dayShort(day) { return shortDate.format(localTime(day)); }
export function dayOfWeek(day) { return weekday.format(localTime(day)); }
export function timeLabel(time) { return clock.format(time); }

export function timestampLabel(time) {
  if (time == null) return 'Not available';
  return `${shortDate.format(time)} · ${timeLabel(time)} WIB`;
}
