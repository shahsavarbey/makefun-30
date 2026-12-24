import { createRandom } from './random.js';
import { WORLD, DISTRICTS, LANDMARKS, ROUTES, RIVER, TASKS, PARKED_VEHICLES, NPC_NAMES, ITEMS } from './data.js';
import { clamp } from './config.js';

export function newGame(seed = 12345) {
  const rng = createRandom(seed);
  
  // Vehicles
  const vehicles = PARKED_VEHICLES.map((v, i) => ({
    id: i,
    name: v.name,
    x: v.x,
    y: v.y,
    color: v.color,
    angle: v.angle,
    speed: 0
  }));

  // NPCs (18)
  const npcs = [];
  for (let i = 0; i < 18; i++) {
    const landmark = LANDMARKS[i % LANDMARKS.length];
    const angle = rng.range(0, Math.PI * 2);
    const dist = rng.range(20, 120);
    const x = clamp(landmark.x + Math.cos(angle) * dist, 60, WORLD.w - 60);
    const y = clamp(landmark.y + Math.sin(angle) * dist, 60, WORLD.h - 60);
    npcs.push({
      id: i,
      name: NPC_NAMES[i % NPC_NAMES.length],
      x,
      y,
      angle: rng.range(0, Math.PI * 2),
      tx: x,
      ty: y,
      color: landmark.color,
      speed: rng.range(40, 70),
      wait: 0,
      homeLandmark: landmark
    });
  }

  // Traffic (8)
  const traffic = [];
  for (let i = 0; i < 8; i++) {
    const route = ROUTES[i % ROUTES.length];
    const name = route.name;
    traffic.push({
      id: i,
      routeIdx: i % ROUTES.length,
      seg: 0,
      t: 0,
      speed: rng.range(120, 200),
      color: DISTRICTS[i % DISTRICTS.length].accent,
      x: route.points[0][0],
      y: route.points[0][1],
      angle: 0,
      name
    });
  }

  // Shards (60) - seeded spread across world, avoiding exact landmark points
  const shards = [];
  for (let i = 0; i < 60; i++) {
    let x, y, valid = false, attempts = 0;
    while (!valid && attempts < 20) {
      attempts++;
      x = rng.range(100, WORLD.w - 100);
      y = rng.range(100, WORLD.h - 100);
      valid = true;
      for (const lm of LANDMARKS) {
        const dx = lm.x - x;
        const dy = lm.y - y;
        if (dx * dx + dy * dy < 80 * 80) {
          valid = false;
          break;
        }
      }
    }
    if (!valid) {
      x = 200 + (i * 60) % (WORLD.w - 400);
      y = 200 + Math.floor(i / 10) * 300;
    }
    shards.push({ id: i, x, y, taken: false });
  }

  const game = {
    seed,
    screen: 'title',
    time: 0,
    clockMin: 9 * 60 + 30,
    day: 1,
    showHelp: false,
    soundOn: true,
    mouse: { x: 0, y: 0, down: false },
    player: {
      x: 1720,
      y: 1080,
      angle: -Math.PI / 2,
      moving: false,
      inVehicle: false,
      vehicleId: -1,
      name: 'Wren'
    },
    vehicles,
    npcs,
    traffic,
    shards,
    coins: 40,
    shardsGot: 0,
    inventory: ['Atlas Map', 'Brass Compass'],
    completedTasks: [],
    activeTaskIdx: 0,
    message: 'Welcome to Aurelia Vale.',
    banner: '',
    bannerT: 0,
    log: [],
    floaters: [],
    particles: [],
    stats: {
      walked: 0,
      driven: 0,
      talked: 0,
      tasksDone: 0
    },
    lastReward: null,
    rngCounter: 0,
    _rng: rng
  };

  addLog(game, 'Welcome to Aurelia Vale.');
  return game;
}

export function startGame(game) {
  game.screen = 'playing';
  const task = activeTask(game);
  game.message = task ? task.title : 'Every task in the Atlas is complete!';
  game.banner = 'AURELIA VALE';
  game.bannerT = 2.5;
  addLog(game, 'Started exploring Aurelia Vale.');
}

export function districtAt(x, y) {
  for (let i = 0; i < DISTRICTS.length; i++) {
    const d = DISTRICTS[i];
    if (x >= d.x && x < d.x + d.w && y >= d.y && y < d.y + d.h) {
      return i;
    }
  }
  // Find nearest district center
  let nearest = 0;
  let minDist = Infinity;
  for (let i = 0; i < DISTRICTS.length; i++) {
    const d = DISTRICTS[i];
    const cx = d.x + d.w / 2;
    const cy = d.y + d.h / 2;
    const dist = (cx - x) * (cx - x) + (cy - y) * (cy - y);
    if (dist < minDist) {
      minDist = dist;
      nearest = i;
    }
  }
  return nearest;
}

export function currentDistrict(game) {
  const idx = districtAt(game.player.x, game.player.y);
  return DISTRICTS[idx];
}

export function activeTask(game) {
  if (game.activeTaskIdx < 0 || game.activeTaskIdx >= TASKS.length) return null;
  return TASKS[game.activeTaskIdx];
}

export function taskTarget(game) {
  const task = activeTask(game);
  if (!task) return null;
  return LANDMARKS[task.to] || null;
}

export function taskDistance(game) {
  const target = taskTarget(game);
  if (!target) return 0;
  const dx = target.x - game.player.x;
  const dy = target.y - game.player.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function routePoints(game) {
  const target = taskTarget(game);
  if (!target) return [];
  return [
    { x: game.player.x, y: game.player.y },
    { x: target.x, y: game.player.y },
    { x: target.x, y: target.y }
  ];
}

export function setActiveTask(game, idx) {
  if (idx >= 0 && idx < TASKS.length && !game.completedTasks.includes(idx)) {
    game.activeTaskIdx = idx;
    const task = TASKS[idx];
    game.message = task.title;
    addLog(game, `Active task: ${task.title}`);
  }
}

export function nearestVehicle(game) {
  let nearest = null;
  let minDist = 110;
  for (const v of game.vehicles) {
    const dx = v.x - game.player.x;
    const dy = v.y - game.player.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minDist) {
      minDist = dist;
      nearest = { vehicle: v, dist };
    }
  }
  return nearest;
}

export function addLog(game, text) {
  game.log.unshift({ text, time: Math.floor(game.clockMin) });
  if (game.log.length > 6) {
    game.log.pop();
  }
}

export function updateGame(game, dt, input = {}) {
  const events = [];
  game.time += dt;

  // Always decay bannerT, floaters, particles
  if (game.bannerT > 0) {
    game.bannerT = Math.max(0, game.bannerT - dt);
  }

  for (let i = game.floaters.length - 1; i >= 0; i--) {
    const f = game.floaters[i];
    f.y -= dt * 35;
    f.life -= dt;
    if (f.life <= 0) {
      game.floaters.splice(i, 1);
    }
  }

  for (let i = game.particles.length - 1; i >= 0; i--) {
    const p = game.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) {
      game.particles.splice(i, 1);
    }
  }

  if (game.screen !== 'playing') {
    return events;
  }

  // Day cycle: clockMin += dt * 0.6; wrap at 1440 -> day++
  game.clockMin += dt * 0.6;
  if (game.clockMin >= 1440) {
    game.clockMin -= 1440;
    game.day++;
  }

  // Movement input
  const up = input.up || input.KeyW || input.ArrowUp;
  const down = input.down || input.KeyS || input.ArrowDown;
  const left = input.left || input.KeyA || input.ArrowLeft;
  const right = input.right || input.KeyD || input.ArrowRight;

  let vx = 0;
  let vy = 0;
  if (up) vy -= 1;
  if (down) vy += 1;
  if (left) vx -= 1;
  if (right) vx += 1;

  let moving = (vx !== 0 || vy !== 0);
  game.player.moving = moving;

  if (moving) {
    const len = Math.sqrt(vx * vx + vy * vy);
    vx /= len;
    vy /= len;
    game.player.angle = Math.atan2(vy, vx);

    let speed = game.player.inVehicle ? 540 : 235;

    // Check river band
    if (!game.player.inVehicle) {
      let nearestRiverDist = Infinity;
      for (let i = 0; i < RIVER.length; i++) {
        const rp = RIVER[i];
        const dx = rp[0] - game.player.x;
        const dy = rp[1] - game.player.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < nearestRiverDist) {
          nearestRiverDist = dist;
        }
      }
      if (nearestRiverDist < 55) {
        speed *= 0.45;
      }
    }

    const distMoved = speed * dt;
    game.player.x += vx * distMoved;
    game.player.y += vy * distMoved;

    // Clamp to world margins 40
    game.player.x = clamp(game.player.x, 40, WORLD.w - 40);
    game.player.y = clamp(game.player.y, 40, WORLD.h - 40);

    if (game.player.inVehicle) {
      game.stats.driven += distMoved;
      const veh = game.vehicles.find(v => v.id === game.player.vehicleId);
      if (veh) {
        veh.x = game.player.x;
        veh.y = game.player.y;
        veh.angle = game.player.angle;
        veh.speed = speed;
      }
    } else {
      game.stats.walked += distMoved;
    }
  } else if (game.player.inVehicle) {
    const veh = game.vehicles.find(v => v.id === game.player.vehicleId);
    if (veh) {
      veh.speed = 0;
    }
  }

  // Traffic update
  for (const tr of game.traffic) {
    const route = ROUTES[tr.routeIdx];
    if (!route || !route.points || route.points.length < 2) continue;
    tr.t += tr.speed * dt;
    const pts = route.points;
    let segLen = 100;
    // Simple segment progression
    let p1 = pts[tr.seg];
    let p2 = pts[(tr.seg + 1) % pts.length];
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    
    if (tr.t >= len) {
      tr.t -= len;
      tr.seg = (tr.seg + 1) % pts.length;
      p1 = pts[tr.seg];
      p2 = pts[(tr.seg + 1) % pts.length];
    }
    
    const curDx = p2[0] - p1[0];
    const curDy = p2[1] - p1[1];
    const curLen = Math.sqrt(curDx * curDx + curDy * curDy) || 1;
    const ratio = clamp(tr.t / curLen, 0, 1);
    
    tr.x = p1[0] + curDx * ratio;
    tr.y = p1[1] + curDy * ratio;
    tr.angle = Math.atan2(curDy, curDx);
  }

  // NPCs update
  if (!game._rng) {
    game._rng = createRandom(game.seed + Math.floor(game.time));
  }
  const rng = game._rng;

  for (const npc of game.npcs) {
    if (npc.wait > 0) {
      npc.wait -= dt;
      continue;
    }

    const dx = npc.tx - npc.x;
    const dy = npc.ty - npc.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 10) {
      npc.wait = rng.range(2, 6);
      const home = npc.homeLandmark || LANDMARKS[0];
      const angle = rng.range(0, Math.PI * 2);
      const d = rng.range(20, 260);
      npc.tx = clamp(home.x + Math.cos(angle) * d, 60, WORLD.w - 60);
      npc.ty = clamp(home.y + Math.sin(angle) * d, 60, WORLD.h - 60);
    } else {
      npc.angle = Math.atan2(dy, dx);
      const step = npc.speed * dt;
      npc.x += Math.cos(npc.angle) * step;
      npc.y += Math.sin(npc.angle) * step;
    }
  }

  // Shards pickup check
  for (const sh of game.shards) {
    if (sh.taken) continue;
    const dx = sh.x - game.player.x;
    const dy = sh.y - game.player.y;
    if (dx * dx + dy * dy < 42 * 42) {
      sh.taken = true;
      game.shardsGot++;
      game.coins += 5;
      events.push('pickup');
      game.message = 'Collected a Sun Shard (+5 coins)!';
      addLog(game, 'Found a Sun Shard (+5 coins)');
      
      game.floaters.push({
        text: '+1 SUN SHARD',
        x: game.player.x,
        y: game.player.y - 30,
        life: 1.5,
        color: '#ffb703'
      });

      // Particles burst
      for (let p = 0; p < 8; p++) {
        const angle = (p / 8) * Math.PI * 2;
        const spd = rng.range(40, 100);
        game.particles.push({
          x: sh.x,
          y: sh.y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 0.8,
          color: '#ffb703'
        });
      }
    }
  }

  // Task arrival check
  const task = activeTask(game);
  if (task) {
    const target = taskTarget(game);
    if (target) {
      const dx = target.x - game.player.x;
      const dy = target.y - game.player.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 85) {
        // Complete task
        game.completedTasks.push(game.activeTaskIdx);
        game.coins += task.reward;
        if (task.item && !game.inventory.includes(task.item)) {
          game.inventory.push(task.item);
        }
        game.stats.tasksDone++;
        game.lastReward = {
          title: task.title,
          reward: task.reward,
          item: task.item,
          landmark: target.name
        };
        game.banner = 'TASK COMPLETE! +' + task.reward + ' COINS';
        game.bannerT = 3;
        events.push('complete');

        game.floaters.push({
          text: '+' + task.reward + ' COINS',
          x: game.player.x,
          y: game.player.y - 40,
          life: 2.0,
          color: '#1e9e62'
        });

        for (let p = 0; p < 12; p++) {
          const angle = (p / 12) * Math.PI * 2;
          const spd = rng.range(60, 140);
          game.particles.push({
            x: target.x,
            y: target.y,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd,
            life: 1.0,
            color: '#1e9e62'
          });
        }

        addLog(game, `Completed task: ${task.title} (+${task.reward} coins)`);

        // Find next not-completed task index (or -1)
        let nextIdx = -1;
        for (let i = 0; i < TASKS.length; i++) {
          if (!game.completedTasks.includes(i)) {
            nextIdx = i;
            break;
          }
        }
        game.activeTaskIdx = nextIdx;
        const nextTask = activeTask(game);
        game.message = nextTask ? nextTask.title : 'Every task in the Atlas is complete!';
      }
    }
  }

  return events;
}

export function interact(game) {
  const events = [];

  if (game.player.inVehicle) {
    // Exit vehicle
    const veh = game.vehicles.find(v => v.id === game.player.vehicleId);
    game.player.inVehicle = false;
    game.player.vehicleId = -1;
    if (veh) {
      game.player.x = clamp(veh.x + Math.cos(veh.angle + Math.PI / 2) * 55, 40, WORLD.w - 40);
      game.player.y = clamp(veh.y + Math.sin(veh.angle + Math.PI / 2) * 55, 40, WORLD.h - 40);
      game.message = `You step out of the ${veh.name}.`;
      addLog(game, `Stepped out of ${veh.name}`);
    } else {
      game.message = 'You step out of the vehicle.';
      addLog(game, 'Stepped out of vehicle');
    }
    events.push('exit');
    return events;
  }

  // Else if nearestVehicle within 110: enter it
  const nearV = nearestVehicle(game);
  if (nearV && nearV.dist <= 110) {
    const v = nearV.vehicle;
    game.player.inVehicle = true;
    game.player.vehicleId = v.id;
    game.player.x = v.x;
    game.player.y = v.y;
    game.message = `Driving the ${v.name} - WASD to drive, E to step out.`;
    addLog(game, `Entered ${v.name}`);
    events.push('drive');
    game.floaters.push({
      text: `DRIVING ${v.name.toUpperCase()}`,
      x: game.player.x,
      y: game.player.y - 30,
      life: 1.5,
      color: v.color
    });
    return events;
  }

  // Else if NPC within 100: talk
  let nearestNpc = null;
  let minNpcDist = 100;
  for (const npc of game.npcs) {
    const dx = npc.x - game.player.x;
    const dy = npc.y - game.player.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minNpcDist) {
      minNpcDist = dist;
      nearestNpc = npc;
    }
  }

  if (nearestNpc) {
    game.stats.talked++;
    const target = taskTarget(game);
    let hint = 'Keep exploring the sunny trails of Aurelia Vale!';
    if (target) {
      hint = `If you seek ${target.name}, head toward district ${target.district + 1}!`;
    } else {
      hint = 'All tasks completed! You are a master explorer of Aurelia Vale.';
    }
    game.message = `${nearestNpc.name}: "${hint}"`;
    addLog(game, `Spoke with ${nearestNpc.name}`);
    events.push('talk');
    game.floaters.push({
      text: `TALKED TO ${nearestNpc.name.toUpperCase()}`,
      x: nearestNpc.x,
      y: nearestNpc.y - 25,
      life: 1.5,
      color: nearestNpc.color
    });
    return events;
  }

  // Else if landmark within 120: describe it
  let nearestLm = null;
  let minLmDist = 120;
  for (const lm of LANDMARKS) {
    const dx = lm.x - game.player.x;
    const dy = lm.y - game.player.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minLmDist) {
      minLmDist = dist;
      nearestLm = lm;
    }
  }

  if (nearestLm) {
    const dist = Math.round(minLmDist);
    game.message = `${nearestLm.name}: A renowned landmark of District ${nearestLm.district + 1}.`;
    addLog(game, `Visited landmark: ${nearestLm.name}`);
    events.push('talk');
    game.floaters.push({
      text: nearestLm.name.toUpperCase(),
      x: nearestLm.x,
      y: nearestLm.y - 25,
      life: 1.5,
      color: nearestLm.color
    });
    return events;
  }

  // Else message 'Nothing nearby - follow the gold marker.'
  game.message = 'Nothing nearby - follow the gold marker.';
  addLog(game, 'Interacted with nothing nearby.');
  return events;
}

export function serializeGame(game) {
  const shardsTaken = game.shards.filter(s => s.taken).map(s => s.id);
  const data = {
    seed: game.seed,
    coins: game.coins,
    shardsGot: game.shardsGot,
    inventory: game.inventory,
    completedTasks: game.completedTasks,
    activeTaskIdx: game.activeTaskIdx,
    clockMin: game.clockMin,
    day: game.day,
    player: {
      x: game.player.x,
      y: game.player.y
    },
    stats: game.stats,
    soundOn: game.soundOn,
    shardsTaken
  };
  return JSON.stringify(data);
}

export function deserializeGame(json, seed = 12345) {
  const game = newGame(seed);
  game.screen = 'title';
  try {
    const data = JSON.parse(json);
    if (data.seed !== undefined) game.seed = data.seed;
    if (data.coins !== undefined) game.coins = data.coins;
    if (data.shardsGot !== undefined) game.shardsGot = data.shardsGot;
    if (Array.isArray(data.inventory)) game.inventory = data.inventory;
    if (Array.isArray(data.completedTasks)) game.completedTasks = data.completedTasks;
    if (data.activeTaskIdx !== undefined) game.activeTaskIdx = data.activeTaskIdx;
    if (data.clockMin !== undefined) game.clockMin = data.clockMin;
    if (data.day !== undefined) game.day = data.day;
    if (data.player) {
      if (data.player.x !== undefined) game.player.x = data.player.x;
      if (data.player.y !== undefined) game.player.y = data.player.y;
    }
    if (data.stats) Object.assign(game.stats, data.stats);
    if (data.soundOn !== undefined) game.soundOn = data.soundOn;
    if (Array.isArray(data.shardsTaken)) {
      for (const id of data.shardsTaken) {
        const sh = game.shards.find(s => s.id === id);
        if (sh) sh.taken = true;
      }
    }
    const task = activeTask(game);
    game.message = task ? task.title : 'Every task in the Atlas is complete!';
    addLog(game, 'Loaded saved game state successfully.');
  } catch (e) {
    // Invalid json returns fresh game
  }
  return game;
}
