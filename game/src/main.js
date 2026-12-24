import { SAVE_KEY, LAYOUT, inRect } from './config.js';
import { newGame, startGame, updateGame, interact, deserializeGame, serializeGame } from './engine.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { drawScene } from './render.js';
import { stageShot } from './shots.js';

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Load save or new game
  let game = null;
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      game = deserializeGame(saved, 12345);
    } else {
      game = newGame(12345);
    }
  } catch (e) {
    game = newGame(12345);
  }

  game.screen = 'title';

  // Check query string for shot
  const params = new URLSearchParams(window.location.search);
  const shotName = params.get('shot');
  if (shotName) {
    const seedVal = parseInt(params.get('seed'), 10) || 7;
    game = newGame(seedVal);
    stageShot(shotName, game);
    game.mouse = { x: 0, y: 0, down: false };
    drawScene(ctx, game);
    window.__shotReady = true;
    return;
  }

  // Normal mode
  const input = createInput(canvas);
  const audio = createAudio();
  game.soundOn = true;

  let lastTime = performance.now();
  let saveTimer = 0;
  const prevKeys = {};

  function clickHandler(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    // Start audio context on first click
    try {
      audio.start();
    } catch (err) {}

    if (game.soundOn && audio.click) {
      try { audio.click(); } catch (err) {}
    }

    if (game.screen === 'title') {
      if (inRect(mx, my, LAYOUT.BUTTONS.start)) {
        startGame(game);
      } else if (inRect(mx, my, LAYOUT.BUTTONS.howto)) {
        game.showHelp = !game.showHelp;
      } else if (inRect(mx, my, LAYOUT.BUTTONS.sound)) {
        game.soundOn = !game.soundOn;
      }
    } else if (game.screen === 'playing') {
      if (inRect(mx, my, LAYOUT.BUTTONS.mapBtn)) {
        game.screen = 'map';
      } else if (inRect(mx, my, LAYOUT.BUTTONS.journalBtn)) {
        game.screen = 'journal';
      } else if (inRect(mx, my, LAYOUT.BUTTONS.pauseBtn)) {
        game.screen = 'paused';
      } else if (inRect(mx, my, LAYOUT.BUTTONS.menuBtn)) {
        game.screen = 'title';
      }
    } else if (game.screen === 'map') {
      if (inRect(mx, my, LAYOUT.BUTTONS.closeBtn) || inRect(mx, my, LAYOUT.BUTTONS.continueBtn)) {
        game.screen = 'playing';
      }
    } else if (game.screen === 'journal') {
      if (inRect(mx, my, LAYOUT.BUTTONS.continueBtn) || inRect(mx, my, LAYOUT.BUTTONS.closeBtn)) {
        game.screen = 'playing';
      }
    } else if (game.screen === 'paused') {
      if (inRect(mx, my, LAYOUT.BUTTONS.resume)) {
        game.screen = 'playing';
      } else if (inRect(mx, my, LAYOUT.BUTTONS.restart)) {
        game = newGame(game.seed);
        startGame(game);
      } else if (inRect(mx, my, LAYOUT.BUTTONS.quit)) {
        game.screen = 'title';
      }
    }
  }

  canvas.addEventListener('click', clickHandler);

  function loop(timestamp) {
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    game.mouse = input.mouse;

    // Movement input
    const move = {
      up: input.keys['ArrowUp'] || input.keys['KeyW'],
      down: input.keys['ArrowDown'] || input.keys['KeyS'],
      left: input.keys['ArrowLeft'] || input.keys['KeyA'],
      right: input.keys['ArrowRight'] || input.keys['KeyD']
    };

    // Edge detect keys
    const enterPressed = input.keys['Enter'] && !prevKeys['Enter'];
    const spacePressed = input.keys['Space'] && !prevKeys['Space'];
    const mPressed = (input.keys['KeyM'] || input.keys['Keym']) && !(prevKeys['KeyM'] || prevKeys['Keym']);
    const jPressed = (input.keys['KeyJ'] || input.keys['Keyj'] || input.keys['KeyI'] || input.keys['Keyi']) && !(prevKeys['KeyJ'] || prevKeys['Keyj'] || prevKeys['KeyI'] || prevKeys['Keyi']);
    const pPressed = (input.keys['KeyP'] || input.keys['Keyp']) && !(prevKeys['KeyP'] || prevKeys['Keyp']);
    const escPressed = input.keys['Escape'] && !prevKeys['Escape'];
    const nPressed = (input.keys['KeyN'] || input.keys['Keyn']) && !(prevKeys['KeyN'] || prevKeys['Keyn']);
    const hPressed = (input.keys['KeyH'] || input.keys['Keyh']) && !(prevKeys['KeyH'] || prevKeys['Keyh']);

    for (const k in input.keys) {
      prevKeys[k] = input.keys[k];
    }

    if (game.screen === 'title') {
      if (enterPressed || spacePressed) {
        try { audio.start(); } catch (e) {}
        startGame(game);
      }
      if (hPressed) {
        game.showHelp = !game.showHelp;
      }
      if (nPressed) {
        game.soundOn = !game.soundOn;
      }
    } else if (game.screen === 'playing') {
      if (spacePressed) {
        const events = interact(game);
        if (game.soundOn && audio && events.length > 0) {
          for (const ev of events) {
            if (audio[ev]) {
              try { audio[ev](); } catch (e) {}
            }
          }
        }
      }
      if (mPressed) {
        game.screen = 'map';
      }
      if (jPressed) {
        game.screen = 'journal';
      }
      if (pPressed || escPressed) {
        game.screen = 'paused';
      }
      if (nPressed) {
        game.soundOn = !game.soundOn;
      }

      const events = updateGame(game, dt, move);
      if (game.soundOn && audio && events && events.length > 0) {
        for (const ev of events) {
          if (audio[ev]) {
            try { audio[ev](); } catch (e) {}
          }
        }
      }
    } else if (game.screen === 'map') {
      if (mPressed || escPressed) {
        game.screen = 'playing';
      }
    } else if (game.screen === 'journal') {
      if (jPressed || escPressed) {
        game.screen = 'playing';
      }
    } else if (game.screen === 'paused') {
      if (pPressed || escPressed) {
        game.screen = 'playing';
      }
    }

    // Save throttled ~2s
    saveTimer += dt;
    if (saveTimer >= 2.0) {
      saveTimer = 0;
      try {
        localStorage.setItem(SAVE_KEY, serializeGame(game));
      } catch (e) {}
    }

    drawScene(ctx, game);
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
});
