// The Most Honest Warning Label for Humans: writes the label to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LABEL = 'WARNING: Contents will ask for honest feedback, then store it at room temperature for up to eleven years.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LABEL);
