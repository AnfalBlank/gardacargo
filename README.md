# Garda Cargo

Cargo Udara Cepat, Aman & Terpercaya — landing page & lead generation platform untuk jasa cargo logistik udara di seluruh Indonesia.

## Struktur repo

```
gardacargo/
├─ prd.md          # Product requirements document
├─ DESIGN (4).md   # Design system reference
└─ web/            # Next.js 16 app (App Router)
   ├─ src/
   │  ├─ app/             # Routes (home, services, coverage, tracking, insight, about, contact, quote)
   │  ├─ components/      # UI, sections, site-wide (Nav, Footer, Logo)
   │  ├─ data/            # Static content: services, coverage, articles
   │  └─ lib/             # Utilities
   └─ public/
      └─ logo.png         # Brand mark (used as favicon & header)
```

## Stack

- Next.js 16 + App Router (Turbopack)
- TypeScript
- TailwindCSS v4
- Framer Motion
- Sofia Sans (open-source pengganti MarkForMC)
- Lucide icons

## Quick start

```bash
cd web
npm install
npm run dev
```

Buka http://localhost:3000

## Halaman

- `/` — Homepage (summary semua section)
- `/services` + `/services/[slug]` — 8 layanan dengan detail per slug
- `/coverage` + `/coverage/[slug]` — 16 kota dengan peta interaktif
- `/tracking` — Live tracking dengan timeline
- `/insight` + `/insight/[slug]` — Blog & studi kasus
- `/about` — Vision, mission, team, legalitas
- `/contact` — Form, alamat, kantor
- `/quote` — Form quotation

Total 41 static routes ter-generate saat build.

## Build & deploy

```bash
cd web
npm run build   # production build
npm run start   # serve hasil build
npm run lint    # eslint
```
