import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://gameest.net',output:'static',trailingSlash:'always',integrations:[sitemap({filter: page => !['/privacy-policy/','/terms-and-conditions/','/platforms/ios/','/platforms/amazon/'].includes(new URL(page).pathname)})]});
