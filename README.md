# Studio Pro — prostudio.my

A clean, professional (light-theme) marketing website for **Studio Pro**, the web
studio in Kota Kinabalu, Sabah — including a working **"Subscribe to our newsletter"**
section, real client screenshots, a reused AI chat box and a bilingual **EN | MS** toggle.

---

## Run it

No dependencies. Node 18+ only.

```sh
cd prostudio.my
node server.mjs          # → http://localhost:8080
PORT=3000 node server.mjs
```

Then open <http://localhost:8080>.

The site is plain HTML/CSS/JS, so you can also just open `index.html` directly in a
browser — everything renders, but the newsletter and contact forms need the server
(they POST to `/api/...`).

---

## What's inside

| File | Purpose |
|---|---|
| `index.html` | The one-page site: hero, why-us, website builds, Care Plans, pricing-in-context, work, process, testimonials, **newsletter**, contact |
| `styles.css` | The whole design system (light, editorial-professional) |
| `script.js` | Mobile nav, header-on-scroll, reveal animations, Work lightbox, chat widget, form validation + submit |
| `i18n.js` | Bilingual EN \| MS switcher — English lives in the HTML, Malay in this file |
| `server.mjs` | Zero-dependency static server + `/api/subscribe` and `/api/contact` |
| `knowledge.json` | Reusable studio/offer/FAQ knowledge base for the AI assistant |
| `pricing-logic.md` | How the prices were derived vs. local competitors |
| `privacy.html` | PDPA-aligned privacy policy |
| `404.html` | Friendly not-found page |
| `robots.txt`, `sitemap.xml` | SEO basics |
| `assets/studio-pro-logo.png` | Logo |
| `assets/work/*.png` | Real 1440×1080 screenshots of live client sites |
| `data/` | Created on first submit — `subscribers.csv`, `enquiries.csv` |

---

## The newsletter section

Located at `#newsletter` (linked from the header and footer). It collects an optional
name, a required email, and PDPA consent, validates on the client, then POSTs JSON to
`/api/subscribe`.

- Valid email + consent required.
- Duplicate emails are detected and return a friendly "already on the list".
- New sign-ups are appended to `data/subscribers.csv` (`timestamp,name,email,source`).
- The contact form writes to `data/enquiries.csv`.

### Connecting a real mailing list

`server.mjs` → `handleSubscribe()` is the single place to forward a new subscriber to
your provider (Mailchimp, Brevo, MailerLite, your own SMTP, …). Replace the CSV append
with an API call; the front-end needs no changes.

---

## Bilingual — EN | MS

English is the default. The toggle sits in the header (always visible, even on mobile).

- Every translatable element carries a `data-i18n="key"` attribute; placeholders use
  `data-i18n-ph="key"`.
- `i18n.js` captures the English already in the HTML on load, then swaps in the Malay
  dictionary when you choose **MS**. Add a new key to both the HTML and the `MS` map.
- The choice is remembered in `localStorage` (`sp.lang`), and `<html lang>`, the page
  title and the meta description are updated too.
- Form feedback is translated as well — `script.js` reads messages through
  `window.spT(key, english)`.

`privacy.html` is currently English-only; add the same toggle there if you want it
translated too.

---

## The chat box + AI

The floating **"Ask our AI"** widget is reused from the live site: it lazily loads
`https://ai.prostudio.my/?embed=1` in an iframe only when opened, so it costs nothing
until used. The panel markup is `#aiw` / `#aiwPanel` / `#aiwFrame` in `index.html`.

`knowledge.json` is the studio's reusable knowledge base (services, prices, process,
FAQs, contact details) for feeding the assistant. It is kept in sync with the site copy —
including the "domain and hosting free for the first year" rule.

---

## Pricing

Prices are published, fixed once agreed, and derived from a comparison against local
competitors (freelancers, DIY templates and KK agencies). The reasoning, price-floor
formula and guardrails live in **`pricing-logic.md`**; the customer-facing summary is the
**"Where our pricing sits"** section (`#pricing`) on the page. The comparison stays
generic — no competitor is named.

---

## Design notes (locked in)

- **Light and professional** throughout — no dark sections. Warm off-white, deep navy
  ink, a single gold accent used for calls to action.
- **Typography:** `Fraunces` for display headings, `Inter` for body/UI.
- **Tokens** live at the top of `styles.css` under `:root` — change the accent, radius
  or spacing once and the whole site follows.
- Accessible: skip link, focus rings, ARIA on the nav toggle and live form messages,
  `prefers-reduced-motion` respected, mobile nav and single-column layouts down to
  small phones.
- SEO: descriptive titles/meta, semantic headings, Open Graph tags, sitemap, robots.

---

## Before going live

1. Point `prostudio.my` DNS at the host and serve the folder (with `server.mjs`, or as
   static files plus an endpoint for the forms).
2. Replace the three testimonial attributions with approved client quotes when ready.
3. Confirm the phone number, email and prices still match the current offer sheet, and
   refresh `assets/work/*.png` if a client site changes.
4. Add `knowledge.json` to whatever serves the `ai.prostudio.my` assistant so the widget
   answers from the current facts.
5. If you translate `privacy.html`, add the EN | MS toggle and the matching keys there too.
