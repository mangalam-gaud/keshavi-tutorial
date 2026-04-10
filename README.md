# Keshavi Tutorial Website

[![Site: Static](https://img.shields.io/badge/site-static-blue)](#)
[![PWA: Ready](https://img.shields.io/badge/pwa-ready-success)](#)
[![UI: Mobile First](https://img.shields.io/badge/ui-mobile--first-orange)](#)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A modern, multi-page education website built with HTML, CSS, and vanilla JavaScript, designed for high mobile usability and fast static deployment.

Production URL: https://keshavi-tutorial.netlify.app/pages/index.html

## Interface Overview

| Area | What Users Get |
|---|---|
| Hero Experience | Animated hero reveal, typography accent, and focused CTA layout |
| Admissions UX | Find Right Batch assistant with structured class and medium selection |
| Contact Layer | Floating call, WhatsApp, and enquiry actions optimized for mobile |
| Gallery UX | Folder-based gallery with lightbox, keyboard support, and swipe gestures |
| Theme System | Persisted dark and light themes with accessible toggles |
| Install Flow | PWA install prompts with platform-specific guidance |

## Feature Matrix

| Category | Included |
|---|---|
| Architecture | Multi-page static site under pages |
| Styling | Shared design system in styles.css |
| Interaction | Shared behavior engine in script.js |
| SEO | Canonical, Open Graph, Twitter metadata, robots, sitemap |
| PWA | manifest.json, service-worker.js, install UX |
| Security | Netlify headers and cache control rules in _headers |
| QA | Static validation script for links, alt text, and duplicate IDs |

## Project Layout

```text
Keshavi-Tutorial2/
|-- pages/
|   |-- index.html
|   |-- about.html
|   |-- courses.html
|   |-- faculty.html
|   |-- gallery.html
|   `-- contact.html
|
|-- images/
|   |-- classroom/
|   |-- events/
|   |-- students/
|   `-- teachers/
|
|-- styles.css
|-- script.js
|-- manifest.json
|-- service-worker.js
|-- _headers
|-- _redirects
|-- robots.txt
|-- sitemap.xml
|-- scripts/
|   `-- validate-site.ps1
|-- README.md
|-- .gitignore
`-- LICENSE
```

## Start Locally

1. Open this repository in VS Code.
2. Run any static server and load pages/index.html.
3. Validate before commit/deploy:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/validate-site.ps1
```

## Deploy to Netlify

1. Push repository to GitHub.
2. Import project in Netlify.
3. Use these settings:

```text
Build command: (leave empty)
Publish directory: .
```

4. Deploy and test production URL.

## Launch Checklist

- Validation reports VALIDATION_OK.
- Call, WhatsApp, map, and enquiry actions open correctly.
- PWA prompt and install flow work on mobile and desktop browsers.
- GA realtime events are visible for key conversion actions.
- Service worker updates are visible after one hard refresh.

## Maintenance Guide

- Keep public pages under pages.
- Keep new assets under images with clear folder grouping.
- Bump CACHE_NAME in service-worker.js after major frontend changes.
- Update sitemap.xml when adding or removing public pages.
- Re-run validator before each release.

## License

Licensed under MIT. See [LICENSE](LICENSE).
