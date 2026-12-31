# Linkway Service — Certified Rebar & Structural Steel Supplier

Bilingual (English / 繁體中文) website for **Linkway Service** (`linkwayservice.com.hk`), a Hong Kong certified supplier of reinforcing steel bars and structural steel materials.

## Features
- **Hong Kong Statutory Compliance**: Tailored to CS2:2012 (2026 Amd) Grade 500B/500C, BS 4449, BS EN 10025 (`S275JR`, `S355J0`, `S355J2+N`), EN 10204 3.1 mill certificates, CARES/HKQAA, and HOKLAS verification.
- **Filterable Material Catalogue**: Rebars, coils, cut & bent schedules / couplers, universal beams/columns, H-piles, heavy plates, and sheet piles.
- **Sample Certificate Inspector**: Interactive preview of Mill Test & CS2 QA Stockist compliance declarations.
- **Tonnage Estimator**: Computes linear mass, piece weight, total MT, and estimated bundle counts with one-click RFQ addition.
- **RFQ & Technical Submittal Desk**: Live editable schedule with CSV export, clipboard summary, and `mailto:` dispatch.

## Deploy to Vercel
1. Import this repository in the [Vercel Dashboard](https://vercel.com/new).
2. Keep **Framework Preset** as **Other** (no build command required; output directory is `.`).
3. Click **Deploy**.
4. Go to **Project Settings → Domains** and add:
   - `linkwayservice.com.hk`
   - `www.linkwayservice.com.hk`

## Configure Cloudflare DNS
In Cloudflare DNS for `linkwayservice.com.hk`:
| Type | Name | Target | Proxy Status |
| --- | --- | --- | --- |
| `A` | `@` | `76.76.21.21` | DNS only (grey cloud) during SSL verification |
| `CNAME` | `www` | `cname.vercel-dns.com` | DNS only (grey cloud) during SSL verification |

Once Vercel verifies the domains and issues SSL certificates, you may keep DNS only or switch to Full (strict) SSL if enabling Cloudflare proxy.
