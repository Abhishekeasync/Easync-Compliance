import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    envFile: ".env",
    fileParallelism: false,
    hookTimeout: 180000,
    testTimeout: 30000,
    env: {
      TESTCONTAINERS_RYUK_DISABLED: "true",
    },
  },
});
