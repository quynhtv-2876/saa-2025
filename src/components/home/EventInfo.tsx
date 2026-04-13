export function EventInfo({
  dateText,
  locationText,
  broadcastText,
}: {
  dateText: string;
  locationText: string;
  broadcastText: string;
}) {
  return (
    <div className="flex flex-col gap-1 font-[family-name:var(--font-montserrat)] text-sm font-normal text-white lg:text-base">
      <span>{dateText}</span>
      <span>{locationText}</span>
      <span className="text-white/70">{broadcastText}</span>
    </div>
  );
}
