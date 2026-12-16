import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

const budgets = [
  { file: 'index.js', maxKb: 25 },
  { file: 'core-ui-design-system.css', maxKb: 120 },
  { file: 'tailwind.css', maxKb: 15 },
];

let failed = false;

for (const { file, maxKb } of budgets) {
  const filePath = path.join(distDir, file);
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️  Missing expected artifact: dist/${file}`);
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

if (failed) {
  console.error('Bundle size budget exceeded.');
  process.exit(1);
}
