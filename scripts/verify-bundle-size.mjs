import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

const budgets = [
  { file: 'index.js', maxKb: 25 },
  { file: 'charts.js', maxKb: 10 },
  { file: 'tour.js', maxKb: 10 },
  { file: 'locale.js', maxKb: 10 },
  { file: 'core-ui-design-system.css', maxKb: 140 },
  { file: 'tailwind.css', maxKb: 15 },
];

const MAX_DIST_KB = 2300;

function dirSizeBytes(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    total += entry.isDirectory() ? dirSizeBytes(fullPath) : fs.statSync(fullPath).size;
  }
  return total;
}

let failed = false;

const distNodeModules = path.join(distDir, 'node_modules');
if (fs.existsSync(distNodeModules)) {
  console.error(
    '❌ dist/node_modules/ exists: dependencies must be externalized in vite.config.ts.',
  );
  failed = true;
} else {
  console.log('✅ dist/node_modules/ absent (dependencies externalized)');
}

for (const { file, maxKb } of budgets) {
  const filePath = path.join(distDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Missing expected artifact: dist/${file}`);
    failed = true;
    continue;
  }
  const bytes = fs.statSync(filePath).size;
  const kb = Number((bytes / 1024).toFixed(2));
  const status = kb <= maxKb ? '✅' : '❌';
  console.log(`${status} dist/${file}: ${kb} KB (budget: ${maxKb} KB)`);
  if (kb > maxKb) {
    failed = true;
  }
}

const totalKb = Number((dirSizeBytes(distDir) / 1024).toFixed(2));
const totalStatus = totalKb <= MAX_DIST_KB ? '✅' : '❌';
console.log(`${totalStatus} total dist/: ${totalKb} KB (budget: ${MAX_DIST_KB} KB)`);
if (totalKb > MAX_DIST_KB) {
  failed = true;
}

if (failed) {
  console.error('Bundle size budget exceeded.');
  process.exit(1);
}
