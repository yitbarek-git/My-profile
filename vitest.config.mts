import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(rootDir, "src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: [resolve(rootDir, "src/__tests__/setup.ts")],
    css: false,
    exclude: [...configDefaults.exclude, "**/e2e/**"],
  },
});
