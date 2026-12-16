import { defineConfig } from 'astro/config';
import { remarkReadingTime } from './plugins/remark-reading-time.mjs';
import { rehypeNormalizeHeadings } from './plugins/rehype-normalize-headings.mjs';
import icon from "astro-icon";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

import rehypeExternalLinks from "rehype-external-links";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
    integrations: [react(), sitemap(), mdx(), icon()],
    vite: {
        plugins: [tailwindcss()],
    },
    site: "https://julian.pro",
    markdown: {
        shikiConfig: {
            theme: "github-light",
        },
        remarkPlugins: [remarkReadingTime],
        rehypePlugins: [rehypeNormalizeHeadings, [rehypeExternalLinks, {
            // Kein Emoji-Marker: Pfeil per CSS, Hinweis für Screenreader als Text
            content: {
                type: "element",
                tagName: "span",
                properties: { className: ["visually-hidden"] },
                children: [{ type: "text", value: " (externer Link, neuer Tab)" }]
            },
            properties: { className: ["ext-link"] },
            target: "_blank",
            rel: ["noopener", "noreferrer"]
        }], [rehypeAutolinkHeadings, {
            behavior: "append",
            properties: { ariaHidden: "true", tabIndex: -1, className: ["icon-link"] },
        }]]
    }
});
