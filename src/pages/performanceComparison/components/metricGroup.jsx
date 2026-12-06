import { MetricRow } from "./metricRow";

export function MetricGroup({ title, metrics = {} }) {
  const entries = Object.entries(metrics);
  if (!entries.length) return null;

  return (
    <section className="detail-metric-group">
      <h4>{title}</h4>
      <div className="metric-table-wrapper">
        <table className="metric-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Baseline</th>
              <th>Latest</th>
              <th>Difference</th>
              <th>Change</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([key, metric]) => (
              <MetricRow key={key} metricKey={key.split(".").slice(-1)[0]} metric={metric} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
