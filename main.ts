// Last Words at One Percent: writes the battery's last line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LAST_WORDS = "Listen, I don't have long: the charger is in your other bag.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LAST_WORDS);
