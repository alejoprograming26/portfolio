interface SectionHeaderProps {
  index: string;
  kicker: string;
  label: string;
  meta?: string;
}

/** Large editorial heading that opens every section. */
export const SectionHeader = ({
  index,
  kicker,
  label,
  meta,
}: SectionHeaderProps) => {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
          <span className="text-accent">{index}</span>
          <span
            className="h-px w-6 bg-gradient-to-r from-accent to-transparent"
            aria-hidden="true"
          />
          <span className="text-accent-soft">{kicker}</span>
        </p>
        <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-medium leading-[0.95] tracking-[-0.04em] text-fg">
          {label}
        </h2>
      </div>

      {meta && (
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:pb-3">
          {meta}
        </span>
      )}
    </header>
  );
};
