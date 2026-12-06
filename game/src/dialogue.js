// dialogue.js — the words under the picture: the dialogue box where Elias
// speaks, the objective line, the inventory bar with its two relic slots,
// and the win banner. All of it is plain DOM, so it stays crisp in a shot.

import { ITEMS } from './config.js';
import { inventoryOf } from './state.js';

const KEY_SVG =
  '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><circle cx="15" cy="24" r="9" fill="none" stroke="#d9a441" stroke-width="5"/><path d="M22 24h20M36 24v7M42 24v5" stroke="#d9a441" stroke-width="5" stroke-linecap="round"/></svg>';
const LENS_SVG =
  '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><circle cx="24" cy="24" r="16" fill="rgba(160,200,255,0.35)" stroke="#d9a441" stroke-width="4"/><circle cx="24" cy="24" r="7" fill="rgba(255,255,255,0.55)"/><path d="M24 4v8M24 36v8M4 24h8M36 24h8" stroke="#d9a441" stroke-width="3" stroke-linecap="round"/></svg>';

const ICONS = { 'brass-key': KEY_SVG, 'fresnel-lens': LENS_SVG };

function el(id) {
  return document.getElementById(id);
}

// Show the speaker, the line, the objective, and which relics are carried.
export function renderHud(state) {
  el('speaker').textContent = state.speaker;
  el('dialogue-line').textContent = state.dialogue;
  el('objective').textContent = state.objective;
  el('click-count').textContent = `Clicks: ${state.clicks}`;
  renderInventory(state);
  const banner = el('win-banner');
  if (state.won) {
    banner.hidden = false;
    el('win-text').textContent =
      `The beacon is lit — in ${state.clicks} clicks. The ships will find the shore tonight. Press R to play again.`;
  } else {
    banner.hidden = true;
  }
}

// The inventory bar: two slots, each empty until its relic is found.
function renderInventory(state) {
  const carried = inventoryOf(state);
  const bar = el('inventory');
  bar.innerHTML = '';
  for (const item of ITEMS) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (carried.includes(item.id) ? ' filled' : '');
    if (carried.includes(item.id)) {
      slot.innerHTML = `${ICONS[item.id]}<span class="slot-name">${item.name}</span><span class="slot-blurb">${item.blurb}</span>`;
    } else {
      slot.innerHTML = '<span class="slot-empty">?</span><span class="slot-name">Empty slot</span>';
    }
    bar.appendChild(slot);
  }
}
