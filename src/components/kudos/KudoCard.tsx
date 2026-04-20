'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import type { KudoPost } from '@/data/kudos-mock';
import type { LikeKudoResponse } from '@/types/kudo-api';
import { useTranslation } from '@/i18n/I18nProvider';
import { formatTimeAgo } from '@/i18n/format-time';

export function KudoCard({
  kudo,
  copyLinkText,
}: {
  kudo: KudoPost;
  copyLinkText: string;
}) {
  const { locale, t } = useTranslation();
  const recipient = kudo.recipients[0];
  const timeAgo = formatTimeAgo(kudo.createdAt, locale, t.timeJustNow);

  const [isLiked, setIsLiked] = useState(kudo.isLiked);
  const [likeCount, setLikeCount] = useState(kudo.likeCount);
  const [isPending, setIsPending] = useState(false);

  const handleLikeToggle = useCallback(async () => {
    if (isPending) return;
    const prevLiked = isLiked;
    const prevCount = likeCount;

    // Optimistic update
    setIsLiked(!prevLiked);
    setLikeCount(prevCount + (prevLiked ? -1 : 1));
    setIsPending(true);

    try {
      const res = await fetch(`/api/kudos/${kudo.id}/like`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to toggle like');
      const data: LikeKudoResponse = await res.json();
      setIsLiked(data.liked);
      setLikeCount(data.likeCount);
    } catch {
      // Revert
      setIsLiked(prevLiked);
      setLikeCount(prevCount);
    } finally {
      setIsPending(false);
    }
  }, [isPending, isLiked, likeCount, kudo.id]);

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-5 md:p-6">
      {/* Header: sender -> recipient */}
      <div className="flex items-center gap-3">
        {/* Sender */}
        <div className="flex items-center gap-2.5">
          {kudo.visibility === 'anonymous' ? (
            <div
              aria-label={t.anonymousSender}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white/60"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </div>
          ) : (
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/10">
              <Image
                src={kudo.sender.avatarUrl}
                alt={kudo.sender.name}
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white">
              {kudo.visibility === 'anonymous' ? t.anonymousSender : kudo.sender.name}
            </p>
            <p className="truncate font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/50">
              {kudo.visibility === 'anonymous' ? '' : kudo.sender.department}
            </p>
          </div>
        </div>

        {/* Arrow */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-[#FFEA9E]"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>

        {/* Recipient */}
        {recipient && (
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/10">
              <Image
                src={recipient.avatarUrl}
                alt={recipient.name}
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white">
                {recipient.name}
                {kudo.recipients.length > 1 && (
                  <span className="ml-1 text-xs font-normal text-white/50">
                    +{kudo.recipients.length - 1}
                  </span>
                )}
              </p>
              <p className="truncate font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/50">
                {recipient.department}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Meta: time + category */}
      <div className="flex items-center gap-3">
        <span className="font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/40">
          {timeAgo}
        </span>
        <span className="rounded bg-[#FFEA9E]/20 px-2 py-0.5 font-[family-name:var(--font-montserrat)] text-[10px] font-bold text-[#FFEA9E]">
          {kudo.categoryLabel}
        </span>
      </div>

      {/* Content */}
      <p className="line-clamp-3 font-[family-name:var(--font-montserrat)] text-sm font-normal leading-relaxed text-white/80">
        {kudo.content}
      </p>

      {/* Hashtags */}
      <div className="flex flex-wrap gap-2">
        {kudo.hashtags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[rgba(255,234,158,0.15)] px-3 py-1 font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#FFEA9E]"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Actions: heart + copy link */}
      <div className="flex items-center gap-4 border-t border-white/10 pt-3">
        <button
          onClick={handleLikeToggle}
          disabled={isPending}
          className="flex items-center gap-1.5 transition-colors disabled:opacity-60"
          aria-label={isLiked ? t.ariaUnlike : t.ariaLike}
          aria-pressed={isLiked}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={isLiked ? '#EF4444' : 'none'}
            stroke={isLiked ? '#EF4444' : 'currentColor'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={isLiked ? '' : 'text-white/60'}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/60">
            {likeCount}
          </span>
        </button>

        <button className="flex items-center gap-1.5 text-white/40 transition-colors hover:text-white/60">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium">
            {copyLinkText}
          </span>
        </button>
      </div>
    </article>
  );
}

