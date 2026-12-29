import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  // ================= PLUGINS =================

  plugins: [react(), tailwindcss()],

  // ================= PATH ALIASES =================

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@components": fileURLToPath(
        new URL("./src/components", import.meta.url),
      ),
      "@pages": fileURLToPath(new URL("./src/pages", import.meta.url)),
      "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
      "@data": fileURLToPath(new URL("./src/data", import.meta.url)),
      "@context": fileURLToPath(new URL("./src/context", import.meta.url)),
      "@hooks": fileURLToPath(new URL("./src/hooks", import.meta.url)),
      "@services": fileURLToPath(new URL("./src/services", import.meta.url)),
      "@layouts": fileURLToPath(new URL("./src/layouts", import.meta.url)),
    },
  },

  // ================= DEVELOPMENT SERVER =================

  server: {
    port: 5173,
    strictPort: true,
    open: true,
    host: "localhost",
  },

  // ================= PRODUCTION BUILD =================

  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    minify: "esbuild",
    emptyOutDir: true,
  },

  // ================= PRODUCTION PREVIEW =================

  preview: {
    port: 4173,
    strictPort: true,
  },
});
