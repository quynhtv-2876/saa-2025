import Image from 'next/image';

export function ContentBlock({
  content,
  quote,
}: {
  content: string;
  quote: string;
}) {
  return (
    <div className="flex flex-col gap-6 py-16 lg:py-24">
      <Image
        src="/assets/home/root-further-small.png"
        alt="ROOT FURTHER"
        width={180}
        height={80}
        className="h-[50px] w-[113px] object-contain lg:h-[80px] lg:w-[180px]"
      />
      <p className="max-w-[720px] font-[family-name:var(--font-montserrat)] text-sm font-normal leading-7 text-white md:text-base md:leading-7 lg:leading-[28px]">
        {content}
      </p>
      <p className="font-[family-name:var(--font-montserrat)] text-sm font-medium italic text-[var(--color-text-gold)] md:text-base">
        {quote}
      </p>
    </div>
  );
}
