'use client';

import { useState, useEffect } from 'react';

interface CountdownProps {
  comingSoonText: string;
  daysLabel: string;
  hoursLabel: string;
  minutesLabel: string;
}

function calcRemaining(target: number) {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { days, hours, minutes };
}

function DigitTile({ value }: { value: string }) {
  return (
    <div className="flex h-[52px] w-[33px] items-center justify-center rounded-lg border-[0.5px] border-[var(--color-text-gold)] backdrop-blur-[16.64px] lg:h-[82px] lg:w-[51px]"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.01) 100%)',
      }}
    >
      <span className="font-mono text-2xl font-bold tabular-nums text-white lg:text-4xl">
        {value}
      </span>
    </div>
  );
}

function TimeUnit({
  value,
  label,
  minDigits = 2,
}: {
  value: number;
  label: string;
  minDigits?: number;
}) {
  const padded = String(value).padStart(minDigits, '0');
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-1">
        {padded.split('').map((digit, i) => (
          <DigitTile key={i} value={digit} />
        ))}
      </div>
      <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-semibold uppercase tracking-wider text-white lg:text-xs">
        {label}
      </span>
    </div>
  );
}

export function Countdown({
  comingSoonText,
  daysLabel,
  hoursLabel,
  minutesLabel,
}: CountdownProps) {
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const targetStr = process.env.NEXT_PUBLIC_EVENT_DATETIME;
    if (!targetStr) {
      setMounted(true);
      return;
    }
    const target = new Date(targetStr).getTime();
    if (Number.isNaN(target)) {
      setMounted(true);
      return;
    }

    setRemaining(calcRemaining(target));
    setMounted(true);

    const interval = setInterval(() => {
      setRemaining(calcRemaining(target));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const isExpired = mounted && remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0;

  return (
    <div className="flex flex-col gap-4">
      {!isExpired && (
        <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[var(--color-text-gold)] lg:text-base">
          {comingSoonText}
        </span>
      )}
      <div className="flex items-start gap-3 lg:gap-10">
        <TimeUnit value={remaining.days} label={daysLabel} />
        <span className="mt-3 text-2xl font-bold text-white lg:mt-5 lg:text-4xl">:</span>
        <TimeUnit value={remaining.hours} label={hoursLabel} />
        <span className="mt-3 text-2xl font-bold text-white lg:mt-5 lg:text-4xl">:</span>
        <TimeUnit value={remaining.minutes} label={minutesLabel} />
      </div>
    </div>
  );
}
