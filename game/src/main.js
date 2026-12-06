// main.js — the bootstrap: it wires the canvas, the HUD and the hotspots
// together and keeps the scene repainting (rain, waves, the pulsing outlines,
// the sweeping beam). It also reads ?shot=, the staging the screenshots use:
// start, key, lens and end are all states a player can reach by clicking.

import { CANVAS_WIDTH, CANVAS_HEIGHT } from './config.js';
import { drawScene } from './paint.js';
import { canvasPoint, hotspotAt, hotspotForKey, useHotspot } from './hotspots.js';
import { renderHud } from './dialogue.js';
import { playSound } from './sound.js';
import { lightLamp, newGameState, openDrawer, searchCoat } from './state.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
let state = newGameState();

// Put the game into a named stage for a screenshot. Each stage is a state
// the player reaches by clicking: key (coat searched), lens (drawer opened),
// end (beacon lit). The plain game, with no query, starts at the beginning.
function stageFromQuery() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot === 'key') {
    searchCoat(state);
  } else if (shot === 'lens') {
    searchCoat(state);
    openDrawer(state);
  } else if (shot === 'end') {
    searchCoat(state);
    openDrawer(state);
    lightLamp(state);
  }
  state.clicks = shot === 'end' ? 3 : shot === 'lens' ? 2 : shot === 'key' ? 1 : 0;
}

function refresh() {
  renderHud(state);
}

function act(spot) {
  const outcome = useHotspot(state, spot);
  playSound(outcome);
  refresh();
}

canvas.addEventListener('click', (event) => {
  const point = canvasPoint(canvas, event);
  const spot = hotspotAt(point.x, point.y);
  if (spot) act(spot);
});

canvas.addEventListener('mousemove', (event) => {
  const point = canvasPoint(canvas, event);
  canvas.style.cursor = hotspotAt(point.x, point.y) ? 'pointer' : 'default';
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'r') {
    state = newGameState();
    refresh();
    return;
  }
  const spot = hotspotForKey(key);
  if (spot) act(spot);
});

document.getElementById('restart').addEventListener('click', () => {
  state = newGameState();
  refresh();
});

function frame(time) {
  drawScene(ctx, state, time);
  requestAnimationFrame(frame);
}

stageFromQuery();
refresh();
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;
requestAnimationFrame(frame);
