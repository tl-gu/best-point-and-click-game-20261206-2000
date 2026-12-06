// The Lighthouse Keeper's Last Light — entry program (Node 22, standard library only).
//
// What this program does, in plain terms: the game itself is the plain static
// files in game/ (a desktop-browser point-and-click game that loads nothing over
// the network), and the screenshots in screenshots/ are real renders of that
// game taken in a browser. This program hands both in: it copies game/ and
// screenshots/ from beside this file into the output directory and writes
// dossier.json there, the summary the judge reads, built with the vendored
// make.fun library (vendor/makefun-game.ts, copied from the kit unchanged).
// It runs the same way twice and writes the same bytes both times.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(entryDir, 'screenshots'))) {
  cpSync(join(entryDir, 'screenshots'), join(outputDir, 'screenshots'), {
    recursive: true,
  });
}

// The gate's own caps, as the kit's reference/gate.json states them: the dossier
// text is capped at 160 KiB; at most 4 screenshots of at most 256 KiB each; the
// game is at most 993 files and directories and 48 MiB in all, with no path
// under it longer than 1,000 bytes. buildDossier refuses anything over them.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Write the dossier, and say plainly why if the library refuses it. The
// grader keeps a run's output from us, so a local run is where we read this.
try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  console.error(
    'main.ts: fix the file the message names (a cap it is over, or a rule it breaks), then run it again.',
  );
  process.exitCode = 1;
}

if (process.exitCode !== 1) {
  console.log(`main.ts: wrote ${join(outputDir, 'dossier.json')}`);
}
