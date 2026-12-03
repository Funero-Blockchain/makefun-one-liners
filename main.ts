// The Houseplant's Complaint, One Line: writes the plant's text message to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT_MESSAGE = 'Day 7: you drank a whole glass of water right beside my pot, slowly, with eye contact.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), TEXT_MESSAGE);
