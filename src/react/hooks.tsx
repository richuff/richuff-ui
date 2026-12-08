import React, { useEffect } from 'react';
import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';
import type { ToastApi, TooltipOptions } from '../types/index.js';

export interface RuiTooltipProviderProps extends TooltipOptions {
  children?: React.ReactNode;
}

export function useTooltip(options?: TooltipOptions): void {
  useEffect(() => {
    const controller = initTooltip(options);
    return () => controller.destroy();
  }, []);
}

export function RuiTooltipProvider({ children, ...options }: RuiTooltipProviderProps): React.ReactNode {
  useTooltip(options);
  return children ?? null;
}

export function useToast(): ToastApi {
  return toast;
}
