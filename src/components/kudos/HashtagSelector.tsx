'use client';

import { useState, useRef, useEffect } from 'react';
import type { HashtagOption } from '@/data/kudos-mock';
import { useTranslation } from '@/i18n/I18nProvider';

interface HashtagSelectorProps {
  label: string;
  addLabel: string;
  maxLabel: string;
  hashtags: HashtagOption[];
  selected: HashtagOption[];
  onChange: (tags: HashtagOption[]) => void;
}

export function HashtagSelector({
  label,
  addLabel,
  maxLabel,
  hashtags,
  selected,
  onChange,
}: HashtagSelectorProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedIds = new Set(selected.map((s) => s.id));
  const available = hashtags.filter((h) => !selectedIds.has(h.id));

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleAdd(tag: HashtagOption) {
    if (selected.length < 5) {
      onChange([...selected, tag]);
    }
    setIsOpen(false);
  }

  function handleRemove(tagId: number) {
    onChange(selected.filter((t) => t.id !== tagId));
  }

  return (
    <div ref={containerRef} className="flex flex-col gap-2">
      {/* Label */}
      <label className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
        <span className="text-red-500">*</span> {label}
      </label>

      {/* Chips + Add button */}
      <div className="flex flex-wrap items-center gap-2">
        {selected.map((tag) => (
          <span
            key={tag.id}
            className="flex items-center gap-1.5 rounded-full bg-[var(--color-hashtag-bg)] px-3 py-1 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[var(--color-text-gold)]"
          >
            #{tag.name}
            <button
              type="button"
              onClick={() => handleRemove(tag.id)}
              className="transition-colors hover:text-white"
              aria-label={`${t.ariaRemoveHashtag}: #${tag.name}`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}

        {/* Add button */}
        {selected.length < 5 && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full border border-dashed border-[var(--color-border-gold)] px-3 py-1 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[var(--color-text-gold)] transition-colors hover:bg-white/[0.05]"
            >
              {addLabel}
            </button>

            {isOpen && available.length > 0 && (
              <ul className="absolute left-0 top-full z-50 mt-1 min-w-[160px] overflow-hidden rounded border border-[var(--color-border-gold)] bg-[var(--color-bg-dark)]">
                {available.map((tag) => (
                  <li key={tag.id}>
                    <button
                      type="button"
                      onClick={() => handleAdd(tag)}
                      className="w-full px-4 py-2 text-left font-[family-name:var(--font-montserrat)] text-sm font-bold text-white transition-colors hover:bg-white/[0.08]"
                    >
                      #{tag.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <span className="font-[family-name:var(--font-montserrat)] text-sm text-[#999]">
          {maxLabel}
        </span>
      </div>
    </div>
  );
}
