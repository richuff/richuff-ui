import React from 'react';
import { cn } from '../../core/dom.js';
import type { AvatarShape, AvatarSize } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiAvatarProps {
  src?: string;
  alt?: string;
  text?: string;
  icon?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  className?: string;
}

export function RuiAvatar({
  src = '',
  alt = '',
  text = '',
  icon = '',
  size = 'md',
  shape = 'circle',
  className = '',
}: RuiAvatarProps): React.ReactElement {
  return (
    <span className={cn('rui-avatar', `rui-avatar--${size}`, `rui-avatar--${shape}`, className)}>
      {src ? (
        <img src={src} alt={alt || text} />
      ) : icon ? (
        <RuiIcon name={icon} size={size === 'sm' ? 14 : size === 'lg' ? 22 : 17} />
      ) : (
        (text || 'RU').slice(0, 2).toUpperCase()
      )}
    </span>
  );
}
