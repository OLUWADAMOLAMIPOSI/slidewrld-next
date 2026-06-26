# SlideWrld — Next.js + Supabase

This is the Next.js 14 (App Router) + Tailwind rebuild of SlideWrld, backed by
a fresh Supabase project with a proper relational schema. It is a separate
project from your original HTML/CSS/script.js site — nothing about the old
site or its data has been touched.

## What's inside

- Storefront: home page, shop page with category filtering, product modal, cart sidebar
- Checkout: shipping form, bank transfer details pulled from settings, order placement
- Admin panel at `/admin`: password login, dashboard, orders (confirm/ship/delete),
  products (add/edit/delete), newsletter subscribers, bank detail settings
- API routes under `/app/api`: products, orders, subscribers, settings — all backed
  by Supabase using the secret key server-side only
- Visual identity carried over exactly: tread pattern texture, near-black ground,
  heat-white accents, Anton / Space Grotesk / JetBrains Mono type stack

## One-time setup

### 1. Install dependencies

```
npm install
```

### 2. Set environment variables

Copy `.env.local.example` to `.env.local`:

```
cp .env.local.example .env.local
```

Then open `.env.local` and fill in the secret key. You'll find it in your
Supabase project at:

Project Settings → API Keys → Secret keys → reveal and copy the `sb_secret_...` value

```
SUPABASE_URL=https://wfgbmfrreipocfbbkzjt.supabase.co
SUPABASE_SECRET_KEY=sb_secret_xxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_SUPABASE_URL=https://wfgbmfrreipocfbbkzjt.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_pbJZVRSAgVCYX6HxwAGFPQ_9bBNld5U
```

The `SUPABASE_SECRET_KEY` must stay server-side only — never commit `.env.local`
to git (it's already in `.gitignore`).

### 3. Run locally

```
npm run dev
```

Visit `http://localhost:3000` for the storefront and `http://localhost:3000/admin`
for the admin panel.

**Admin password:** `PeaceA29` (set in `app/admin/page.js` — change this before
going live, since it's currently visible in the source code).

## Deploying to Vercel

1. Push this project to a new GitHub repository (separate from your old
   `slidewrld` repo, or a new branch — your call)
2. Import the repo into Vercel
3. In Vercel → Settings → Environment Variables, add the same four variables
   from `.env.local`, scoped to Production (and Preview if you want)
4. Deploy

Vercel will detect this as a Next.js project automatically and run
`npm run build` for you — no extra configuration needed.

## Database schema

Four tables in the `slidewrld-next` Supabase project:

- `products` — id, name, cat, price, old_price, description, img, badge, created_at
- `orders` — id (text, e.g. "SW1234567890"), name, email, phone, address, items (jsonb), total, has_proof, status, created_at
- `subscribers` — id, email (unique), created_at
- `settings` — single row (id = 1) holding bank_name, acc_name, acc_num, admin_email

There is also a Storage bucket, `product-images`, public-read, used for
product photos uploaded through the admin Products tab. Uploads go through
`/api/upload`, which writes to the bucket using the secret key — the bucket
itself has no public write policy.

Row Level Security is on for every table. Public read access is allowed only
on `products` and `settings` (the storefront needs both). All writes — adding
products, placing orders, updating order status, subscribing, saving settings,
uploading images — go through the Next.js API routes using the secret key,
which bypasses RLS. This means the publishable key alone can never modify
your data, even if someone finds it in the browser's network tab (which is
normal and expected for a publishable key).

## Known limitations / things to revisit

- Admin password is hardcoded in the page source — fine for now, but move it
  to an environment variable or real auth before this handles real customers
  at scale
- Email notifications (the EmailJS integration from the old site) were not
  ported over — orders save correctly, but no emails go out yet
- The WhatsApp chat bubble in the footer links to a placeholder number —
  update the `href` in `components/Footer.js` with your real WhatsApp number
- Social links (TikTok, Instagram) in the footer are placeholders — update
  the `href` attributes once you have real profile URLs
