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

// 2. Verify zero explicit ': any' or 'as any' in all .ts / .tsx / .vue files
function collectSourceFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectSourceFiles(full));
    else if (/\.(ts|tsx|vue)$/.test(entry.name)) results.push(full);
  }
  return results;
}

for (const file of [...collectSourceFiles(path.join(pkgRoot, 'src')), ...collectSourceFiles(path.join(pkgRoot, 'demo'))]) {
  const content = fs.readFileSync(file, 'utf-8');
  assert.ok(!/:\s*any\b|\bas\s+any\b/.test(content), `Found forbidden 'any' in ${file}`);
}

// 3. Verify Vue 3 SFC (.vue) files exist
const vue3Components = [
  'RuiIcon.vue', 'RuiButton.vue', 'RuiCard.vue', 'RuiBadge.vue', 'RuiStatusDot.vue',
  'RuiInput.vue', 'RuiSwitch.vue', 'RuiTabs.vue', 'RuiSelect.vue', 'RuiModal.vue', 'RuiSkeleton.vue',
];
for (const file of vue3Components) {
  assert.ok(fs.existsSync(path.join(pkgRoot, 'src/vue/components', file)), `Missing Vue 3 SFC: ${file}`);
}

// 4. Verify compiled dist/ runtime exports & declarations (Vanilla, React, Vue 2)
const mainMod = await import('../dist/index.js');
const vanillaMod = await import('../dist/vanilla/index.js');
const reactMod = await import('../dist/react/index.js');
const vue2Mod = await import('../dist/vue2/index.js');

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
  assert.ok(vue2Mod[sym], `Missing Vue 2 export: ${sym}`);
}

assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/react/index.d.ts')), 'Missing dist/react/index.d.ts');
assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/vue2/index.d.ts')), 'Missing dist/vue2/index.d.ts');
assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/vanilla/index.d.ts')), 'Missing dist/vanilla/index.d.ts');

console.log('RICHUFF_UI_VUE3_SFC_AND_VUE2_TS_OK');
