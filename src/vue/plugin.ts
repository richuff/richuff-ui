import type { App, Plugin } from 'vue';
import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';
import RuiIcon from './components/RuiIcon.vue';
import RuiButton from './components/RuiButton.vue';
import RuiLink from './components/RuiLink.vue';
import RuiDivider from './components/RuiDivider.vue';
import RuiSpace from './components/RuiSpace.vue';
import RuiCard from './components/RuiCard.vue';
import RuiBadge from './components/RuiBadge.vue';
import RuiStatusDot from './components/RuiStatusDot.vue';
import RuiTag from './components/RuiTag.vue';
import RuiAvatar from './components/RuiAvatar.vue';
import RuiProgress from './components/RuiProgress.vue';
import RuiStatistic from './components/RuiStatistic.vue';
import RuiLineChart from './components/RuiLineChart.vue';
import RuiBarChart from './components/RuiBarChart.vue';
import RuiPieChart from './components/RuiPieChart.vue';
import RuiTable from './components/RuiTable.vue';
import RuiPagination from './components/RuiPagination.vue';
import RuiCollapse from './components/RuiCollapse.vue';
import RuiTimeline from './components/RuiTimeline.vue';
import RuiEmpty from './components/RuiEmpty.vue';
import RuiDescriptions from './components/RuiDescriptions.vue';
import RuiInput from './components/RuiInput.vue';
import RuiInputNumber from './components/RuiInputNumber.vue';
import RuiCheckbox from './components/RuiCheckbox.vue';
import RuiRadioGroup from './components/RuiRadioGroup.vue';
import RuiSwitch from './components/RuiSwitch.vue';
import RuiSelect from './components/RuiSelect.vue';
import RuiSlider from './components/RuiSlider.vue';
import RuiRate from './components/RuiRate.vue';
import RuiDatePicker from './components/RuiDatePicker.vue';
import RuiUpload from './components/RuiUpload.vue';
import RuiTabs from './components/RuiTabs.vue';
import RuiBreadcrumb from './components/RuiBreadcrumb.vue';
import RuiSteps from './components/RuiSteps.vue';
import RuiDropdown from './components/RuiDropdown.vue';
import RuiAlert from './components/RuiAlert.vue';
import RuiModal from './components/RuiModal.vue';
import RuiDrawer from './components/RuiDrawer.vue';
import RuiPopconfirm from './components/RuiPopconfirm.vue';
import RuiResult from './components/RuiResult.vue';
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
      RuiLink,
      RuiDivider,
      RuiSpace,
      RuiCard,
      RuiBadge,
      RuiStatusDot,
      RuiTag,
      RuiAvatar,
      RuiProgress,
      RuiStatistic,
      RuiLineChart,
      RuiBarChart,
      RuiPieChart,
      RuiTable,
      RuiPagination,
      RuiCollapse,
      RuiTimeline,
      RuiEmpty,
      RuiDescriptions,
      RuiInput,
      RuiInputNumber,
      RuiCheckbox,
      RuiRadioGroup,
      RuiSwitch,
      RuiSelect,
      RuiSlider,
      RuiRate,
      RuiDatePicker,
      RuiUpload,
      RuiTabs,
      RuiBreadcrumb,
      RuiSteps,
      RuiDropdown,
      RuiAlert,
      RuiModal,
      RuiDrawer,
      RuiPopconfirm,
      RuiResult,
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
