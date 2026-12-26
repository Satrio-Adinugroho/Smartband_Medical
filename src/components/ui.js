export const qualityNames = {
  valid: 'Valid data', invalid: 'Invalid data', empty: 'No data', unavailable: 'Not available',
};

export const icon = name => `<i class="ph ph-${name}" aria-hidden="true"></i>`;

export function shortValue(value, digits = 2) {
  return value == null ? '—' : new Intl.NumberFormat('en', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(value);
}

export function badge(label, tone, symbol) {
  return `<span class="status-badge ${tone}">${symbol ? icon(symbol) : ''}${label}</span>`;
}

export function headingIcon(name, tone = 'teal') {
  return `<span class="heading-icon ${tone}">${icon(name)}</span>`;
}

export const periodChoices = ['Daily', 'Weekly', 'Monthly'];

export function periodPicker(active) {
  return `<div class="period-picker" role="group" aria-label="Chart period">
    ${periodChoices.map(label => {
      const mode = label.toLowerCase();
      return `<button type="button" data-period="${mode}" aria-pressed="${active === mode}">${label}</button>`;
    }).join('')}
  </div>`;
}

export function datePager(period, canNext) {
  return `<div class="date-pager">
    <button type="button" class="pager-button" data-shift="-1" aria-label="Previous ${period.mode} period">${icon('caret-left')}</button>
    <span class="date-range">${period.label}</span>
    <button type="button" class="pager-button" data-shift="1" aria-label="Next ${period.mode} period" aria-disabled="${!canNext}">${icon('caret-right')}</button>
  </div>`;
}
