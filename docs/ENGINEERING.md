# GAMEEST engineering standards

Astro static site, TypeScript, Cloudflare Pages. Production main; development develop. No live DNS changes until approval.

- Unique titles 58–60 characters and descriptions 158–160 characters, including spaces.
- One H1, logical H2–H4 hierarchy, contextual crawlable internal links, canonical URLs, sitemap, relevant JSON-LD.
- Shared header/footer/layout, reusable game cards, black/white/#ff9000, minimum 15px structural spacing.
- Local WebP artwork, dimensions, meaningful alt text; no invented ratings or game features.
- Public browsing without login; admin authentication through GitHub and Cloudflare, secrets only in Actions.
- Restrictive security headers, server-side contact validation and Turnstile before enabling forms.
- Preview noindex, production release gated on build, SEO, accessibility, link and security checks. Preserve mail DNS.
