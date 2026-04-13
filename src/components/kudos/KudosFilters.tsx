'use client';

import { useState, useRef, useEffect } from 'react';

function FilterDropdown({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 font-[family-name:var(--font-montserrat)] text-xs font-medium text-white/70 transition-colors hover:bg-white/[0.1]"
      >
        {label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-10 mt-2 min-w-[180px] rounded-lg border border-white/10 bg-[#0a1a24] py-1 shadow-lg">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => setOpen(false)}
              className="block w-full px-4 py-2 text-left font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function KudosFilters({
  hashtagLabel,
  departmentLabel,
  hashtags,
  departments,
}: {
  hashtagLabel: string;
  departmentLabel: string;
  hashtags: string[];
  departments: string[];
}) {
  return (
    <div className="flex items-center gap-3">
      <FilterDropdown label={hashtagLabel} options={hashtags} />
      <FilterDropdown label={departmentLabel} options={departments} />
    </div>
  );
}
