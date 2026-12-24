import { FONT, PALETTE } from './config.js';

export function roundRect(ctx, x, y, w, h, r) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, fill = PALETTE.panel) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawButton(ctx, rect, label, opts = {}) {
  ctx.save();
  const isHover = opts.hover;
  const isPrimary = opts.primary;
  
  let fill = isPrimary ? PALETTE.gold : PALETTE.cream;
  if (isHover) {
    fill = isPrimary ? PALETTE.white : PALETTE.sand;
  }
  
  ctx.fillStyle = fill;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 6);
  ctx.fill();
  ctx.stroke();
  
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2, 16, PALETTE.ink, 'center', 'bold');
  ctx.restore();
}

export function text(ctx, str, x, y, size = 14, color = PALETTE.ink, align = 'left', weight = 'normal') {
  ctx.save();
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
  ctx.restore();
}

export function drawTree(ctx, x, y, s, color = PALETTE.emerald) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(x, y + s * 0.4, s * 0.5, s * 0.25, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#8b5a2b';
  ctx.fillRect(x - s * 0.12, y - s * 0.2, s * 0.24, s * 0.5);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y - s * 0.5, s * 0.45, 0, Math.PI * 2);
  ctx.arc(x - s * 0.25, y - s * 0.3, s * 0.35, 0, Math.PI * 2);
  ctx.arc(x + s * 0.25, y - s * 0.3, s * 0.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath();
  ctx.arc(x - s * 0.1, y - s * 0.6, s * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPine(ctx, x, y, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(x, y + s * 0.3, s * 0.4, s * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#654321';
  ctx.fillRect(x - s * 0.08, y, s * 0.16, s * 0.3);

  ctx.fillStyle = '#1b4d3e';
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.8);
  ctx.lineTo(x - s * 0.45, y - s * 0.1);
  ctx.lineTo(x + s * 0.45, y - s * 0.1);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2d6a4f';
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.5);
  ctx.lineTo(x - s * 0.35, y + s * 0.15);
  ctx.lineTo(x + s * 0.35, y + s * 0.15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawRock(ctx, x, y, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(x, y + s * 0.25, s * 0.5, s * 0.25, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.grey;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.4, y + s * 0.2);
  ctx.lineTo(x - s * 0.5, y - s * 0.1);
  ctx.lineTo(x - s * 0.2, y - s * 0.45);
  ctx.lineTo(x + s * 0.3, y - s * 0.35);
  ctx.lineTo(x + s * 0.5, y + s * 0.15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.beginPath();
  ctx.moveTo(x - s * 0.2, y - s * 0.45);
  ctx.lineTo(x + s * 0.3, y - s * 0.35);
  ctx.lineTo(x, y + s * 0.05);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawFlower(ctx, x, y, s, color = PALETTE.pink) {
  ctx.save();
  ctx.fillStyle = color;
  const petals = 5;
  for (let i = 0; i < petals; i++) {
    const angle = (i * Math.PI * 2) / petals;
    const px = x + Math.cos(angle) * s * 0.4;
    const py = y + Math.sin(angle) * s * 0.4;
    ctx.beginPath();
    ctx.arc(px, py, s * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(x, y, s * 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawHouse(ctx, x, y, s, roofColor = PALETTE.ruby, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(0, s * 0.2, s * 0.6, s * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.fillRect(-s * 0.4, -s * 0.3, s * 0.8, s * 0.6);
  ctx.strokeRect(-s * 0.4, -s * 0.3, s * 0.8, s * 0.6);

  ctx.fillStyle = roofColor;
  ctx.beginPath();
  ctx.moveTo(-s * 0.5, -s * 0.3);
  ctx.lineTo(0, -s * 0.75);
  ctx.lineTo(s * 0.5, -s * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#8b5a2b';
  ctx.fillRect(-s * 0.15, s * 0.0, s * 0.3, s * 0.3);
  ctx.strokeRect(-s * 0.15, s * 0.0, s * 0.3, s * 0.3);

  ctx.fillStyle = PALETTE.sky;
  ctx.fillRect(-s * 0.32, -s * 0.15, s * 0.2, s * 0.2);
  ctx.strokeRect(-s * 0.32, -s * 0.15, s * 0.2, s * 0.2);
  ctx.fillRect(s * 0.12, -s * 0.15, s * 0.2, s * 0.2);
  ctx.strokeRect(s * 0.12, -s * 0.15, s * 0.2, s * 0.2);

  ctx.restore();
}

export function drawLandmark(ctx, lm, x, y, s, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(x, y + s * 0.5, s * 1.5, s * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.sand;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, s * 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(x, y, s * 1.0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const type = lm.type || 'default';
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;

  if (type === 'tower') {
    ctx.fillStyle = PALETTE.grey;
    ctx.fillRect(-s * 0.5, -s * 0.8, s * 1.0, s * 0.8);
    ctx.strokeRect(-s * 0.5, -s * 0.8, s * 1.0, s * 0.8);
    ctx.fillRect(-s * 0.3, -s * 1.5, s * 0.6, s * 0.7);
    ctx.strokeRect(-s * 0.3, -s * 1.5, s * 0.6, s * 0.7);
    ctx.beginPath();
    ctx.moveTo(-s * 0.2, -s * 1.5);
    ctx.lineTo(0, -s * 2.2);
    ctx.lineTo(s * 0.2, -s * 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.moveTo(0, -s * 2.2);
    ctx.lineTo(0, -s * 2.5);
    ctx.lineTo(s * 0.5, -s * 2.35);
    ctx.lineTo(0, -s * 2.2);
    ctx.fill();
    ctx.stroke();
  } else if (type === 'lighthouse') {
    ctx.fillStyle = PALETTE.white;
    ctx.fillRect(-s * 0.4, -s * 1.8, s * 0.8, s * 1.8);
    ctx.strokeRect(-s * 0.4, -s * 1.8, s * 0.8, s * 1.8);
    ctx.fillStyle = PALETTE.ruby;
    ctx.fillRect(-s * 0.4, -s * 1.4, s * 0.8, s * 0.3);
    ctx.fillRect(-s * 0.4, -s * 0.7, s * 0.8, s * 0.3);
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(-s * 0.3, -s * 2.1, s * 0.6, s * 0.3);
    ctx.strokeRect(-s * 0.3, -s * 2.1, s * 0.6, s * 0.3);
    ctx.fillStyle = PALETTE.grey;
    ctx.beginPath();
    ctx.moveTo(-s * 0.35, -s * 2.1);
    ctx.lineTo(0, -s * 2.4);
    ctx.lineTo(s * 0.35, -s * 2.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(0, -s * 1.95);
    ctx.rotate(time * 0.002);
    ctx.fillStyle = 'rgba(255, 230, 100, 0.4)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 4, -s * 1.5);
    ctx.lineTo(s * 4, s * 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (type === 'mill') {
    ctx.fillStyle = PALETTE.cream;
    ctx.fillRect(-s * 0.6, -s * 0.8, s * 1.2, s * 0.8);
    ctx.strokeRect(-s * 0.6, -s * 0.8, s * 1.2, s * 0.8);
    ctx.fillStyle = PALETTE.ruby;
    ctx.beginPath();
    ctx.moveTo(-s * 0.7, -s * 0.8);
    ctx.lineTo(0, -s * 1.3);
    ctx.lineTo(s * 0.7, -s * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(0, -s * 0.6);
    ctx.rotate(time * 0.0015);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = PALETTE.sand;
      ctx.fillRect(0, -s * 0.05, s * 1.2, s * 0.1);
      ctx.strokeRect(0, -s * 0.05, s * 1.2, s * 0.1);
      ctx.beginPath();
      ctx.moveTo(s * 0.3, -s * 0.2);
      ctx.lineTo(s * 0.3, s * 0.2);
      ctx.moveTo(s * 0.6, -s * 0.2);
      ctx.lineTo(s * 0.6, s * 0.2);
      ctx.moveTo(s * 0.9, -s * 0.2);
      ctx.lineTo(s * 0.9, s * 0.2);
      ctx.stroke();
    }
    ctx.restore();
  } else if (type === 'market') {
    ctx.fillStyle = PALETTE.cream;
    ctx.fillRect(-s * 0.8, -s * 0.6, s * 1.6, s * 0.6);
    ctx.strokeRect(-s * 0.8, -s * 0.6, s * 1.6, s * 0.6);
    const colors = [PALETTE.ruby, PALETTE.orange, PALETTE.gold];
    for(let i = 0; i < 3; i++) {
      ctx.fillStyle = colors[i];
      const ox = -0.7 + i * 0.5;
      ctx.beginPath();
      ctx.moveTo(s * ox, -s * 0.4);
      ctx.quadraticCurveTo(s * (ox + 0.2), -s * 0.7, s * (ox + 0.4), -s * 0.4);
      ctx.lineTo(s * (ox + 0.4), -s * 0.1);
      ctx.lineTo(s * ox, -s * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (type === 'station') {
    ctx.fillStyle = PALETTE.grey;
    ctx.fillRect(-s * 1.1, -s * 0.2, s * 2.2, s * 0.2);
    ctx.strokeRect(-s * 1.1, -s * 0.2, s * 2.2, s * 0.2);
    ctx.fillStyle = PALETTE.teal;
    ctx.fillRect(-s * 1.0, -s * 0.8, s * 2.0, s * 0.15);
    ctx.strokeRect(-s * 1.0, -s * 0.8, s * 2.0, s * 0.15);
    ctx.fillRect(-s * 0.9, -s * 0.65, s * 0.1, s * 0.45);
    ctx.fillRect(s * 0.8, -s * 0.65, s * 0.1, s * 0.45);
    ctx.fillStyle = PALETTE.ruby;
    ctx.fillRect(-s * 0.6, -s * 0.5, s * 1.2, s * 0.4);
    ctx.strokeRect(-s * 0.6, -s * 0.5, s * 1.2, s * 0.4);
    ctx.fillRect(s * 0.3, -s * 0.7, s * 0.3, s * 0.2);
    ctx.strokeRect(s * 0.3, -s * 0.7, s * 0.3, s * 0.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(s * 0.45, -s * 0.85, s * 0.1, s * 0.15);
  } else if (type === 'falls') {
    ctx.fillStyle = '#5d4037';
    ctx.fillRect(-s * 0.8, -s * 1.2, s * 1.6, s * 1.2);
    ctx.strokeRect(-s * 0.8, -s * 1.2, s * 1.6, s * 1.2);
    ctx.fillStyle = PALETTE.river;
    ctx.fillRect(-s * 0.5, -s * 1.2, s * 1.0, s * 1.2);
    ctx.strokeStyle = PALETTE.white;
    ctx.lineWidth = 3;
    for(let i = 0; i < 4; i++) {
      const fx = -0.4 + i * 0.25 + Math.sin(time * 0.01 + i) * 0.05;
      ctx.beginPath();
      ctx.moveTo(s * fx, -s * 1.1);
      ctx.lineTo(s * fx, -s * 0.1);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.7, s * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (type === 'arch') {
    ctx.fillStyle = PALETTE.grey;
    ctx.beginPath();
    ctx.rect(-s * 1.0, -s * 1.4, s * 2.0, s * 1.4);
    ctx.arc(0, 0, s * 0.7, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill('evenodd');
    ctx.stroke();
    ctx.strokeRect(-s * 1.0, -s * 1.4, s * 2.0, s * 0.2);
  } else if (type === 'harbour') {
    ctx.fillStyle = '#5d4037';
    ctx.fillRect(-s * 1.2, -s * 0.3, s * 2.4, s * 0.3);
    ctx.strokeRect(-s * 1.2, -s * 0.3, s * 2.4, s * 0.3);
    for(let i = 0; i < 2; i++) {
      const bx = -0.6 + i * 1.2;
      ctx.save();
      ctx.translate(s * bx, s * 0.2);
      ctx.fillStyle = PALETTE.white;
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, 0);
      ctx.lineTo(s * 0.4, 0);
      ctx.lineTo(s * 0.3, s * 0.4);
      ctx.lineTo(-s * 0.3, s * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -s * 0.5);
      ctx.stroke();
      ctx.restore();
    }
  } else if (type === 'castle') {
    ctx.fillStyle = PALETTE.grey;
    ctx.fillRect(-s * 1.2, -s * 1.0, s * 2.4, s * 1.0);
    ctx.strokeRect(-s * 1.2, -s * 1.0, s * 2.4, s * 1.0);
    for(let tx of [-1.2, 0.9]) {
      ctx.fillRect(s * tx, -s * 1.5, s * 0.3, s * 0.5);
      ctx.strokeRect(s * tx, -s * 1.5, s * 0.3, s * 0.5);
      ctx.fillRect(s * tx, -s * 1.6, s * 0.08, s * 0.1);
      ctx.fillRect(s * (tx + 0.11), -s * 1.6, s * 0.08, s * 0.1);
      ctx.fillRect(s * (tx + 0.22), -s * 1.6, s * 0.08, s * 0.1);
    }
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, 0);
    ctx.lineTo(-s * 0.3, -s * 0.5);
    ctx.arc(0, -s * 0.5, s * 0.3, Math.PI, 0, false);
    ctx.lineTo(s * 0.3, 0);
    ctx.fill();
  } else if (type === 'oasis') {
    ctx.fillStyle = PALETTE.river;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.9, s * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawTree(ctx, -s * 0.6, -s * 0.4, s * 0.8, PALETTE.emerald);
    drawTree(ctx, s * 0.6, -s * 0.4, s * 0.8, PALETTE.emerald);
  } else {
    ctx.fillStyle = PALETTE.cream;
    ctx.fillRect(-s * 0.7, -s * 0.6, s * 1.4, s * 0.6);
    ctx.strokeRect(-s * 0.7, -s * 0.6, s * 1.4, s * 0.6);
    ctx.fillStyle = lm.color || PALETTE.ruby;
    ctx.beginPath();
    ctx.moveTo(-s * 0.8, -s * 0.6);
    ctx.lineTo(0, -s * 1.2);
    ctx.lineTo(s * 0.8, -s * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  if (lm.name) {
    ctx.fillStyle = PALETTE.panel;
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 1.5;
    ctx.font = `bold 11px ${FONT}`;
    const w = ctx.measureText(lm.name).width + 16;
    roundRect(ctx, x - w / 2, y + s * 1.3, w, 22, 6);
    ctx.fill();
    ctx.stroke();
    text(ctx, lm.name, x, y + s * 1.3 + 11, 11, PALETTE.white, 'center', 'bold');
  }
  ctx.restore();
}

export function drawCharacter(ctx, x, y, angle, s, opts = {}) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, s * 0.4, s * 0.6, s * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(angle);

  const phase = opts.phase || 0;
  const moving = opts.moving;
  const legOffset = moving ? Math.sin(phase) * s * 0.3 : 0;
  const armOffset = moving ? Math.cos(phase) * s * 0.25 : 0;

  ctx.fillStyle = '#10231a';
  ctx.fillRect(-s * 0.25, legOffset, s * 0.2, s * 0.4);
  ctx.fillRect(s * 0.05, -legOffset, s * 0.2, s * 0.4);

  ctx.fillStyle = '#5d4037';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  roundRect(ctx, -s * 0.4, -s * 0.4, s * 0.35, s * 0.5, 4);
  ctx.fill();
  ctx.stroke();

  const jacketColor = opts.color || PALETTE.teal;
  ctx.fillStyle = jacketColor;
  ctx.beginPath();
  ctx.arc(0, -s * 0.1, s * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = jacketColor;
  ctx.save();
  ctx.translate(-s * 0.5, -s * 0.1 + armOffset);
  ctx.fillRect(0, 0, s * 0.2, s * 0.4);
  ctx.strokeRect(0, 0, s * 0.2, s * 0.4);
  ctx.restore();
  ctx.save();
  ctx.translate(s * 0.3, -s * 0.1 - armOffset);
  ctx.fillRect(0, 0, s * 0.2, s * 0.4);
  ctx.strokeRect(0, 0, s * 0.2, s * 0.4);
  ctx.restore();

  ctx.fillStyle = '#ffdbac';
  ctx.beginPath();
  ctx.arc(0, -s * 0.45, s * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#4e342e';
  ctx.beginPath();
  ctx.arc(0, -s * 0.55, s * 0.3, Math.PI, 0);
  ctx.fill();

  ctx.restore();

  if (opts.name) {
    ctx.save();
    ctx.translate(x, y - s * 1.3);
    ctx.fillStyle = PALETTE.panel;
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 1.5;
    ctx.font = `bold 10px ${FONT}`;
    const w = ctx.measureText(opts.name).width + 14;
    roundRect(ctx, -w / 2, -10, w, 20, 6);
    ctx.fill();
    ctx.stroke();
    text(ctx, opts.name, 0, 0, 10, PALETTE.white, 'center', 'bold');
    ctx.restore();
  }
}

export function drawVehicle(ctx, x, y, angle, color, s, isPlayer) {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, s * 0.15, s * 1.0, s * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(angle);

  ctx.fillStyle = PALETTE.ink;
  const wheelW = s * 0.4;
  const wheelH = s * 0.25;
  ctx.fillRect(-s * 0.7, -s * 0.55, wheelW, wheelH);
  ctx.fillRect(s * 0.3, -s * 0.55, wheelW, wheelH);
  ctx.fillRect(-s * 0.7, s * 0.3, wheelW, wheelH);
  ctx.fillRect(s * 0.3, s * 0.3, wheelW, wheelH);

  ctx.fillStyle = color || PALETTE.ruby;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2.5;
  roundRect(ctx, -s * 0.85, -s * 0.45, s * 1.7, s * 0.9, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(-s * 0.85, -s * 0.05, s * 1.7, s * 0.15);

  ctx.fillStyle = 'rgba(135, 206, 235, 0.8)';
  roundRect(ctx, -s * 0.3, -s * 0.35, s * 0.8, s * 0.7, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-s * 0.1, -s * 0.2);
  ctx.lineTo(s * 0.1, -s * 0.1);
  ctx.stroke();

  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(s * 0.8, -s * 0.25, s * 0.1, 0, Math.PI * 2);
  ctx.arc(s * 0.8, s * 0.25, s * 0.1, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
  ctx.beginPath();
  ctx.moveTo(s * 0.85, -s * 0.3);
  ctx.lineTo(s * 1.5, -s * 0.5);
  ctx.lineTo(s * 1.5, -s * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(s * 0.85, s * 0.2);
  ctx.lineTo(s * 1.5, s * 0.0);
  ctx.lineTo(s * 1.5, s * 0.5);
  ctx.closePath();
  ctx.fill();

  if (isPlayer) {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 4;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, s * 1.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ffdbac';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#654321';
    ctx.beginPath();
    ctx.arc(0, -s * 0.05, s * 0.18, Math.PI, 0);
    ctx.fill();
  }

  ctx.restore();
}

export function drawShard(ctx, x, y, s, time) {
  ctx.save();
  ctx.translate(x, y);

  const glow = s * (1.2 + Math.sin(time * 0.005) * 0.2);
  ctx.fillStyle = 'rgba(255, 183, 3, 0.35)';
  ctx.beginPath();
  ctx.arc(0, 0, glow, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(time * 0.001);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  const rays = 8;
  for (let i = 0; i < rays; i++) {
    const angle = (i * Math.PI * 2) / rays;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * s * 0.5, Math.sin(angle) * s * 0.5);
    ctx.lineTo(Math.cos(angle) * s * 0.9, Math.sin(angle) * s * 0.9);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = PALETTE.gold;
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawMarker(ctx, x, y, s, time) {
  ctx.save();
  ctx.translate(x, y);

  const pulse = s * (1.2 + Math.sin(time * 0.008) * 0.4);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.8);
  ctx.lineTo(-s * 0.4, s * 0.3);
  ctx.lineTo(s * 0.4, s * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.gold;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  const points = 5;
  const outerR = s * 0.6;
  const innerR = s * 0.25;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawCloud(ctx, x, y, s, alpha = 0.8) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = PALETTE.white;
  ctx.beginPath();
  ctx.arc(x, y, s * 0.5, 0, Math.PI * 2);
  ctx.arc(x - s * 0.4, y + s * 0.1, s * 0.35, 0, Math.PI * 2);
  ctx.arc(x + s * 0.4, y + s * 0.1, s * 0.38, 0, Math.PI * 2);
  ctx.arc(x + s * 0.2, y - s * 0.3, s * 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
