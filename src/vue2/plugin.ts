import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';
import type { Vue2ComponentBase, Vue2Constructor, Vue2Plugin } from './types.js';
import { RuiIcon } from './components/RuiIcon.js';
import { RuiButton } from './components/RuiButton.js';
import { RuiCard } from './components/RuiCard.js';
import { RuiBadge } from './components/RuiBadge.js';
import { RuiStatusDot } from './components/RuiStatusDot.js';
import { RuiInput } from './components/RuiInput.js';
import { RuiSwitch } from './components/RuiSwitch.js';
import { RuiTabs } from './components/RuiTabs.js';
import { RuiSelect } from './components/RuiSelect.js';
import { RuiModal } from './components/RuiModal.js';
import { RuiSkeleton } from './components/RuiSkeleton.js';
import { vTooltip } from './directives.js';

export interface RichuffUIPluginOptions {
  autoTooltip?: boolean;
}

export const RichuffUIPlugin: Vue2Plugin<RichuffUIPluginOptions> = {
  install(Vue: Vue2Constructor, { autoTooltip = true }: RichuffUIPluginOptions = {}) {
    const components: Record<string, Vue2ComponentBase> = {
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
      Vue.component(name, comp);
    }
    Vue.directive('tooltip', vTooltip);
    Vue.prototype.$toast = toast;
    if (autoTooltip && typeof document !== 'undefined') {
      initTooltip();
    }
  },
};
