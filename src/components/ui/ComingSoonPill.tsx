interface Props {
  label?: string;
}

export default function ComingSoonPill({ label = "Coming soon" }: Props) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-default)]">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--warning)] animate-pulse" />
      {label}
    </span>
  );
}
