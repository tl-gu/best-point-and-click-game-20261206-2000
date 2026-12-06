// config.js — every constant the game runs on: the canvas size, the palette,
// the three hotspots' places on the canvas, and every line of dialogue.
// Nothing here is read from anywhere else; change a line here and the game
// changes with it.

export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 540;

export const GAME_TITLE = "The Lighthouse Keeper's Last Light";
export const GAME_SUBTITLE = '3 Clues · 2 Relics · 1 Beacon';

// Warm dusk palette for the keeper's study, painted in code.
export const PALETTE = {
  wallTop: '#5a3d2b',
  wallBottom: '#3a2418',
  floorTop: '#4a2f1d',
  floorBottom: '#2a1a0e',
  skyTop: '#2c1e4d',
  skyMid: '#7a3b5e',
  skyHorizon: '#e8804a',
  seaDeep: '#1c2f4d',
  seaLight: '#3d6a8c',
  wood: '#6b4423',
  woodDark: '#4a2c14',
  woodLight: '#8a5a30',
  brass: '#d9a441',
  brassDark: '#9a6f1e',
  coatNavy: '#2c3e5e',
  coatDark: '#1d2a42',
  keeperSkin: '#e8b98a',
  beardGrey: '#d8d2c4',
  lampGlow: '#ffd27a',
  hotspotGlow: '#ffd76a',
};

// The three hotspots, in the order the player is meant to meet them. Each one
// names its rectangle on the canvas, its floating label, and its keyboard key.
export const HOTSPOTS = [
  {
    id: 'drawer',
    label: 'Desk drawer',
    key: '1',
    rect: { x: 296, y: 418, width: 176, height: 62 },
  },
  {
    id: 'coat',
    label: 'Old coat',
    key: '2',
    rect: { x: 62, y: 128, width: 118, height: 182 },
  },
  {
    id: 'lamp',
    label: 'Oil lamp',
    key: '3',
    rect: { x: 536, y: 322, width: 88, height: 86 },
  },
];

// The two relics that fill the inventory bar, in the order they are found.
export const ITEMS = [
  {
    id: 'brass-key',
    name: 'Brass Key',
    blurb: 'Warm from the coat pocket.',
  },
  {
    id: 'fresnel-lens',
    name: 'Fresnel Lens',
    blurb: 'Prism glass, wrapped in oilcloth.',
  },
];

// Every line Elias the keeper says, keyed by the moment that says it. He
// remembers what the player has already done: later lines answer earlier ones.
export const LINES = {
  intro:
    'The storm took the light at dusk. Three ships are out there, Elias — find a way to light the beacon before they reach the rocks.',
  drawerLocked:
    'Locked tight. The brass key is somewhere in this room — I always lose it in the same place.',
  drawerLockedAgain:
    'Still locked. Think, Elias: where did you hang the coat last night?',
  coatFound:
    'You search the old coat… a brass key, still warm from the pocket. Of course it was in the coat.',
  coatAgain:
    'Nothing left in there but lint and a pencil stub. The key was the last of it.',
  drawerUnlocked:
    'The key turns. Inside the drawer: the Fresnel lens, wrapped in oilcloth, waiting thirty years for tonight.',
  drawerEmpty:
    'Empty now, bar dust and a pressed flower from 1962. She would have laughed at all this fuss.',
  lampNoLens:
    'The lamp is dark. Without its lens the flame is just a candle in a jar — no ship would ever see it.',
  lampNoKey:
    'The lamp is dark, and the drawer is still locked. One thing at a time, Elias.',
  beaconLit:
    'The beacon burns again. The ships will find the shore tonight — and so will you, keeper.',
};

export const OBJECTIVES = {
  findKey: 'Objective — Find the brass key hidden in the room.',
  unlockDrawer: 'Objective — Unlock the desk drawer with the brass key.',
  fitLens: 'Objective — Fit the Fresnel lens to the oil lamp.',
  done: 'Objective — The beacon is lit. The ships are safe.',
};

export const HINT_TEXT =
  'Click a glowing outline — or press 1, 2 or 3. R starts over.';
