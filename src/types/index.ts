export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type CardVariant = 'default' | 'soft' | 'recessed';
export type BadgeVariant = 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
export type StatusDotType = 'live' | 'warn' | 'err' | 'muted';
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface SelectOptionItem {
  value: string;
  label: string;
  disabled?: boolean;
  group?: string | null;
}

export type SelectOptionInput = string | number | SelectOptionItem;

export interface TabItem {
  value: string;
  label: string;
  icon?: string;
}

export type TabItemInput = string | TabItem;

export interface PopperPosition {
  top: number;
  left: number;
  width: number;
  dropUp: boolean;
}

export interface PopperPositionOptions {
  minWidth?: number;
  fullWidth?: boolean;
  maxPopperHeight?: number;
  gap?: number;
}

export interface TooltipOptions {
  root?: Document | HTMLElement | null;
  delay?: number;
  quickDelay?: number;
  selector?: string;
}

export interface TooltipController {
  destroy: () => void;
}

export interface ToastOptions {
  type?: ToastType;
  duration?: number;
}

export interface ToastApi {
  show: (message: string, typeOrOptions?: ToastType | ToastOptions) => () => void;
  success: (message: string, duration?: number) => () => void;
  error: (message: string, duration?: number) => () => void;
  warning: (message: string, duration?: number) => () => void;
  info: (message: string, duration?: number) => () => void;
  clear: () => void;
}
