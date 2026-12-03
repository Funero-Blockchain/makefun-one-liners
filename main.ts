// The One Percent Excuse: writes the laptop's excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LAPTOP_SAYS = 'I had one percent left, and you spent it on a ten-minute video about saving battery.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LAPTOP_SAYS);
