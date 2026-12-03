// The Microwave's Best Excuse: writes the microwave's line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MICROWAVE_SAYS = "I turned the heat off ages ago, but your lasagna refuses to get off and keeps shouting 'Again!'";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), MICROWAVE_SAYS);
