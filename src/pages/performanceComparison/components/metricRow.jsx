import { StatusBadge } from "./statusBadge";

export function MetricRow({ metricKey, metric = {} }) {
  const change =
    metric.changePercent == null
      ? "—"
      : `${metric.changePercent > 0 ? "+" : ""}${Number(metric.changePercent).toFixed(2)}%`;

  return (
    <tr>
      <td className="metric-name">{metricKey}</td>
      <td>{metric.previous ?? "—"}</td>
      <td>{metric.current ?? "—"}</td>
      <td>{metric.differenceDisplay ?? "—"}</td>
      <td>{change}</td>
      <td><StatusBadge status={metric.status} /></td>
    </tr>
  );
}
