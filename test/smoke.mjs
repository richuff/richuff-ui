import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');

// 1. Verify stylesheet exists & defines core + extended light-glass selectors
const cssPath = path.join(pkgRoot, 'src/styles/richuff-ui.css');
const css = fs.readFileSync(cssPath, 'utf-8');
for (const selector of [
  '.rui-card', '.rui-btn', '.rui-select', '.rui-tooltip', '.rui-toast', '.rui-modal',
  '.rui-switch', '.rui-tabs', '.rui-checkbox', '.rui-radio', '.rui-slider', '.rui-rate',
  '.rui-table', '.rui-pagination', '.rui-collapse', '.rui-timeline', '.rui-drawer',
  '.rui-alert', '.rui-popconfirm', '.rui-result', '.rui-dropdown-menu',
  '.rui-chart', '.rui-chart__line', '.rui-chart__bar', '.rui-chart__slice',
]) {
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

// 3. Verify all Vue 3 SFC (.vue) component files exist
const componentNames = [
  'RuiIcon', 'RuiButton', 'RuiLink', 'RuiDivider', 'RuiSpace',
  'RuiCard', 'RuiBadge', 'RuiStatusDot', 'RuiTag', 'RuiAvatar',
  'RuiProgress', 'RuiStatistic', 'RuiTable', 'RuiPagination', 'RuiCollapse',
  'RuiTimeline', 'RuiEmpty', 'RuiDescriptions', 'RuiInput', 'RuiInputNumber',
  'RuiCheckbox', 'RuiRadioGroup', 'RuiSwitch', 'RuiSelect', 'RuiSlider',
  'RuiRate', 'RuiDatePicker', 'RuiUpload', 'RuiTabs', 'RuiBreadcrumb',
  'RuiSteps', 'RuiDropdown', 'RuiAlert', 'RuiModal', 'RuiDrawer',
  'RuiPopconfirm', 'RuiResult', 'RuiSkeleton', 'RuiLineChart', 'RuiBarChart', 'RuiPieChart',
];

for (const name of componentNames) {
  assert.ok(fs.existsSync(path.join(pkgRoot, 'src/vue/components', `${name}.vue`)), `Missing Vue 3 SFC: ${name}.vue`);
}

// 4. Verify compiled dist/ runtime exports & declarations (Vanilla, React, Vue 2)
const mainMod = await import('../dist/index.js');
const vanillaMod = await import('../dist/vanilla/index.js');
const reactMod = await import('../dist/react/index.js');
const vue2Mod = await import('../dist/vue2/index.js');

const { buildCartesianGeometry } = await import('../dist/core/chart.js');
for (const width of [180, 225, 320, 500, 650, 1360]) {
  for (const count of [1, 2, 7, 60, 180, 1440]) {
    for (const mode of ['bar', 'line']) {
      for (const label of ['12:35:59', '12-13 08:32', '星期日']) {
        const labels = Array(count).fill(label);
        const series = ['a', 'b'].map(name => ({ name, values: Array(count).fill(5) }));
        const chart = buildCartesianGeometry(labels, series, { width, mode });
        assert.equal(chart.series[0].points.length, count);
        assert.equal(chart.xLabels.at(-1)?.index, count - 1);
        const half = label.length * (label === '星期日' ? 6.5 : 4);
        let edge = 0;
        for (const tick of chart.xLabels) {
          assert.ok(tick.x - half >= edge && tick.x + half <= width);
          edge = tick.x + half;
        }
        if (mode === 'bar') {
          const last = chart.series[1].bars.at(-1);
          assert.ok(last.x + last.width <= chart.plot.right);
        }
      }
    }
  }
}

const vanillaFns = [
  'createIcon', 'createButton', 'createLink', 'createDivider', 'createSpace',
  'createCard', 'createBadge', 'createTag', 'createAvatar', 'createProgress',
  'createStatistic', 'createTable', 'createPagination', 'createCollapse', 'createTimeline',
  'createEmpty', 'createDescriptions', 'createInput', 'createInputNumber', 'createCheckbox',
  'createRadioGroup', 'createSwitch', 'createSelect', 'createSlider', 'createRate',
  'createDatePicker', 'createUpload', 'createTabs', 'createBreadcrumb', 'createSteps',
  'createDropdown', 'createAlert', 'createModal', 'createDrawer', 'createPopconfirm',
  'createResult', 'createSkeleton', 'createLineChart', 'createBarChart', 'createPieChart', 'initTooltip', 'toast',
];

for (const fn of vanillaFns) {
  assert.ok(vanillaMod[fn], `Missing vanilla export: ${fn}`);
  assert.ok(mainMod[fn], `Missing main export: ${fn}`);
}
assert.equal(mainMod.resolveIconName('fa-solid fa-bolt'), 'zap');

for (const sym of [...componentNames, 'RuiTooltipProvider', 'useTooltip', 'useToast', 'toast']) {
  assert.ok(reactMod[sym], `Missing React export: ${sym}`);
}

for (const sym of [...componentNames, 'vTooltip', 'RichuffUIPlugin', 'toast']) {
  assert.ok(vue2Mod[sym], `Missing Vue 2 export: ${sym}`);
}

assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/react/index.d.ts')), 'Missing dist/react/index.d.ts');
assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/vue2/index.d.ts')), 'Missing dist/vue2/index.d.ts');
assert.ok(fs.existsSync(path.join(pkgRoot, 'dist/vanilla/index.d.ts')), 'Missing dist/vanilla/index.d.ts');

console.log(`RICHUFF_UI_FULL_42_COMPONENTS_OK (${componentNames.length} UI components + Toast/Tooltip)`);
