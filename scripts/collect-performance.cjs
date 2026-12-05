const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const DIST_DIR = path.resolve("dist");
const LIGHTHOUSE_DIR = path.resolve(".lighthouseci");
const OUTPUT_FILE = path.resolve("benchmark-result.json");

const packageJson = require("../package.json");

function getFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    return entry.isDirectory() ? getFiles(fullPath) : [fullPath];
  });
}

function formatBytes(bytes) {
  if (bytes == null) return null;

  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatTime(ms) {
  if (ms == null) return null;

  if (ms < 1000) {
    return `${Math.round(ms)} ms`;
  }

  return `${(ms / 1000).toFixed(2)} s`;
}

function formatScore(score) {
  return score == null ? null : `${score}%`;
}

function formatMetric(value, unit) {
  if (value == null) return null;

  if (unit === "time") return formatTime(value);
  if (unit === "bytes") return formatBytes(value);

  return String(value);
}

function median(values) {
  const valid = values.filter(Number.isFinite).sort((a, b) => a - b);

  if (!valid.length) return null;

  const middle = Math.floor(valid.length / 2);

  return valid.length % 2 ? valid[middle] : (valid[middle - 1] + valid[middle]) / 2;
}

function round(value, digits = 2) {
  if (!Number.isFinite(value)) return null;

  return Number(value.toFixed(digits));
}

function measureFile(file) {
  const content = fs.readFileSync(file);
  const extension = path.extname(file).slice(1).toLowerCase();

  return {
    name: path.relative(DIST_DIR, file),
    type: extension,
    size: content.length,
    gzipSize: zlib.gzipSync(content).length,
    brotliSize: zlib.brotliCompressSync(content).length,
  };
}

function getCategoryScore(reports, category) {
  return round(
    median(
      reports.map((report) => {
        const score = report.categories?.[category]?.score;
        return typeof score === "number" ? score * 100 : null;
      })
    ),
    1
  );
}

function getAuditMetric(reports, auditId, digits = 2) {
  return round(
    median(
      reports.map((report) => {
        return report.audits?.[auditId]?.numericValue;
      })
    ),
    digits
  );
}

function sum(files, key) {
  return files.reduce((total, file) => total + file[key], 0);
}

function collectLighthouse() {
  const reportFiles = fs.readdirSync(LIGHTHOUSE_DIR).filter((file) => /^lhr-.*\.json$/.test(file));

  if (!reportFiles.length) {
    throw new Error("No Lighthouse result files found.");
  }

  const reports = reportFiles.map((file) =>
    JSON.parse(fs.readFileSync(path.join(LIGHTHOUSE_DIR, file), "utf8"))
  );

  return {
    successfulRuns: reports.length,

    url: reports[0].finalDisplayedUrl || reports[0].requestedUrl || null,

    scores: {
      performance: formatScore(getCategoryScore(reports, "performance")),
      accessibility: formatScore(getCategoryScore(reports, "accessibility")),
      bestPractices: formatScore(getCategoryScore(reports, "best-practices")),
      seo: formatScore(getCategoryScore(reports, "seo")),
    },

    metrics: {
      firstContentfulPaint: formatTime(getAuditMetric(reports, "first-contentful-paint")),
      largestContentfulPaint: formatTime(getAuditMetric(reports, "largest-contentful-paint")),
      cumulativeLayoutShift: String(getAuditMetric(reports, "cumulative-layout-shift", 4)),
      totalBlockingTime: formatTime(getAuditMetric(reports, "total-blocking-time")),
      speedIndex: formatTime(getAuditMetric(reports, "speed-index")),
    },
  };
}

function collectBundle() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error("dist directory not found.");
  }

  const files = getFiles(DIST_DIR).map(measureFile);

  const jsFiles = files.filter((file) => file.type === "js");
  const cssFiles = files.filter((file) => file.type === "css");

  const imageFiles = files.filter((file) =>
    ["png", "jpg", "jpeg", "webp", "avif", "svg", "gif"].includes(file.type)
  );

  const summarize = (items) => ({
    count: items.length,
    raw: formatBytes(sum(items, "size")),
    gzip: formatBytes(sum(items, "gzipSize")),
    brotli: formatBytes(sum(items, "brotliSize")),
  });

  return {
    assets: {
      totalFiles: files.length,
      totalSize: sum(files, "size"),
    },

    javascript: summarize(jsFiles),
    css: summarize(cssFiles),
    images: summarize(imageFiles),

    largestChunks: [...jsFiles]
      .sort((a, b) => b.size - a.size)
      .slice(0, 10)
      .map((file) => ({
        name: file.name,
        raw: formatBytes(file.size),
        gzip: formatBytes(file.gzipSize),
        brotli: formatBytes(file.brotliSize),
      })),
  };
}

function main() {
  const lighthouse = collectLighthouse();
  const bundle = collectBundle();

  const result = {
    schemaVersion: 1,

    run: {
      id: process.env.GITHUB_RUN_ID || "local",
      attempt: process.env.GITHUB_RUN_ATTEMPT || "1",
      commit: process.env.GITHUB_SHA || "local",
      branch: process.env.GITHUB_REF_NAME || "local",
      timestamp: new Date().toISOString(),
    },

    application: {
      name: packageJson.name,
      version: packageJson.version,
    },

    lighthouse,
    bundle,
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(result, null, 2));

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(result, null, 2));

  console.log("Performance benchmark collected.");

  // Delete temporary Lighthouse reports
  fs.rmSync(LIGHTHOUSE_DIR, {
    recursive: true,
    force: true,
  });

  console.log("Lighthouse temporary files deleted.");
  console.log("Performance benchmark collected.");
  console.log(`Lighthouse Performance: ${lighthouse.scores.performance}`);
  console.log(`JavaScript gzip: ${(bundle.javascript.gzip / 1024).toFixed(2)} KB`);
  console.log(`CSS gzip: ${(bundle.css.gzip / 1024).toFixed(2)} KB`);
  console.log(`Images: ${(bundle.images.raw / 1024).toFixed(2)} KB`);
  console.log(`Output: ${OUTPUT_FILE}`);
}

main();
