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
| `knowledge.json` | Reusable studio/offer/FAQ knowledge base for the AI assistant *(internal)* |
| `docs/erd.html` | Interactive entity-relationship diagram of the whole site — open it in a browser |
| `docs/erd.mmd` | The same ERD as Mermaid source (for editors/GitHub rendering) |
| `crm/agent.js`, `crm/agent-knowledge.js` | Standalone browser sales agent for `crm.prostudio.my` *(not used by this site)* |
| `privacy.html` | PDPA-aligned privacy policy |
| `404.html` | Friendly not-found page |
| `robots.txt`, `sitemap.xml` | SEO basics |
| `site.webmanifest` | Web app manifest (theme colour, installable icon) |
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

`privacy.html` uses the same bilingual toggle (via `data-i18n-title` / `data-i18n-desc`
overrides in `i18n.js`), so it stays in sync with the EN | MS choice.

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
competitors (freelancers, DIY templates and KK agencies). The customer-facing summary is the
**"Where our pricing sits"** section (`#pricing`) on the page; the comparison stays
generic — no competitor is named. The detailed derivation lives in the owner's private
pricing notes (kept outside this repo).

Billing rule: website builds require a **50% upfront deposit** to start, with the balance due on launch. Care Plans are billed monthly, or annually with 2 months free.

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

1. Point `prostudio.my` DNS at the host, then serve **only the website files**
   (`index.html`, `privacy.html`, `404.html`, `styles.css`, `script.js`, `i18n.js`,
   `site.webmanifest`, `robots.txt`, `sitemap.xml`, `assets/`, plus `server.mjs` if you keep the API).
   The internal files below must **not** be uploaded to the public web root.
2. Replace the three testimonial attributions with approved client quotes when ready.
3. Confirm the phone number, email and prices still match the current offer sheet, and
   refresh `assets/work/*.png` if a client site changes.
4. Copy `knowledge.json` to whatever serves the `ai.prostudio.my` assistant so the widget
   answers from the current facts (it is not needed by `prostudio.my` itself).

### Internal files — NOT part of the website

These live in the repo for your own use. `server.mjs` and `.htaccess` block them from HTTP,
`robots.txt` disallows them, and `.deployignore` / `.vercelignore` exclude them from deploys —
but the safest thing is to **not upload them** to the public web root:

- `knowledge.json` — knowledge base for the AI assistant (served by `ai.prostudio.my`)
- `README.md` — this file
- `docs/` — internal notes, plus `erd.html` / `erd.mmd` (the site map diagram)
- `crm/` — standalone sales agent for `crm.prostudio.my` (its own deploy)
- `server.mjs` — server code (only upload if you run the Node API on the host)
- `package.json` — Node metadata for the server
- `data/` — newsletter and enquiry CSVs (contains personal data)

> `.htaccess` **is** part of the website — keep it (it powers the 404 page, gzip, caching
> and security headers).

**Deploying:** upload only the website files to the account that owns
`prostudio.my`:

```sh
rsync -av --exclude-from=.deployignore ./ <USER>@<HOST>:~/public_html/
```

**The host and username are not recorded in this repo — you must supply them.**
Take them from the hosting control panel for the `prostudio.my` account
(hPanel → Files → FTP Accounts, or its SSH/FTP details).

> Do **not** reuse the `HOSTINGER_*` credentials from the `Slot-Booking` repo.
> Those belong to the `apps.sabahbuskers.my` account, which is a different
> server from `prostudio.my`. Uploading with them targets the wrong site.

### How the site actually deploys

**Every push to `main` goes live automatically.** hPanel's Git integration is
connected to this repository and pulls it into the public web root — no
workflow, no secrets to manage, nothing to remember. A push is usually on the
live site within a minute.

Verify it like this:

```sh
git push origin main
curl -sI https://prostudio.my/ | grep -i last-modified
```

The timestamp should be seconds old. If it is not, the Git integration has
stopped — check hPanel → Advanced → Git.

Because the whole repository is deployed, **`.htaccess` is the public
boundary**. It is what keeps the internal files out of reach:

| Path | Response | Rule |
|---|---|---|
| `server.mjs`, `knowledge.json`, `package.json`, `README.md` | `403` | `FilesMatch` — deny by extension |
| `docs/`, `data/`, `crm/`, `scripts/`, `deploy-package/` | `404` | `RedirectMatch` |
| `.git*`, `.env` | `404` | `RedirectMatch` |

That last group was a real hole: `crm/agent.js` and `crm/agent-knowledge.js`
were being served to anyone who asked for them until the `crm/` redirect was
added. If you add a new top-level folder of internal files, add a
`RedirectMatch` rule for it in the same commit.

### The manual fallback workflow

`.github/workflows/deploy.yml` is a **manual** workflow (Run workflow, not
on-push) for the times the Git integration is not enough — the server's
checkout is broken, or the site has to be republished to a different host. It
builds an explicit package of the published files only and uploads it over
FTPS. It deliberately has **no push trigger**: two mechanisms writing to the
same directory at the same time is a race, and the Git integration already
covers the automatic case.

It needs four repository secrets (repo → Settings → Secrets and variables →
Actions):

| Secret | Value |
| --- | --- |
| `PROSTUDIO_FTP_HOST` | FTP server for the prostudio.my account |
| `PROSTUDIO_FTP_PORT` | `21` |
| `PROSTUDIO_FTP_USERNAME` | FTP account for prostudio.my (must contain `prostudio.my`) |
| `PROSTUDIO_FTP_PASSWORD` | the FTP password (masked) |

The workflow checks the username against `prostudio.my` before uploading, so a
wrong credential fails loudly rather than publishing to the wrong site.

### Pushing the workflow file

GitHub refuses to let a personal access token create or change a file under
`.github/workflows/` unless the token carries the **`workflow`** scope. A token
with only `repo` is rejected with:

```
! [remote rejected] main -> main (refusing to allow a Personal Access Token to
create or update workflow `.github/workflows/deploy.yml` without `workflow` scope)
```

This repository therefore pushes over **SSH**, which has no scope restrictions
at all — a registered SSH key may create and change workflow files.

The key is generated once per machine and pinned to this repository only:

```sh
# 1. one deploy key for this machine
ssh-keygen -t ed25519 -C "marwan@prostudio.my" -f ~/.ssh/github_studio_pro

# 2. register the public half on GitHub
#    repo → Settings → Deploy keys → Add deploy key (tick "Allow write access")
pbcopy < ~/.ssh/github_studio_pro.pub
```

Then point the repository at it. `core.sshCommand` is set **locally** (not
globally) so every other repository on the machine keeps its own SSH config:

```sh
git remote set-url origin git@github.com:intelinestsolutions-svg/Studio-Pro.git
git config --local core.sshCommand \
  "ssh -i $HOME/.ssh/github_studio_pro -o IdentitiesOnly=yes"
```

Check it before pushing:

```sh
ssh -T git@github.com            # → "Hi marwan! You've successfully authenticated"
git push origin main
```

If the deploy key is ever rotated, replace the file at
`~/.ssh/github_studio_pro`, remove the old key under *Settings → Deploy keys*,
and add the new `.pub` contents. Nothing in the repository has to change — the
path lives in the local git config, not in a tracked file.

Until the key is registered, everything except the workflow file can still be
pushed over SSH — and nothing is lost, because the site deploys from Git
either way.
