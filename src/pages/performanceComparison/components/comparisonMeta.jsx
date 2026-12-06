function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

function shortCommit(value) {
  return value ? value.slice(0, 7) : "—";
}

export function ComparisonMeta({ comparison = {} }) {
  return (
    <div className="comparison-meta">
      <div className="comparison-meta-item">
        <span>Baseline</span>
        <strong>Version {comparison.previousVersion ?? 1}</strong>
      </div>
      <div className="comparison-meta-item">
        <span>Latest benchmark</span>
        <strong>Version {comparison.currentVersion ?? "—"}</strong>
      </div>
      <div className="comparison-meta-item">
        <span>Benchmark date</span>
        <strong>{formatDate(comparison.currentTimestamp || comparison.timestamp)}</strong>
      </div>
      <div className="comparison-meta-item">
        <span>Latest commit</span>
        <strong title={comparison.currentCommit || ""}>{shortCommit(comparison.currentCommit)}</strong>
      </div>
    </div>
  );
}
