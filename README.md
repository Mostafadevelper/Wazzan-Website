# Wazzan website

Official public website for **Wazzan**, truck weighbridge management software.
React + TypeScript + Vite, static output for GitHub Pages. No backend.

- Site: https://mostafadevelper.github.io/Wazzan-Website/
- Light and Dark appearance (or follow the system), five accent themes, English and Arabic (RTL)
- Application source: private repository `Wazzan` (never referenced by the site)
- Downloads: GitHub Releases of this repository, `Wazzan-Website` (read through the public GitHub Releases API)

## Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Development server |
| `npm test` | Unit, integration and component tests (offline) |
| `npm run test:live` | Optional contract check against the real GitHub API (needs internet) |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Typecheck, client build, server build and prerendering into `dist/` |
| `npm run verify` | Checks `dist/` (titles, canonicals, base path, sitemap, 404 page) |
| `npm run preview` | Serve `dist/` at http://localhost:4173/Wazzan-Website/ |

## Configuration

Copy `.env.example` to `.env` (git-ignored) to override defaults locally. In CI the same public values are set in
`.github/workflows/deploy.yml`. All values are public and compiled into the bundle. Never put secrets here.

| Variable | Meaning |
|---|---|
| `VITE_BASE_PATH` | `/Wazzan-Website/` for the project site. Use `/` with a custom domain. |
| `VITE_SITE_URL` | Public URL, with trailing slash (canonical and Open Graph tags). |
| `VITE_RELEASES_REPO` | `owner/repo` of the public releases repository. |
| `VITE_COMPANY_NAME` | Company name for the footer, About and Support pages. **Empty by default: nothing is shown.** |
| `VITE_SUPPORT_WHATSAPP` | WhatsApp number in international digits (`201015550404`). **Defaults to the official Wazzan number.** Set it empty to hide every WhatsApp link and the floating button. Local numbers starting with `0` are rejected. |
| `VITE_SUPPORT_WHATSAPP_DISPLAY` | Text shown for the number on the Support page (default `01015550404`). The number is not shown anywhere else. |
| `VITE_SUPPORT_EMAIL`, `VITE_SUPPORT_PHONE`, `VITE_SUPPORT_WEBSITE` | Optional support channels. Each card is hidden when empty (the website must be `https://`). |
| `VITE_SUPPORT_HOURS`, `VITE_SUPPORT_HOURS_AR` | Optional free-text support hours. Hidden when empty; the Arabic text falls back to the English one. |

## How downloads work

`GET https://api.github.com/repos/<VITE_RELEASES_REPO>/releases` is read in the browser and cached in
`localStorage` for 15 minutes. One request is shared between the Download and Releases pages, and the last
good copy is used when GitHub fails or rate-limits.

- Nothing is hardcoded: versions, dates, sizes, notes and URLs all come from the API.
- A release is **stable** only if it is not flagged pre-release on GitHub **and** its version has no suffix such as
  `-rc.2`. Drafts are ignored. Pre-releases are listed on the Releases page only.
- Until a stable release has a supported asset, the Download page shows **Coming soon**. A missing
  releases repository (HTTP 404) is treated the same way.
- Asset URLs must be `https://github.com/<repo>/releases/download/...`, otherwise the asset is ignored.

### Asset naming (what the site recognises)

Assets are matched by file-name tokens, see `src/domain/services/assetClassifier.ts`:

- **Windows x64**: contains `win`, `win64` or `windows`, or is a `.exe`/`.msi`, together with `x64`/`amd64`/`x86_64`.
  An installer with no architecture token (for example `Wazzan-Setup.exe`) is accepted as x64. Any `x86`, `386`,
  `i686`, `ia32`, `arm` or `arm64` token rejects it.
- **macOS Apple silicon**: contains `osx`, `macos`, `mac` or `darwin` (or is a `.dmg`/`.pkg`) **and** `arm64`/`aarch64`.
  Intel and unlabelled Mac builds are never offered.
- `.sha256`, `.sha512`, `.sig` and similar files are shown as checksum files next to the asset they describe.

Suggested names for the first release: `Wazzan-Setup-1.0.0-win-x64.exe` and `Wazzan-1.0.0-osx-arm64.zip`
(or `.dmg`), with matching `.sha256` files. The tag should be `v1.0.0`.

## Privacy Policy and Terms & Conditions (drafts)

`/privacy` and `/terms` are **drafts for owner review**. Their text comes from `src/presentation/i18n/legal.en.ts` and
`legal.ar.ts` and was written from the application's source and documentation. Anything that could not be verified, or
that needs a legal decision, is listed as an "Owner review needed" note.

- While `LEGAL_DRAFT = true` (`src/shared/constants/legal.ts`) the pages show a draft banner and the review notes, are
  `noindex`, and are left out of the sitemap.
- `npm run export:legal` writes review copies with sources and a checklist to `docs/legal/`.
- To publish: resolve every review note, edit the text, set `LEGAL_DRAFT = false`, then rebuild.

## SEO and prerendering

`npm run build` writes static HTML for the eight main pages (English, the default language):

1. `vite build` builds the browser app, `vite build --ssr src/entry-server.tsx` builds a server bundle.
2. `scripts/prerender.mjs` renders each route with React's `renderToString`, then writes `dist/<route>/index.html`
   with its own `<title>`, description, canonical URL, Open Graph and Twitter tags. The home page also gets
   `SoftwareApplication` JSON-LD. It also writes `404.html` (noindex), `sitemap.xml` and `robots.txt` from `VITE_SITE_URL`.
3. In the browser the app mounts with `createRoot` (not hydration), so a saved Arabic or Dark preference can never cause a hydration mismatch.
4. `npm run verify` checks the output (also run in CI).

Known limits: Arabic is a client-side switch on the same URLs, so only the English text is prerendered.
Release data is loaded in the browser, so the prerendered Download page shows its loading state.

## Appearance

**Current state: theme controls are hidden.** The navbar has no light/dark toggle and no accent selector, and the whole
site uses the official Wazzan violet `#5B21B6` in the Light appearance. Saved visitor preferences are ignored (not deleted).
The theme system is fully intact (providers, tokens, pickers, five accents, dark mode, tests). To bring the controls back,
set `VITE_THEME_CONTROLS_ENABLED=true` (in `.env` and the workflow `env:` block) and rebuild. Nothing else changes.
See `src/shared/constants/theme.ts`.

How the theme works when the controls are enabled:


`data-theme="light|dark"` and `data-accent` are set on `<html>` before first paint by a small inline script in
`index.html`. Tokens live in `src/presentation/styles/tokens.css` and mirror the application's Light and Dark
palettes. The sidebar color `#2A1B38` is unchanged in both. The official logo has dark lettering, so in Dark mode it sits on a white plate.
`tests/unit/contrast.test.ts` checks WCAG contrast for every accent in both appearances.

## Architecture

```
src/
  domain/          entities, value objects, release rules, ReleaseRepository interface (no React, no fetch)
  application/     use cases (GetDownloadOverview, GetReleaseHistory), DTOs, storage interfaces
  infrastructure/  GitHub API client + mapper, caching decorator, browser storage
  config/          environment parsing and the composition root (dependency injection)
  presentation/    React providers, hooks, components, pages, i18n dictionaries, CSS
  shared/          constants and small utilities
tests/             unit, integration, components (+ opt-in live)
```

Dependencies point inward. Components only reach releases through use cases supplied by the composition root
(`src/config/container.ts`), so tests inject fake repositories.

## Content rules

- **Screenshots**: see `docs/SCREENSHOTS.md` for the audit and the list of captures still needed. They are unmodified captures from the Wazzan application. Add new ones to
  `src/shared/constants/screenshots.ts` and to the `screenshots.items` text in both dictionaries.
  Only use captures that show the current Wazzan branding and no real customer data.
- **Features** are listed in `src/presentation/i18n/en.ts` and `ar.ts` (`features.items`). Only add what is implemented.
- **Documentation**: set a category to `published` with an `href` in `src/shared/constants/docs.ts`.
- **Accent colors and sidebar color** are copied from the application theme into `styles/tokens.css`.

## Deploy on GitHub Pages

1. Create the public repository `Wazzan-Website` under `Mostafadevelper` (done, empty).
2. Push this project to `main`:
   ```sh
   git add -A && git commit -m "Initial website"
   git remote add origin https://github.com/Mostafadevelper/Wazzan-Website.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` tests, builds and deploys on every push to `main`
   (pull requests only run the checks). The site appears at https://mostafadevelper.github.io/Wazzan-Website/.
5. Pages are real URLs (`/Wazzan-Website/download/`). Every page is prerendered to `dist/<page>/index.html`, so refreshes and shared links work on GitHub Pages without rewrites. `dist/404.html` handles unknown URLs.

### Custom domain later

1. Add the domain under **Settings → Pages → Custom domain** and create the DNS record GitHub shows.
2. Set `VITE_BASE_PATH=/` and `VITE_SITE_URL=https://your.domain/` in the workflow `env:` block (and in `.env` locally). The sitemap, robots.txt, canonical URLs and
   router base are generated from these two values.

## Publishing the first release

Releases are published as GitHub Releases of this repository (`Mostafadevelper/Wazzan-Website`).

1. In Wazzan Control Center, finish a signed, Windows-validated **Production** release and choose **Publish Release**.
   It creates the release tagged `v1.0.0`, **not** marked pre-release, with the production builds and their checksums.
   Publishing adds only the release and its tag; it never changes the site's files, branches or workflows.
2. A release can also be created by hand on GitHub with the same tag, assets and names.
3. The Download page updates itself within 15 minutes (visitors with a fresh cache), no website change needed.
Release candidates must be marked **pre-release** (or carry a `-rc` suffix) so they never appear as stable.
