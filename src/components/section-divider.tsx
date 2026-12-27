// Classic ornamental divider: gold rules with a centred diamond.
export default function SectionDivider() {
  return (
    <div className="mx-auto flex max-w-xs items-center gap-3 py-2" aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
      <span className="size-2 rotate-45 border border-gold bg-ivory" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}
