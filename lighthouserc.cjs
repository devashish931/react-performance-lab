module.exports = {
  ci: {
    collect: {
      startServerCommand: "yarn preview --host 127.0.0.1",
      startServerReadyPattern: "Local:",
      startServerPort: 4173,

      url: ["http://127.0.0.1:4173/"],

      numberOfRuns: 3,

      settings: {
        formFactor: "mobile",
        throttlingMethod: "simulate",
        throttling: {
          rttMs: 400,
          throughputKbps: 400,
          requestLatencyMs: 400,
          downloadThroughputKbps: 400,
          uploadThroughputKbps: 200,
          cpuSlowdownMultiplier: 6,
        },
      },
    },

    upload: {
      target: "filesystem",
      outputDir: "./.lighthouseci",
    },
  },
};
