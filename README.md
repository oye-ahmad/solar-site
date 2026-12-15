# The Skyhawk Vision website

Website for The Skyhawk Vision, an IT and solar solutions provider in Jhang Bahtar (solar, CCTV, electric fencing, networking and PABX). Built with Next.js, Tailwind CSS, React Three Fiber and Motion.

## Edit the business details

Everything the client will want to change lives in two files:

- `src/lib/site.ts` — name, phone, WhatsApp number, email, address, service areas, stats and the solar calculator's prices.
- `src/lib/data.ts` — projects, testimonials, FAQs, brands and the photos used across the site.

Photos are Unsplash placeholders referenced by ID. Replace them with the client's own project photos (put files in `public/` and point to them).

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Pushes to `main` deploy automatically on Vercel.
