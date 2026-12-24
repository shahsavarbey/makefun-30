export function createAudio() {
  let ctx = null;
  let enabled = true;

  function getContext() {
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          ctx = new AudioCtx();
        } catch (e) {
          ctx = null;
        }
      }
    }
    return ctx;
  }

  function playNotes(notes, type = 'sine', duration = 0.08, delay = 0.06) {
    if (!enabled) return;
    try {
      const context = getContext();
      if (!context) return;
      if (context.state === 'suspended') {
        context.resume().catch(() => {});
      }

      const now = context.currentTime;
      notes.forEach((freq, i) => {
        if (!freq) return;
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + i * delay);

        gain.gain.setValueAtTime(0.12, now + i * delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * delay + duration);

        osc.connect(gain);
        gain.connect(context.destination);

        osc.start(now + i * delay);
        osc.stop(now + i * delay + duration);
      });
    } catch (e) {
      // Ignore audio errors
    }
  }

  return {
    get enabled() {
      return enabled;
    },
    set enabled(val) {
      enabled = !!val;
    },
    start() {
      try {
        const context = getContext();
        if (context && context.state === 'suspended') {
          context.resume().catch(() => {});
        }
      } catch (e) {}
    },
    click() {
      playNotes([440, 880], 'sine', 0.05, 0.03);
    },
    pickup() {
      playNotes([523.25, 659.25, 783.99], 'sine', 0.08, 0.05);
    },
    complete() {
      playNotes([392.00, 523.25, 659.25, 783.99], 'triangle', 0.12, 0.08);
    },
    drive() {
      playNotes([110, 146.83], 'sawtooth', 0.06, 0.04);
    },
    exit() {
      playNotes([300, 200, 150], 'sine', 0.08, 0.05);
    },
    talk() {
      playNotes([587.33, 659.25], 'sine', 0.06, 0.04);
    },
    step() {
      playNotes([220], 'triangle', 0.03, 0.02);
    },
    toggle() {
      enabled = !enabled;
      return enabled;
    }
  };
}
