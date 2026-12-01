# BROOKLYN — online store (client project)

Store for **Brooklyn Shop** (Instagram @brooklyn_shop_if, «Жіночий одяг, сукні, джинси, корсети», 24,6K followers, 2 293 posts; bio «Те, що потрібно саме тобі🤍 · Надсилаємо щодня · Накладний платіж · Обмін та повернення · Пн-сб 10-19, Нд 10-18 · З вами @natalia.paholik · Galytska 47, Ivano-Frankivsk»). A women's clothing showroom in the centre of **Івано-Франківськ**. Almost all content is **Reels** filmed in the white showroom (logo wall «BROOKLYN Shop», marble floor, rails). Highlight «❕»: delivery Нова пошта + Укрпошта; payment — full amount to card or накладений платіж with 200 ₴ prepayment; −10% on the next purchase for tagging them in a story. **No phone number is published** — orders in Instagram Direct. The owner of this repo is a developer (studio Superio) building a demo for the client.

Brief (2026-12-01): premium, expensive, **white**, after **onebyone.ua**, **mobile first**, content from the last 3–4 months of Instagram (test version to show the client).

**Talk to the user in Russian.** Site copy: **Ukrainian only**. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                        # npm run build + restart production preview on :3054
npm run dev -- -p 3055                      # dev
npm run lint && npx tsc --noEmit            # must stay clean
open -a "Google Chrome" http://localhost:3054
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/frames.py <code> …   # research/vids.json → 10 frames per reel research/raw/<code>_f0…f9.jpg (CDN URLs expire → re-scrape)
$PY -I scripts/fetch.py covers      # research/ig.json → reel covers research/raw/<code>_0.jpg
$PY -I scripts/rows.py <name> <codes…>   # contact sheets: cover + 10 frames per row (for picking photos)
$PY -I scripts/build.py             # scripts/catalog.py + research/raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start] …   # short muted loops → public/video/<code>.mp4 (480 px, 9 s)
$PY -I scripts/brand.py             # icon.png, apple-icon.png, opengraph-image.jpg
```
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight. Base code copied from ~/Desktop/slstyle (onebyone layout). In Playwright use `http://127.0.0.1:3054`. Scraping: Playwright MCP in the user's Chrome (logged-in Instagram) — intercept graphql responses while scrolling the profile (posts → `research/ig.json`, video URLs → `research/vids.json`).

GitHub: plvn-code/brooklyn (public, `~/.local/bin/gh`). Vercel: vladgogal account, project **brooklyn-shop** (framework nextjs + SSO off set via the API PATCH /v9/projects). Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes`, then **re-point the alias**: `vercel --global-config ~/.vercel-crm alias set <deployment url> brooklyn-shop-if.vercel.app` → https://brooklyn-shop-if.vercel.app (brooklyn-shop.vercel.app belongs to someone else — a Kyiv brand). CLI deploys only. Env: NEXT_PUBLIC_SITE_URL=https://brooklyn-shop-if.vercel.app; noindex until launch. Commit + push + deploy after each finished task.

## Design
- onebyone.ua layout: black note bar (one rotating line), header (Новинки · Каталог · Образи — logo — Доставка · Шоурум + icons; transparent over the hero, solid after scroll, hides on scroll down), full-screen hero with 3 slides of 9:16 reel frames (one frame on phones, triptych on desktop), swipe + progress dots.
- Logo = live text: «BROOKLYN» Cormorant Garamond 600 caps + italic «Shop» under the end (their wall sign). Everything else Commissioner (onebyone's TT Norms Pro twin), headings uppercase 300 with wide tracking.
- Palette: white / #111 ink / `--soft #f5f4f2` / `--photo #efeeec` placeholder. Product photos are **2:3** (cut from 9:16 frames), editorial frames 9:16.
- Premium rules (memory): home = hero → новинки rail → category tiles → «Образи» editorial + looks rail → Reels «Примірки в шоурумі» (4 muted loops) → statement «Те, що потрібно саме тобі» → showroom (address, hours, map, Direct). No numbering, counters or emoji.
- Mobile: 2-col grid (1-col toggle), sticky chips + filters, bottom-sheet filters, PDP swipe gallery + sticky buy bar.

## Data
- `scripts/catalog.py` — **curated by hand**: slug, cat (outer · jackets · suits · knit · dresses · jeans · bottoms · tops · shirts · corsets), name, price, old, sale, `parts` (a look/set sold by pieces — «Повністю» or each piece), sizes, colours `(name, hex, [photo ids])`, lead, details, source post, date, new (since Nov 1). Photo ids: `<code>_0` = reel cover, `<code>_f<k>` = reel frame. Posts whose every frame carries a price sticker were skipped. Prices/sizes only from captions; no price → «Ціну уточнюйте».
- `scripts/build.py` → `src/data/catalog.json` + `public/images/p/<id>.webp` (≤900×1350) and `ed/<id>.webp` (≤1080×1920). Existing WebPs are reused — raw frames were deleted after the build.
- `src/lib/catalog.ts` (types, CATEGORIES, scope/query/looks/newIn, toCard), `site.ts`, `order.ts` (NP branch / courier / Укрпошта / pickup + payment card / COD), `info.ts`, `store.tsx`.
- Never invent facts.

## Routes
`/` · `/catalog` (?c=new|looks|sale|<cat>, ?size=, ?brand=, ?sort=asc|desc, ?q=) · `/product/[slug]` · `/about` (showroom) · `/info/[how-to-order|delivery|exchange|sizes|contacts]` · `/cart` · `/checkout` → `api/orders` · `/wishlist`.

## Orders
API recomputes prices from the catalogue. With `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` → message to the shop's Telegram. **Without the bot** (current) it returns `direct: true` + the text → thank-you screen «Надіслати в Direct» / «Скопіювати». No online payment.

## Rules
- Never put state-driven classes on a `[data-reveal]` element — Reveal sets `data-in`.
- Playwright: inject `*{transition:none!important;animation:none!important}` + `[data-reveal]{opacity:1}` and scroll before full-page screenshots.
- Check 390 px and 1440 px after visible changes.
