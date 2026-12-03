// Cutest Kitten Picture Showdown: hands in the picture drawn by scene.html.
// The fur is too detailed for a PNG under the 1 MiB cap, so it is a JPEG,
// which the gate takes under the name entry.png too.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const picture = readFileSync(join(import.meta.dirname, 'kitten.jpg'));
if (picture.length > 1024 * 1024) throw new Error(`kitten.jpg is ${picture.length} bytes, over the 1 MiB cap`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.png'), picture);
