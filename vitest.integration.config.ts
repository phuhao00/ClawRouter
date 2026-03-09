import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/integration/**/*.test.ts"],
    testTimeout: 30_000,
    hookTimeout: 15_000,
    // Integration tests share a single wallet file on disk; run in a single
    // worker to prevent concurrent wallet-generation races.
    poolOptions: {
      forks: { singleFork: true },
    },
  },
});
