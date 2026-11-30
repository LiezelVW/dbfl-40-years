# DBFL 40 Years — Website Front-End Handover

Front-end source for DBFL's 40th-anniversary experience and supporting website layout prototypes.

**Anniversary experience:** `index.html`  
**Preview:** https://dbfl-40-years.vercel.app/  
**Existing DBFL website:** https://www.dbfl.ie/  
**Integration target:** DBFL's existing WordPress website (iPLANiT iBUILDiT theme).

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Anniversary experience; primary design and interaction reference |
| `css/style.css` | Anniversary styling, layout and responsive states |
| `js/main.js` | Slider, navigation, timeline, office map and video interactions |
| `assets/images/` | Photography, project images and map artwork |
| `assets/logos/` | DBFL 40 Years identity |
| `dbfl.html`, `page.html`, `projects.html`, `news.html`, `article.html` | Supporting HTML templates / design prototypes |
| `admin.html`, `js/admin.js`, `js/content-store.js` | Non-production editor demonstration based on browser storage |

## Local preview

Requires only a static HTTP server. From the repository directory:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173/`. There is no bundler, dependency installation or build step for the anniversary page.

## Architecture and integration

The anniversary page is plain HTML, CSS and JavaScript. It is not a WordPress theme or plugin, and has not been integrated into the iBUILDiT theme or DBFL's CMS.

Recommended implementation approach: maintain iBUILDiT as the parent/theme framework and adapt the front-end into child-theme templates or iPLANiT-approved reusable modules. Preserve existing WordPress content types, SEO, navigation, forms and editor capabilities. Do not copy the prototype's static content management implementation into production.

The `admin.html` demonstration uses `localStorage`; it is not authenticated, does not update WordPress content, and is **not a production CMS**. It must not be used as a replacement for WordPress authoring, publishing or access controls.

## Before go-live

See [HANDOVER.md](HANDOVER.md) for asset ownership, integration decisions, content validation, security, accessibility and remaining verification items.

**Implementation status:** front-end reference / development handover, not production release certification. Production readiness requires WordPress integration, QA, stakeholder approval and release management.
