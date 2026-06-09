interface Metric {
  value: string;
  label: string;
}

interface Props {
  metrics: Metric[];
}

export default function MetricStrip({ metrics }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--border-subtle)] rounded-xl overflow-hidden shadow-sm">
      {metrics.map((m, i) => (
        <div
          key={i}
          className="flex flex-col items-center text-center px-8 py-10 bg-white"
        >
          <div className="font-mono text-4xl md:text-5xl font-semibold text-[var(--accent-primary)] mb-3">
            {m.value}
          </div>
          <p className="text-sm text-[var(--text-tertiary)] max-w-[180px] leading-snug">{m.label}</p>
        </div>
      ))}
    </div>
  );
}
