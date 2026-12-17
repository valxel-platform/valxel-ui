import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    coverage: {
      include: ["src/tokens.ts", "src/web/**"],
      thresholds: { lines: 90, branches: 90 },
      reporter: ["text", "json-summary"],
    },
    reporters: ["default", "junit"],
    outputFile: { junit: "reports/junit.xml" },
  },
});
