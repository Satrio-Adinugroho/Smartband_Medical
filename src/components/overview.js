import { dayLabel, dayOfWeek, dayShort, timestampLabel, timeLabel } from '../periods.js';
import { metrics } from '../mock-data.js';
import { usable } from '../monitoring.js';
import { badge, datePager, headingIcon, icon, periodPicker, qualityNames, shortValue } from './ui.js';

const syncStates = {
  completed: ['Sync completed', 'success', 'check-circle'],
  syncing: ['Synchronizing', 'notice', 'arrows-clockwise'],
  failed: ['Sync failed', 'error', 'warning-circle'],
};

export function deviceFields(device, lastMeasurement) {
  const connected = device.connection === 'connected';
  const [syncLabel, syncTone, syncIcon] = syncStates[device.sync];
  return `<dl class="device-fields">
      <div><dt>Connection</dt><dd>${badge(connected ? 'Connected' : 'Disconnected', connected ? 'success' : 'neutral', connected ? 'broadcast' : 'plug')}</dd></div>
      <div><dt>Synchronization</dt><dd>${badge(syncLabel, syncTone, syncIcon)}</dd></div>
      <div><dt>Last synchronized</dt><dd>${timestampLabel(device.syncedAt)}</dd></div>
      <div><dt>Last measurement</dt><dd>${timestampLabel(lastMeasurement)}</dd></div>
    </dl>`;
}

export function deviceCard(device, lastMeasurement) {
  return `<section class="panel device-panel" aria-labelledby="device-title">
    <div class="device-heading">
      ${headingIcon('watch')}
      <div><h2 id="device-title">Device status</h2><p>SERA wearable · demo</p></div>
    </div>
    ${deviceFields(device, lastMeasurement)}
    <button class="icon-button soft-button demo-trigger" type="button" data-open-demo aria-label="Demo controls" title="Demo controls">${icon('sliders-horizontal')}</button>
  </section>`;
}

function pointTable(points, period, dataset) {
  return `<details class="chart-details">
    <summary>${icon('table')} View chart data ${icon('caret-down')}</summary>
    <div class="chart-table-container">
      <table>
        <caption class="visually-hidden">Sweat pH, ${period.label}</caption>
        <thead><tr><th scope="col">${period.mode === 'daily' ? 'Time (WIB)' : 'Date'}</th><th scope="col">${period.mode === 'daily' ? 'pH' : 'Average pH'}</th><th scope="col">Quality</th></tr></thead>
        <tbody>${points.map(point => `<tr><th scope="row">${period.mode === 'daily' ? timeLabel(point.time) : dayLabel(point.day)}</th><td>${shortValue(point.value)}</td><td>${qualityNames[point.quality]}</td></tr>`).join('') || `<tr><td colspan="3">${dataset === 'partial' ? 'Measurements are unavailable.' : 'No measurements in this period.'}</td></tr>`}</tbody>
      </table>
    </div>
  </details>`;
}

export function trendCard(view, period, canNext) {
  const { points, dataset } = view;
  const latest = points.findLast(point => point.value !== null);
  const hasSamples = points.length > 0;
  const hasValid = Boolean(latest);
  const daily = period.mode === 'daily';
  const selected = latest ?? points.at(-1);
  const detailLabel = daily ? 'Latest measurement' : 'Latest daily average';
  const selectedDate = selected ? (daily ? `${timeLabel(selected.time)} WIB` : dayLabel(selected.day)) : '';

  return `<section class="panel trend-panel" id="sweat-trend" aria-labelledby="trend-title">
    <div class="panel-heading trend-heading">
      <div class="heading-content">
        ${headingIcon('drop-half-bottom')}
        <div><h2 id="trend-title">Sweat pH</h2><p>Sweat-based monitoring</p></div>
      </div>
      ${periodPicker(period.mode)}
    </div>
    <div class="trend-meta">
      <div class="trend-reading">
        <strong data-chart-value>${shortValue(latest?.value)}</strong>
        <div><span data-chart-label>${hasValid ? detailLabel : hasSamples && points.some(point => point.quality === 'invalid') ? 'No valid readings' : 'No data'}</span>
        <span class="muted" data-chart-date>${selectedDate}</span></div>
      </div>
      ${datePager(period, canNext)}
    </div>
    ${dataset === 'partial' ? '<p class="dataset-note" role="status">Partial data · some records are unavailable.</p>' :
      dataset === 'stale' ? '<p class="dataset-note" role="status">Stale data · showing a simulated saved snapshot.</p>' : ''}
    ${hasValid ? `<div class="plot"><canvas aria-hidden="true" data-trend-canvas></canvas></div>` :
      `<div class="chart-empty">${icon('chart-line')}<strong>${dataset === 'partial' ? 'Some data is unavailable' : points.some(point => point.quality === 'invalid') ? 'No valid measurements' : 'No data for this period'}</strong><p>${dataset === 'partial' ? 'Try another period or change the demo state.' : points.some(point => point.quality === 'invalid') ? 'Invalid measurements are listed in chart data.' : 'Choose another period to view recorded data.'}</p></div>`}
    <div class="chart-bottom">
      <div class="chart-legend"><span><i class="legend-line"></i>${daily ? 'Measured pH' : 'Daily average'}</span><span><i class="legend-gap"></i> No data</span></div>
      ${pointTable(points, period, dataset)}
    </div>
  </section>`;
}

export function coverageCard(view, period) {
  const { coverage, recordedDays, dataset } = view;
  const dayCount = coverage.length;
  const isPartial = dataset === 'partial';
  const total = period.inProgress ? 'Day in progress' : isPartial ? 'Coverage incomplete' : dayCount ? `${recordedDays} of ${dayCount} ${dayCount === 1 ? 'day' : 'days'}` : 'No completed days';
  const key = coverage.find(day => day.quality === 'empty');
  const latest = coverage.findLast(day => day.quality === 'valid');
  return `<section class="panel coverage-panel" aria-labelledby="coverage-title">
    <div class="panel-heading"><div class="heading-content">${headingIcon('calendar-check')}<div><h2 id="coverage-title">Recording coverage</h2><p>Sweat pH · selected period</p></div></div></div>
    <div class="coverage-summary"><strong>${total}</strong>${dayCount && !period.inProgress && !isPartial ? '<span>recorded</span>' : ''}</div>
    ${dayCount ? `<div class="coverage-grid ${period.mode}" role="group" aria-label="Coverage by date">
      ${coverage.map(item => {
        const monthly = period.mode === 'monthly';
        const date = dayLabel(item.day);
        const label = monthly ? Number(item.day.slice(-2)) : dayOfWeek(item.day);
        const name = monthly ? date : `${label}, ${date}`;
        return `<button type="button" class="coverage-day ${item.quality}" data-point-day="${item.day}" aria-label="${name}, ${qualityNames[item.quality]}" ${period.mode === 'daily' ? 'disabled' : `aria-pressed="${item === latest}"`}>
          <span aria-hidden="true">${label}</span>
          ${icon(item.quality === 'valid' ? 'check' : item.quality === 'invalid' ? 'warning' : item.quality === 'unavailable' ? 'question' : 'minus')}
        </button>`;
      }).join('')}
    </div>` : ''}
    <p class="coverage-note">${icon(period.inProgress ? 'clock' : key ? 'info' : 'check-circle')}
    ${period.inProgress ? 'Today is excluded from completed-day totals.' : isPartial ? `${recordedDays} ${recordedDays === 1 ? 'day' : 'days'} confirmed. Some dates are unavailable.` : key ? `No data on ${dayOfWeek(key.day)}, ${dayShort(key.day)}${coverage.filter(item => item.quality === 'empty').length > 1 ? ' and other days' : ''}.` : dayCount ? (recordedDays === dayCount ? 'At least one valid reading each day.' : 'Invalid readings do not count toward coverage.') : 'Coverage updates after a day is complete.'}</p>
  </section>`;
}

export function activityCard(view) {
  const active = view.activity.filter(item => item.value !== null).at(-1);
  const days = view.activity.slice(-7);
  const max = Math.max(1, ...days.map(item => item.value ?? 0));
  return `<section class="panel activity-panel" aria-labelledby="activity-title">
    <div class="panel-heading"><div class="heading-content">${headingIcon('sneaker-move', 'amber')}<div><h2 id="activity-title">Daily activity</h2><p>${active ? dayLabel(active.day) : 'Selected period'}</p></div></div></div>
    <div class="activity-content">
      <div class="activity-total"><strong>${shortValue(active?.value, 0)}</strong> ${active ? '<span>min</span>' : ''}</div>
      <div class="activity-bars" aria-hidden="true">
        ${days.map(item => `<div class="activity-day"><i class="activity-bar ${item.value == null ? 'missing' : item.value === 0 ? 'zero' : ''} ${item === active ? 'active' : ''}" style="--bar-size:${(item.value ?? 0) / max * 100}%"></i><span>${dayOfWeek(item.day)[0]}</span></div>`).join('')}
      </div>
    </div>
    ${days.length ? `<details class="chart-details activity-details"><summary>${icon('list-bullets')} View daily durations ${icon('caret-down')}</summary>
      <dl>${days.map(item => `<div><dt>${dayLabel(item.day)}</dt><dd>${item.value == null ? qualityNames[item.quality] : `${item.value} min`}</dd></div>`).join('')}</dl>
    </details>` : ''}
  </section>`;
}

function metricTile(key, readings) {
  const metric = metrics[key];
  const reading = readings.find(item => item.metric === key);
  return `<div class="metric-tile">
    <dt>${icon(metric.icon)}${metric.name}</dt>
    <dd>${shortValue(reading?.value, metric.digits)} ${reading ? `<span>${metric.unit}</span>` : ''}</dd>
  </div>`;
}

export function supportSummary(readings) {
  const valid = readings.filter(usable);
  return `<section class="summary-section" aria-labelledby="summary-title">
    <div class="section-heading"><h2 id="summary-title">Monitoring summary</h2><p>Latest valid measurements in this period</p></div>
    <div class="summary-grid">
      <div class="panel summary-group sweat-group"><h3>Sweat-based monitoring</h3><dl>${['sweatTemperature', 'sweatFlowRate'].map(key => metricTile(key, valid)).join('')}</dl></div>
      <div class="panel summary-group physiology-group"><h3>Physiological monitoring</h3><dl>${['bodyTemperature', 'heartRate', 'activityDuration'].map(key => metricTile(key, valid)).join('')}</dl></div>
    </div>
  </section>`;
}

export function recentMeasurements(readings, { history = false, dataset = 'complete' } = {}) {
  return `<section class="panel measurements-panel" aria-labelledby="measurements-title">
    <div class="panel-heading">
      <div class="heading-content">${headingIcon('list-bullets')}<div><h2 id="measurements-title">${history ? 'Measurement records' : 'Recent measurements'}</h2><p>Simulated measurements · WIB</p></div></div>
      ${history ? '' : `<a class="button-link" href="#history">View history ${icon('arrow-right')}</a>`}
    </div>
    ${dataset !== 'complete' && history ? `<p class="dataset-note">${dataset === 'partial' ? 'Partial data · some records are unavailable.' : 'Stale data · showing a simulated saved snapshot.'}</p>` : ''}
    ${readings.length ? `<div class="table-scroll"><table class="measurements-table" role="table">
      <caption class="visually-hidden">Simulated measurement records</caption>
      <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Metric</th><th scope="col" role="columnheader">Value</th><th scope="col" role="columnheader">Measured at</th><th scope="col" role="columnheader">Quality</th></tr></thead>
      <tbody role="rowgroup">${readings.slice(0, history ? readings.length : 6).map(reading => {
        const metric = metrics[reading.metric];
        const valid = usable(reading);
        return `<tr role="row">
          <th scope="row" role="rowheader"><span class="row-icon">${icon(metric.icon)}</span>${metric.name}</th>
          <td role="cell">${shortValue(reading.value, metric.digits)} ${reading.value == null ? '' : metric.unit}</td>
          <td role="cell">${timestampLabel(reading.measuredAt)}</td>
          <td role="cell">${badge(valid ? 'Valid data' : 'Invalid data', valid ? 'success' : 'notice', valid ? 'check' : 'warning')}</td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>` : `<p class="measurement-empty">${dataset === 'partial' ? 'Measurements are unavailable.' : 'No measurements in this period.'}</p>`}
  </section>`;
}
