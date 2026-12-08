import React from 'react';
import { cn } from '../../core/dom.js';
import type { SemanticStatus } from '../../types/index.js';
import { RuiButton } from './RuiButton.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiAlertProps {
  title: string;
  description?: string;
  type?: SemanticStatus;
  closable?: boolean;
  className?: string;
  onClose?: () => void;
}

const ALERT_ICONS: Record<SemanticStatus, string> = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-alert',
};

export function RuiAlert({
  title,
  description = '',
  type = 'info',
  closable = false,
  className = '',
  onClose,
}: RuiAlertProps): React.ReactElement {
  return (
    <div role="alert" className={cn('rui-alert', `rui-alert--${type}`, className)}>
      <RuiIcon name={ALERT_ICONS[type]} size={16} style={{ marginTop: 2 }} />
      <div className="rui-alert__body">
        <div className="rui-alert__title">{title}</div>
        {description ? <div className="rui-alert__desc">{description}</div> : null}
      </div>
      {closable ? (
        <RuiButton
          variant="ghost"
          size="sm"
          icon="x"
          style={{ padding: 3 }}
          aria-label="关闭提示"
          onClick={() => onClose?.()}
        />
      ) : null}
    </div>
  );
}
