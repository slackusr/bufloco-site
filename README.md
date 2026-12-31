# buflo.co

Static site for buflo.co, deployed as the Cloudflare Worker `bufloco-site` (static assets from `public/`). bufloco.com 301-redirects to buflo.co via a Cloudflare Redirect Rule.

- `public/index.html`: Buf.Lo Co landing page
- `public/shop/`: shop landing page for the TeePublic designs (buflo.co/shirts redirects here)
- `public/90s-altmas/`: The West Ends' 90's Alt-Mas Bash 2026 event page
- `public/90s-scream/`: 90's Scream 3 (Halloween 2026) event page
- `public/family-calendar/`: home, privacy and terms pages required by Google sign-in for a private app. Keep the URLs stable and open without a login.

`src/worker.js` only runs for requests that don't match a file; it redirects mixed-case paths to lowercase (buflo.co/90s-Scream → /90s-scream).

No build step. Deployed as a Cloudflare Worker with static assets (`wrangler.jsonc` points at `./public`). Cloudflare runs `npx wrangler deploy` on every push to `main`.

## RigView landing page (`public/rigview/`)

Landing page for the RigView iOS app, served at buflo.co/rigview/ (buflo.co/RigView redirects via the Worker). Plain HTML/CSS/JS, self-hosted fonts, no build step.

- Settings (footer links, demo component) live in `public/rigview/js/config.js`.
- Interactive demo: `public/rigview/demo/rigview-sim.html` (standalone simulator, replace the file to update) plus `demo/rigview-demo-theme.css` (website styling injected into it).
- Brand assets (logo, icons, social image) are in `public/rigview/assets/brand/` and `assets/`. Palette: Carbon #090E0C, Graphite #101A16, Emerald #07583F, Turquoise #35D3BF (primary brand, CTAs), Vibrant Pink #FF2864 (restrained accent, `--pink`), Raspberry #D9004C (accent shadows and glows, `--raspberry`), Soft White #F3F6F4, Silver Grey #A8B8B1. Orange is retired from the marketing site; use the CSS variables in `css/site.css`, never hard-coded colours. The app UI and simulator effect colours are never recoloured. Headlines use Anton; body Barlow; labels Barlow Condensed. The page has no public beta or signup content by design.
