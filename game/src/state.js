// state.js — the whole game state in one small object, and the only way to
// change it: small named functions, one per thing that can happen. The keeper
// remembers what the player did, because every flag here survives until R.

import { LINES, OBJECTIVES } from './config.js';

// A fresh game: nothing found, the drawer locked, the lamp dark.
export function newGameState() {
  return {
    hasKey: false,
    drawerOpen: false,
    hasLens: false,
    beaconLit: false,
    won: false,
    clicks: 0,
    coatSearched: false,
    dialogue: LINES.intro,
    speaker: 'Elias, the keeper',
    objective: OBJECTIVES.findKey,
    lastAction: 'start',
  };
}

// What the player is carrying, in the order the relics were found.
export function inventoryOf(state) {
  const items = [];
  if (state.hasKey) items.push('brass-key');
  if (state.hasLens) items.push('fresnel-lens');
  return items;
}

// The drawer: locked until the key is found, then it opens and gives the lens.
export function openDrawer(state) {
  state.clicks += 1;
  if (state.drawerOpen) {
    state.dialogue = LINES.drawerEmpty;
    state.lastAction = 'drawer-empty';
    return 'already-open';
  }
  if (!state.hasKey) {
    state.dialogue = state.lastAction === 'drawer-locked' ? LINES.drawerLockedAgain : LINES.drawerLocked;
    state.lastAction = 'drawer-locked';
    return 'locked';
  }
  state.drawerOpen = true;
  state.hasLens = true;
  state.dialogue = LINES.drawerUnlocked;
  state.objective = OBJECTIVES.fitLens;
  state.lastAction = 'drawer-opened';
  return 'unlocked';
}

// The coat: the first search finds the key; later ones find only lint.
export function searchCoat(state) {
  state.clicks += 1;
  if (state.coatSearched) {
    state.dialogue = LINES.coatAgain;
    state.lastAction = 'coat-again';
    return 'nothing';
  }
  state.coatSearched = true;
  state.hasKey = true;
  state.dialogue = LINES.coatFound;
  state.objective = OBJECTIVES.unlockDrawer;
  state.lastAction = 'coat-found';
  return 'found-key';
}

// The lamp: it only burns once the lens is fitted. That is the win.
export function lightLamp(state) {
  state.clicks += 1;
  if (state.beaconLit) {
    state.dialogue = LINES.beaconLit;
    state.lastAction = 'beacon-again';
    return 'already-lit';
  }
  if (!state.hasLens) {
    state.dialogue = state.drawerOpen ? LINES.lampNoLens : LINES.lampNoKey;
    state.lastAction = 'lamp-dark';
    return 'no-lens';
  }
  state.beaconLit = true;
  state.won = true;
  state.dialogue = LINES.beaconLit;
  state.objective = OBJECTIVES.done;
  state.lastAction = 'beacon-lit';
  return 'lit';
}
