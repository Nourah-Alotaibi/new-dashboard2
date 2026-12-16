# AASU Employee Portal — new design (static prototype)

Open `index.html` in a browser. No build step and no install needed.

| File | Page |
|---|---|
| `index.html` | Home, Arabic (RTL) |
| `index-en.html` | Home, English (LTR) |
| `announcement.html` | Announcement detail (Arabic) |
| `circular.html` | Circular detail with PDF viewer (Arabic) |

- `assets/css/portal.css`: all styles. Design tokens are at the top (`:root`). It uses CSS logical properties, so one stylesheet serves RTL and LTR.
- `assets/js/portal.js`: sidebar groups, menu search, mobile menu, PDF zoom, and the RSVP button state.
- `assets/img/`: university logos from the design pack (`logo-r` for RTL, `logo-l` for LTR, `logo-m` stacked).
- `assets/docs/`: **sample** PDFs so the download buttons work. Replace them with the real files.

Design system: "AASU IT Portfolio Design System" (IBM Plex Sans Arabic + Source Code Pro, navy #0B163B, gold #F5A600, teal #00B894). Fonts and icons load from Google Fonts, so they need internet access.

Still to do before production:
- Photos: covers are navy placeholders. Replace each `.cover__ph` div with `<img src="assets/img/..." alt="...">`.
- Content is static sample data. When this moves into the ASP.NET portal, each list becomes a Razor loop over real announcements and circulars.
- English versions of the announcement and circular pages have not been built yet.
