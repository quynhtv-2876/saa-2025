import Image from 'next/image';
import type { KudoPost } from '@/data/kudos-mock';

export function KudoCard({
  kudo,
  copyLinkText,
  onLikeToggle,
}: {
  kudo: KudoPost;
  copyLinkText: string;
  onLikeToggle?: (id: number) => void;
}) {
  const recipient = kudo.recipients[0];
  const timeAgo = formatTimeAgo(kudo.createdAt);

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-5 md:p-6">
      {/* Header: sender -> recipient */}
      <div className="flex items-center gap-3">
        {/* Sender */}
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/10">
            <Image
              src={kudo.sender.avatarUrl}
              alt={kudo.sender.name}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white">
              {kudo.sender.name}
            </p>
            <p className="truncate font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/50">
              {kudo.sender.department}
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
          onClick={() => onLikeToggle?.(kudo.id)}
          className="flex items-center gap-1.5 transition-colors"
          aria-label={kudo.isLiked ? 'Unlike' : 'Like'}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={kudo.isLiked ? '#EF4444' : 'none'}
            stroke={kudo.isLiked ? '#EF4444' : 'currentColor'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={kudo.isLiked ? '' : 'text-white/60'}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/60">
            {kudo.likeCount}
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

function formatTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return 'Today';
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 30) return `${diffDays} days ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths === 1) return '1 month ago';
  return `${diffMonths} months ago`;
}
