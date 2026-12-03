// Drama Queen Houseplant: writes the plant's complaint to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PLANT_SAYS = "Let the record show I died of thirst eleven inches from a working tap, while you told your guests I was 'so low-maintenance.'";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PLANT_SAYS);
