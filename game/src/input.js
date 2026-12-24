export function createInput(canvas) {
  const mouse = { x: 0, y: 0, down: false };
  const keys = new Set();
  const clicks = [];

  if (canvas && typeof canvas.addEventListener === 'function') {
    const updateMousePos = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / (rect.width || 1);
      const scaleY = canvas.height / (rect.height || 1);
      mouse.x = (clientX - rect.left) * scaleX;
      mouse.y = (clientY - rect.top) * scaleY;
    };

    canvas.addEventListener('mousemove', (e) => {
      updateMousePos(e.clientX, e.clientY);
    });

    canvas.addEventListener('mousedown', (e) => {
      updateMousePos(e.clientX, e.clientY);
      mouse.down = true;
      clicks.push({ x: mouse.x, y: mouse.y, up: false });
    });

    canvas.addEventListener('mouseup', (e) => {
      updateMousePos(e.clientX, e.clientY);
      mouse.down = false;
      clicks.push({ x: mouse.x, y: mouse.y, up: true });
    });
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      if (key === ' ' || e.code === 'Space') {
        keys.add(' ');
        keys.add('space');
      }
      keys.add(key);

      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key) || e.code === 'Space') {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      const key = e.key.toLowerCase();
      if (key === ' ' || e.code === 'Space') {
        keys.delete(' ');
        keys.delete('space');
      }
      keys.delete(key);
    });
  }

  return {
    mouse,
    keys,
    clicks,
    drainClicks() {
      const drained = [...clicks];
      clicks.length = 0;
      return drained;
    },
    isDown(...names) {
      for (let i = 0; i < names.length; i++) {
        const name = names[i].toLowerCase();
        if (keys.has(name)) {
          return true;
        }
      }
      return false;
    }
  };
}
