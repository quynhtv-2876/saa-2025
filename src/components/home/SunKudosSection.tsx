import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon';

export function SunKudosSection({
  caption,
  title,
  description,
  newLabel,
  buttonText,
}: {
  caption: string;
  title: string;
  description: string;
  newLabel: string;
  buttonText: string;
}) {
  return (
    <div className="mx-auto max-w-[1120px] overflow-hidden rounded-2xl bg-[var(--color-kudos-bg)]">
      <div className="flex flex-col md:flex-row">
        {/* Text column */}
        <div className="flex flex-1 flex-col justify-center gap-4 p-6 md:p-10 lg:p-16">
          <div className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[var(--color-text-gold)]">
              {caption}
            </span>
            <span className="rounded-full bg-[var(--color-btn-login)] px-2 py-0.5 font-[family-name:var(--font-montserrat)] text-[10px] font-bold text-[var(--color-text-dark)]">
              {newLabel}
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold leading-tight text-white lg:text-[48px]">
            {title}
          </h2>
          <p className="max-w-[480px] font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/70 lg:text-base">
            {description}
          </p>
          <Link
            href="/kudos"
            className="mt-2 flex w-fit items-center gap-2 rounded-lg border border-[var(--color-btn-outline-border)] px-6 py-3 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[var(--color-text-gold)] transition-all [@media(hover:hover)]:hover:bg-[var(--color-btn-login)] [@media(hover:hover)]:hover:text-[var(--color-text-dark)]"
          >
            {buttonText}
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>

        {/* Image column */}
        <div className="relative flex flex-1 items-center justify-center p-6 md:p-10">
          <div className="relative aspect-square w-full max-w-[400px]">
            <Image
              src="/assets/home/kudos-bg.png"
              alt=""
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/assets/home/kudos-logo.svg"
                alt="Sun Kudos"
                width={200}
                height={200}
                className="h-auto w-3/5 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
