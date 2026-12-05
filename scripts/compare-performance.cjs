const fs = require("node:fs");
const path = require("node:path");

const [currentFile, previousFile, outputFile, currentVersion, previousVersion] =
  process.argv.slice(2);

if (!currentFile || !previousFile || !outputFile || !currentVersion) {
  console.error(
    "Usage: node compare-performance.cjs <current.json> <previous.json|-> <output.json> <currentVersion> <previousVersion|->"
  );
  process.exit(1);
}

function readJSON(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function getNestedValue(object, dottedPath) {
  return dottedPath.split(".").reduce((value, key) => value?.[key], object);
}

function round(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

// Convert formatted values into comparable numeric values.
function parseMetric(value, expectedUnit) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value !== "string") return null;

  const match = value.trim().match(/^(-?\d+(?:\.\d+)?)\s*(%|ms|s|KB|MB|GB|B|files|points)?$/i);

  if (!match) return null;

  const number = Number(match[1]);
  const unit = (match[2] || "").toLowerCase();

  // Convert time to milliseconds.
  if (expectedUnit === "ms") {
    if (unit === "s") return number * 1000;
    if (unit === "ms" || unit === "") return number;
    return null;
  }

  // Convert sizes to bytes.
  if (expectedUnit === "bytes") {
    switch (unit) {
      case "kb":
        return number * 1024;
      case "mb":
        return number * 1024 ** 2;
      case "gb":
        return number * 1024 ** 3;
      case "b":
      case "":
        return number;
      default:
        return null;
    }
  }

  if (expectedUnit === "%" && unit !== "%" && unit !== "") {
    return null;
  }

  return number;
}

function getMetric(benchmark, metricPath, unit) {
  const value = getNestedValue(benchmark, metricPath);

  if (value === null || value === undefined || value === "") {
    return null;
  }

  const numericValue = parseMetric(value, unit);

  if (numericValue === null || !Number.isFinite(numericValue)) {
    return null;
  }

  return {
    value: numericValue,
    display: String(value),
  };
}

function formatValue(value, unit) {
  if (value === null) return null;

  if (unit === "ms") {
    return Math.abs(value) >= 1000 ? `${round(value / 1000)} s` : `${round(value)} ms`;
  }

  if (unit === "bytes") {
    const abs = Math.abs(value);

    if (abs >= 1024 ** 2) {
      return `${round(value / 1024 ** 2)} MB`;
    }

    if (abs >= 1024) {
      return `${round(value / 1024)} KB`;
    }

    return `${round(value)} B`;
  }

  if (unit === "%") return `${round(value)}%`;
  if (unit === "files") return `${round(value)} files`;

  return String(round(value, 4));
}

const baseMetricDefinitions = [
  // Lighthouse scores
  {
    path: "lighthouse.scores.performance",
    direction: "higher-is-better",
    unit: "%",
  },
  {
    path: "lighthouse.scores.accessibility",
    direction: "higher-is-better",
    unit: "%",
  },
  {
    path: "lighthouse.scores.bestPractices",
    direction: "higher-is-better",
    unit: "%",
  },
  {
    path: "lighthouse.scores.seo",
    direction: "higher-is-better",
    unit: "%",
  },

  // Lighthouse metrics
  {
    path: "lighthouse.metrics.firstContentfulPaint",
    direction: "lower-is-better",
    unit: "ms",
  },
  {
    path: "lighthouse.metrics.largestContentfulPaint",
    direction: "lower-is-better",
    unit: "ms",
  },
  {
    path: "lighthouse.metrics.cumulativeLayoutShift",
    direction: "lower-is-better",
    unit: "score",
  },
  {
    path: "lighthouse.metrics.totalBlockingTime",
    direction: "lower-is-better",
    unit: "ms",
  },
  {
    path: "lighthouse.metrics.speedIndex",
    direction: "lower-is-better",
    unit: "ms",
  },

  // Total assets
  {
    path: "bundle.assets.totalFiles",
    direction: "lower-is-better",
    unit: "files",
  },
  {
    path: "bundle.assets.totalSize",
    direction: "lower-is-better",
    unit: "bytes",
  },

  // JavaScript
  {
    path: "bundle.javascript.count",
    direction: "lower-is-better",
    unit: "files",
  },
  {
    path: "bundle.javascript.raw",
    direction: "lower-is-better",
    unit: "bytes",
  },
  {
    path: "bundle.javascript.gzip",
    direction: "lower-is-better",
    unit: "bytes",
  },
  {
    path: "bundle.javascript.brotli",
    direction: "lower-is-better",
    unit: "bytes",
  },

  // CSS
  {
    path: "bundle.css.count",
    direction: "lower-is-better",
    unit: "files",
  },
  {
    path: "bundle.css.raw",
    direction: "lower-is-better",
    unit: "bytes",
  },
  {
    path: "bundle.css.gzip",
    direction: "lower-is-better",
    unit: "bytes",
  },
  {
    path: "bundle.css.brotli",
    direction: "lower-is-better",
    unit: "bytes",
  },

  // Images
  {
    path: "bundle.images.count",
    direction: "lower-is-better",
    unit: "files",
  },
  {
    path: "bundle.images.raw",
    direction: "lower-is-better",
    unit: "bytes",
  },
  {
    path: "bundle.images.gzip",
    direction: "lower-is-better",
    unit: "bytes",
  },
  {
    path: "bundle.images.brotli",
    direction: "lower-is-better",
    unit: "bytes",
  },
];

function compareMetric(definition, current, previous, hasPrevious) {
  const currentMetric = getMetric(current, definition.path, definition.unit);
  const previousMetric = hasPrevious ? getMetric(previous, definition.path, definition.unit) : null;

  const result = {
    previous: previousMetric?.display ?? null,
    current: currentMetric?.display ?? null,
    difference: null,
    differenceDisplay: null,
    changePercent: null,
    unit: definition.unit,
    direction: definition.direction,
    status: "unavailable",
  };

  if (!hasPrevious) {
    result.status = currentMetric ? "baseline" : "unavailable";
    return result;
  }

  if (!currentMetric || !previousMetric) return result;

  const difference = currentMetric.value - previousMetric.value;

  result.difference = round(difference);
  result.differenceDisplay = formatValue(difference, definition.unit);

  if (previousMetric.value !== 0) {
    result.changePercent = round((difference / Math.abs(previousMetric.value)) * 100);
  }

  if (difference === 0) {
    result.status = "unchanged";
  } else {
    const improved = definition.direction === "higher-is-better" ? difference > 0 : difference < 0;
    result.status = improved ? "improved" : "regressed";
  }

  return result;
}

function main() {
  const current = readJSON(path.resolve(currentFile));

  const hasPrevious = previousFile !== "-";
  const previous = hasPrevious ? readJSON(path.resolve(previousFile)) : null;

  const metrics = {};

  const summary = {
    improved: 0,
    regressed: 0,
    unchanged: 0,
    unavailable: 0,
    baseline: 0,
  };

  // Dynamically build metric definitions for items inside bundle.largestChunks
  const dynamicDefinitions = [...baseMetricDefinitions];
  const currentChunks = current.bundle?.largestChunks ?? [];

  currentChunks.forEach((chunk, index) => {
    ["raw", "gzip", "brotli"].forEach((sizeType) => {
      dynamicDefinitions.push({
        path: `bundle.largestChunks.${index}.${sizeType}`,
        direction: "lower-is-better",
        unit: "bytes",
      });
    });
  });

  for (const definition of dynamicDefinitions) {
    const result = compareMetric(definition, current, previous, hasPrevious);
    metrics[definition.path] = result;
    summary[result.status]++;
  }

  const report = {
    schemaVersion: 1,

    comparison: {
      currentVersion: Number(currentVersion),
      previousVersion: hasPrevious ? Number(previousVersion) : null,

      timestamp: new Date().toISOString(),

      currentCommit: current.run?.commit ?? null,
      previousCommit: previous?.run?.commit ?? null,

      currentTimestamp: current.run?.timestamp ?? null,
      previousTimestamp: previous?.run?.timestamp ?? null,
    },

    summary,
    metrics,
  };

  const destination = path.resolve(outputFile);

  fs.mkdirSync(path.dirname(destination), {
    recursive: true,
  });

  fs.writeFileSync(destination, JSON.stringify(report, null, 2) + "\n");

  console.log(`Comparison report generated: ${destination}`);
  console.log("Comparison summary:", summary);
}

try {
  main();
} catch (error) {
  console.error("Failed to generate performance comparison:");
  console.error(error);
  process.exit(1);
}
