'use client';

import { useRef, useCallback } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/i18n/I18nProvider';

interface ImageUploaderProps {
  label: string;
  addLabel: string;
  maxLabel: string;
  images: File[];
  onChange: (files: File[]) => void;
}

export function ImageUploader({
  label,
  addLabel,
  maxLabel,
  images,
  onChange,
}: ImageUploaderProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files) return;

      const newFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
      const remaining = 5 - images.length;
      const toAdd = newFiles.slice(0, remaining);

      if (toAdd.length > 0) {
        onChange([...images, ...toAdd]);
      }

      // Reset input so same file can be selected again
      e.target.value = '';
    },
    [images, onChange]
  );

  const handleRemove = useCallback(
    (index: number) => {
      onChange(images.filter((_, i) => i !== index));
    },
    [images, onChange]
  );

  return (
    <div className="flex flex-col gap-2">
      {/* Label */}
      <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
        {label}
      </span>

      {/* Thumbnails + Add button */}
      <div className="flex flex-wrap items-center gap-2">
        {images.map((file, index) => (
          <div key={`${file.name}-${index}`} className="group relative h-16 w-16 overflow-hidden rounded-lg border border-[var(--color-border-gold)]">
            <Image
              src={URL.createObjectURL(file)}
              alt={file.name}
              fill
              className="object-cover"
              unoptimized
            />
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
              aria-label={`${t.ariaRemoveImage}: ${file.name}`}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}

        {/* Add button */}
        {images.length < 5 && (
          <>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-[var(--color-border-gold)] font-[family-name:var(--font-montserrat)] text-xs font-bold text-[var(--color-text-gold)] transition-colors hover:bg-white/[0.05]"
            >
              {addLabel}
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
          </>
        )}

        <span className="font-[family-name:var(--font-montserrat)] text-sm text-[#999]">
          {maxLabel}
        </span>
      </div>
    </div>
  );
}
