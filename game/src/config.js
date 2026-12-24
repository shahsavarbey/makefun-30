export const VIEW = { w: 1280, h: 720 };
export const FONT = "'Trebuchet MS', Verdana, Arial, sans-serif";
export const PALETTE = {
  ink: '#17301f',
  paper: '#fff8e6',
  cream: '#fffdf4',
  gold: '#ffb703',
  goldDeep: '#d98e00',
  ruby: '#e5383b',
  sapphire: '#2563eb',
  teal: '#00a896',
  emerald: '#1e9e62',
  purple: '#7b2cbf',
  plum: '#2d1b4e',
  pink: '#ff5d8f',
  orange: '#fb8500',
  sky: '#7fd8f7',
  river: '#35b6e8',
  riverDeep: '#1d7fb8',
  mint: '#b8f1cc',
  sand: '#f6d186',
  panel: 'rgba(23,48,31,0.93)',
  panelLight: 'rgba(255,253,244,0.97)',
  white: '#ffffff',
  grey: '#7a8a7d',
  dark: '#10231a',
  road: '#f3e2b3',
  roadEdge: '#c9a45c'
};
export const SAVE_KEY = 'aurelia-vale-save-v1';
export const SCOPE_TEXT = '6 districts - 24 landmarks - 36 tasks - 60 sun shards - 10 vehicles - walk + drive - full minimap';

export const LAYOUT = {
  WORLD_VIEW: { x: 16, y: 64, w: 928, h: 552 },
  SIDE: { x: 958, y: 64, w: 306, h: 552 },
  FOOTER: { x: 16, y: 626, w: 1248, h: 82 },
  BUTTONS: {
    start: { x: 440, y: 612, w: 400, h: 62, label: 'START EXPLORING' },
    howto: { x: 24, y: 612, w: 230, h: 62, label: 'HOW TO PLAY' },
    sound: { x: 1026, y: 612, w: 230, h: 62, label: 'SOUND' },
    mapBtn: { x: 970, y: 560, w: 88, h: 44, label: 'MAP' },
    journalBtn: { x: 1066, y: 560, w: 88, h: 44, label: 'JOURNAL' },
    pauseBtn: { x: 1162, y: 560, w: 88, h: 44, label: 'PAUSE' },
    menuBtn: { x: 1196, y: 8, w: 64, h: 42, label: 'MENU' },
    resume: { x: 490, y: 420, w: 300, h: 58, label: 'RESUME' },
    restart: { x: 490, y: 490, w: 300, h: 58, label: 'RESTART VALLEY' },
    quit: { x: 490, y: 560, w: 300, h: 58, label: 'QUIT TO MENU' },
    continueBtn: { x: 490, y: 612, w: 300, h: 62, label: 'KEEP EXPLORING' },
    closeBtn: { x: 1040, y: 612, w: 220, h: 62, label: 'CLOSE MAP' }
  },
  minimapRect() { return { x: 970, y: 76, w: 282, h: 212 }; },
  taskCardRect() { return { x: 970, y: 296, w: 282, h: 118 }; },
  statusCardRect() { return { x: 970, y: 422, w: 282, h: 128 }; },
  districtCardRect(i) {
    return {
      x: 36 + (i % 3) * 412,
      y: 196 + Math.floor(i / 3) * 142,
      w: 396,
      h: 128
    };
  },
  landmarkRowRect(i) {
    return {
      x: 880,
      y: 120 + i * 22,
      w: 364,
      h: 20
    };
  }
};

export function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function formatClock(minutes) {
  const m = Math.floor(minutes) % (24 * 60);
  const hrs = Math.floor(m / 60);
  const mins = m % 60;
  const hh = hrs < 10 ? '0' + hrs : '' + hrs;
  const mm = mins < 10 ? '0' + mins : '' + mins;
  return `${hh}:${mm}`;
}

export function formatDist(units) {
  const d = Math.round(units);
  if (d >= 1000) {
    return (d / 1000).toFixed(1) + ' km';
  }
  return d + ' m';
}

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let currentLine = words[0] || '';

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const width = ctx.measureText(currentLine + ' ' + word).width;
    if (width < maxWidth) {
      currentLine += ' ' + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
}
