export function SectionHeader({
  caption,
  title,
}: {
  caption: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[var(--color-text-gold)]">
        {caption}
      </span>
      <h2 className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold leading-tight tracking-[-0.25px] text-white lg:text-[57px]">
        {title}
      </h2>
    </div>
  );
}
