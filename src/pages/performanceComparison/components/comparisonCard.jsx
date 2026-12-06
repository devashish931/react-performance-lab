import { useMemo, useState } from "react";
import { ComparisonMeta } from "./comparisonMeta";
import { ComparisonSummary } from "./comparisonSummary";
import { MetricGroup } from "./metricGroup";
import { MetricCard } from "./metricCard";
import { BundleComparison } from "./bundleComparison";
import { StatusBadge } from "./statusBadge";

const SCORE_METRICS = [
  ["Performance", "lighthouse.scores.performance"],
  ["Accessibility", "lighthouse.scores.accessibility"],
  ["Best practices", "lighthouse.scores.bestPractices"],
  ["SEO", "lighthouse.scores.seo"],
];

const WEB_VITAL_METRICS = [
  ["Largest Contentful Paint", "lighthouse.metrics.largestContentfulPaint", "Main content loading time"],
  ["First Contentful Paint", "lighthouse.metrics.firstContentfulPaint", "When the first content appears"],
  ["Cumulative Layout Shift", "lighthouse.metrics.cumulativeLayoutShift", "Visual stability"],
  ["Total Blocking Time", "lighthouse.metrics.totalBlockingTime", "Main-thread blocking"],
  ["Speed Index", "lighthouse.metrics.speedIndex", "How quickly content is visually displayed"],
];

const DETAIL_GROUPS = [
  ["Lighthouse scores", "lighthouse.scores"],
  ["Loading metrics", "lighthouse.metrics"],
  ["Asset totals", "bundle.assets"],
  ["JavaScript", "bundle.javascript"],
  ["CSS", "bundle.css"],
  ["Images", "bundle.images"],
];

function selectGroup(metrics, prefix) {
  return Object.fromEntries(
    Object.entries(metrics || {}).filter(([key]) => key.startsWith(`${prefix}.`))
  );
}

export function ComparisonCard({ comparisonData }) {
  const [showDetails, setShowDetails] = useState(false);
  const { comparison = {}, summary = {}, metrics = {} } = comparisonData || {};

  const overallStatus = useMemo(() => {
    if ((summary.regressed || 0) > (summary.improved || 0)) return "regressed";
    if ((summary.improved || 0) > (summary.regressed || 0)) return "improved";
    return "unchanged";
  }, [summary.improved, summary.regressed]);

  return (
    <article className="comparison-dashboard">
      <header className="comparison-dashboard-header">
        <div>
          <span className="comparison-eyebrow">Absolute comparison</span>
          <h2>Version 1 <span aria-hidden="true">→</span> Version {comparison.currentVersion ?? "—"}</h2>
          <p>Latest benchmark measured against your original baseline.</p>
        </div>
        <StatusBadge status={overallStatus} />
      </header>

      <ComparisonMeta comparison={comparison} />
      <ComparisonSummary summary={summary} />

      <section className="comparison-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Lighthouse</span>
            <h3>Quality scores</h3>
          </div>
          <p>Latest scores compared with baseline</p>
        </div>
        <div className="score-grid">
          {SCORE_METRICS.map(([label, key]) => (
            <MetricCard key={key} label={label} metric={metrics[key]} />
          ))}
        </div>
      </section>

      <section className="comparison-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">User experience</span>
            <h3>Loading and responsiveness</h3>
          </div>
          <p>Core experience and page-load indicators</p>
        </div>
        <div className="vitals-grid">
          {WEB_VITAL_METRICS.map(([label, key, description]) => (
            <MetricCard key={key} label={label} metric={metrics[key]} description={description} />
          ))}
        </div>
      </section>

      <BundleComparison metrics={metrics} />

      <section className="comparison-details">
        <button
          className="details-toggle"
          type="button"
          aria-expanded={showDetails}
          onClick={() => setShowDetails((visible) => !visible)}
        >
          <span>{showDetails ? "Hide" : "View"} detailed metrics</span>
          <span aria-hidden="true">{showDetails ? "−" : "+"}</span>
        </button>

        {showDetails && (
          <div className="details-content">
            {DETAIL_GROUPS.map(([title, prefix]) => (
              <MetricGroup
                key={prefix}
                title={title}
                metrics={selectGroup(metrics, prefix)}
              />
            ))}
          </div>
        )}
      </section>
    </article>
  );
}
