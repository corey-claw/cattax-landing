# Cattax landing page

Standalone static marketing site for `cattax.ai`, intentionally separate from the authenticated React/Vite product app under `web/`.

## Source design

Implemented from the Claude Design handoff fetched on 2026-05-18:

- `docs/design/cattax-landing-handoff-20260518T180210Z/extracted/cattax-landing-page/README.md`
- Primary design file: `project/Cattax Prototype.html`
- Relevant imported prototype files:
  - `landing/tokens.jsx`
  - `landing/data.jsx`
  - `landing/product-ui.jsx`
  - `landing/ky-map.jsx`
  - `prototype/data.jsx`
  - `prototype/forms.jsx`
  - `prototype/interactive-landing.jsx`
  - `prototype/app.jsx`

The shipped implementation ports the final Variant C “Forms” landing page into production static HTML/CSS/JS rather than copying the Babel-in-browser prototype structure.

## Local preview

From the repository root:

```bash
python3 -m http.server 4174 --directory landing
# open http://127.0.0.1:4174/
```

## Smoke test

```bash
NODE_PATH="$PWD/web/node_modules" node landing/tests/smoke.mjs
```

## Deployment shape

The `landing/` directory is static and can be served directly by Caddy, Nginx, Apache, S3/R2 Pages, or any static file host. For a simple server deployment, copy this directory to a web root and serve `index.html` with `try_files` fallback to `/index.html`.

The waitlist form currently validates client-side and records the submitted email in browser `localStorage` for prototype-safe behavior. Connect a real waitlist endpoint before relying on public lead capture.
