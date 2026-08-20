/** Shared section heading: eyebrow, title, and a hairline that fades out. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <p className="text-[10px] uppercase tracking-[0.18em] text-[#6b6b78] font-medium">{eyebrow}</p>
      <div className="mt-2.5 flex items-center gap-5">
        <h2 className="text-white text-2xl sm:text-3xl font-semibold tracking-tight whitespace-nowrap">
          {title}
        </h2>
        <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
      </div>
      {description && (
        <p className="mt-4 text-[#9a9aa6] text-base leading-relaxed max-w-2xl">{description}</p>
      )}
    </div>
  );
}
