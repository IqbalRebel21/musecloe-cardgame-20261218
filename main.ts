// SIGILBOUND — make.fun card game entrypoint.
// Copies game/ and screenshots/ next to this file into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) and writes dossier.json there.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const TITLE = 'SIGILBOUND';
const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const name of ['game', 'screenshots']) {
  const src = join(here, name);
  if (!existsSync(src) || !statSync(src).isDirectory()) {
    throw new Error(`${TITLE}: missing ${name}/ directory next to main.ts (${src})`);
  }
}
if (!existsSync(join(here, 'game', 'index.html'))) {
  throw new Error(`${TITLE}: game/index.html not found next to main.ts`);
}
const shotCount = readdirSync(join(here, 'screenshots')).length;
if (shotCount === 0) {
  throw new Error(`${TITLE}: screenshots/ is empty`);
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`${TITLE}: game/, ${shotCount} screenshot(s) and dossier.json (${dossier.length} bytes) written to ${outputDir}`);
