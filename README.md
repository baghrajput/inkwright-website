# Inkwright Technologies website

Marketing website for inkwrighttech.com, built with [Astro](https://astro.build) as a static site.
It is kept separate from the product code and never handles cheque images or customer data.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Before launch

Edit `src/site.config.mjs`:

- `email`, `linkedin`, `founderName`
- `formEndpoint`: create a free form at formspree.io (or Tally) and paste its endpoint.

Then search the code for `[` to find the remaining placeholders (server requirements, directory integration, privacy review).
Replace the illustrative review mock (`src/components/ReviewMock.astro`) with a real screenshot taken on specimen cheques once available.

## Deploy free on Cloudflare Pages

1. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git, pick this repo.
2. Framework preset: Astro. Build command `npm run build`. Output directory `dist`.
3. Custom domains: add `inkwrighttech.com` and `www.inkwrighttech.com`.
4. Optional: turn on Cloudflare Web Analytics (free, cookie-less).

## Structure

- `src/pages/`: one file per page (11 launch pages, privacy, 404)
- `src/components/`: header, footer, hero, CTA band, workflow, architecture, review mock
- `src/styles/global.css`: brand tokens and layout
- `src/site.config.mjs`: contact details, form endpoint, navigation
