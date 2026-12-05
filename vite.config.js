import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { analyzer } from "vite-bundle-analyzer";

const shouldAnalyze = process.env.ANALYZE === "true";

export default defineConfig({
  plugins: [
    react(),
    shouldAnalyze &&
      analyzer({
        analyzerMode: "static",
        fileName: "bundle-analysis",
        openAnalyzer: false,
        defaultSizes: "gzip",
        gzipOptions: {},
        brotliOptions: {},
        summary: true,
      }),
  ],
});
