// RumahKas — hand-in program for best-household-budget-site-20261126-1457
// (Node 22, standard library only). The site lives in app/ beside this
// file: plain static files a browser opens at app/index.html, no build
// step, no network request. This program checks the hand-in is complete,
// copies app/ and screenshots/ to the output directory, and writes
// /output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads (screenshots, first-load files and bytes, and
// the source outline).
//
// Serve the site locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

function fail(message) {
  throw new Error('RumahKas hand-in refused: ' + message);
}

function countFiles(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    total += statSync(path).isDirectory() ? countFiles(path) : 1;
  }
  return total;
}

// Guardrails the brief states, checked before anything is copied: the
// entrypoint page must exist, and screenshots/ must hold 3 or 4 real
// images — the judge reads the site through them, so an entry without
// them is not an entry at all.
if (!existsSync(join(appDir, 'index.html'))) {
  fail('app/index.html is missing — the site has no entry page');
}
if (!existsSync(shotsDir)) fail('screenshots/ is missing');
const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
if (shots.length < 3 || shots.length > 4) {
  fail('screenshots/ holds ' + shots.length + ' images, the brief asks for 3 or 4');
}
for (const name of shots) {
  if (!/\.(png|jpe?g)$/i.test(name)) fail('screenshot ' + name + ' is not a PNG or JPEG');
}

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (from the kit's reference/gate.json): only
// text_max_bytes shapes the bytes; the others refuse an entry the scorer
// would refuse — more than 4 screenshots or one over 256 KiB, more than
// 993 files and directories in app/ or 16 MiB of app files in all.
// app/ counts beside /output's own 1000-entry cap, its screenshots/ and
// dossier.json, so the dossier is written last, after the copies.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

console.log(
  'RumahKas handed in: ' + countFiles(appDir) + ' app files, '
  + shots.length + ' screenshots (' + shots.join(', ') + '), '
  + 'dossier.json ' + dossier.length + ' bytes -> ' + out,
);
