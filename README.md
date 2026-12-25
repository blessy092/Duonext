# DuoNext

Women's dresses and jewellery store. *Where Style Finds You.*

## Run it

```powershell
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build and server |
| `npm test` | Unit tests (cart, money, search) |
| `npm run typecheck` / `npm run lint` | Static checks |
| `npm run brand` | Rebuild web logo and icons from `public/brand/logo-original.jpeg` |

Settings are optional in Phase 1. To change them, copy `.env.example` to `.env.local`.

## Installed versions (Phase 1)

| Package | Version |
|---|---|
| Node.js / npm | 26.15.1 / 11.21.3 |
| next | 16.5.3 |
| react / react-dom | 19.3.1 |
| typescript | 5.9.3 |
| tailwindcss | 4.3.3 |
| framer-motion | 15.0.3 |
| lucide-react | 1.96.0 |
| zod | 4.6.7 |
| vitest | 5.1.2 |
| sharp | 0.35.6 |

`package-lock.json` pins the exact tree.

## Layout

```
src/app/            routes, root layout, icons
src/components/     ui/ layout/ home/ product/ motion/
src/context/        cart, wishlist and open-panel state
src/services/       product access (Supabase replaces the samples in Phase 3)
src/data/samples/   SAMPLE products and testimonials, not real
src/lib/            site details, SEO helper, money, cart and search logic
src/validation/     Zod schemas
design/             poster kept for reference
```

## Accounts

Login uses Supabase Auth. Set the three Supabase values in `.env.local`, then create the first admin:

```powershell
npm run create-user -- admin you@example.com
npm run create-user -- user customer@example.com
```

| Role | Can do |
|---|---|
| User | Register, log in, edit name and phone, change password, see their bag and wishlist |
| Admin | All of the above, list accounts, add accounts, change roles, block and unblock |

Public sign-up sends a confirmation email. Supabase's built-in email service is limited
to testing, so set up custom SMTP before launch.

## Payments

Razorpay checkout at `/checkout` (login required). Set `NEXT_PUBLIC_RAZORPAY_KEY_ID` and
`RAZORPAY_KEY_SECRET`. The server prices the bag and verifies the payment signature.
Orders are kept in Razorpay: customers see their paid orders under My account and admins
see all of them, from the latest 100 Razorpay orders. There is no webhook, stock
reduction, shipping charge or order email yet. Live keys are refused while sample
products are shown.

## Products

Admins add, edit and delete products from the dashboard. Each product and its photo are
stored in the public Supabase Storage bucket `catalogue`, created on the first save.
They appear in the shop next to the samples. Stock is not reduced by orders.

## Sample content

Products, prices, illustrations and testimonials are samples for development.
While they are shown, every page is marked `noindex`. Setting
`NEXT_PUBLIC_SHOW_SAMPLES=false` hides them and allows indexing (rebuild after changing it).

## Status

Done: **Phase 1** (design system, homepage, collection pages, About, Contact;
bag, wishlist and search saved in the browser).

Partly done: **Phase 2** (accounts and roles; no database tables yet, no password reset).

Checkout with Razorpay (phases 5 and 6) works in test mode, without stock, shipping or webhook.

Not yet: product management (3), product pages and filters (4),
customer dashboard (7), admin (8), SEO and performance (9),
security, deployment and launch checklist (10). The site is not ready to take orders.
