# Bristol Mobile Car Repair

A conversion-focused marketing site for Bristol Mobile Car Repair — mobile mechanic services across Bristol and surrounding areas.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

## Getting Started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Production URL (default: `https://carrepairbristol.co.uk`) |

## Contact & CTAs

All WhatsApp links point to **07802 415533** (`https://wa.me/447802415533`). Call links use the landline **0117 235 1625**.

Booking and contact forms open WhatsApp with a prefilled message — no backend required.

## Deployment

1. Deploy to [Vercel](https://vercel.com) (recommended) or your preferred host
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain
3. Point **carrepairbristol.co.uk** DNS to your deployment
4. Test on mobile: sticky WhatsApp bar, floating button, tel: links, and form submissions
5. Submit sitemap at `/sitemap.xml` in Google Search Console

## Pages

- `/` — Home (hero, services, why choose us, service area, contact CTAs)
- `/book` — Booking request form + general contact form (both via WhatsApp)
