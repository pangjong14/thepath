import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite configuration for ThePath.
 * - React 19 fast refresh
 * - "@" path alias resolving to /src, mirrored in tsconfig.json
 * - Manual chunk splitting for vendor code to keep route bundles lean
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules")) {
            if (/react-router-dom|\/react\/|\/react-dom\//.test(id)) return "vendor-react";
            if (id.includes("@tanstack/react-query")) return "vendor-query";
            if (id.includes("framer-motion")) return "vendor-motion";
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
