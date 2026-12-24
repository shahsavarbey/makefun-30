import { startGame, setActiveTask } from './engine.js';
import { LANDMARKS, TASKS } from './data.js';

function richBase(game) {
  startGame(game);
  game.clockMin = 9 * 60 + 42;
  game.day = 2;
  game.coins = 486;
  game.shardsGot = 23;
  for (let i = 0; i < 23 && i < game.shards.length; i++) {
    game.shards[i].taken = true;
  }
  game.completedTasks = [0, 1, 2, 3, 4, 5, 6];
  game.inventory = [
    'Atlas Map',
    'Brass Compass',
    'Sun Key',
    'Honey Jar',
    'Star Chart',
    'Pearl Token',
    'River Pass'
  ];
  game.stats = { walked: 12400, driven: 38600, talked: 14, tasksDone: game.completedTasks.length };
  game.log = [
    { text: 'Completed 7 preliminary exploration tasks.', time: 9 * 60 + 40 },
    { text: 'Refueled vehicle at Sunspire Station.', time: 9 * 60 + 30 },
    { text: 'Collected 23 Sun Shards across valleys.', time: 9 * 60 + 15 }
  ];
  game.time = 12.5;
}

export function stageShot(name, game) {
  if (name === 'cover') {
    richBase(game);
    const clocktowerIdx = LANDMARKS.findIndex(lm => lm.name === 'Sunspire Clocktower');
    let targetTaskIdx = TASKS.findIndex(t => t.to === clocktowerIdx);
    if (targetTaskIdx === -1) targetTaskIdx = 0;
    
    const idxInCompleted = game.completedTasks.indexOf(targetTaskIdx);
    if (idxInCompleted !== -1) {
      game.completedTasks.splice(idxInCompleted, 1);
    }
    game.stats.tasksDone = game.completedTasks.length;
    setActiveTask(game, targetTaskIdx);

    const veh = game.vehicles[0];
    if (veh) {
      veh.name = 'Sunbuggy';
      veh.color = '#ffb703';
      veh.x = 1480;
      veh.y = 760;
      veh.angle = 0;
      veh.speed = 200;
    }
    game.player.x = 1480;
    game.player.y = 760;
    game.player.angle = 0;
    game.player.inVehicle = true;
    game.player.vehicleId = 0;
    game.player.moving = true;

    if (game.traffic.length >= 3) {
      game.traffic[0].x = 1200; game.traffic[0].y = 750; game.traffic[0].angle = 0; game.traffic[0].color = '#e5383b';
      game.traffic[1].x = 1800; game.traffic[1].y = 750; game.traffic[1].angle = 0; game.traffic[1].color = '#2563eb';
      game.traffic[2].x = 2100; game.traffic[2].y = 750; game.traffic[2].angle = 0; game.traffic[2].color = '#1e9e62';
    }

    if (game.npcs.length >= 4) {
      game.npcs[0].x = 1850; game.npcs[0].y = 820; game.npcs[0].name = 'Aria';
      game.npcs[1].x = 1540; game.npcs[1].y = 900; game.npcs[1].name = 'Bram';
      game.npcs[2].x = 2050; game.npcs[2].y = 850; game.npcs[2].name = 'Cora';
      game.npcs[3].x = 1350; game.npcs[3].y = 650; game.npcs[3].name = 'Dario';
    }

    if (game.shards.length > 25) {
      game.shards[23].taken = false; game.shards[23].x = 1600; game.shards[23].y = 720;
      game.shards[24].taken = false; game.shards[24].x = 1750; game.shards[24].y = 780;
      game.shards[25].taken = false; game.shards[25].x = 1900; game.shards[25].y = 720;
    }

    game.banner = 'SUNSPIRE CITY - CLOCKTOWER 540 m';
    game.bannerT = 3;
    game.message = 'Driving the Sunbuggy east on Highland Road - follow the gold route to the Clocktower marker.';
    game.screen = 'playing';
    game.floaters.push({
      text: '+1 SUN SHARD',
      x: game.player.x,
      y: game.player.y - 35,
      life: 5.0,
      color: '#ffb703'
    });
    for (let p = 0; p < 16; p++) {
      const angle = (p / 16) * Math.PI * 2;
      game.particles.push({
        x: game.player.x + Math.cos(angle) * 30,
        y: game.player.y + Math.sin(angle) * 30,
        vx: Math.cos(angle) * 50,
        vy: Math.sin(angle) * 50,
        life: 3.0,
        color: p % 2 === 0 ? '#ffb703' : '#e5383b'
      });
    }
  } else if (name === 'onfoot') {
    richBase(game);
    game.player.x = 1720;
    game.player.y = 1200;
    game.player.angle = -Math.PI / 2;
    game.player.inVehicle = false;
    game.player.vehicleId = -1;
    game.player.moving = false;

    if (game.vehicles.length > 0) {
      game.vehicles[0].x = 1950;
      game.vehicles[0].y = 1150;
      game.vehicles[0].angle = 0.2;
    }

    if (game.npcs.length >= 5) {
      game.npcs[0].x = 1500; game.npcs[0].y = 980; game.npcs[0].name = 'Aria';
      game.npcs[1].x = 1560; game.npcs[1].y = 780; game.npcs[1].name = 'Bram';
      game.npcs[2].x = 1720; game.npcs[2].y = 720; game.npcs[2].name = 'Cora';
      game.npcs[3].x = 1880; game.npcs[3].y = 780; game.npcs[3].name = 'Dario';
      game.npcs[4].x = 1940; game.npcs[4].y = 980; game.npcs[4].name = 'Elia';
    }

    const marketIdx = LANDMARKS.findIndex(lm => lm.name === 'Grand Market');
    let taskIdx = TASKS.findIndex(t => t.to === marketIdx);
    if (taskIdx === -1) taskIdx = 7;
    const ic = game.completedTasks.indexOf(taskIdx);
    if (ic !== -1) game.completedTasks.splice(ic, 1);
    game.stats.tasksDone = game.completedTasks.length;
    setActiveTask(game, taskIdx);

    game.banner = 'GRAND MARKET - TALK TO THE TRADERS';
    game.bannerT = 3;
    game.message = 'Press E to talk to traders or enter your vehicle nearby.';
    game.screen = 'playing';
    game.clockMin = 11 * 60 + 15;
    game.floaters.push({
      text: '+40 COINS',
      x: game.player.x,
      y: game.player.y - 35,
      life: 5.0,
      color: '#1e9e62'
    });
  } else if (name === 'map') {
    richBase(game);
    game.player.x = 1480;
    game.player.y = 760;
    game.player.angle = 0;
    game.player.inVehicle = true;
    game.player.vehicleId = 0;

    const coralIdx = LANDMARKS.findIndex(lm => lm.name === 'Coral Lighthouse');
    let taskIdx = TASKS.findIndex(t => t.to === coralIdx);
    if (taskIdx === -1) taskIdx = 0;
    const ic = game.completedTasks.indexOf(taskIdx);
    if (ic !== -1) game.completedTasks.splice(ic, 1);
    game.stats.tasksDone = game.completedTasks.length;
    setActiveTask(game, taskIdx);

    game.screen = 'map';
    game.message = 'The full Atlas: six districts, 24 landmarks, every road and the river.';
    game.bannerT = 0;
  } else if (name === 'journal') {
    richBase(game);
    game.completedTasks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    game.stats.tasksDone = game.completedTasks.length;
    game.coins = 812;
    game.shardsGot = 31;
    game.inventory = [
      'Atlas Map',
      'Brass Compass',
      'Sun Key',
      'Honey Jar',
      'Star Chart',
      'Pearl Token',
      'River Pass',
      'Ember Charm',
      'Golden Ticket'
    ];
    game.lastReward = {
      title: 'Deliver star charts to the Clocktower',
      reward: 90,
      item: 'Golden Ticket',
      landmark: 'Sunspire Clocktower'
    };
    setActiveTask(game, -1);
    game.banner = 'TASK COMPLETE! +90 COINS';
    game.bannerT = 3;
    game.screen = 'journal';
    game.message = 'Journal updated - Golden Ticket added to your inventory.';
  }
}
