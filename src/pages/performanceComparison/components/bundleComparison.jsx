function numberFrom(value) {
  if (value == null) return null;
  const parsed = Number.parseFloat(String(value).replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function BundleItem({ label, metric, countMetric }) {
  if (!metric) return null;

  const previous = numberFrom(metric.previous);
  const current = numberFrom(metric.current);
  const max = Math.max(previous || 0, current || 0, 1);
  const previousWidth = `${((previous || 0) / max) * 100}%`;
  const currentWidth = `${((current || 0) / max) * 100}%`;

  return (
    <article className="bundle-card">
      <div className="bundle-card-heading">
        <div>
          <span className="bundle-label">{label}</span>
          {countMetric && <span className="bundle-count">{countMetric.current ?? "—"} files</span>}
        </div>
        <strong>{metric.current ?? "—"}</strong>
      </div>
      <div className="bundle-bars" aria-label={`${label} baseline and latest size`}>
        <div className="bundle-bar-row">
          <span>Baseline</span>
          <div className="bundle-bar-track"><i style={{ width: previousWidth }} /></div>
          <b>{metric.previous ?? "—"}</b>
        </div>
        <div className="bundle-bar-row is-current">
          <span>Latest</span>
          <div className="bundle-bar-track"><i style={{ width: currentWidth }} /></div>
          <b>{metric.current ?? "—"}</b>
        </div>
      </div>
      <div className="bundle-card-change">
        <span>{metric.differenceDisplay ?? "—"}</span>
        <span>{metric.status || "unavailable"}</span>
      </div>
    </article>
  );
}

export function BundleComparison({ metrics = {} }) {
  const items = [
    { key: "bundle.javascript.raw", label: "JavaScript", count: "bundle.javascript.count" },
    { key: "bundle.css.raw", label: "CSS", count: "bundle.css.count" },
    { key: "bundle.images.raw", label: "Images", count: "bundle.images.count" },
    { key: "bundle.assets.totalSize", label: "Total assets", count: "bundle.assets.totalFiles" },
  ];

  return (
    <section className="comparison-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Bundle analysis</span>
          <h3>Asset size comparison</h3>
        </div>
        <p>Baseline v1 compared with the latest benchmark</p>
      </div>
      <div className="bundle-grid">
        {items.map(({ key, label, count }) => (
          <BundleItem
            key={key}
            label={label}
            metric={metrics[key]}
            countMetric={metrics[count]}
          />
        ))}
      </div>
    </section>
  );
}
