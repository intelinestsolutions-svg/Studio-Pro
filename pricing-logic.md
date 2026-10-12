# Pricing logic — Studio Pro (prostudio.my)

How Studio Pro's prices are set, and why they sit where they do next to local
competitors. Every number is either from the blueprint docs (`prostudio-blueprint/`)
or a working assumption flagged **[verify]**. Nothing here names a competitor — the
public site shows the same comparison generically.

---

## 1. The local price landscape

Bands below are the Sabah / Kota Kinabalu and wider-Malaysia market as recorded in
`04-go-to-market.md` and `01-positioning-and-model.md`.

| Option | Typical price | What the buyer gets | The gap we exploit |
|---|---|---|---|
| Cheapest freelancer / marketplace | **RM500 – 1,500** | A templated site, often delivered then abandoned | No support after launch; no SEO; no one to call |
| DIY platform (Wix / WordPress + shared host) | **RM0 – 600 / yr** + their own time | A template they must build and maintain themselves | Looks templated; they carry updates, security and fixes |
| **Studio Pro** | **RM1,600 – 7,500 + Care Plan from RM99/mo** | Custom, hand-coded, fast, SEO-ready, local support | — |
| Kota Kinabalu agency | **RM5,000 – 15,000** | Account-managed, often outsourced | Slow, expensive, layers between client and builder |
| Overseas / KL agency | **RM10,000+** | Premium process | Timezone friction, no local trust, no same-city handover |

**Read:** the high-value gap is between the **RM1,500 freelancer** and the
**RM5,000 agency**. That is where Studio Pro prices.

---

## 2. The pricing logic (three rules)

### Rule 1 — Price between the freelancer and the agency
- Floor to beat: freelancer **RM1,500** (but we add support, SEO and accountability).
- Ceiling to undercut: agency **RM5,000+** (but we deliver fixed-price, faster, direct).

Our tiers are deliberately placed as multiples of the freelancer, and a fraction of
the agency:

| Tier | Price | vs freelancer floor | vs agency floor |
|---|---|---|---|
| Starter | RM1,600 | ~1.07× | ~0.32× |
| Business ⭐ | RM3,800 | ~2.5× | ~0.76× |
| Pro / Commerce | from RM7,500 | ~5× | ~1.5× (for e-commerce scope) |

Message: *"More reliable than a freelancer, more personal than DIY, far cheaper than a KK agency."*

### Rule 2 — Anchor on the middle tier
Business (RM3,800) is shown as **"Most popular"** in the centre. Starter is the entry
(tripwire), Pro is the ceiling (anchors value). This is a classic anchoring setup: the
middle tier is what most buyers choose, and it lifts average order value versus selling
only the RM1,600 offer.

### Rule 3 — Never sell a website alone; attach the Care Plan
The one-time build has **no recurring revenue**, so every month starts at RM0. The
Care Plan is where margin and stability live, priced against what the client would
otherwise pay a host at renewal:

| | Essential | Growth ⭐ | Pro |
|---|---|---|---|
| Price | RM99/mo | RM249/mo | RM499/mo |
| Wholesale hosting cost | ~RM10 | ~RM10 | ~RM10 |
| Imputed support/edits | ~0.5 h @ RM60 = RM30 | ~1.5 h = RM90 | ~3 h = RM180 |
| Indicative gross margin | **~60%** | **~60%** | **~62%** |

Compare with the client's alternative: **doing nothing** means the promo hosting
renews at a much higher rate (typically **3–6×** the promo) with no support at all.
The Care Plan is sold as *management and peace of mind*, not server space **[verify
renewal multiples against current host quotes]**.

---

## 3. A price-floor formula (so nothing is quoted below cost)

```
floor_price = (delivery_hours × RM60)          # imputed build time
            + (hosting_cost × 12)              # ~RM10/mo wholesale
            + domain_cost                      # ~RM60/yr
            + third_party                      # licences, fonts, plugins
margin%     = (price − floor_price) / price
```

Apply it before quoting, and require a minimum margin per tier (working target: **≥ 40%
on builds once founder-time is imputed**, since the recurring Care Plan carries the rest).

**Worked example — Starter (RM1,600):**

| Line | Amount |
|---|---|
| Build time ≈ 18 h × RM60 | RM1,080 |
| Hosting, year 1 (RM10 × 12) | RM120 |
| Domain, year 1 | RM60 |
| **Floor (cost)** | **RM1,260** |
| **Price** | **RM1,600** |
| **Indicative margin** | **~21%** *[thin — see note]* |

*Note:* Starter's one-time margin is deliberately thin — it is the **acquisition
product**. The profit is the attached Care Plan (RM99/mo ≈ RM1,188/yr at ~60% margin).
If a Starter client refuses a Care Plan, treat the build as a paid lead and price it
at the top of its band.

---

## 4. Discounts, add-ons and reviews

- **Annual Care Plan = two months free** (~17% off) — good for cash flow and churn.
- **Annual Care Plan = two months free** (~17% off) — good for cash flow and churn.
- **Referral credit:** RM200 (or 10%) off a new build — cheaper than paid acquisition.
- **Add-ons are priced as multiples of value, not hours:**
  logo/brand kit RM800–2,500 · extra page RM250 · copywriting RM150/page ·
  rush +30% · migration RM300.
- **Annual review:** raise list prices ~10% for new clients each year; grandfather
  existing clients for one year.

---

## 5. Guardrails (protect the margin)

1. **No hourly work.** Fixed scope, fixed price; change orders quoted upfront.
2. **"Fair use" edits are capped** (Growth ≤ 3 h/mo, Pro ≤ 6 h/mo) and stated in the agreement.
3. **Pass-throughs are never included:** ad spend, premium domains, third-party licences.
4. **Never discount the Care Plan** to win a build — discount the build instead.
5. **Hosting is never sold alone** — it is always part of a managed plan.

---

## 6. What to verify before publishing

- [ ] **[verify]** Current promos and renewal rates of the top 3 shared hosts (to confirm the 3–6× renewal claim).
- [ ] **[verify]** 3–5 real KK/Sabah quotes at each band (freelancer, boutique, agency) to confirm the RM1,500 / RM5,000 edges.
- [ ] **[verify]** Founder's true build hours per tier, to firm up the floor formula.
- [ ] Re-check the FX and hosting wholesale assumption (currently RM10/client/mo, US$1 ≈ RM4.08, Oct 2026).
