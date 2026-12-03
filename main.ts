// Apakah semua air sama?: writes the one-line answer to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const JAWABAN = 'Tidak sama: air laut pasang sendiri, air galon selalu aku yang pasang.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), JAWABAN);
