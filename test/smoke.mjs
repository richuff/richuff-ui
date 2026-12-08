import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');

// 1. Verify stylesheet exists & defines core light-glass selectors
const cssPath = path.join(pkgRoot, 'src/styles/richuff-ui.css');
const css = fs.readFileSync(cssPath, 'utf-8');
for (const selector of ['.rui-card', '.rui-btn', '.rui-select', '.rui-tooltip', '.rui-toast', '.rui-modal', '.rui-switch', '.rui-tabs']) {
  assert.ok(css.includes(selector), `Missing CSS rule for ${selector}`);
}

// 2. Verify zero explicit ': any' in TypeScript sources
function collectTsFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectTsFiles(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) results.push(full);
  }
  return results;
}

for (const file of [...collectTsFiles(path.join(pkgRoot, 'src')), ...collectTsFiles(path.join(pkgRoot, 'demo'))]) {
  const content = fs.readFileSync(file, 'utf-8');
  assert.ok(!/:\s*any\b|\bas\s+any\b/.test(content), `Found forbidden 'any' in ${file}`);
}

// 3. Verify compiled dist/ runtime exports & declarations
const mainMod = await import('../dist/index.js');
const vanillaMod = await import('../dist/vanilla/index.js');
const reactMod = await import('../dist/react/index.js');
const vueMod = await import('../dist/vue/index.js');

for (const fn of [
  'createIcon', 'createButton', 'createCard', 'createBadge', 'createInput',
  'createSwitch', 'createTabs', 'createSelect', 'createModal', 'createSkeleton',
  'initTooltip', 'toast',
]) {
  assert.ok(vanillaMod[fn], `Missing vanilla export: ${fn}`);
  assert.ok(mainMod[fn], `Missing main export: ${fn}`);
}
assert.equal(mainMod.resolveIconName('fa-solid fa-bolt'), 'zap');

for (const sym of [
  'RuiIcon', 'RuiButton', 'RuiCard', 'RuiBadge', 'RuiStatusDot',
  'RuiInput', 'RuiSwitch', 'RuiTabs', 'RuiSelect', 'RuiModal',
  'RuiSkeleton', 'RuiTooltipProvider', 'useTooltip', 'useToast', 'toast',
]) {
  assert.ok(reactMod[sym], `Missing React export: ${sym}`);
}

for (const sym of [
  'RuiIcon', 'RuiButton', 'RuiCard', 'RuiBadge', 'RuiStatusDot',
  'RuiInput', 'RuiSwitch', 'RuiTabs', 'RuiSelect', 'RuiModal',
  'RuiSkeleton', 'vTooltip', 'RichuffUIPlugin', 'toast',
]) {
  assert.ok(vueMod[sym], `Missing Vue export: ${sym}`);
}

assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/react/index.d.ts')), 'Missing dist/react/index.d.ts');
assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/vue/index.d.ts')), 'Missing dist/vue/index.d.ts');
assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/vanilla/index.d.ts')), 'Missing dist/vanilla/index.d.ts');

console.log('RICHUFF_UI_TS_SMOKE_OK');
