import '@fontsource-variable/inter';
import '@phosphor-icons/web/regular';
import './styles.css';

import { createDemoData, demoUser } from './mock-data.js';
import {
  addDays, dateKey, dayLabel, firstAnchors, makePeriod, shiftPeriod, timeLabel,
} from './periods.js';
import { monitoringSummary } from './monitoring.js';
import { mountTrend } from './components/chart.js';
import {
  activityCard, coverageCard, deviceCard, deviceFields, recentMeasurements, supportSummary, trendCard,
} from './components/overview.js';
import { datePager, headingIcon, icon, periodPicker, qualityNames, shortValue } from './components/ui.js';

const now = Date.now();
const today = dateKey(now);
const data = createDemoData(now, today);
const latestAnchors = firstAnchors(today);
const state = {
  page: 'overview', period: 'weekly', dataset: 'complete',
  anchors: { ...latestAnchors, daily: addDays(latestAnchors.weekly, 6) },
};
const navigation = [
  { path: 'overview', label: 'Overview', symbol: 'squares-four' },
  { path: 'monitoring', label: 'Monitoring', symbol: 'chart-line-up' },
  { path: 'history', label: 'History', symbol: 'clock-counter-clockwise' },
  { path: 'health-journal', label: 'Health Journal', symbol: 'book-open-text' },
  { path: 'settings', label: 'Settings', symbol: 'gear-six' },
];

const app = document.querySelector('#app');
app.innerHTML = `
  <div class="shell">
    <header class="sidebar">
      <a href="#overview" class="brand" aria-label="SERA overview">
        <span class="brand-mark">${icon('pulse')}</span>
        <span class="brand-name">SERA</span>
      </a>
      <nav class="app-nav" aria-label="Main navigation">
        ${navigation.map(item => `<a href="#${item.path}" data-page="${item.path}">${icon(item.symbol)}<span>${item.label}</span></a>`).join('')}
      </nav>
      <div class="profile"><span class="profile-avatar" aria-hidden="true">${demoUser.initials}</span><div><strong>${demoUser.name}</strong><span>Demo profile</span></div></div>
    </header>
    <main class="workspace" id="main-content" tabindex="-1">
      <header class="top-bar"><span class="top-date">${icon('calendar-blank')}${dayLabel(today)}</span><span class="simulation-label">${icon('flask')} SIMULATED DATA</span></header>
      <div id="view"></div>
    </main>
  </div>
  <div class="visually-hidden" id="announcement" role="status" aria-atomic="true"></div>
  <dialog class="demo-dialog" aria-labelledby="demo-title">
    <div class="dialog-header">
      <div class="heading-content">${headingIcon('flask')}<div><h2 id="demo-title">Demo controls</h2><p>Simulate the wearable state.</p></div></div>
      <form method="dialog"><button class="icon-button soft-button" aria-label="Close demo controls">${icon('x')}</button></form>
    </div>
    <label class="demo-field" for="demo-connection">Device connection
      <select id="demo-connection" autofocus>
        <option value="connected">Connected</option>
        <option value="disconnected">Disconnected</option>
      </select>
    </label>
    <label class="demo-field" for="demo-dataset">Data response
      <select id="demo-dataset">
        <option value="complete">Complete response</option>
        <option value="partial">Partial data</option>
        <option value="stale">Stale data</option>
      </select>
    </label>
    <div class="dialog-actions">
      <button type="button" class="secondary-button" data-sync-result="failed">${icon('warning-circle')} Simulate failure</button>
      <button type="button" class="primary-button" data-sync-result="completed">${icon('arrows-clockwise')} Simulate sync</button>
    </div>
  </dialog>`;

const content = app.querySelector('#view');
const dialog = app.querySelector('dialog');
const connectionSelect = app.querySelector('#demo-connection');
const datasetSelect = app.querySelector('#demo-dataset');
let chartController;
let viewState;
let dialogTrigger;

function announce(message) {
  document.querySelector('#announcement').textContent = message;
}

function pageHeading(title, description) {
  return `<div class="page-heading"><h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</div>`;
}

function renderDevice() {
  const target = content.querySelector('#device');
  if (!target) return;
  const measuredAt = data.measurements[0]?.measuredAt;
  const fields = target.querySelector('.device-fields');
  if (fields) fields.outerHTML = deviceFields(data.device, measuredAt);
  else target.innerHTML = deviceCard(data.device, measuredAt);
}

function renderPage() {
  chartController?.dispose();
  chartController = undefined;
  const page = navigation.find(item => item.path === state.page);
  const { period, anchors } = state;
  const range = makePeriod(period, anchors[period], today);
  const view = monitoringSummary(data.measurements, range, state.dataset);
  const canNext = anchors[period] < latestAnchors[period];
  viewState = { range, view, canNext };

  app.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === state.page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = state.page === 'overview' ? 'SERA — Monitoring overview' : `SERA — ${page.label}`;

  if (state.page === 'overview') {
    content.innerHTML = `
      ${pageHeading('Monitoring overview', `Welcome, ${demoUser.firstName}.`)}
      <div id="device"></div>
      <div class="monitoring-grid">
        ${trendCard(view, range, canNext)}
        <div class="monitoring-side">${coverageCard(view, range)}${activityCard(view)}</div>
      </div>
      ${supportSummary(view.readings)}
      ${recentMeasurements(view.readings, { dataset: view.dataset })}`;
    renderDevice();
    mountChart(view, range);
    return;
  }

  if (state.page === 'history') {
    content.innerHTML = `
      ${pageHeading('History', 'Review simulated readings for the selected period.')}
      <div class="panel history-filters">${periodPicker(period)}${datePager(range, canNext)}</div>
      ${recentMeasurements(view.readings, { history: true, dataset: view.dataset })}`;
    return;
  }

  const placeholders = {
    monitoring: ['Review the Sweat pH trend in Overview.', '<a class="primary-button" href="#overview">Go to Overview</a>'],
    'health-journal': [data.journal.length ? 'Demo journal' : 'No user-reported entries in this prototype.', ''],
    settings: ['Explore simulated device and synchronization states.', '<button type="button" class="primary-button" data-open-demo>Open demo controls</button>'],
  };
  const [message, action] = placeholders[state.page];
  content.innerHTML = `${pageHeading(page.label)}
    <div class="panel placeholder">${headingIcon(page.symbol)}<p>${message}</p>${action}</div>`;
}

function chartTheme(canvas) {
  const css = getComputedStyle(canvas);
  const token = name => css.getPropertyValue(name).trim();
  return {
    font: css.fontFamily,
    surface: token('--surface'),
    series: token('--series'),
    muted: token('--muted'),
    grid: token('--line'),
    gap: token('--canvas'),
    halo: token('--tint'),
    boundary: token('--boundary'),
    warning: token('--warning'),
  };
}

function updatePoint(index, notify = false) {
  const { view, range } = viewState;
  const point = view.points[index];
  if (!point) return;
  const date = range.mode === 'daily' ? `${timeLabel(point.time)} WIB` : dayLabel(point.day);
  const value = shortValue(point.value);
  const label = point.value === null ? qualityNames[point.quality] :
    range.mode === 'daily' ? 'Measured pH' : 'Daily average pH';
  content.querySelector('[data-chart-value]').textContent = value;
  content.querySelector('[data-chart-label]').textContent = label;
  content.querySelector('[data-chart-date]').textContent = date;
  content.querySelectorAll('[data-point-day][aria-pressed]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.pointDay === point.day));
  });
  chartController?.select(index);
  if (notify) announce(`${date}. ${label}${point.value === null ? '.' : `, ${value}.`}`);
}

function mountChart(view, range) {
  const canvas = content.querySelector('[data-trend-canvas]');
  if (!canvas) return;
  chartController = mountTrend(canvas, view.points, range, chartTheme(canvas));
  canvas.addEventListener('click', event => {
    const index = chartController.pointAt(event.clientX - canvas.getBoundingClientRect().left);
    updatePoint(index, true);
  });
}

function route() {
  const hash = window.location.hash.slice(1);
  if (hash === 'main-content' && content.hasChildNodes()) return;
  state.page = navigation.some(item => item.path === hash) ? hash : 'overview';
  renderPage();
  if (hash) app.querySelector('main').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function updatePeriod(button) {
  if (button.hasAttribute('data-period')) {
    state.period = button.dataset.period;
  } else {
    if (button.getAttribute('aria-disabled') === 'true') return;
    const mode = state.period;
    state.anchors[mode] = shiftPeriod(mode, state.anchors[mode], Number(button.dataset.shift));
  }
  const attribute = button.hasAttribute('data-period') ? 'data-period' : 'data-shift';
  const value = button.getAttribute(attribute);
  const y = window.scrollY;
  renderPage();
  content.querySelector(`[${attribute}="${value}"]`)?.focus({ preventScroll: true });
  window.scrollTo(0, y);
  announce(`Period updated. ${viewState.range.label}.`);
}

function showDemo(button) {
  dialogTrigger = button;
  connectionSelect.value = data.device.connection;
  datasetSelect.value = state.dataset;
  const busy = data.device.sync === 'syncing';
  dialog.querySelectorAll('[data-sync-result]').forEach(action => { action.disabled = busy; });
  dialog.showModal();
}

function simulateSync(result) {
  if (data.device.sync === 'syncing') return;
  data.device.sync = 'syncing';
  dialog.close();
  renderDevice();
  content.querySelector('[data-open-demo]')?.focus({ preventScroll: true });
  announce('Simulated synchronization in progress.');
  window.setTimeout(() => {
    const outcome = data.device.connection === 'disconnected' ? 'failed' : result;
    data.device.sync = outcome;
    if (outcome === 'completed') data.device.syncedAt = Date.now();
    renderDevice();
    if (dialog.open) {
      dialog.querySelectorAll('[data-sync-result]').forEach(action => { action.disabled = false; });
    }
    announce(outcome === 'completed' ? 'Simulated synchronization completed.' : 'Simulated synchronization failed.');
  }, 1200);
}

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.matches('[data-period], [data-shift]')) updatePeriod(button);
  if (button.hasAttribute('data-point-day')) {
    updatePoint(viewState.view.points.findIndex(point => point.day === button.dataset.pointDay), true);
  }
  if (button.hasAttribute('data-open-demo')) showDemo(button);
  if (button.hasAttribute('data-sync-result')) simulateSync(button.dataset.syncResult);
});

connectionSelect.addEventListener('change', () => {
  data.device.connection = connectionSelect.value;
  renderDevice();
  announce(`Simulated device ${connectionSelect.value}.`);
});

datasetSelect.addEventListener('change', () => {
  state.dataset = datasetSelect.value;
  renderPage();
  announce(`Simulated response: ${datasetSelect.selectedOptions[0].textContent}.`);
});

dialog.addEventListener('close', () => {
  const trigger = dialogTrigger?.isConnected ? dialogTrigger : content.querySelector('[data-open-demo]');
  trigger?.focus({ preventScroll: true });
});

window.addEventListener('hashchange', route);
route();
