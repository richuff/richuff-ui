import React from 'react';
import { cn } from '../../core/dom.js';
import type { SemanticStatus } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiResultProps {
  status?: SemanticStatus;
  title: string;
  subtitle?: string;
  extra?: React.ReactNode;
  className?: string;
}

const RESULT_ICONS: Record<SemanticStatus, string> = {
  success: 'circle-check',
  info: 'info',
  warning: 'triangle-alert',
  error: 'circle-x',
};

export function RuiResult({
  status = 'success',
  title,
  subtitle = '',
  extra,
  className = '',
}: RuiResultProps): React.ReactElement {
  return (
    <div className={cn('rui-result', `rui-result--${status}`, className)}>
      <div className="rui-result__badge">
        <RuiIcon name={RESULT_ICONS[status]} size={24} />
      </div>
      <h3 className="rui-result__title">{title}</h3>
      {subtitle ? <p className="rui-result__subtitle">{subtitle}</p> : null}
      {extra ? <div className="rui-result__extra">{extra}</div> : null}
    </div>
  );
}
