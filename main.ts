/**
 * This is AURELIA VALE: The Sunspire Atlas, an original bright top-down open-world game
 * (you cross a valley of 6 named districts and 24 named landmarks on foot or by vehicle,
 * follow road and river routes on a full minimap, complete 36 tasks with markers, collect
 * 60 sun shards, talk to NPCs and watch the day cycle, drawn in a 1280x720 frame); the game
 * itself is the static files under game/ (game/index.html and its ES modules, loaded offline
 * by a desktop browser); this program copies game/ and screenshots/ from beside itself into
 * the output directory and writes dossier.json there, the summary the judge reads, built with
 * the vendored make.fun library; locally you serve it with `node serve.ts` and open
 * http://localhost:8080; outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
 * /output, with the example lines: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts.
 */

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import {
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps
} from './vendor/makefun-game.ts';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyDirectory(src: string, dest: string): void {
  if (existsSync(src)) {
    mkdirSync(dest, { recursive: true });
    cpSync(src, dest, { recursive: true });
  }
}

/**
 * Only text_max_bytes shapes the bytes while the others refuse an entry the
 * scorer would refuse (more than 4 screenshots or one over 256 KiB; more than
 * 993 files in game/ or 48 MiB of game files in all, or a path under game/
 * over 1000 bytes).
 */
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
};

function main(): void {
  mkdirSync(out, { recursive: true });

  const gameSrc = join(__dirname, 'game');
  const gameDest = join(out, 'game');
  copyDirectory(gameSrc, gameDest);

  const screenshotsSrc = join(__dirname, 'screenshots');
  const screenshotsDest = join(out, 'screenshots');
  copyDirectory(screenshotsSrc, screenshotsDest);

  try {
    const dossierContent = buildDossier(out, caps);
    writeFileSync(join(out, 'dossier.json'), dossierContent, 'utf-8');
  } catch (err) {
    if (err instanceof DossierError) {
      console.error('Dossier validation failed:', err.message);
      // Re-checking or outputting refusal details
      process.exit(1);
    }
    throw err;
  }
}

main();
