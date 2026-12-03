// Draws scene.html in headless Chromium and saves the picture. Nothing to install but a browser:
//   CHROME=/path/to/chrome node render.mjs [png|jpeg]
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const type = process.argv[2] ?? 'png';
const page = 'file://' + join(import.meta.dirname, 'scene.html') + '#' + type;
const dom = execFileSync(process.env.CHROME ?? 'chromium', [
  '--headless', '--no-sandbox', '--disable-gpu', '--virtual-time-budget=60000', '--dump-dom', page,
], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
const data = dom.match(/<pre id="picture">data:image\/\w+;base64,([^<]+)<\/pre>/);
if (!data) throw new Error('the page drew no picture; open scene.html in a browser and read its console');
const picture = Buffer.from(data[1], 'base64');
const file = join(import.meta.dirname, type === 'jpeg' ? 'kitten.jpg' : 'kitten.png');
writeFileSync(file, picture);
console.log(`${file}: ${picture.length} bytes`);
