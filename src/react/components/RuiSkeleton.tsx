import React from 'react';
import { cn } from '../../core/dom.js';

export interface RuiSkeletonProps {
  width?: string;
  height?: string;
  rounded?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function RuiSkeleton({
  width = '100%',
  height = '16px',
  rounded = '8px',
  className = '',
  style,
}: RuiSkeletonProps): React.ReactElement {
  return (
    <div
      className={cn('rui-skeleton', className)}
      style={{ width, height, borderRadius: rounded, ...style }}
    />
  );
}
