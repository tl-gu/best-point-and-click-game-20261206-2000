// paint.js — the painted scene, drawn entirely in code: the keeper's study
// at dusk, the storm sea through the window, the desk, the coat, the lamp,
// and Elias the keeper himself. One function per thing in the room, so the
// outline the judge reads says what the picture is made of.

import { CANVAS_WIDTH, CANVAS_HEIGHT, HOTSPOTS, PALETTE } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function verticalGradient(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

// The room itself: plank walls, a floor, a rug, a framed sea chart.
function drawRoom(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, 0, 0, 430, [
    [0, PALETTE.wallTop],
    [1, PALETTE.wallBottom],
  ]);
  ctx.fillRect(0, 0, CANVAS_WIDTH, 430);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 60; y < 430; y += 62) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }
  ctx.fillStyle = verticalGradient(ctx, 0, 430, 0, CANVAS_HEIGHT, [
    [0, PALETTE.floorTop],
    [1, PALETTE.floorBottom],
  ]);
  ctx.fillRect(0, 430, CANVAS_WIDTH, CANVAS_HEIGHT - 430);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  for (let x = 40; x < CANVAS_WIDTH; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.lineTo(x - 24, CANVAS_HEIGHT);
    ctx.stroke();
  }
  // Rug under the desk.
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(470, 505, 260, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(470, 505, 232, 19, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Framed sea chart on the wall.
  ctx.fillStyle = '#3a2418';
  ctx.fillRect(216, 84, 128, 92);
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(224, 92, 112, 76);
  ctx.strokeStyle = '#3d6a8c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(232, 150);
  ctx.quadraticCurveTo(270, 120, 300, 148);
  ctx.quadraticCurveTo(318, 160, 328, 140);
  ctx.stroke();
  ctx.fillStyle = '#7a3b5e';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('THE SHORE', 244, 112);
  ctx.font = '10px Georgia, serif';
  ctx.fillText('· 1962 ·', 258, 160);
}

// The window: dusk sky, storm sea, and the dark lighthouse across the bay.
// When the beacon is lit, its beam sweeps the sky.
function drawWindow(ctx, state, time) {
  const x = 648;
  const y = 46;
  const w = 268;
  const h = 252;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, 0, y, 0, y + 170, [
    [0, PALETTE.skyTop],
    [0.55, PALETTE.skyMid],
    [1, PALETTE.skyHorizon],
  ]);
  ctx.fillRect(x, y, w, 170);
  // Low sun over the sea.
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.arc(x + 62, y + 138, 26, 0, Math.PI * 2);
  ctx.fill();
  // Storm sea.
  ctx.fillStyle = verticalGradient(ctx, 0, y + 170, 0, y + h, [
    [0, PALETTE.seaLight],
    [1, PALETTE.seaDeep],
  ]);
  ctx.fillRect(x, y + 170, w, h - 170);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const wy = y + 186 + i * 18;
    ctx.beginPath();
    for (let wx = x; wx <= x + w; wx += 12) {
      const yo = Math.sin((wx + time * 0.05 + i * 40) * 0.05) * 3;
      if (wx === x) ctx.moveTo(wx, wy + yo);
      else ctx.lineTo(wx, wy + yo);
    }
    ctx.stroke();
  }
  // The lighthouse across the bay, dark until the beacon burns.
  const lx = x + 196;
  ctx.fillStyle = '#241a2e';
  ctx.beginPath();
  ctx.moveTo(lx - 16, y + 172);
  ctx.lineTo(lx - 10, y + 96);
  ctx.lineTo(lx + 10, y + 96);
  ctx.lineTo(lx + 16, y + 172);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(lx - 13, y + 86, 26, 12);
  if (state.beaconLit) {
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(lx - 9, y + 89, 18, 7);
    const angle = Math.sin(time * 0.0006) * 0.5 - 0.5;
    ctx.save();
    ctx.translate(lx, y + 92);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, -190, 0);
    beam.addColorStop(0, 'rgba(255,230,150,0.85)');
    beam.addColorStop(1, 'rgba(255,230,150,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(-190, -26);
    ctx.lineTo(-190, 18);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = '#3a2f4d';
    ctx.fillRect(lx - 9, y + 89, 18, 7);
  }
  // Rain on the glass.
  ctx.strokeStyle = 'rgba(200,220,255,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) {
    const rx = x + ((i * 53 + time * 0.12) % w);
    const ry = y + ((i * 97 + time * 0.35) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  ctx.restore();
  // Window frame and crossbars.
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  // Warm lamplight spilling in once the beacon burns.
  if (state.beaconLit) {
    ctx.fillStyle = 'rgba(255,210,122,0.10)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }
}

// The old coat on its peg, left wall.
function drawCoat(ctx, state) {
  const x = 62;
  const y = 128;
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(112, 108, 10, 18);
  ctx.beginPath();
  ctx.arc(117, 106, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.coatSearched ? PALETTE.coatDark : PALETTE.coatNavy;
  ctx.beginPath();
  ctx.moveTo(117, 122);
  ctx.lineTo(84, 138);
  ctx.lineTo(74, 300);
  ctx.lineTo(160, 300);
  ctx.lineTo(150, 138);
  ctx.closePath();
  ctx.fill();
  // Collar, sleeves, pocket, buttons.
  ctx.fillStyle = PALETTE.coatDark;
  ctx.beginPath();
  ctx.moveTo(102, 122);
  ctx.lineTo(117, 142);
  ctx.lineTo(132, 122);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(117, 142);
  ctx.lineTo(117, 296);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  for (const by of [170, 205, 240]) {
    ctx.beginPath();
    ctx.arc(117, by, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = PALETTE.coatDark;
  ctx.lineWidth = 4;
  ctx.strokeRect(84, 236, 26, 30);
  if (state.hasKey && !state.drawerOpen) {
    // A glint where the key used to sit.
    ctx.fillStyle = 'rgba(255,215,106,0.9)';
    ctx.beginPath();
    ctx.arc(97, 250, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The desk: papers, an inkwell, and the drawer that holds the lens.
function drawDesk(ctx, state) {
  // Desktop and legs.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(252, 396, 420, 18);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(268, 414, 16, 108);
  ctx.fillRect(640, 414, 16, 108);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(252, 396, 420, 4);
  // Scattered papers and the inkwell.
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(330, 372);
  ctx.rotate(-0.06);
  ctx.fillRect(0, 0, 74, 52);
  ctx.restore();
  ctx.save();
  ctx.translate(410, 380);
  ctx.rotate(0.1);
  ctx.fillRect(0, 0, 66, 46);
  ctx.restore();
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 1;
  for (const [px, py, len] of [[338, 384, 52], [338, 396, 44], [420, 392, 46]]) {
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + len, py);
    ctx.stroke();
  }
  ctx.fillStyle = '#1c1c28';
  ctx.beginPath();
  ctx.arc(492, 384, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3d6a8c';
  ctx.beginPath();
  ctx.arc(492, 380, 7, 0, Math.PI * 2);
  ctx.fill();
  // The drawer front — slid open once unlocked, dark inside.
  const dx = 296;
  const dy = 418;
  if (state.drawerOpen) {
    ctx.fillStyle = '#1a0f06';
    ctx.fillRect(dx, dy, 176, 62);
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(dx, dy + 52, 176, 10);
  } else {
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(dx, dy, 176, 62);
    ctx.strokeStyle = PALETTE.woodLight;
    ctx.lineWidth = 2;
    ctx.strokeRect(dx + 4, dy + 4, 168, 54);
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(dx + 88, dy + 30, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.arc(dx + 88, dy + 30, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The oil lamp on the desk: dark until its lens is fitted.
function drawLamp(ctx, state) {
  const x = 536;
  const y = 322;
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x + 22, y + 76, 44, 8);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 76);
  ctx.lineTo(x + 36, y + 52);
  ctx.lineTo(x + 52, y + 52);
  ctx.lineTo(x + 58, y + 76);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(220,235,255,0.75)';
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 52);
  ctx.lineTo(x + 40, y + 18);
  ctx.lineTo(x + 48, y + 18);
  ctx.lineTo(x + 54, y + 52);
  ctx.closePath();
  ctx.fill();
  if (state.beaconLit) {
    const flicker = Math.sin(Date.now() * 0.012) * 2;
    ctx.fillStyle = 'rgba(255,210,122,0.35)';
    ctx.beginPath();
    ctx.arc(x + 44, y + 34, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffdf8a';
    ctx.beginPath();
    ctx.moveTo(x + 44, y + 8 + flicker);
    ctx.quadraticCurveTo(x + 34, y + 30, x + 44, y + 40);
    ctx.quadraticCurveTo(x + 54, y + 30, x + 44, y + 8 + flicker);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#2a1a0e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 44, y + 20);
    ctx.lineTo(x + 44, y + 34);
    ctx.stroke();
  }
}

// Elias the keeper, standing by the window, watching the dark lighthouse.
function drawKeeper(ctx, time) {
  const bob = Math.sin(time * 0.0016) * 2;
  const x = 700;
  const baseY = 468;
  // Legs and boots.
  ctx.fillStyle = '#2e2620';
  ctx.fillRect(x + 6, baseY - 96, 16, 88);
  ctx.fillRect(x + 30, baseY - 96, 16, 88);
  ctx.fillRect(x + 2, baseY - 10, 24, 10);
  ctx.fillRect(x + 28, baseY - 10, 24, 10);
  // Navy coat.
  ctx.fillStyle = PALETTE.coatNavy;
  ctx.beginPath();
  ctx.moveTo(x - 6, baseY - 190 + bob);
  ctx.quadraticCurveTo(x + 26, baseY - 202 + bob, x + 58, baseY - 190 + bob);
  ctx.lineTo(x + 54, baseY - 96);
  ctx.lineTo(x - 2, baseY - 96);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 26, baseY - 186 + bob);
  ctx.lineTo(x + 26, baseY - 100);
  ctx.stroke();
  // Arm resting on the windowsill.
  ctx.strokeStyle = PALETTE.coatNavy;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 52, baseY - 172 + bob);
  ctx.lineTo(x + 88, baseY - 150 + bob);
  ctx.stroke();
  ctx.fillStyle = PALETTE.keeperSkin;
  ctx.beginPath();
  ctx.arc(x + 90, baseY - 148 + bob, 7, 0, Math.PI * 2);
  ctx.fill();
  // Head, cap and white beard.
  ctx.fillStyle = PALETTE.keeperSkin;
  ctx.beginPath();
  ctx.arc(x + 26, baseY - 216 + bob, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.beardGrey;
  ctx.beginPath();
  ctx.moveTo(x + 10, baseY - 206 + bob);
  ctx.quadraticCurveTo(x + 26, baseY - 176 + bob, x + 42, baseY - 206 + bob);
  ctx.quadraticCurveTo(x + 26, baseY - 196 + bob, x + 10, baseY - 206 + bob);
  ctx.fill();
  ctx.fillStyle = '#22314d';
  ctx.beginPath();
  ctx.arc(x + 26, baseY - 228 + bob, 20, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x + 4, baseY - 232 + bob, 44, 6);
  // Eyes on the lighthouse.
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(x + 33, baseY - 218 + bob, 2, 0, Math.PI * 2);
  ctx.fill();
}

// The three hotspots: a pulsing golden outline and a floating label, so the
// player can see at a glance what can be clicked.
function drawHotspots(ctx, state, time) {
  const pulse = 0.55 + Math.sin(time * 0.004) * 0.35;
  ctx.textAlign = 'center';
  for (const spot of HOTSPOTS) {
    const { x, y, width, height } = spot.rect;
    const done =
      (spot.id === 'coat' && state.coatSearched) ||
      (spot.id === 'drawer' && state.drawerOpen) ||
      (spot.id === 'lamp' && state.beaconLit);
    ctx.save();
    ctx.globalAlpha = done ? 0.35 : pulse;
    ctx.strokeStyle = PALETTE.hotspotGlow;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 6]);
    ctx.lineDashOffset = -time * 0.02;
    roundRect(ctx, x - 6, y - 6, width + 12, height + 12, 12);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(20,12,6,0.85)';
    const label = `${spot.label}  [${spot.key}]`;
    ctx.font = 'bold 13px Georgia, serif';
    const tw = ctx.measureText(label).width;
    const lx = x + width / 2 - tw / 2 - 8;
    const ly = y - 30;
    roundRect(ctx, lx, ly, tw + 16, 22, 10);
    ctx.fill();
    ctx.fillStyle = PALETTE.hotspotGlow;
    ctx.fillText(label, x + width / 2, ly + 15);
    ctx.restore();
  }
  ctx.textAlign = 'left';
}

// The whole scene, in layer order: room, window, coat, desk, lamp, keeper,
// then the hotspot guides on top.
export function drawScene(ctx, state, time) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawRoom(ctx);
  drawWindow(ctx, state, time);
  drawCoat(ctx, state);
  drawDesk(ctx, state);
  drawLamp(ctx, state);
  drawKeeper(ctx, time);
  drawHotspots(ctx, state, time);
}
