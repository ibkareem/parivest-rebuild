import type { ReactNode } from "react";

export function Stat({ value, label, note }: { value: string; label: string; note?: ReactNode }) {
  return (
    <div className="stat-card">
      <strong className="stat-value">{value}</strong>
      <span className="stat-label">{label}</span>
      {note ? <span className="stat-note">{note}</span> : null}
    </div>
  );
}
