const ITEMS = [
  { key: "improved", label: "Improved", detail: "Metrics moving in the right direction" },
  { key: "regressed", label: "Regressed", detail: "Metrics needing attention" },
  { key: "unchanged", label: "Unchanged", detail: "No measurable difference" },
  { key: "unavailable", label: "Unavailable", detail: "Metrics without comparable data" },
];

export function ComparisonSummary({ summary = {} }) {
  return (
    <section className="comparison-summary" aria-label="Comparison summary">
      {ITEMS.map(({ key, label, detail }) => (
        <article className={`summary-card summary-${key}`} key={key}>
          <span className="summary-label">{label}</span>
          <strong className="summary-value">{summary[key] ?? 0}</strong>
          <span className="summary-detail">{detail}</span>
        </article>
      ))}
    </section>
  );
}
