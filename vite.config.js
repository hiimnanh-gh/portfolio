import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Excludes static PDF files from V2 public build output and local dev/preview servers
 * while preserving original source files untouched until the V2 CV system is built.
 */
function excludePendingPdfAssets() {
  let outDir = "dist";
  return {
    name: "exclude-pending-pdf-assets",
    configResolved(config) {
      outDir = config.build.outDir || "dist";
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || "").split("?")[0].toLowerCase();
        if (pathname.endsWith(".pdf")) {
          res.statusCode = 404;
          res.end("Not Found");
          return;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || "").split("?")[0].toLowerCase();
        if (pathname.endsWith(".pdf")) {
          res.statusCode = 404;
          res.end("Not Found");
          return;
        }
        next();
      });
    },
    closeBundle() {
      const distPath = path.resolve(outDir);
      if (!fs.existsSync(distPath)) return;
      for (const entry of fs.readdirSync(distPath)) {
        if (entry.toLowerCase().endsWith(".pdf")) {
          fs.rmSync(path.join(distPath, entry), { force: true });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), excludePendingPdfAssets()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
