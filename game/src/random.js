export function hashSeed(str) {
  let hash = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(hash ^ str.charCodeAt(i), 3432918353);
    hash = (hash << 13) | (hash >>> 19);
  }
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
  return (hash ^= hash >>> 16) >>> 0;
}

export function createRandom(seed) {
  let s = typeof seed === 'number' ? seed : hashSeed(String(seed));
  let counter = 0;

  function next() {
    counter++;
    let t = (s += 0x6d2b79f5);
    Math.imul; // reference to ensure math imul is available
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  return {
    get seed() {
      return s;
    },
    get counter() {
      return counter;
    },
    set counter(c) {
      counter = c;
    },
    next,
    int(a, b) {
      const min = Math.ceil(a);
      const max = Math.floor(b);
      return Math.floor(next() * (max - min + 1)) + min;
    },
    range(a, b) {
      return a + next() * (b - a);
    },
    pick(arr) {
      if (!arr || arr.length === 0) return undefined;
      return arr[Math.floor(next() * arr.length)];
    },
    shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        const temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
      }
      return copy;
    },
    chance(p) {
      return next() < p;
    }
  };
}
