import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const componentsDir = path.join(rootDir, 'src', 'components');
const distDir = path.join(rootDir, 'dist');

const components = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const content = `# @abelardo-salazar/core-ui-design-system

> Accessible React 19 + Radix UI + Tailwind CSS v4 Design System.

## Installation & Styles
- Import \`@abelardo-salazar/core-ui-design-system/tailwind.css\` after \`@import 'tailwindcss'\` in Tailwind v4 apps.
- Or import \`@abelardo-salazar/core-ui-design-system/style.css\` in non-Tailwind apps.
- Optional font: \`@abelardo-salazar/core-ui-design-system/fonts.css\`.
- Charts entrypoint (client-only): \`@abelardo-salazar/core-ui-design-system/charts\`.
- Guided tour entrypoint (client-only): \`@abelardo-salazar/core-ui-design-system/tour\`.

## Public Tokens
Override in unlayered CSS (\`:root\` / \`.dark\`):
- Colors: \`--primary\`, \`--primary-focus\`, \`--primary-content\`, \`--secondary\`, \`--accent\`, \`--neutral\`, \`--base-100\`, \`--base-200\`, \`--base-300\`, \`--base-content\`, \`--info\`, \`--info-content\`, \`--success\`, \`--success-content\`, \`--warning\`, \`--warning-content\`, \`--error\`, \`--error-content\`, \`--error-focus\`, \`--error-focus-content\`.
- Radius: \`--rounded-box\`, \`--rounded-btn\`.
- Elevation: \`--shadow-sm\`, \`--shadow-md\`, \`--shadow-lg\`.
- Z-index: \`--z-dropdown\`, \`--z-sticky\`, \`--z-modal\`, \`--z-toast\`.
- Motion: \`--duration-fast\`, \`--duration-normal\`, \`--ease-default\`.

## Components (${components.length})
${components.map((c) => `- ${c}`).join('\n')}
`;

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}
fs.writeFileSync(path.join(distDir, 'llms.txt'), content, 'utf8');
console.log(`✅ Generated dist/llms.txt (${components.length} components)`);
