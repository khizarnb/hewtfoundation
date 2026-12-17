# HEWT Foundation Website

Production multi-page website for **Health, Education & Welfare Trust (HEWT) Foundation** — a licensed non-profit company registered under Section 42 of the Companies Act, 2017 with the Securities and Exchange Commission of Pakistan (SECP).

Live URL: https://hewtfoundation.org

## Site Architecture

- `index.html` — Homepage
- `about.html` — About HEWT, Vision, Mission, SECP Registration, and Qarz-e-Hasna
- `team.html` — Leadership & Governance (Board of Directors and Management profiles)
- `programs.html` — Core Programs (EVOLVE, EMPOWER, TRANSFORM) & Interactive Loan Calculator
- `how-we-do.html` — 5-Step Methodology & 100% Cashless Disbursement
- `network.html` — Regional Network (Sindh, KPK, Punjab) & Enterprise Breakdown
- `why-hewt.html` — 8 Differentiators & Comparative Advantages
- `stories.html` — Beneficiary Journeys & 22 Video Testimonials Archive
- `video.html` — Donor Presentation Video (YouTube Embed)
- `partners.html` — 8 Institutional Partner Organizations & Sustainability Pillars
- `get-involved.html` — "What We Want From You?" & Loan Application Guide
- `contact.html` — Head Office & Contact Details
- `assets/`
  - `css/style.css` — Shared responsive stylesheet
  - `js/main.js` — Navigation, calculator, modal lightbox, and form handlers
  - `img/` — Optimized photography, team portraits, partner logos, and zone landmarks

## Deployment

Deployed automatically to **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.

## Run Locally

```bash
python -m http.server 5500
```
Then visit http://localhost:5500 in your browser.
