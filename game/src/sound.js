// sound.js — the game's only sounds: short synthesized notes from the
// WebAudio oscillator, no audio files at all. A click, a found key, an
// unlocked drawer, and a little rising chord when the beacon lights.

let audio = null;

function context() {
  if (!audio) {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    audio = new Ctor();
  }
  if (audio.state === 'suspended') void audio.resume();
  return audio;
}

function note(when, freq, seconds, kind = 'sine', gain = 0.08) {
  const ctx = context();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = kind;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + when);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + seconds);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(ctx.currentTime + when);
  osc.stop(ctx.currentTime + when + seconds);
}

// One named sound per thing that can happen in the game.
export function playSound(outcome) {
  try {
    if (outcome === 'found-key') {
      note(0, 660, 0.12);
      note(0.1, 880, 0.18);
    } else if (outcome === 'unlocked') {
      note(0, 392, 0.1, 'triangle');
      note(0.09, 523, 0.16, 'triangle');
    } else if (outcome === 'lit') {
      note(0, 523, 0.2);
      note(0.14, 659, 0.2);
      note(0.28, 784, 0.34);
    } else if (outcome === 'locked' || outcome === 'no-lens') {
      note(0, 180, 0.12, 'square', 0.04);
    } else {
      note(0, 440, 0.06);
    }
  } catch {
    // Sound is garnish: a browser without audio still plays the game.
  }
}
