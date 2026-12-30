# Local Server-Side Email Development (Cloudflare Pages Functions + Brevo)

Contact (`/api/contact`) and Careers (`/api/careers`) submissions are processed by Cloudflare Pages Functions in `functions/api/` and delivered through the Brevo Transactional Email API.

## 1. Local Secrets Setup
1. Copy `.dev.vars.example` to `.dev.vars` in the project root (`.dev.vars` is gitignored):
   ```powershell
   Copy-Item .dev.vars.example .dev.vars
   ```
2. Add your Brevo API key to `.dev.vars`:
   ```env
   BREVO_API_KEY=your_brevo_api_key_here
   BREVO_SENDER_EMAIL=contact@kadamba.io
   BREVO_SENDER_NAME=Kadamba Software
   ```
   Never prefix these with `VITE_` and never commit `.dev.vars` to GitHub.

## 2. Running Locally with Wrangler
1. Build the Vite frontend:
   ```powershell
   npm run build
   ```
2. Start Cloudflare Pages locally (serves `dist/` and `/api/*` functions):
   ```powershell
   npx wrangler pages dev dist
   ```
   Open the local URL printed by Wrangler (typically `http://localhost:8788`).

## 3. Production (Cloudflare Pages)
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Production branch:** `main`
- **Secrets / Environment Variables (Cloudflare Pages → Settings → Environment variables):**
  - `BREVO_API_KEY` (Encrypted Secret)
  - `BREVO_SENDER_EMAIL` = `contact@kadamba.io`
  - `BREVO_SENDER_NAME` = `Kadamba Software`
