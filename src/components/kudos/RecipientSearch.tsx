'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { MOCK_PROFILES } from '@/data/kudos-mock';
import { useTranslation } from '@/i18n/I18nProvider';

export interface ProfileResult {
  id: string;
  fullName: string;
  department: string;
  avatarUrl: string;
}

function fallbackFilter(q: string): ProfileResult[] {
  return MOCK_PROFILES
    .filter((p) => p.fullName.toLowerCase().includes(q.toLowerCase()))
    .map((p) => ({ id: p.id, fullName: p.fullName, avatarUrl: p.avatarUrl, department: p.department }));
}

interface RecipientSearchProps {
  label: string;
  placeholder: string;
  selected: ProfileResult | null;
  onSelect: (profile: ProfileResult | null) => void;
}

export function RecipientSearch({
  label,
  placeholder,
  selected,
  onSelect,
}: RecipientSearchProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ProfileResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const searchProfiles = useCallback(async (q: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/profiles/search?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('API error');
      const data: ProfileResult[] = await res.json();
      setResults(data.length > 0 ? data : fallbackFilter(q));
    } catch {
      setResults(fallbackFilter(q));
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    if (!isOpen) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      searchProfiles(query);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query, isOpen, searchProfiles]);

  const handleSelect = useCallback(
    (profile: ProfileResult) => {
      onSelect(profile);
      setQuery('');
      setIsOpen(false);
    },
    [onSelect]
  );

  const handleClear = useCallback(() => {
    onSelect(null);
    setQuery('');
  }, [onSelect]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-2">
      {/* Label */}
      <label className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
        <span className="text-red-500">*</span> {label}
      </label>

      {/* Input or selected chip */}
      {selected ? (
        <div className="flex items-center gap-3 rounded border border-[var(--color-border-gold)] bg-[var(--color-bg-dark)] px-4 py-3">
          <Image
            src={selected.avatarUrl}
            alt={selected.fullName}
            width={32}
            height={32}
            className="rounded-full"
            unoptimized
          />
          <div className="flex-1">
            <p className="text-sm font-bold text-white">{selected.fullName}</p>
            <p className="text-xs text-[#999]">{selected.department}</p>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="text-[#999] transition-colors hover:text-white"
            aria-label={t.ariaRemoveRecipient}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              setIsOpen(true);
              searchProfiles(query);
            }}
            placeholder={placeholder}
            className="w-full rounded border border-[var(--color-border-gold)] bg-[var(--color-bg-dark)] px-4 py-3.5 pr-10 font-[family-name:var(--font-montserrat)] text-base font-bold text-white placeholder:text-[#999] focus:border-[var(--color-border-gold-accent)] focus:outline-none"
          />
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999]"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>

          {/* Dropdown */}
          {isOpen && (
            <ul className="absolute left-0 right-0 top-full z-50 mt-1 max-h-48 overflow-y-auto rounded border border-[var(--color-border-gold)] bg-[var(--color-bg-dark)]">
              {isLoading && (
                <li className="px-4 py-3 text-center text-sm text-[#999]">...</li>
              )}
              {!isLoading && results.length === 0 && query.length > 0 && (
                <li className="px-4 py-3 text-center text-sm text-[#999]">No results</li>
              )}
              {!isLoading && results.map((profile) => (
                <li key={profile.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(profile)}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-white/[0.08]"
                  >
                    <Image
                      src={profile.avatarUrl}
                      alt={profile.fullName}
                      width={32}
                      height={32}
                      className="rounded-full"
                      unoptimized
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{profile.fullName}</p>
                      <p className="text-xs text-[#999]">{profile.department}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
