# HEWT Foundation website

Static single-page site for [HEWT Foundation](https://hewtfoundation.org) — interest-free loans (Qarz-e-Hasna) in Pakistan.

- `index.html` — the whole site (HTML, CSS and JS inline)
- `assets/img/` — images migrated from the old WordPress site

## Updating the site

Edit `index.html`, then commit and push to `main`. Vercel deploys every push to `main` automatically:
https://hewtfoundation.vercel.app

## Run locally

```bash
python -m http.server 5500
```

Then open http://localhost:5500.

## Still to add

Search `index.html` for `[ADD:` — news posts, team photos, partner logos and a newsletter provider.
