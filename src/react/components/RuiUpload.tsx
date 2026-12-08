import React, { useRef, useState } from 'react';
import { cn } from '../../core/dom.js';
import type { UploadFileItem } from '../../types/index.js';
import { RuiButton } from './RuiButton.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiUploadProps {
  files: readonly UploadFileItem[];
  accept?: string;
  multiple?: boolean;
  hint?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (files: UploadFileItem[]) => void;
}

export function RuiUpload({
  files,
  accept = '',
  multiple = true,
  hint = '点击或拖拽文件到此区域上传',
  disabled = false,
  className = '',
  onChange,
}: RuiUploadProps): React.ReactElement {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const appendFiles = (incoming: FileList | null): void => {
    if (!incoming || disabled) return;
    const mapped: UploadFileItem[] = Array.from(incoming).map((f, idx) => ({
      id: `${Date.now()}_${idx}_${f.name}`,
      name: f.name,
      size: f.size,
      type: f.type,
    }));
    const next = multiple ? [...files, ...mapped] : mapped.slice(0, 1);
    onChange?.(next);
  };

  return (
    <div className={cn('rui-upload', className)}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        style={{ display: 'none' }}
        onChange={(e) => {
          appendFiles(e.target.files);
          e.target.value = '';
        }}
      />
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        className={cn(
          'rui-upload__zone',
          dragOver ? 'is-dragover' : '',
          disabled ? 'is-disabled' : '',
        )}
        onClick={() => {
          if (!disabled) inputRef.current?.click();
        }}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          appendFiles(e.dataTransfer.files);
        }}
      >
        <RuiIcon name="cloud-upload" size={22} />
        <div style={{ fontSize: 13, fontWeight: 600 }}>选择文件上传</div>
        <div className="rui-upload__hint">{hint}</div>
      </div>

      {files.length > 0 ? (
        <div className="rui-upload__list">
          {files.map((item) => (
            <div key={item.id} className="rui-upload__item">
              <span>
                {item.name} ({Math.max(1, Math.round(item.size / 1024))} KB)
              </span>
              <RuiButton
                variant="ghost"
                size="sm"
                icon="x"
                style={{ padding: 3 }}
                aria-label="移除文件"
                onClick={() => onChange?.(files.filter((f) => f.id !== item.id))}
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
