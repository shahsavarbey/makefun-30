import { VIEW, FONT, PALETTE, LAYOUT, SCOPE_TEXT, clamp, formatClock, formatDist, wrapText, inRect } from './config.js';
import { WORLD, DISTRICTS, LANDMARKS, ROUTES, RIVER, BRIDGES, TASKS, SCOPE, ITEMS } from './data.js';
import { currentDistrict, activeTask, taskTarget, taskDistance, routePoints, districtAt } from './engine.js';
import { roundRect, panel, drawButton, text, drawTree, drawPine, drawRock, drawFlower, drawHouse, drawLandmark, drawCharacter, drawVehicle, drawShard, drawMarker, drawCloud } from './art.js';

function truncate(str, maxLen = 28) {
  if (!str) return '';
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 1) + '...';
}

export function drawScene(ctx, game) {
  ctx.save();
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);

  if (game.screen === 'title') {
    drawTitleScreen(ctx, game);
  } else if (game.screen === 'playing') {
    drawPlayingScreen(ctx, game);
  } else if (game.screen === 'map') {
    drawMapScreen(ctx, game);
  } else if (game.screen === 'journal') {
    drawJournalScreen(ctx, game);
  } else if (game.screen === 'paused') {
    drawPlayingScreen(ctx, game);
    drawPausedOverlay(ctx, game);
  }

  ctx.restore();
}

function drawTitleScreen(ctx, game) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  grad.addColorStop(0, '#7fd8f7');
  grad.addColorStop(0.35, '#fff8e6');
  grad.addColorStop(0.7, '#a8e063');
  grad.addColorStop(1, '#17301f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);

  const bandY = 160;
  const bandW = VIEW.w / DISTRICTS.length;
  DISTRICTS.forEach((d, i) => {
    ctx.fillStyle = d.color;
    ctx.globalAlpha = 0.3;
    ctx.fillRect(i * bandW, bandY, bandW, 140);
  });
  ctx.globalAlpha = 1.0;

  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(640, 110, 50, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(30, 122, 76, 0.4)';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(320, 180, 640, 260);
  ctx.quadraticCurveTo(960, 340, 1280, 220);
  ctx.lineTo(1280, 350);
  ctx.lineTo(0, 350);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = PALETTE.roadEdge;
  ctx.fillRect(0, 290, VIEW.w, 40);
  ctx.fillStyle = PALETTE.road;
  ctx.fillRect(0, 295, VIEW.w, 30);
  ctx.fillStyle = PALETTE.goldDeep;
  for (let x = 20; x < VIEW.w; x += 60) {
    ctx.fillRect(x, 308, 30, 4);
  }

  drawVehicle(ctx, 420, 310, 0, PALETTE.orange, 24, false);
  drawCharacter(ctx, 350, 310, 0, 22, { color: PALETTE.teal });

  text(ctx, 'AURELIA VALE: THE SUNSPIRE ATLAS', VIEW.w / 2, 80, 36, PALETTE.ink, 'center', 'bold');
  text(ctx, 'Cross six districts, follow the Atlas, complete 36 tasks.', VIEW.w / 2, 122, 18, PALETTE.dark, 'center', 'normal');

  DISTRICTS.forEach((d, i) => {
    const r = LAYOUT.districtCardRect(i);
    const isHover = inRect(game.mouse.x, game.mouse.y, r);
    ctx.save();
    ctx.fillStyle = isHover ? PALETTE.white : PALETTE.cream;
    ctx.strokeStyle = d.accent;
    ctx.lineWidth = 2;
    roundRect(ctx, r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = d.color;
    roundRect(ctx, r.x, r.y, r.w, 32, 6);
    ctx.fill();
    ctx.fillRect(r.x, r.y + 16, r.w, 16);

    text(ctx, d.name, r.x + 12, r.y + 16, 15, PALETTE.ink, 'left', 'bold');
    
    const descLines = wrapText(ctx, d.desc, r.w - 24);
    if (descLines[0]) text(ctx, descLines[0], r.x + 12, r.y + 52, 12, PALETTE.dark, 'left', 'normal');
    if (descLines[1]) text(ctx, descLines[1], r.x + 12, r.y + 68, 12, PALETTE.dark, 'left', 'normal');

    const dLandmarks = LANDMARKS.filter(lm => lm.district === i);
    const lmStr = dLandmarks.map(lm => lm.name).join(', ');
    const shortLm = truncate(lmStr, 44);
    text(ctx, shortLm, r.x + 12, r.y + 96, 11, d.accent, 'left', 'bold');

    const completedCount = dLandmarks.filter((_, idx) => game.completedTasks.includes(i * 6 + idx)).length;
    text(ctx, `${completedCount}/6`, r.x + r.w - 12, r.y + 16, 11, PALETTE.ink, 'right', 'bold');

    ctx.restore();
  });

  const startBtn = LAYOUT.BUTTONS.start;
  const howtoBtn = LAYOUT.BUTTONS.howto;
  const soundBtn = LAYOUT.BUTTONS.sound;

  drawButton(ctx, startBtn, startBtn.label, { hover: inRect(game.mouse.x, game.mouse.y, startBtn), primary: true });
  drawButton(ctx, howtoBtn, howtoBtn.label, { hover: inRect(game.mouse.x, game.mouse.y, howtoBtn) });
  drawButton(ctx, soundBtn, game.soundOn ? 'SOUND: ON' : 'SOUND: OFF', { hover: inRect(game.mouse.x, game.mouse.y, soundBtn) });

  text(ctx, SCOPE_TEXT, VIEW.w / 2, 704, 13, PALETTE.goldDeep, 'center', 'bold');

  if (game.showHelp) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);

    const pw = 620, ph = 480;
    const px = (VIEW.w - pw) / 2;
    const py = (VIEW.h - ph) / 2;
    panel(ctx, px, py, pw, ph, PALETTE.panelLight);

    text(ctx, 'HOW TO PLAY - AURELIA VALE', px + pw / 2, py + 35, 20, PALETTE.ink, 'center', 'bold');

    const instructions = [
      'GOAL: Explore the 6 open districts, collect Sun Shards, and complete 36 Atlas Tasks.',
      'CONTROLS:',
      '- WASD / Arrow Keys: Move player or drive vehicles.',
      '- E Key: Step in/out of vehicles, or interact with landmarks and NPCs.',
      '- M Key: Open/close Valley Map.',
      '- J Key: Open/close Atlas Journal (tasks & inventory).',
      '- P Key: Pause game.',
      'DRIVING: Approach any parked vehicle (Sunbuggy, Moped, etc.) and press E to drive fast.',
      'MAP & JOURNAL: Use map or quick buttons to track active task destination and navigate roads.'
    ];

    let iy = py + 80;
    for (const line of instructions) {
      const isHeader = line.startsWith('GOAL:') || line.startsWith('CONTROLS:') || line.startsWith('DRIVING:') || line.startsWith('MAP &');
      text(ctx, line, px + 30, iy, isHeader ? 14 : 13, PALETTE.ink, 'left', isHeader ? 'bold' : 'normal');
      iy += isHeader ? 28 : 22;
    }

    const closeHowto = { x: px + pw / 2 - 100, y: py + ph - 70, w: 200, h: 48 };
    drawButton(ctx, closeHowto, 'GOT IT', { hover: inRect(game.mouse.x, game.mouse.y, closeHowto), primary: true });

    ctx.restore();
  }
}

export function drawPlayingScreen(ctx, game) {
  const SCALE = 0.72;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);

  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, 0, VIEW.w, 56);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(VIEW.w, 56);
  ctx.stroke();

  text(ctx, 'AURELIA VALE', 24, 28, 18, PALETTE.cream, 'left', 'bold');

  const dist = currentDistrict(game);
  ctx.save();
  ctx.fillStyle = dist.color;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  const distText = dist.name;
  ctx.font = `bold 13px ${FONT}`;
  const distW = ctx.measureText(distText).width + 24;
  roundRect(ctx, 300, 14, distW, 28, 6);
  ctx.fill();
  ctx.stroke();
  text(ctx, distText, 300 + distW / 2, 28, 13, PALETTE.ink, 'center', 'bold');
  ctx.restore();

  const clockStr = `Day ${game.day}  ${formatClock(game.clockMin)}`;
  text(ctx, clockStr, 620, 28, 14, PALETTE.white, 'left', 'normal');
  const clockMinOfDay = game.clockMin % 1440;
  const isNight = clockMinOfDay < 360 || clockMinOfDay > 1140;
  ctx.fillStyle = isNight ? PALETTE.sapphire : PALETTE.gold;
  ctx.beginPath();
  ctx.arc(600, 28, 6, 0, Math.PI * 2);
  ctx.fill();

  text(ctx, `Coins: ${game.coins}`, 780, 28, 14, PALETTE.gold, 'left', 'bold');
  text(ctx, `Shards ${game.shardsGot}/60`, 890, 28, 14, PALETTE.mint, 'left', 'normal');
  text(ctx, `Tasks ${game.completedTasks.length}/36`, 1010, 28, 14, PALETTE.sky, 'left', 'normal');

  const menuBtn = LAYOUT.BUTTONS.menuBtn;
  drawButton(ctx, menuBtn, menuBtn.label, { hover: inRect(game.mouse.x, game.mouse.y, menuBtn) });

  const wv = LAYOUT.WORLD_VIEW;
  ctx.save();
  ctx.beginPath();
  ctx.rect(wv.x, wv.y, wv.w, wv.h);
  ctx.clip();

  const camW = wv.w / SCALE;
  const camH = wv.h / SCALE;
  const camX = clamp(game.player.x - camW / 2, 0, WORLD.w - camW);
  const camY = clamp(game.player.y - camH / 2, 0, WORLD.h - camH);

  ctx.save();
  ctx.translate(wv.x, wv.y);
  ctx.scale(SCALE, SCALE);
  ctx.translate(-camX, -camY);

  DISTRICTS.forEach((d, i) => {
    ctx.fillStyle = d.color;
    ctx.fillRect(d.x, d.y, d.w, d.h);
    ctx.fillStyle = 'rgba(0,0,0,0.03)';
    for (let sx = d.x; sx < d.x + d.w; sx += 80) {
      ctx.fillRect(sx, d.y, 40, d.h);
    }
    const cx = d.x + d.w / 2;
    const cy = d.y + d.h / 2;
    if (cx >= camX - 300 && cx <= camX + camW + 300 && cy >= camY - 300 && cy <= camY + camH + 300) {
      ctx.save();
      ctx.font = `bold 16px ${FONT}`;
      ctx.fillStyle = 'rgba(23,48,31,0.2)';
      const nameW = ctx.measureText(d.name).width + 40;
      roundRect(ctx, cx - nameW / 2, cy - 20, nameW, 40, 10);
      ctx.fill();
      text(ctx, d.name.toUpperCase(), cx, cy, 16, PALETTE.cream, 'center', 'bold');
      ctx.restore();
    }
  });

  for (let gx = Math.floor(camX / 110) * 110; gx < camX + camW + 110; gx += 110) {
    for (let gy = Math.floor(camY / 110) * 110; gy < camY + camH + 110; gy += 110) {
      if (gx < 0 || gx >= WORLD.w || gy < 0 || gy >= WORLD.h) continue;
      const hash = Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453;
      const rVal = hash - Math.floor(hash);
      const dIdx = districtAt(gx, gy);
      const district = DISTRICTS[dIdx];
      let nearRoute = false;
      for (const route of ROUTES) {
        for (const pt of route.points) {
          const dx = pt[0] - gx; const dy = pt[1] - gy;
          if (dx * dx + dy * dy < 60 * 60) { nearRoute = true; break; }
        }
        if (nearRoute) break;
      }
      if (nearRoute) continue;
      if (rVal < 0.22) {
        if (dIdx === 0) { drawHouse(ctx, gx, gy, 34, PALETTE.cream); drawPine(ctx, gx + 22, gy + 18, 30); }
        else if (dIdx === 2) { drawHouse(ctx, gx, gy, 32, '#d7c8a0'); drawRock(ctx, gx - 18, gy + 12, 24); }
        else if (dIdx === 1) { drawFlower(ctx, gx, gy, 32, PALETTE.gold); drawFlower(ctx, gx + 15, gy + 10, 24, PALETTE.white); }
        else if (dIdx === 3) drawFlower(ctx, gx, gy, 32, PALETTE.pink);
        else drawTree(ctx, gx, gy, 38, district.accent);
      } else if (rVal < 0.32) {
        if (dIdx === 0) drawPine(ctx, gx, gy, 40);
        else if (dIdx === 2) drawRock(ctx, gx, gy, 36);
        else drawTree(ctx, gx, gy, 38, district.accent);
      } else if (rVal < 0.40) drawRock(ctx, gx + 25, gy + 15, 24);
    }
  }

  if (RIVER && RIVER.length > 1) {
    ctx.strokeStyle = PALETTE.riverDeep;
    ctx.lineWidth = 84;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(RIVER[0][0], RIVER[0][1]);
    for (let i = 1; i < RIVER.length; i++) ctx.lineTo(RIVER[i][0], RIVER[i][1]);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.river;
    ctx.lineWidth = 64;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.white;
    ctx.lineWidth = 6;
    ctx.setLineDash([16, 24]);
    ctx.lineDashOffset = -game.time * 30;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  BRIDGES.forEach(b => {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);
    ctx.fillStyle = '#8b5a2b';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.fillRect(-45, -35, 90, 70);
    ctx.strokeRect(-45, -35, 90, 70);
    ctx.strokeStyle = '#654321';
    ctx.lineWidth = 2;
    for (let px = -35; px <= 35; px += 15) {
      ctx.beginPath(); ctx.moveTo(px, -32); ctx.lineTo(px, 32); ctx.stroke();
    }
    ctx.restore();
  });

  ROUTES.forEach(route => {
    if (!route.points || route.points.length < 2) return;
    ctx.strokeStyle = PALETTE.roadEdge;
    ctx.lineWidth = 52;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(route.points[0][0], route.points[0][1]);
    for (let i = 1; i < route.points.length; i++) ctx.lineTo(route.points[i][0], route.points[i][1]);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.road;
    ctx.lineWidth = 44;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.goldDeep;
    ctx.lineWidth = 4;
    ctx.setLineDash([18, 18]);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  const target = taskTarget(game);
  if (target) {
    ctx.save();
    ctx.strokeStyle = PALETTE.white;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(game.player.x, game.player.y);
    ctx.lineTo(target.x, target.y);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 8;
    ctx.setLineDash([15, 15]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  game.shards.forEach(sh => {
    if (!sh.taken && sh.x >= camX - 50 && sh.x <= camX + camW + 50 && sh.y >= camY - 50 && sh.y <= camY + camH + 50) {
      drawShard(ctx, sh.x, sh.y, 22, game.time * 1000);
    }
  });

  LANDMARKS.forEach(lm => {
    if (lm.x >= camX - 100 && lm.x <= camX + camW + 100 && lm.y >= camY - 100 && lm.y <= camY + camH + 100) {
      drawLandmark(ctx, lm, lm.x, lm.y, 45, game.time * 1000);
      if (target && target.name === lm.name) drawMarker(ctx, lm.x, lm.y - 45, 36, game.time * 1000);
    }
  });

  game.vehicles.forEach(v => {
    if (!(game.player.inVehicle && game.player.vehicleId === v.id)) drawVehicle(ctx, v.x, v.y, v.angle, v.color, 32, false);
  });
  game.traffic.forEach(tr => drawVehicle(ctx, tr.x, tr.y, tr.angle, tr.color, 26, false));
  game.npcs.forEach(npc => drawCharacter(ctx, npc.x, npc.y, npc.angle, 26, { name: npc.name, color: npc.color, moving: true, phase: game.time * 5 + npc.id }));

  if (game.player.inVehicle) {
    const veh = game.vehicles.find(v => v.id === game.player.vehicleId);
    drawVehicle(ctx, game.player.x, game.player.y, game.player.angle, veh ? veh.color : PALETTE.orange, 34, true);
  } else {
    drawCharacter(ctx, game.player.x, game.player.y, game.player.angle, 30, { name: game.player.name, color: PALETTE.teal, moving: game.player.moving, phase: game.time * 8 });
    ctx.save(); ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(game.player.x, game.player.y, 24, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }

  game.floaters.forEach(f => text(ctx, f.text, f.x, f.y, 16, f.color || PALETTE.gold, 'center', 'bold'));
  game.particles.forEach(p => { ctx.fillStyle = p.color || PALETTE.gold; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill(); });

  ctx.restore(); 

  LANDMARKS.forEach(lm => {
    const sx = wv.x + (lm.x - camX) * SCALE;
    const sy = wv.y + (lm.y - camY) * SCALE;
    if (sx > wv.x - 100 && sx < wv.x + wv.w + 100 && sy > wv.y - 40 && sy < wv.y + wv.h + 40) {
      ctx.font = `bold 11px ${FONT}`;
      const tw = ctx.measureText(lm.name).width;
      const tx = clamp(sx, wv.x + tw/2 + 8, wv.x + wv.w - tw/2 - 8);
      const ty = clamp(sy - 38, wv.y + 18, wv.y + wv.h - 10);
      text(ctx, lm.name, tx, ty, 11, PALETTE.white, 'center', 'bold');
    }
  });

  ctx.restore();

  if (game.bannerT > 0 && game.banner) {
    const bw = 500, bh = 54;
    panel(ctx, wv.x + (wv.w - bw) / 2, wv.y + 20, bw, bh, PALETTE.panelLight);
    text(ctx, game.banner, wv.x + wv.w / 2, wv.y + 20 + bh / 2, 18, PALETTE.goldDeep, 'center', 'bold');
  }

  if (target) {
    const dx = target.x - game.player.x; const dy = target.y - game.player.y;
    const distToTarget = Math.sqrt(dx * dx + dy * dy);
    if (Math.abs(dx) > camW * 0.45 || Math.abs(dy) > camH * 0.45) {
      const angleToTarget = Math.atan2(dy, dx);
      const cx = wv.x + wv.w / 2; const cy = wv.y + wv.h / 2;
      const ax = clamp(cx + Math.cos(angleToTarget) * (wv.w * 0.44), wv.x + 30, wv.x + wv.w - 30);
      const ay = clamp(cy + Math.sin(angleToTarget) * (wv.h * 0.44), wv.y + 30, wv.y + wv.h - 30);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(angleToTarget); ctx.fillStyle = PALETTE.gold; ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-8, -12); ctx.lineTo(-8, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      text(ctx, formatDist(distToTarget), ax, ay + 22, 11, PALETTE.gold, 'center', 'bold');
    }
  }

  if (isNight || clockMinOfDay < 420 || clockMinOfDay > 1080) {
    ctx.save(); ctx.fillStyle = isNight ? '#0a192f' : '#fb8500'; ctx.globalAlpha = isNight ? 0.32 : 0.15; ctx.fillRect(wv.x, wv.y, wv.w, wv.h); ctx.restore();
  }

  ctx.save();
  roundRect(ctx, wv.x + wv.w - 50, wv.y + 12, 38, 38, 6);
  ctx.fillStyle = PALETTE.panel; ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 1.5; ctx.fill(); ctx.stroke();
  text(ctx, 'N', wv.x + wv.w - 31, wv.y + 32, 16, PALETTE.gold, 'center', 'bold');
  ctx.restore();

  text(ctx, dist.name.toUpperCase(), wv.x + 20, wv.y + wv.h - 45, 32, 'rgba(255,253,244,0.12)', 'left', 'bold');

  const modeStr = game.player.inVehicle ? 'DRIVING Sunbuggy' : 'ON FOOT - E to drive/talk';
  ctx.font = `bold 12px ${FONT}`;
  const modeW = ctx.measureText(modeStr).width + 24;
  panel(ctx, wv.x + 16, wv.y + wv.h - 38, modeW, 28, PALETTE.panel);
  text(ctx, modeStr, wv.x + 28, wv.y + wv.h - 24, 12, PALETTE.mint, 'left', 'bold');

  const sp = LAYOUT.SIDE;
  panel(ctx, sp.x, sp.y, sp.w, sp.h, PALETTE.panel);
  text(ctx, 'VALLEY MAP', sp.x + 14, sp.y + 16, 12, PALETTE.gold, 'left', 'bold');

  const mm = LAYOUT.minimapRect();
  ctx.save();
  roundRect(ctx, mm.x, mm.y, mm.w, mm.h, 6);
  ctx.fillStyle = PALETTE.dark; ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.rect(mm.x, mm.y, mm.w, mm.h); ctx.clip();

  const scaleX = mm.w / WORLD.w;
  const scaleY = mm.h / WORLD.h;
  DISTRICTS.forEach(d => { ctx.fillStyle = d.color; ctx.fillRect(mm.x + d.x * scaleX, mm.y + d.y * scaleY, d.w * scaleX, d.h * scaleY); });
  if (RIVER) { ctx.strokeStyle = PALETTE.river; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mm.x + RIVER[0][0] * scaleX, mm.y + RIVER[0][1] * scaleY); RIVER.slice(1).forEach(p => ctx.lineTo(mm.x + p[0] * scaleX, mm.y + p[1] * scaleY)); ctx.stroke(); }
  ROUTES.forEach(r => { ctx.strokeStyle = PALETTE.road; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(mm.x + r.points[0][0] * scaleX, mm.y + r.points[0][1] * scaleY); r.points.slice(1).forEach(p => ctx.lineTo(mm.x + p[0] * scaleX, mm.y + p[1] * scaleY)); ctx.stroke(); });

  DISTRICTS.forEach(d => {
    text(ctx, d.short, mm.x + (d.x + d.w / 2) * scaleX, mm.y + (d.y + d.h / 2) * scaleY, 7, 'rgba(255,255,255,0.4)', 'center', 'bold');
  });

  LANDMARKS.forEach(lm => {
    const lx = mm.x + lm.x * scaleX; const ly = mm.y + lm.y * scaleY;
    ctx.fillStyle = PALETTE.white; ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(lx, ly, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });

  game.traffic.forEach(tr => {
    ctx.fillStyle = tr.color; ctx.beginPath(); ctx.arc(mm.x + tr.x * scaleX, mm.y + tr.y * scaleY, 1.5, 0, Math.PI * 2); ctx.fill();
  });

  if (target) {
    const tx = mm.x + target.x * scaleX; const ty = mm.y + target.y * scaleY;
    const px = mm.x + game.player.x * scaleX; const py = mm.y + game.player.y * scaleY;
    ctx.strokeStyle = PALETTE.white; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 2.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = PALETTE.gold; ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      ctx.lineTo(tx + Math.cos((18 + i * 72) * Math.PI / 180) * 8, ty - Math.sin((18 + i * 72) * Math.PI / 180) * 8);
      ctx.lineTo(tx + Math.cos((54 + i * 72) * Math.PI / 180) * 3, ty - Math.sin((54 + i * 72) * Math.PI / 180) * 3);
    }
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = PALETTE.white; ctx.lineWidth = 1; ctx.stroke();
  }

  const pmx = mm.x + game.player.x * scaleX; const pmy = mm.y + game.player.y * scaleY;
  ctx.save(); ctx.translate(pmx, pmy); ctx.rotate(game.player.angle); ctx.fillStyle = PALETTE.ruby; ctx.strokeStyle = PALETTE.white; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-6, -5); ctx.lineTo(-6, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = PALETTE.white; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(pmx, pmy, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  const tc = LAYOUT.taskCardRect();
  roundRect(ctx, tc.x, tc.y, tc.w, tc.h, 6);
  ctx.fillStyle = PALETTE.cream; ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 1.5; ctx.fill(); ctx.stroke();
  const activeT = activeTask(game);
  text(ctx, `TASK ${game.completedTasks.length + 1}/36`, tc.x + 12, tc.y + 18, 11, PALETTE.goldDeep, 'left', 'bold');
  if (activeT) {
    const titleLines = wrapText(ctx, activeT.title, tc.w - 24);
    titleLines.slice(0, 2).forEach((l, i) => text(ctx, l, tc.x + 12, tc.y + 38 + i * 16, 12, PALETTE.ink, 'left', 'bold'));
    const tTarget = taskTarget(game);
    text(ctx, `${tTarget ? tTarget.name : ''} (${tTarget ? DISTRICTS[tTarget.district].short : ''})`, tc.x + 12, tc.y + 76, 11, PALETTE.dark, 'left', 'normal');
    text(ctx, `Dist: ${formatDist(taskDistance(game))}  +${activeT.reward} coins`, tc.x + 12, tc.y + 96, 11, PALETTE.emerald, 'left', 'bold');
  } else text(ctx, 'Atlas Complete!', tc.x + 12, tc.y + 54, 14, PALETTE.emerald, 'left', 'bold');

  const sc = LAYOUT.statusCardRect();
  roundRect(ctx, sc.x, sc.y, sc.w, sc.h, 6);
  ctx.fill(); ctx.stroke();
  text(ctx, `Day ${game.day} - ${formatClock(game.clockMin)}`, sc.x + 12, sc.y + 18, 12, PALETTE.ink, 'left', 'bold');
  text(ctx, `Coins: ${game.coins}  Shards: ${game.shardsGot}/60`, sc.x + 12, sc.y + 38, 12, PALETTE.goldDeep, 'left', 'bold');
  const invStr = game.inventory.slice(0, 4).join(', ');
  text(ctx, `Items: ${truncate(invStr, 32)}`, sc.x + 12, sc.y + 58, 11, PALETTE.dark, 'left', 'normal');
  text(ctx, 'WASD/Arrows: Move player & vehicles', sc.x + 12, sc.y + 80, 10, PALETTE.grey, 'left', 'normal');
  text(ctx, 'E: Drive/Talk  M: Map  J: Journal  P: Pause', sc.x + 12, sc.y + 98, 10, PALETTE.grey, 'left', 'normal');

  drawButton(ctx, LAYOUT.BUTTONS.mapBtn, LAYOUT.BUTTONS.mapBtn.label, { hover: inRect(game.mouse.x, game.mouse.y, LAYOUT.BUTTONS.mapBtn) });
  drawButton(ctx, LAYOUT.BUTTONS.journalBtn, LAYOUT.BUTTONS.journalBtn.label, { hover: inRect(game.mouse.x, game.mouse.y, LAYOUT.BUTTONS.journalBtn) });
  drawButton(ctx, LAYOUT.BUTTONS.pauseBtn, LAYOUT.BUTTONS.pauseBtn.label, { hover: inRect(game.mouse.x, game.mouse.y, LAYOUT.BUTTONS.pauseBtn) });

  const ft = LAYOUT.FOOTER;
  panel(ctx, ft.x, ft.y, ft.w, ft.h, PALETTE.panel);
  const msgLines = wrapText(ctx, game.message || 'Ready.', 820);
  if (msgLines[0]) text(ctx, msgLines[0], ft.x + 24, ft.y + 26, 15, PALETTE.cream, 'left', 'bold');
  if (msgLines[1]) text(ctx, msgLines[1], ft.x + 24, ft.y + 50, 13, PALETTE.mint, 'left', 'normal');
  text(ctx, SCOPE_TEXT, ft.x + ft.w - 24, ft.y + 60, 12, PALETTE.gold, 'right', 'bold');
}

function drawMapScreen(ctx, game) {
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  text(ctx, 'SUNSPIRE ATLAS - VALLEY MAP', 36, 42, 22, PALETTE.gold, 'left', 'bold');

  const mr = { x: 36, y: 84, w: 820, h: 560 };
  roundRect(ctx, mr.x, mr.y, mr.w, mr.h, 8);
  ctx.fillStyle = PALETTE.dark; ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 3; ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(mr.x, mr.y, mr.w, mr.h); ctx.clip();

  const scaleX = mr.w / WORLD.w; const scaleY = mr.h / WORLD.h;
  DISTRICTS.forEach(d => {
    ctx.fillStyle = d.color; ctx.fillRect(mr.x + d.x * scaleX, mr.y + d.y * scaleY, d.w * scaleX, d.h * scaleY);
    text(ctx, d.short.toUpperCase(), mr.x + d.x * scaleX + 60, mr.y + d.y * scaleY + 60, 14, 'rgba(23,48,31,0.4)', 'center', 'bold');
  });
  if (RIVER) { ctx.strokeStyle = PALETTE.river; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mr.x + RIVER[0][0] * scaleX, mr.y + RIVER[0][1] * scaleY); RIVER.slice(1).forEach(p => ctx.lineTo(mr.x + p[0] * scaleX, mr.y + p[1] * scaleY)); ctx.stroke(); }
  ROUTES.forEach(r => { ctx.strokeStyle = PALETTE.road; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mr.x + r.points[0][0] * scaleX, mr.y + r.points[0][1] * scaleY); r.points.slice(1).forEach(p => ctx.lineTo(mr.x + p[0] * scaleX, mr.y + p[1] * scaleY)); ctx.stroke(); });

  const target = taskTarget(game);
  LANDMARKS.forEach(lm => {
    const isTarget = target && target.name === lm.name;
    const lx = mr.x + lm.x * scaleX; const ly = mr.y + lm.y * scaleY;
    ctx.fillStyle = isTarget ? PALETTE.gold : PALETTE.white; ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(lx, ly, isTarget ? 10 : 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const nearR = lx > mr.x + mr.w - 100; const nearB = ly > mr.y + mr.h - 20;
    text(ctx, lm.name, lx + (nearR ? -10 : 10), ly + (nearB ? -12 : 4), 10, PALETTE.ink, nearR ? 'right' : 'left', 'bold');
  });

  if (target) {
    ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(mr.x + game.player.x * scaleX, mr.y + game.player.y * scaleY); ctx.lineTo(mr.x + target.x * scaleX, mr.y + target.y * scaleY); ctx.stroke(); ctx.setLineDash([]);
  }

  const pmx = mr.x + game.player.x * scaleX; const pmy = mr.y + game.player.y * scaleY;
  ctx.save(); ctx.translate(pmx, pmy); ctx.rotate(game.player.angle); ctx.fillStyle = PALETTE.ruby; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-7, -6); ctx.lineTo(-7, 6); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();

  const rx = 874, ry = 84, rw = 370, rh = 510;
  panel(ctx, rx, ry, rw, rh, PALETTE.panel);
  text(ctx, 'VALLEY DISTRICTS & LANDMARKS', rx + 16, ry + 22, 14, PALETTE.gold, 'left', 'bold');
  DISTRICTS.forEach((d, i) => {
    text(ctx, d.name, rx + 16, ry + 48 + i * 36, 13, d.color, 'left', 'bold');
    text(ctx, truncate(LANDMARKS.filter(lm => lm.district === i).map(lm => lm.name).join(', '), 54), rx + 16, ry + 64 + i * 36, 10, PALETTE.cream, 'left', 'normal');
  });

  const activeT = activeTask(game);
  ctx.save(); roundRect(ctx, rx + 12, ry + rh - 100, rw - 24, 88, 6); ctx.fillStyle = PALETTE.cream; ctx.fill();
  text(ctx, 'ACTIVE TASK:', rx + 24, ry + rh - 80, 11, PALETTE.goldDeep, 'left', 'bold');
  if (activeT) {
    text(ctx, truncate(activeT.title, 42), rx + 24, ry + rh - 60, 12, PALETTE.ink, 'left', 'bold');
    text(ctx, `Target: ${target ? target.name : 'None'} (${formatDist(taskDistance(game))})`, rx + 24, ry + rh - 40, 11, PALETTE.dark, 'left', 'normal');
    text(ctx, `Reward: +${activeT.reward} coins`, rx + 24, ry + rh - 20, 11, PALETTE.emerald, 'left', 'bold');
  }
  ctx.restore();

  const mapCloseBtn = { x: VIEW.w - 240, y: 612, w: 220, h: 62 };
  const mapContBtn = { x: VIEW.w - 500, y: 612, w: 240, h: 62 };
  drawButton(ctx, mapCloseBtn, 'CLOSE MAP', { hover: inRect(game.mouse.x, game.mouse.y, mapCloseBtn), primary: true });
  drawButton(ctx, mapContBtn, 'KEEP EXPLORING', { hover: inRect(game.mouse.x, game.mouse.y, mapContBtn) });
  text(ctx, SCOPE_TEXT, 36, 680, 12, PALETTE.goldDeep, 'left', 'bold');
}

function drawJournalScreen(ctx, game) {
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  text(ctx, 'ATLAS JOURNAL', 36, 42, 22, PALETTE.gold, 'left', 'bold');

  const lx = 36, ly = 74, lw = 740, lh = 520;
  panel(ctx, lx, ly, lw, lh, PALETTE.panel);
  text(ctx, 'ATLAS TASKS (36)', lx + 20, ly + 24, 14, PALETTE.gold, 'left', 'bold');
  for (let i = 0; i < TASKS.length; i++) {
    const isDone = game.completedTasks.includes(i); const isActive = game.activeTaskIdx === i;
    const col = i >= 18 ? 1 : 0; const row = i % 18;
    const tx = lx + 20 + col * 355, ty = ly + 56 + row * 24;
    if (isActive) { ctx.fillStyle = 'rgba(255, 183, 3, 0.25)'; roundRect(ctx, tx, ty - 10, 345, 22, 4); ctx.fill(); }
    text(ctx, `${isDone ? '[x]' : '[ ]'} ${truncate(TASKS[i].title, 40)}`, tx, ty, 11, isDone ? PALETTE.mint : (isActive ? PALETTE.gold : PALETTE.cream), 'left', isActive ? 'bold' : 'normal');
  }

  const rx = 796, ry = 74, rw = 450, lhR = 520;
  panel(ctx, rx, ry, rw, lhR, PALETTE.panel);
  text(ctx, 'INVENTORY & STATS', rx + 20, ry + 24, 14, PALETTE.gold, 'left', 'bold');
  game.inventory.slice(0, 8).forEach((item, idx) => {
    const ix = rx + 20 + (idx % 4) * 106, iy = ry + 50 + Math.floor(idx / 4) * 38;
    ctx.save(); roundRect(ctx, ix, iy, 100, 32, 4); ctx.fillStyle = PALETTE.cream; ctx.fill();
    ctx.fillStyle = DISTRICTS[idx % 6].accent; ctx.beginPath(); ctx.arc(ix + 14, iy + 16, 7, 0, Math.PI * 2); ctx.fill();
    text(ctx, truncate(item, 12), ix + 26, iy + 16, 9, PALETTE.ink, 'left', 'bold');
    ctx.restore();
  });

  const sy = ry + 150;
  text(ctx, `Coins: ${game.coins}   Shards: ${game.shardsGot}/60`, rx + 20, sy, 12, PALETTE.gold, 'left', 'bold');
  text(ctx, `Walked: ${formatDist(game.stats.walked)}   Driven: ${formatDist(game.stats.driven)}`, rx + 20, sy + 22, 11, PALETTE.cream, 'left', 'normal');
  text(ctx, `Tasks Completed: ${game.completedTasks.length}/36   Day: ${game.day}`, rx + 20, sy + 44, 11, PALETTE.mint, 'left', 'normal');

  if (game.lastReward) {
    ctx.save(); roundRect(ctx, rx + 20, sy + 70, rw - 40, 68, 6); ctx.fillStyle = PALETTE.cream; ctx.fill();
    text(ctx, 'LAST REWARD:', rx + 30, sy + 84, 10, PALETTE.goldDeep, 'left', 'bold');
    text(ctx, truncate(game.lastReward.title, 42), rx + 30, sy + 102, 11, PALETTE.ink, 'left', 'bold');
    text(ctx, `+${game.lastReward.reward} coins  ${game.lastReward.item ? '('+game.lastReward.item+')' : ''}`, rx + 30, sy + 122, 11, PALETTE.emerald, 'left', 'bold');
    ctx.restore();
  }

  let by = ry + 320;
  text(ctx, 'DISTRICT PROGRESS', rx + 20, by, 12, PALETTE.gold, 'left', 'bold');
  DISTRICTS.forEach((d, i) => {
    const dTasks = [0,1,2,3,4,5].map(idx => i*6 + idx);
    const ratio = dTasks.filter(idx => game.completedTasks.includes(idx)).length / 6;
    text(ctx, `${d.name}:`, rx + 20, by + 18 + i * 24, 11, PALETTE.cream, 'left', 'normal');
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; roundRect(ctx, rx + 140, by + 13 + i * 24, 260, 10, 4); ctx.fill();
    ctx.fillStyle = d.color; roundRect(ctx, rx + 140, by + 13 + i * 24, 260 * ratio, 10, 4); ctx.fill();
  });

  const jContBtn = { x: VIEW.w - 320, y: 612, w: 280, h: 62 };
  drawButton(ctx, jContBtn, 'KEEP EXPLORING', { hover: inRect(game.mouse.x, game.mouse.y, jContBtn), primary: true });
  if (game.bannerT > 0 && game.banner) {
    panel(ctx, (VIEW.w - 460)/2, 20, 460, 50, PALETTE.panelLight);
    text(ctx, game.banner, VIEW.w / 2, 45, 16, PALETTE.goldDeep, 'center', 'bold');
  }
  text(ctx, SCOPE_TEXT, 36, 680, 12, PALETTE.goldDeep, 'left', 'bold');
}

function drawPausedOverlay(ctx, game) {
  ctx.save(); ctx.fillStyle = 'rgba(15, 30, 20, 0.75)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  const pw = 440, ph = 340, px = (VIEW.w - pw) / 2, py = (VIEW.h - ph) / 2;
  panel(ctx, px, py, pw, ph, PALETTE.panelLight);
  text(ctx, 'PAUSED', px + pw / 2, py + 45, 24, PALETTE.goldDeep, 'center', 'bold');
  drawButton(ctx, LAYOUT.BUTTONS.resume, LAYOUT.BUTTONS.resume.label, { hover: inRect(game.mouse.x, game.mouse.y, LAYOUT.BUTTONS.resume), primary: true });
  drawButton(ctx, LAYOUT.BUTTONS.restart, LAYOUT.BUTTONS.restart.label, { hover: inRect(game.mouse.x, game.mouse.y, LAYOUT.BUTTONS.restart) });
  drawButton(ctx, LAYOUT.BUTTONS.quit, LAYOUT.BUTTONS.quit.label, { hover: inRect(game.mouse.x, game.mouse.y, LAYOUT.BUTTONS.quit) });
  ctx.restore();
}
