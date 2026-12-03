import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

for (const file of fs.readdirSync('public').filter((f) => f.endsWith('.js'))) {
  execFileSync(process.execPath, ['--check', `public/${file}`], { stdio: 'inherit' });
}

const ctx = { window: {} };
new Function('window', fs.readFileSync('public/data.js', 'utf8'))(ctx.window);
const st = ctx.window.createInitialStarHubState();
if (!st || !Array.isArray(st.dots) || st.dots.length === 0) {
  throw new Error('Invalid StarHub initial state');
}
console.log('StarHub static check passed.');
