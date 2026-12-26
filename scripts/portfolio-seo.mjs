import fs from "node:fs";
import path from "node:path";
import { getAllProjects, IDENTITY } from "../src/content/index.js";
import { ROUTES, getProjectPath } from "../src/shared/routes/routePaths.js";
import { pageTags, resolveRouteMetadata } from "../src/app/routes/routeMetadata.js";

const pages = Object.values(ROUTES).filter(route => route !== ROUTES.project);
const projects = getAllProjects().map(project => getProjectPath(project.slug));
export const paths = [...pages, ...projects];

export function htmlFile(route) {
  if (!/^\/(?:projects\/)?[a-z0-9-]*$/.test(route)) throw new Error("Invalid route " + route);
  return route === "/" ? "index.html" : route.slice(1) + ".html";
}

const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const metadata = pathname => resolveRouteMetadata({ pathname, lang: IDENTITY.defaultLanguage });

export const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map(route => "  <url><loc>" + escape(metadata(route).canonicalUrl) + "</loc></url>"),
  "</urlset>",
  "",
].join("\n");

function renderPage(template, route) {
  const data = metadata(route);
  const { meta, canonicalUrl, schema } = pageTags(data);
  const tags = ["<title>" + escape(data.title) + "</title>"];
  for (const [key, value] of Object.entries(meta)) {
    const attr = key.startsWith("og:") ? "property" : "name";
    tags.push(`<meta data-seo ${attr}="${key}" content="${escape(value)}">`);
  }
  if (canonicalUrl) tags.push(`<link data-seo rel="canonical" href="${escape(canonicalUrl)}">`);
  if (schema) {
    const json = JSON.stringify(schema).replaceAll("<", "\\u003c");
    tags.push(`<script data-seo type="application/ld+json">${json}</script>`);
  }
  const destinations = route === ROUTES.development ? paths : pages;
  const links = destinations.map(url =>
    `<li><a href="${url}">${escape(metadata(url).title)}</a></li>`
  ).join("");
  const fallback = `<noscript><main><h1>${escape(data.title)}</h1><p>${escape(data.description)}</p><nav><ul>${links}</ul></nav></main></noscript>`;
  return template.replace(/<title>.*?<\/title>/, () => tags.join("\n    "))
    .replace("<body>", () => "<body>" + fallback);
}

export function portfolioSeo() {
  return {
    name: "portfolio-seo",
    enforce: "post",
    writeBundle({ dir }) {
      const template = fs.readFileSync(path.join(dir, "index.html"), "utf8");
      for (const route of [...paths, "/404"]) {
        const output = path.join(dir, htmlFile(route));
        fs.mkdirSync(path.dirname(output), { recursive: true });
        fs.writeFileSync(output, renderPage(template, route));
      }
      fs.writeFileSync(path.join(dir, "sitemap.xml"), sitemap);
    },
    configurePreviewServer(server) {
      const { root, build } = server.config;
      // Match extensionless Vercel URLs instead of falling back to the home page.
      server.middlewares.use((req, res, next) => {
        const route = req.url.split("?")[0].replace(/\/+$/, "") || "/";
        if (!["GET", "HEAD"].includes(req.method) || route === "/" || route.includes(".")) return next();
        const known = paths.includes(route);
        const file = known ? htmlFile(route) : "404.html";
        res.statusCode = known ? 200 : 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(fs.readFileSync(path.resolve(root, build.outDir, file)));
      });
    },
  };
}
