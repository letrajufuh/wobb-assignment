interface StatCardProps {
  label: string;
  value: string | number;
  accent?: boolean;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="border border-[var(--border)] bg-[var(--card-bg)] p-6 flex flex-col gap-2" style={{ borderRadius: "40px" }}>
      <span className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)]">
        {label}
      </span>
      <span className="text-xl font-medium leading-none text-[var(--text-h)]">{value}</span>
    </div>
  );
}
