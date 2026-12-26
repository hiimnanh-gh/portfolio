import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import { portfolioSeo } from "./scripts/portfolio-seo.mjs";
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

// Local diagnostics use the actual production assets, without shipping a tracker.
function previewVitals() {
  return {
    name: "preview-vitals",
    configurePreviewServer(server) {
      const { root, build } = server.config;
      server.middlewares.use((req, res, next) => {
        if (req.method !== "GET" || req.url !== "/?vitals=1") return next();
        const html = fs.readFileSync(path.resolve(root, build.outDir, "index.html"), "utf8");
        const probe = fs.readFileSync(path.resolve(root, "scripts/preview-vitals.js"), "utf8");
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.end(html.replace("</head>", () => "<script>" + probe + "</script></head>"));
      });
    },
  };
}

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [react(), excludePendingPdfAssets(), previewVitals(), portfolioSeo()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
}));
