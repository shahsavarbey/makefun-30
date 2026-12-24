export const WORLD = { w: 4000, h: 3000 };

export const DISTRICTS = [
  {
    name: 'Pinecrest Highlands',
    short: 'Pinecrest',
    x: 0,
    y: 0,
    w: 1333,
    h: 1500,
    color: '#8fd6a0',
    accent: '#1e7a4c',
    desc: 'Pine forests, waterfalls and the old observatory.'
  },
  {
    name: 'Sunspire City',
    short: 'Sunspire',
    x: 1333,
    y: 0,
    w: 1333,
    h: 1500,
    color: '#f7dc9a',
    accent: '#d98e00',
    desc: 'Golden streets, markets and the great clocktower.'
  },
  {
    name: 'Ember Dunes',
    short: 'Ember Dunes',
    x: 2666,
    y: 0,
    w: 1334,
    h: 1500,
    color: '#f9c784',
    accent: '#c1440e',
    desc: 'Warm dunes, canyon arches and a desert oasis.'
  },
  {
    name: 'Sunmeadow Fields',
    short: 'Sunmeadow',
    x: 0,
    y: 1500,
    w: 1333,
    h: 1500,
    color: '#a8e063',
    accent: '#3d8b2f',
    desc: 'Flower meadows, windmills and honey farms.'
  },
  {
    name: 'Riverbend Farms',
    short: 'Riverbend',
    x: 1333,
    y: 1500,
    w: 1333,
    h: 1500,
    color: '#b5e48c',
    accent: '#1d7fb8',
    desc: 'River farms, bridges and the mill wheel.'
  },
  {
    name: 'Coral Coast',
    short: 'Coral Coast',
    x: 2666,
    y: 1500,
    w: 1334,
    h: 1500,
    color: '#ffe3a3',
    accent: '#0096a6',
    desc: 'Turquoise shore, lighthouse and pearl harbour.'
  }
];

export const LANDMARKS = [
  // District 0: Pinecrest
  { name: 'Pinecrest Observatory', x: 420, y: 340, district: 0, type: 'observatory', color: '#10b981' },
  { name: 'Twin Falls', x: 980, y: 520, district: 0, type: 'falls', color: '#06b6d4' },
  { name: 'Ranger Cabin', x: 350, y: 1050, district: 0, type: 'cabin', color: '#059669' },
  { name: 'Crystal Cave', x: 1050, y: 1180, district: 0, type: 'cave', color: '#3b82f6' },

  // District 1: Sunspire
  { name: 'Sunspire Clocktower', x: 2000, y: 620, district: 1, type: 'tower', color: '#f59e0b' },
  { name: 'Grand Market', x: 1720, y: 980, district: 1, type: 'market', color: '#eab308' },
  { name: 'Sunspire Station', x: 2300, y: 980, district: 1, type: 'station', color: '#d97706' },
  { name: 'Sky Garden', x: 2000, y: 300, district: 1, type: 'garden', color: '#84cc16' },

  // District 2: Ember
  { name: 'Ember Arch', x: 3050, y: 420, district: 2, type: 'arch', color: '#f97316' },
  { name: 'Oasis of Palms', x: 3450, y: 850, district: 2, type: 'oasis', color: '#14b8a6' },
  { name: 'Sun Temple', x: 3000, y: 1180, district: 2, type: 'temple', color: '#ef4444' },
  { name: 'Dune Forge', x: 3620, y: 1250, district: 2, type: 'forge', color: '#dc2626' },

  // District 3: Sunmeadow
  { name: 'Honeywind Mill', x: 420, y: 1850, district: 3, type: 'mill', color: '#84cc16' },
  { name: 'Sunflower Bakery', x: 900, y: 2050, district: 3, type: 'bakery', color: '#eab308' },
  { name: 'Meadow Theatre', x: 450, y: 2550, district: 3, type: 'theatre', color: '#ec4899' },
  { name: 'Apple Orchard', x: 1020, y: 2620, district: 3, type: 'orchard', color: '#10b981' },

  // District 4: Riverbend
  { name: 'Riverbend Mill', x: 1750, y: 1850, district: 4, type: 'mill', color: '#22c55e' },
  { name: 'Willow Bridge', x: 2050, y: 2250, district: 4, type: 'bridge', color: '#3b82f6' },
  { name: 'Harvest Farm', x: 1650, y: 2620, district: 4, type: 'farm', color: '#eab308' },
  { name: 'River Library', x: 2380, y: 2600, district: 4, type: 'library', color: '#6366f1' },

  // District 5: Coral Coast
  { name: 'Coral Lighthouse', x: 3650, y: 1850, district: 5, type: 'lighthouse', color: '#06b6d4' },
  { name: 'Pearl Harbour', x: 3200, y: 2250, district: 5, type: 'harbour', color: '#0284c7' },
  { name: 'Coral Castle', x: 3000, y: 2680, district: 5, type: 'castle', color: '#8b5cf6' },
  { name: 'Sunset Pier', x: 3720, y: 2720, district: 5, type: 'pier', color: '#ec4899' }
];

export const ROUTES = [
  {
    name: 'Highland Road',
    points: [[50, 750], [420, 750], [980, 750], [1500, 750], [2000, 750], [2500, 750], [3050, 750], [3650, 750]]
  },
  {
    name: 'Meadow Road',
    points: [[50, 2250], [420, 2250], [900, 2250], [1750, 2250], [2050, 2250], [3000, 2250], [3720, 2250]]
  },
  {
    name: 'Pinecrest Avenue',
    points: [[666, 50], [666, 340], [666, 750], [666, 1180], [666, 1450]]
  },
  {
    name: 'Sunspire Avenue',
    points: [[2000, 50], [2000, 300], [2000, 620], [2000, 980], [2000, 1450]]
  },
  {
    name: 'Ember Coast Road',
    points: [[3333, 50], [3333, 420], [3333, 850], [3333, 1250], [3333, 1850], [3333, 2250], [3333, 2720]]
  },
  {
    name: 'Riverbend Diagonal',
    points: [[2300, 980], [2200, 1400], [2050, 1850], [2050, 2250], [2600, 2250], [3200, 2250]]
  },
  {
    name: 'Valley Ring Road',
    points: [[420, 750], [1050, 750], [2000, 620], [3050, 750], [3333, 1250], [3000, 2250], [2050, 2250], [900, 2250], [420, 1850], [420, 750]]
  }
];

export const RIVER = [
  [1950, 0],
  [1850, 300],
  [2100, 600],
  [1900, 900],
  [2200, 1200],
  [2000, 1500],
  [1800, 1800],
  [2050, 2100],
  [2250, 2400],
  [1950, 2700],
  [2150, 3000]
];

export const BRIDGES = [
  { x: 2000, y: 750, angle: 0.2 },
  { x: 2000, y: 1500, angle: 0.0 },
  { x: 2050, y: 2250, angle: 0.1 },
  { x: 1950, y: 2700, angle: -0.1 }
];

export const TASKS = [
  { title: 'Deliver star charts to the Clocktower', from: 0, to: 4, kind: 'deliver', reward: 120, item: 'Star Chart' },
  { title: 'Inspect the high observatory lenses', from: 4, to: 0, kind: 'visit', reward: 80, item: 'Atlas Map' },
  { title: 'Investigate the Crystal Cave echoes', from: 0, to: 3, kind: 'visit', reward: 90, item: '' },
  { title: 'Guide travelers past Twin Falls', from: 1, to: 2, kind: 'escort', reward: 110, item: '' },
  { title: 'Collect rare mountain herbs', from: 2, to: 5, kind: 'collect', reward: 100, item: 'Pine Badge' },
  { title: 'Race the Highland Road circuit', from: 0, to: 4, kind: 'race', reward: 140, item: '' },
  { title: 'Help repair the Ranger Cabin roof', from: 1, to: 2, kind: 'help', reward: 75, item: '' },

  { title: 'Carry honey jars to the Grand Market', from: 12, to: 5, kind: 'deliver', reward: 100, item: 'Honey Jar' },
  { title: 'Deliver fresh bread to the Station', from: 13, to: 6, kind: 'deliver', reward: 85, item: '' },
  { title: 'Visit the soaring Sky Garden', from: 6, to: 7, kind: 'visit', reward: 70, item: 'Sun Key' },
  { title: 'Escort merchants through Sunspire', from: 5, to: 6, kind: 'escort', reward: 120, item: 'Golden Ticket' },
  { title: 'Collect market vendor dues', from: 5, to: 1, kind: 'collect', reward: 95, item: '' },
  { title: 'Clocktower sprint time trial', from: 4, to: 6, kind: 'race', reward: 130, item: '' },
  { title: 'Help clockmaker tune chimes', from: 4, to: 5, kind: 'help', reward: 90, item: '' },

  { title: 'Transport relics to the Sun Temple', from: 8, to: 10, kind: 'deliver', reward: 150, item: 'Ember Charm' },
  { title: 'Explore the vast Ember Arch', from: 8, to: 9, kind: 'visit', reward: 80, item: '' },
  { title: 'Refresh water supplies at Oasis', from: 9, to: 10, kind: 'visit', reward: 85, item: '' },
  { title: 'Escort pilgrims across the dunes', from: 9, to: 11, kind: 'escort', reward: 135, item: '' },
  { title: 'Gather rare desert ores for Forge', from: 10, to: 11, kind: 'collect', reward: 120, item: '' },
  { title: 'Ember Dunes desert dash', from: 8, to: 11, kind: 'race', reward: 160, item: '' },
  { title: 'Help blacksmith stoke the furnace', from: 11, to: 10, kind: 'help', reward: 100, item: '' },

  { title: 'Deliver flour bags from Honeywind Mill', from: 12, to: 13, kind: 'deliver', reward: 90, item: 'Honey Jar' },
  { title: 'Enjoy the show at Meadow Theatre', from: 13, to: 14, kind: 'visit', reward: 75, item: 'Meadow Flute' },
  { title: 'Pick fresh apples at the Orchard', from: 14, to: 15, kind: 'collect', reward: 85, item: '' },
  { title: 'Escort farmers to the market square', from: 15, to: 12, kind: 'escort', reward: 115, item: '' },
  { title: 'Sunmeadow tractor time trial', from: 12, to: 14, kind: 'race', reward: 125, item: '' },
  { title: 'Help millwright grease the gears', from: 12, to: 13, kind: 'help', reward: 80, item: '' },

  { title: 'Deliver grain bags to Riverbend Mill', from: 18, to: 16, kind: 'deliver', reward: 95, item: 'River Pass' },
  { title: 'Cross the scenic Willow Bridge', from: 16, to: 17, kind: 'visit', reward: 70, item: '' },
  { title: 'Collect rare manuscripts at Library', from: 17, to: 19, kind: 'collect', reward: 110, item: 'Atlas Map' },
  { title: 'Escort scholars along the river', from: 19, to: 16, kind: 'escort', reward: 105, item: '' },
  { title: 'Riverbend canal speed race', from: 16, to: 19, kind: 'race', reward: 135, item: '' },
  { title: 'Help librarian archive old scrolls', from: 19, to: 18, kind: 'help', reward: 85, item: '' },

  { title: 'Deliver navigation gear to Lighthouse', from: 21, to: 20, kind: 'deliver', reward: 140, item: 'Coral Shell' },
  { title: 'Sail around Pearl Harbour', from: 21, to: 22, kind: 'visit', reward: 90, item: 'Pearl Token' },
  { title: 'Race the sunset pier sprint', from: 22, to: 23, kind: 'race', reward: 150, item: '' }
];

export const PARKED_VEHICLES = [
  { name: 'Sunbuggy', x: 2020, y: 950, color: '#f59e0b', angle: 0.0 },
  { name: 'Meadow Moped', x: 450, y: 1880, color: '#84cc16', angle: 1.57 },
  { name: 'Coast Cruiser', x: 3680, y: 1880, color: '#06b6d4', angle: 3.14 },
  { name: 'Dune Runner', x: 3080, y: 450, color: '#f97316', angle: 0.78 },
  { name: 'River Pickup', x: 1780, y: 1880, color: '#22c55e', angle: -0.5 },
  { name: 'Pine Ranger', x: 450, y: 360, color: '#10b981', angle: 0.0 },
  { name: 'Market Cart', x: 1750, y: 1000, color: '#eab308', angle: 1.2 },
  { name: 'Ember Racer', x: 3600, y: 1220, color: '#ef4444', angle: 2.1 },
  { name: 'Harbour Scooter', x: 3230, y: 2280, color: '#0284c7', angle: -1.2 },
  { name: 'Atlas Van', x: 2080, y: 2280, color: '#6366f1', angle: 0.3 }
];

export const NPC_NAMES = [
  'Aria',
  'Bram',
  'Cora',
  'Dario',
  'Elia',
  'Finn',
  'Gia',
  'Hazen',
  'Iris',
  'Jora',
  'Kian',
  'Lira',
  'Milo',
  'Nora',
  'Orion',
  'Pia',
  'Quinn',
  'Rhea'
];

export const ITEMS = [
  { name: 'Atlas Map', desc: 'A detailed map of the Sunspire world.' },
  { name: 'Brass Compass', desc: 'Points true north across every district.' },
  { name: 'Sun Key', desc: 'Unlocks ancient gates in Sunspire City.' },
  { name: 'Honey Jar', desc: 'Sweet honey harvested from Sunmeadow.' },
  { name: 'Star Chart', desc: 'A celestial chart from the Pinecrest Observatory.' },
  { name: 'Pearl Token', desc: 'Valued currency of the Coral Coast.' },
  { name: 'River Pass', desc: 'Grants access to Riverbend bridges.' },
  { name: 'Ember Charm', desc: 'Protects against desert heat.' },
  { name: 'Meadow Flute', desc: 'Carved wood flute that plays a gentle breeze tune.' },
  { name: 'Coral Shell', desc: 'Listens to the ocean tides when held close.' },
  { name: 'Pine Badge', desc: 'Awarded to certified rangers of the highlands.' },
  { name: 'Golden Ticket', desc: 'Admits the bearer to special city events.' }
];

export const SCOPE = {
  districts: DISTRICTS.length,
  landmarks: LANDMARKS.length,
  tasks: TASKS.length,
  routes: ROUTES.length,
  vehicles: PARKED_VEHICLES.length,
  shards: 60,
  npcs: NPC_NAMES.length
};
