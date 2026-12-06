const LABELS = {
  improved: "Improved",
  regressed: "Regressed",
  unchanged: "No change",
  unavailable: "Unavailable",
  baseline: "Baseline",
};

export function StatusBadge({ status = "unavailable" }) {
  return (
    <span className={`status-badge status-${status}`}>
      {LABELS[status] || LABELS.unavailable}
    </span>
  );
}
