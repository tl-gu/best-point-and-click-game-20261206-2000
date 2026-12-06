// hotspots.js — what happens when the player clicks, and where. Each
// hotspot is one of the three labelled outlines on the canvas; a click inside
// one (or its keyboard key) runs the matching move from state.js.

import { HOTSPOTS } from './config.js';
import { lightLamp, openDrawer, searchCoat } from './state.js';

export function hotspotAt(px, py) {
  for (const spot of HOTSPOTS) {
    const { x, y, width, height } = spot.rect;
    if (px >= x && px <= x + width && py >= y && py <= y + height) {
      return spot;
    }
  }
  return null;
}

export function hotspotForKey(key) {
  return HOTSPOTS.find((spot) => spot.key === key) ?? null;
}

// Run the hotspot's move and return what happened, so the HUD can react.
export function useHotspot(state, spot) {
  if (spot.id === 'drawer') return openDrawer(state);
  if (spot.id === 'coat') return searchCoat(state);
  if (spot.id === 'lamp') return lightLamp(state);
  return 'none';
}

// Translate a mouse event on the canvas into canvas coordinates, so clicks
// land where the painting is even when the page scales the canvas.
export function canvasPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  const scaleX = canvas.width / box.width;
  const scaleY = canvas.height / box.height;
  return {
    x: (event.clientX - box.left) * scaleX,
    y: (event.clientY - box.top) * scaleY,
  };
}
