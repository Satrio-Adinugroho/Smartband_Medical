import { dayOfWeek, dayShort, timeLabel } from '../periods.js';

function bounds(points) {
  const values = points.filter(point => point.value !== null).map(point => point.value);
  if (!values.length) return { min: 0, max: 1 };
  const low = Math.min(...values);
  const high = Math.max(...values);
  const step = high - low > 1 ? 0.5 : 0.2;
  const min = Math.floor((low - step / 3) / step) * step;
  const max = Math.ceil((high + step / 3) / step) * step;
  return { min, max: Math.max(max, min + 3 * step) };
}

function segments(points) {
  const lines = [];
  let active = [];
  for (const point of points) {
    if (point.value === null) {
      if (active.length) lines.push(active);
      active = [];
    } else {
      active.push(point);
    }
  }
  if (active.length) lines.push(active);
  return lines;
}

export function mountTrend(canvas, points, period, theme) {
  const ctx = canvas.getContext('2d');
  const scale = bounds(points);
  let selected = points.findLastIndex(point => point.value !== null);
  let positions = [];
  let disposed = false;

  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(ratio, ratio);

    const left = width < 420 ? 35 : 43;
    const right = width - 20;
    const top = 16;
    const bottom = height - 33;
    const plotWidth = right - left;
    const plotHeight = bottom - top;
    const daily = period.mode === 'daily';
    const x = (point, index) => daily
      ? left + plotWidth * (point.time - period.startAt) / (period.endAt - period.startAt)
      : left + plotWidth * index / Math.max(1, points.length - 1);
    const y = value => bottom - (value - scale.min) * plotHeight / (scale.max - scale.min);
    positions = points.map((point, index) => ({ ...point, x: x(point, index), y: point.value === null ? bottom : y(point.value) }));

    ctx.font = `500 11px ${theme.font}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';

    for (let i = 0; i <= 4; i++) {
      const value = scale.max - (scale.max - scale.min) * i / 4;
      const lineY = y(value);
      ctx.strokeStyle = theme.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left, lineY);
      ctx.lineTo(right, lineY);
      ctx.stroke();
      ctx.fillStyle = theme.muted;
      ctx.fillText(value.toFixed(1), left - 8, lineY);
    }

    if (!daily && period.mode === 'weekly') {
      for (const point of positions.filter(point => point.value === null)) {
        const bandWidth = Math.min(54, (plotWidth / 6) * 0.9);
        ctx.fillStyle = theme.gap;
        ctx.fillRect(Math.max(left, point.x - bandWidth / 2), top, Math.min(bandWidth, right - Math.max(left, point.x - bandWidth / 2)), plotHeight);
      }
    }

    const gradient = ctx.createLinearGradient(0, top, 0, bottom);
    gradient.addColorStop(0, 'rgba(27, 133, 121, .20)');
    gradient.addColorStop(1, 'rgba(27, 133, 121, .035)');
    for (const line of segments(positions)) {
      if (line.length < 2) continue;
      const first = line[0];
      const last = line.at(-1);
      ctx.beginPath();
      ctx.moveTo(first.x, bottom);
      for (const point of line) ctx.lineTo(point.x, point.y);
      ctx.lineTo(last.x, bottom);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      for (const point of line.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.strokeStyle = theme.series;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    positions.forEach((point, index) => {
      if (point.value === null) {
        ctx.strokeStyle = point.quality === 'invalid' ? theme.warning : theme.boundary;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (point.quality === 'invalid') {
          ctx.moveTo(point.x - 3, bottom - 11);
          ctx.lineTo(point.x + 3, bottom - 5);
          ctx.moveTo(point.x + 3, bottom - 11);
          ctx.lineTo(point.x - 3, bottom - 5);
        } else {
          ctx.moveTo(point.x - 4, bottom - 8);
          ctx.lineTo(point.x + 4, bottom - 8);
        }
        ctx.stroke();
        if (period.mode === 'weekly' && point.quality === 'empty') {
          ctx.textAlign = point.x > right - 20 ? 'right' : point.x < left + 20 ? 'left' : 'center';
          ctx.fillStyle = theme.muted;
          ctx.fillText('No data', point.x, bottom - 23);
        }
        return;
      }
      if (period.mode === 'monthly' && index !== selected) return;
      const active = index === selected;
      if (active) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 10, 0, 2 * Math.PI);
        ctx.fillStyle = theme.halo;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(point.x, point.y, active ? 5 : 3.4, 0, 2 * Math.PI);
      ctx.fillStyle = theme.surface;
      ctx.fill();
      ctx.strokeStyle = theme.series;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = theme.muted;
    if (daily) {
      const offsets = width < 460 ? [0, 8, 16, 24] : [0, 6, 12, 18, 24];
      for (const offset of offsets) {
        const tickTime = period.startAt + offset * 3_600_000;
        ctx.fillText(offset === 24 ? '24:00' : timeLabel(tickTime), x({ time: tickTime }, 0), height - 13);
      }
    } else {
      const stride = period.mode === 'weekly' ? 1 : Math.max(1, Math.ceil(points.length / (width < 460 ? 5 : 8)));
      positions.forEach((point, index) => {
        if (index % stride && index !== positions.length - 1) return;
        if (index === positions.length - 1 && index % stride < stride / 2 && index % stride !== 0) return;
        const label = period.mode === 'weekly' && width < 465 ? dayOfWeek(point.day) : dayShort(point.day);
        ctx.fillText(label, point.x, height - 13);
      });
    }
  }

  const observer = new ResizeObserver(draw);
  observer.observe(canvas);
  draw();
  document.fonts.ready.then(() => { if (!disposed) draw(); });
  return {
    select(index) {
      selected = index;
      draw();
    },
    pointAt(x) {
      return positions.reduce((best, point, index) =>
        best === -1 || Math.abs(point.x - x) < Math.abs(positions[best].x - x) ? index : best, -1);
    },
    dispose() {
      disposed = true;
      observer.disconnect();
    },
  };
}
