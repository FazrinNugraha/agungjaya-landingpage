import { defineConfig } from "astro/config";
import { writeFile } from "node:fs/promises";

import tailwind from "@astrojs/tailwind";

const site = "https://www.agungjayaaluminium.my.id";

const sitemap = {
  name: "sitemap",
  hooks: {
    "astro:build:done": async ({ pages, dir, logger }) => {
      const urls = new Set();
      for (const { pathname } of pages) {
        const path = pathname.replace(/^\/+|\/+$/g, "");
        if (path === "404" || path === "500") continue;

        // Only the English homepage keeps its trailing slash alongside the root.
        const canonicalPath = path === "en" ? "/en/" : `/${path}`;
        urls.add(new URL(canonicalPath, site).href);
      }

      const entries = [...urls].sort().map((url) =>
        `  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`
      );
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        '</urlset>',
        '',
      ].join("\n");

      await writeFile(new URL("sitemap.xml", dir), xml);
      logger.info(`Generated sitemap.xml with ${urls.size} URLs`);
    },
  },
};

export default defineConfig({
  integrations: [tailwind(), sitemap],
  site,
  base: "",
  i18n: {
    defaultLocale: "id",
    locales: ["id", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: "always",
  },
});
