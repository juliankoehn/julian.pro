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
import codeTheme from "./src/styles/code-theme.json" with { type: "json" };

// https://astro.build/config
export default defineConfig({
    // Alte Agentur-Detailseiten und umbenannte Projekte
    redirects: {
        '/cases/velcure-nemt-software': '/cases/velcure-arbeitsschutz',
        '/leistungen/cloud-computing': '/leistungen',
        '/leistungen/content-marketing': '/leistungen',
        '/leistungen/cybersicherheit': '/leistungen',
        '/leistungen/datenanalyse-visualisierung': '/leistungen',
        '/leistungen/datenbankentwicklung': '/leistungen',
        '/leistungen/ecommerce-entwicklung': '/leistungen',
        '/leistungen/iot-entwicklung': '/leistungen',
        '/leistungen/mobile-app-entwicklung': '/leistungen',
        '/leistungen/saas-entwicklung': '/leistungen',
        '/leistungen/seo': '/leistungen',
        '/leistungen/softwareentwicklung': '/leistungen',
        '/leistungen/webentwicklung': '/leistungen',
        '/tooling/aws': '/tooling#aws',
        '/tooling/azure': '/tooling#azure',
        '/tooling/cloudflare': '/tooling#cloudflare',
        '/tooling/contao': '/tooling#contao',
        '/tooling/contentful': '/tooling#contentful',
        '/tooling/golang': '/tooling#golang',
        '/tooling/google-cloud': '/tooling#google-cloud',
        '/tooling/google-drive': '/tooling#google-drive',
        '/tooling/hetzner': '/tooling#hetzner',
        '/tooling/jira': '/tooling#jira',
        '/tooling/kubernetes': '/tooling#kubernetes',
        '/tooling/laravel': '/tooling#laravel',
        '/tooling/magento': '/tooling#magento',
        '/tooling/microsoft-teams': '/tooling#microsoft-teams',
        '/tooling/mysql': '/tooling#mysql',
        '/tooling/netlify': '/tooling#netlify',
        '/tooling/nextjs': '/tooling#nextjs',
        '/tooling/ovh': '/tooling#ovh',
        '/tooling/postgresql': '/tooling#postgresql',
        '/tooling/react': '/tooling#react',
        '/tooling/shopify': '/tooling#shopify',
        '/tooling/shopware': '/tooling#shopware',
        '/tooling/slack': '/tooling#slack',
        '/tooling/statamic': '/tooling#statamic',
        '/tooling/strapi': '/tooling#strapi',
        '/tooling/terraform': '/tooling#terraform',
        '/tooling/typescript': '/tooling#typescript',
        '/tooling/ubuntu-core': '/tooling#ubuntu-core',
        '/tooling/zoom': '/tooling#zoom',
    },
    integrations: [react(), sitemap(), mdx(), icon()],
    vite: {
        plugins: [tailwindcss()],
    },
    site: "https://julian.pro",
    markdown: {
        shikiConfig: {
            // Eigenes Theme: jede Farbe mindestens 7:1 auf Weiß (WCAG AAA)
            theme: codeTheme,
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
