// @ts-check
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import rehypeExternalLinks from "rehype-external-links";
import remarkGfm from "remark-gfm";

// Production sets APP_URL; the apex domain 308-redirects to www.
const SITE_URL = process.env.APP_URL || "https://www.anishprashun.me";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  // `/blog/welcome` is emitted as `blog/welcome.html`; vercel.json serves it
  // without the extension (cleanUrls) and without a trailing slash.
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), mdx()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        // Citations are editorial links: no nofollow and no tracking params.
        [rehypeExternalLinks, { target: "_blank", rel: ["noopener"] }],
      ],
    }),
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
