import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

// The 3D machine is built on its own so React never reaches the main page.
export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: "./",
  publicDir: false,
  esbuild: { jsx: "automatic" },
  build: {
    outDir: "../dist/maquina",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1400,
  },
});
