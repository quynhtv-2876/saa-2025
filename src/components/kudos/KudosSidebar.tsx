'use client';

import Image from 'next/image';
import type { UserStats, RecentGiftRecipient } from '@/data/kudos-mock';

interface StatsLabels {
  kudosReceived: string;
  kudosSent: string;
  heartsReceived: string;
  secretBoxOpened: string;
  secretBoxPending: string;
}

export function KudosSidebar({
  stats,
  statsLabels,
  openSecretBoxText,
  recentGiftsTitle,
  recentRecipients,
}: {
  stats: UserStats;
  statsLabels: StatsLabels;
  openSecretBoxText: string;
  recentGiftsTitle: string;
  recentRecipients: RecentGiftRecipient[];
}) {
  const statRows: { label: string; value: number }[] = [
    { label: statsLabels.kudosReceived, value: stats.kudosReceived },
    { label: statsLabels.kudosSent, value: stats.kudosSent },
    { label: statsLabels.heartsReceived, value: stats.heartsReceived },
    { label: statsLabels.secretBoxOpened, value: stats.secretBoxOpened },
    { label: statsLabels.secretBoxPending, value: stats.secretBoxPending },
  ];

  return (
    <aside className="flex w-full flex-col gap-6 lg:w-[320px]">
      {/* Stats panel */}
      <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
        <div className="flex flex-col gap-3">
          {statRows.map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/70">
                {row.label}
              </span>
              <span className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#FFEA9E]">
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Secret Box button */}
        <button className="mt-5 w-full rounded-lg bg-[#FFEA9E] px-4 py-3 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#00101A] transition-colors hover:bg-[#FFE07A] active:bg-[#FFD54F]">
          {openSecretBoxText}
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10" />

      {/* Recent gift recipients */}
      <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
        <h3 className="mb-4 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#FFEA9E]">
          {recentGiftsTitle}
        </h3>
        <div className="flex flex-col gap-3">
          {recentRecipients.map((recipient, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-white/10">
                <Image
                  src={recipient.avatarUrl}
                  alt={recipient.name}
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate font-[family-name:var(--font-montserrat)] text-sm font-medium text-white">
                  {recipient.name}
                </p>
                <p className="truncate font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/50">
                  {recipient.department}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
