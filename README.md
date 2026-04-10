# Keshavi Tutorial Website

![Static Site](https://img.shields.io/badge/site-static-blue)
![PWA Ready](https://img.shields.io/badge/pwa-ready-success)
![License MIT](https://img.shields.io/badge/license-MIT-green)

Modern static website for Keshavi Tutorial built with HTML, CSS, and vanilla JavaScript.

Live site: https://keshavi-tutorial.netlify.app/pages/index.html

## Quick Navigation

- [Live Entry](#live-entry)
- [Features](#features)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Netlify Deployment](#netlify-deployment)
- [Security](#security)
- [Validation](#validation)
- [Maintenance Checklist](#maintenance-checklist)
- [License](#license)

## Live Entry

- Main page: `pages/index.html`
- Production URL: `https://keshavi-tutorial.netlify.app/pages/index.html`

## Features

- Multi-page static site (`pages/`)
- Shared global styling (`styles.css`)
- Shared frontend interactions (`script.js`)
- Mobile-priority floating contact controls and admissions helper
- PWA support (`manifest.json`, `service-worker.js`)
- SEO essentials (`sitemap.xml`, `robots.txt`)
- Security headers for Netlify (`_headers`)
- Gallery with folder-based image manifests and lightbox controls

## Project Structure

```text
Keshavi-Tutorial/
|-- pages/
|   |-- index.html
|   |-- about.html
|   |-- courses.html
|   |-- faculty.html
|   |-- gallery.html
|   `-- contact.html
|
|-- images/
|   |-- logo.png
|   |-- logo-pwa-180.png
|   |-- logo-pwa-192.png
|   |-- logo-pwa-512.png
|   |-- insta-logo.png
|   |-- x-logo.png
|   |-- facebook-logo.png
|   |-- yt-logo.png
|   |-- classroom/
|   |-- students/
|   `-- teachers/
|
|-- styles.css
|-- script.js
|-- manifest.json
|-- service-worker.js
|-- _headers
|-- sitemap.xml
|-- robots.txt
|-- scripts/
|   `-- validate-site.ps1
|-- README.md
|-- .gitignore
`-- LICENSE
```

## Root Code Files

- `styles.css`: Global UI styling.
- `script.js`: Shared JavaScript behavior.
- `manifest.json`: PWA app metadata.
- `service-worker.js`: Offline and cache strategy.
- `_headers`: Netlify security and cache headers.
- `sitemap.xml`: Search indexing map.
- `robots.txt`: Crawler directives.

## Local Development

1. Open the repository in VS Code.
2. Use a static server (for example, VS Code Live Server extension) and open `pages/index.html`.
3. Validate before deploy:
  - `powershell -ExecutionPolicy Bypass -File scripts/validate-site.ps1`

Notes:
- The service worker can cache assets. After significant frontend changes, increase `CACHE_NAME` in `service-worker.js`.
- If stale UI is visible after deploy, do a hard refresh once after the new service worker activates.
- The validator now checks HTML, `manifest.json`, `script.js`, `service-worker.js`, and gallery image references for missing local assets.

## Netlify Deployment

1. Push this project to your GitHub repository.
2. Open Netlify and click **Add new site** -> **Import an existing project**.
3. Connect your GitHub repository.
4. Build settings:
  - Build command: *(leave empty for this static site)*
  - Publish directory: `.`
5. Deploy site.
6. Open:
  - `https://keshavi-tutorial.netlify.app/pages/index.html`

## Security

- Security and cache headers are configured in `_headers` for Netlify.
- External links that open new tabs use `rel="noopener"`.
- Canonical URLs and social metadata use the production domain.

## Maintenance Checklist

- Keep all new pages in `pages/`.
- Keep all new assets in `images/`.
- Bump cache version in `service-worker.js` after major frontend updates.
- Update `sitemap.xml` when new public pages are added.
- Run pre-deploy validator: `powershell -ExecutionPolicy Bypass -File scripts/validate-site.ps1`

## Validation

- Run full static validation before deploy:
  - `powershell -ExecutionPolicy Bypass -File scripts/validate-site.ps1`
- The script checks:
  - Missing local `href/src` references in pages
  - Missing `alt` attributes on `<img>` tags
  - Duplicate `id` attributes per HTML page

## License

MIT License - see `LICENSE`.
