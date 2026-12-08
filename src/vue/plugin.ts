import type { App, Plugin } from 'vue';
import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';
import RuiIcon from './components/RuiIcon.vue';
import RuiButton from './components/RuiButton.vue';
import RuiCard from './components/RuiCard.vue';
import RuiBadge from './components/RuiBadge.vue';
import RuiStatusDot from './components/RuiStatusDot.vue';
import RuiInput from './components/RuiInput.vue';
import RuiSwitch from './components/RuiSwitch.vue';
import RuiTabs from './components/RuiTabs.vue';
import RuiSelect from './components/RuiSelect.vue';
import RuiModal from './components/RuiModal.vue';
import RuiSkeleton from './components/RuiSkeleton.vue';
import { vTooltip } from './directives.js';

export interface RichuffUIPluginOptions {
  autoTooltip?: boolean;
}

export const RichuffUIPlugin: Plugin<[RichuffUIPluginOptions?]> = {
  install(app: App, { autoTooltip = true }: RichuffUIPluginOptions = {}) {
    const components = {
      RuiIcon,
      RuiButton,
      RuiCard,
      RuiBadge,
      RuiStatusDot,
      RuiInput,
      RuiSwitch,
      RuiTabs,
      RuiSelect,
      RuiModal,
      RuiSkeleton,
    };
    for (const [name, comp] of Object.entries(components)) {
      app.component(name, comp);
    }
    app.directive('tooltip', vTooltip);
    app.config.globalProperties.$toast = toast;
    if (autoTooltip && typeof document !== 'undefined') {
      initTooltip();
    }
  },
};
