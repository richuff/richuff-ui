import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');

// 1. Verify stylesheet exists & defines core light-glass tokens
const cssPath = path.join(pkgRoot, 'src/styles/richuff-ui.css');
const css = fs.readFileSync(cssPath, 'utf-8');
for (const selector of ['.rui-card', '.rui-btn', '.rui-select', '.rui-tooltip', '.rui-toast', '.rui-modal', '.rui-switch', '.rui-tabs']) {
  assert.ok(css.includes(selector), `Missing CSS rule for ${selector}`);
}

// 2. Verify icon registry & main/vanilla runtime imports
const vanillaMod = await import('../src/vanilla/index.js');
const mainMod = await import('../src/index.js');

for (const fn of [
  'createIcon',
  'createButton',
  'createCard',
  'createBadge',
  'createInput',
  'createSwitch',
  'createTabs',
  'createSelect',
  'createModal',
  'createSkeleton',
  'initTooltip',
  'toast',
]) {
  assert.ok(vanillaMod[fn], `Missing vanilla export: ${fn}`);
  assert.ok(mainMod[fn], `Missing main export: ${fn}`);
}
assert.equal(mainMod.resolveIconName('fa-solid fa-bolt'), 'zap');

// 3. Verify React & Vue adapter exports & syntax
const reactSrc = fs.readFileSync(path.join(pkgRoot, 'src/react/index.js'), 'utf-8');
for (const sym of [
  'RuiIcon', 'RuiButton', 'RuiCard', 'RuiBadge', 'RuiStatusDot',
  'RuiInput', 'RuiSwitch', 'RuiTabs', 'RuiSelect', 'RuiModal',
  'RuiSkeleton', 'RuiTooltipProvider', 'useTooltip', 'useToast',
]) {
  assert.ok(reactSrc.includes(`export function ${sym}`), `Missing React export: ${sym}`);
}

const vueSrc = fs.readFileSync(path.join(pkgRoot, 'src/vue/index.js'), 'utf-8');
for (const sym of [
  'RuiIcon', 'RuiButton', 'RuiCard', 'RuiBadge', 'RuiStatusDot',
  'RuiInput', 'RuiSwitch', 'RuiTabs', 'RuiSelect', 'RuiModal',
  'RuiSkeleton', 'vTooltip', 'RichuffUIPlugin',
]) {
  assert.ok(vueSrc.includes(`export const ${sym}`), `Missing Vue export: ${sym}`);
}

console.log('RICHUFF_UI_SMOKE_OK');
