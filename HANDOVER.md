# DBFL 40 Years — iPLANiT Implementation Notes

**Prepared:** 30 November 2026  
**Repository:** https://github.com/LiezelVW/dbfl-40-years  
**Front-end preview:** https://dbfl-40-years.vercel.app/  
**Existing website:** https://www.dbfl.ie/

## Purpose and scope

The repository provides an implemented anniversary front-end, responsive component styles, interactions and assets for review and adaptation to the existing WordPress/iBUILDiT environment. It is **not** a drop-in replacement for the existing WordPress site.

The primary reference is `index.html`; supporting pages and the editor demonstration are separate, non-production prototypes.

## Existing functionality in the anniversary page

- Responsive hero slider with manual controls and timed advancement.
- Fixed transparent/scrolling navigation and accessible full-screen menu.
- Interactive history timeline populated from `js/main.js`.
- Four-location Ireland office map with linked milestones and pins.
- Archive and project features.
- Full-width people/careers panel and on-demand embedded Vimeo dialog.
- Responsive layouts and reduced-motion considerations.

### Core files

- `index.html`: primary page and content structure.
- `css/style.css`: layout, typography, visual and responsive styling.
- `js/main.js`: navigation and interactions.
- `assets/logos/dbfl-40-white.svg`: header/footer identity.
- `assets/images/DBFL-Ireland-map-clean.svg`: Ireland map artwork.
- `assets/images/why-work-dbfl-walking.jpg`: people/careers image.

## Proposed division of responsibilities

**DBFL:** design direction, graphics, visual assets, front-end prototype updates, content accuracy, visual acceptance testing and approvals.

**iPLANiT:** WordPress and iBUILDiT integration, CMS components, plugin compatibility, staging/deployment, backups, security, server-side functionality, performance QA and production release.

Confirm repository and staging access, child-theme/module architecture, support boundaries and implementation hours with iPLANiT before modifying the production website.

## Integration checklist

1. Confirm which existing iBUILDiT components must be retained and which anniversary components will be incorporated into WordPress.
2. Implement development in a staging environment; retain a recovery and rollback plan.
3. Translate hard-coded timeline, office and project content into appropriate CMS-managed fields if editors must update it.
4. Integrate navigation with the existing WordPress menu hierarchy, including submenus, active states and search.
5. Verify the Vimeo video ID, permission to embed and playback across browsers.
6. Confirm **all** external navigation, career and social profile links with DBFL.
7. Validate all historical dates, names, project claims, staff figures, captions and permissions to use imagery/video.
8. Check the Ireland map pin alignment, collisions and keyboard control at common breakpoints.
9. Test mobile navigation, focus management, slider pause/reduced-motion behaviour, all modals, screen-reader labels and contrast.
10. Review CSS cascade: `css/style.css` contains successive design refinements and overrides that should be consolidated when converted into WordPress modules.
11. Review images for optimisation, responsive sizes, lazy-loading and layout stability.
12. Complete SEO, analytics, cookie/privacy, browser/device, performance, accessibility and security checks before launch.
13. Obtain sign-off on staging and agree production deployment, monitoring and rollback.

## Specific open issues

- **Social destinations:** the LinkedIn destination is configured; TikTok, Instagram and Vimeo currently point to platform homepages and require DBFL-specific URLs.
- **Video embed:** `js/main.js` currently embeds Vimeo ID `1153988565`. Verify it is the approved DBFL film and that it is embeddable.
- **CMS:** the editor prototype uses `localStorage` and is strictly a demonstration. It is not suitable for publishing or managing production content.
- **Static HTML:** some supporting template pages include browser-rendered demo content and should be treated as visual/prototyping references, not verified production editorial content.
- **External URLs:** page URLs in the main navigation should be retested after any WordPress restructuring or redirects.
- **No automated test/build pipeline:** this repository does not include a CI pipeline or full end-to-end testing suite.
- **Theme ownership:** confirm with iPLANiT how reusable code will be incorporated and who maintains future updates.

## Source and licensing notes

- The DBFL logo, historical content, project photography and promotional media remain subject to DBFL's relevant rights and permissions.
- Any third-party icon assets and embedded services should retain appropriate licence and attribution requirements.
- Never paste credentials, WordPress tokens or private configuration into the public GitHub repository.

## Acceptance

Acceptance is based on the approved design, functioning WordPress integration, correct content, accessibility, responsive consistency, tested third-party dependencies and DBFL stakeholder sign-off. The deployed preview should not be treated as certified production-ready code without these checks.
