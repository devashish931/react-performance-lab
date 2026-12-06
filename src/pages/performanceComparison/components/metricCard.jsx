import { StatusBadge } from "./statusBadge";

export function MetricCard({ label, metric, description }) {
  if (!metric) return null;

  const percent =
    metric.changePercent == null
      ? null
      : `${metric.changePercent > 0 ? "+" : ""}${Number(metric.changePercent).toFixed(2)}%`;

  return (
    <article className={`metric-card metric-card-${metric.status || "unavailable"}`}>
      <div className="metric-card-top">
        <span className="metric-card-label">{label}</span>
        <StatusBadge status={metric.status} />
      </div>
      <strong className="metric-card-value">{metric.current ?? "—"}</strong>
      <div className="metric-card-footer">
        <span>Baseline: {metric.previous ?? "—"}</span>
        <strong>{metric.differenceDisplay ?? "—"}{percent ? ` (${percent})` : ""}</strong>
      </div>
      {description && <p>{description}</p>}
    </article>
  );
}
