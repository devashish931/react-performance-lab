import { useEffect, useState } from "react";
import PageTitle from "../../components/pageTitle";
import { getLatestAbsoluteComparison } from "../../shared/api";
import { ComparisonCard } from "./components/comparisonCard";
import "../../styles/performance-comparison.css";

export default function PerformanceComparisonPage() {
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getLatestAbsoluteComparison(controller.signal)
      .then(setComparison)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load performance data.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="performance-comparison-page">
      <PageTitle
        title="Performance Comparison"
        eyebrow="PERFORMANCE LAB"
        desc="See how the latest benchmark performs against the original baseline."
      />

      {loading && (
        <div className="comparison-state" role="status">
          Loading latest performance data...
        </div>
      )}

      {!loading && error && (
        <div className="comparison-state comparison-state-error" role="alert">
          <strong>Could not load performance data</strong>
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && comparison && (
        <ComparisonCard comparisonData={comparison} />
      )}
    </main>
  );
}
