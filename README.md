# Stamina website

Next.js App Router site for `/`, `/features`, `/coaches`, `/pricing`, `/faq`, `/about`, `/support`, `/blog`, and four blog articles.

The homepage follows the supplied screen recording. Original Stamina images, icons, store badges, QR art, and fonts are stored locally in `public/stamina-assets/`.

Blog copy lives in `src/lib/blog.ts`; its four local article photos live in `public/blog/`.

The About page is based on the [official Stamina press kit](https://stamina-presskit.vercel.app/#facts). The Support page links to Stamina's existing Zwift setup guide.

## Run

```bash
npm install
npm run dev
```

`npm run build` checks TypeScript and writes a static site to `out/`, including `sitemap.xml` and `robots.txt`. Deploy `out/` to static hosting configured to serve route paths such as `/features` from the matching `.html` file.

Canonical URLs and the sitemap target `https://www.joinstamina.com`. Publish this build at that domain before submitting the sitemap for indexing.
