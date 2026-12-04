# PM SHRI Model School Halol (પીએમ શ્રી મોડેલ સ્કૂલ, હાલોલ)

Official bilingual (**English & ગુજરાતી**) static website and local content management dashboard for **PM SHRI Model School, Halol**, Panchmahal, Gujarat, India (UDISE Code: `24170308307`).

Built as a **100% static frontend application** with React, TypeScript, Vite, and Tailwind CSS — requiring **no database, no backend server, no paid CMS, and no API keys**.

---

## Verified School Facts Included
- **School Name**: PM SHRI Model School, Halol (`પીએમ શ્રી મોડેલ સ્કૂલ, હાલોલ`)
- **UDISE Code**: `24170308307`
- **Location**: Pratappura, Block: Halol, District: Panchmahal, Gujarat, India
- **Category**: Government Co-educational School (Class 6 to Class 12)
- **Medium**: Gujarati (with bilingual English/Gujarati support)
- **Established**: 2014 (Designated under PM SHRI Scheme — NEP 2020)
- **Official Links Preserved**:
  - YouTube: https://www.youtube.com/@modelschool2089
  - Instagram: https://www.instagram.com/modelschool_official25/
  - Google School Reference: https://share.google/JUvOqdNzbiw9sAFBj
  - School Profile: https://schools.org.in/panch-mahals/24170308307/model-school-halol.html

> **Note on Unverified Fields**: Contact phone numbers, official email addresses, staff names, student achievements, circulars, and gallery photos that are not publicly verified are provided as clearly labeled **editable placeholders**. Use the Admin Panel (`#/admin`) to replace them with authorized school data before publishing.

---

## Architecture & GitHub Pages Compatibility

- **Routing**: Hash-based router (`#/`, `#/about`, `#/news`, `#/admin`, etc.) so direct URLs, page refreshes, and nested routes work reliably on GitHub Pages without server rewrite rules.
- **Base Path**: `vite.config.ts` sets `base: process.env.VITE_BASE_PATH || './'`, allowing the compiled `dist/` bundle to work seamlessly on:
  - Repository subpaths (`https://<username>.github.io/<repo-name>/`)
  - Root user/organization pages (`https://<username>.github.io/`)
  - Custom domains (`https://school-domain.edu.in/`)
- **Static Content Workflow**: Published site defaults live in `src/data/publishedContent.json` and `src/data/defaultContent.ts`. Browser edits inside `#/admin` are saved locally in `localStorage` as drafts/previews on that browser only, and exported as JSON for permanent repository publishing.

---

## Local Development & Verification

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (port 3000)
npm run dev

# 3. Run strict TypeScript type checks
npm run typecheck

# 4. Build production static bundle into ./dist
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Publishing to GitHub Pages & Custom Subdomain (`school.krusone.com`)

- **Repository**: `nileshrathod/pm-shri-model-school-halol`
- **GitHub Pages Project URL**: `https://nileshrathod.github.io/pm-shri-model-school-halol/`
- **Production Custom Domain**: `https://school.krusone.com/`
- **Preserved Custom Domain File**: `public/CNAME` (copied to `dist/CNAME`)

### 1. Push Project to GitHub
1. Push or synchronize this project to `nileshrathod/pm-shri-model-school-halol` on the `main` branch.
2. Confirm that `.github/workflows/deploy.yml` and `public/CNAME` (`school.krusone.com`) are present on `main`.

### 2. Enable GitHub Pages (GitHub Actions Source)
1. Open **Settings → Pages** in `nileshrathod/pm-shri-model-school-halol`.
2. Under **Build and deployment → Source**, keep **GitHub Actions** selected.
3. Under **Custom domain**, keep `school.krusone.com` configured (do not modify working Porkbun DNS records or remove the custom domain while TLS is provisioning).
4. Push to `main` (or trigger **Actions → Deploy PM SHRI Model School Halol to GitHub Pages → Run workflow**).
5. The workflow runs `npm run typecheck`, builds `dist/`, verifies `dist/CNAME` and relative `./assets/...` paths, and deploys to GitHub Pages.

---

## Updating Live Content via Admin Panel (`#/admin`)

Because GitHub Pages hosts static files and has no database, **changes made in `#/admin` are stored only in your current browser (`localStorage`) until you export and commit them**:

1. Open `#/admin` on the website (also linked in the footer).
2. Edit Theme Settings, Homepage content, School Information, News, Announcements, Events, YouTube videos, Gallery metadata, Achievements, Navigation Menu, PDF Document metadata, or Contact details.
3. Go to **Import & Export** inside `#/admin` and click **Download `publishedContent.json`**.
4. Place any new local **PDFs** inside `public/documents/` and any new **photos** inside `public/uploads/` in your GitHub repository (matching the relative paths you entered in the admin panel, e.g., `documents/admission-form.pdf` or `uploads/annual-day.jpg`).
5. Replace `src/data/publishedContent.json` in your GitHub repository with the downloaded JSON file.
6. Commit and push to `main`. GitHub Actions will automatically run `npm run typecheck`, rebuild `dist/`, and publish the updated site to `https://school.krusone.com/`.

---

## Troubleshooting

- **Blank page on GitHub Pages or custom domain**:
  1. Verify **Settings → Pages → Source** is set to **GitHub Actions** (not "Deploy from a branch").
  2. Confirm `vite.config.ts` keeps `base: process.env.VITE_BASE_PATH || '/'` for `https://school.krusone.com/` (or set `VITE_BASE_PATH=/pm-shri-model-school-halol/` if temporarily publishing only to the project subpath without a custom domain).
  3. Confirm `public/404.html` and `public/CNAME` are present in `dist/`.
- **Browser changes disappeared on another phone/computer**: Browser-local edits in `#/admin` stay in that device's `localStorage`. Export `publishedContent.json`, commit it to GitHub, and let Actions redeploy to publish globally.
- **PDF or image shows placeholder**: Ensure the file is placed under `public/documents/` or `public/uploads/` and committed to GitHub before building, using a relative path without a leading slash (e.g., `documents/notice.pdf`).
- **Build failed in Actions**: Open the **Actions** tab, click the failed workflow run, and review the `Install dependencies` (`npm ci`), `Run TypeScript typecheck` (`npx tsc --noEmit`), `Build production static site`, or `Verify build output and asset paths` step log.
