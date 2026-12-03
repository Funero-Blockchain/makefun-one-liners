// Where the GPS Finally Gives Up: writes the device's last instruction to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const GPS_SAYS = "In four hundred feet, pull over, ask the farmer, and please leave my name out of it.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), GPS_SAYS);
