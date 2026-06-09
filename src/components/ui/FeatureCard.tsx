interface Props {
  title: string;
  desc: string;
  body?: string;
  icon?: React.ReactNode;
  number?: string;
}

export default function FeatureCard({ title, desc, body, icon, number }: Props) {
  return (
    <div className="p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm hover:shadow-md transition-shadow">
      {number ? (
        <div className="font-mono text-2xl font-semibold text-[var(--accent-primary)] mb-4">
          {number}
        </div>
      ) : icon ? (
        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-[var(--accent-primary)] mb-4">
          {icon}
        </div>
      ) : null}

      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{title}</h3>
      <p className="text-sm font-medium text-[var(--text-secondary)] mb-2">{desc}</p>
      {body && <p className="text-sm text-[var(--text-tertiary)] leading-relaxed">{body}</p>}
    </div>
  );
}
