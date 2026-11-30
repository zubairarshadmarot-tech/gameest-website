import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://gameest.net',output:'static',trailingSlash:'always',integrations:[sitemap()]});
