interface Props {
  quote: string;
  name: string;
  role?: string;
  property: string;
}

// Derive avatar initial from the real given name, skipping the Thai
// "K." (คุณ) honorific so cards don't all show "K".
function avatarInitial(name: string) {
  const parts = name.replace(/^(คุณ|ค\.|K\.)\s*/i, "").trim().split(/\s+/);
  return (parts[parts.length - 1] || name).charAt(0).toUpperCase();
}

export default function TestimonialCard({ quote, name, role, property }: Props) {
  const subline = role ? `${role} · ${property}` : property;

  return (
    <div className="flex h-full flex-col p-6 md:p-8 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
      <p className="text-base text-[var(--text-primary)] leading-relaxed mb-6 italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-auto flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center text-sm font-mono font-semibold text-[var(--accent-primary)]">
          {avatarInitial(name)}
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{name}</p>
          <p className="text-xs text-[var(--text-tertiary)]">{subline}</p>
        </div>
      </div>
    </div>
  );
}
