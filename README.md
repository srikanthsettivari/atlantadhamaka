# Atlanta Dhamaka

Static marketing website for **Atlanta Dhamaka Event Management** — weddings, graduations, birthdays, and anniversaries in Cumming and Atlanta, Georgia.

**Live site:** [https://www.atlantadhamaka.com/](https://www.atlantadhamaka.com/)

**Designed and Developed by Vega Global Services LLP**

---

## Contact

| | |
|---|---|
| Phone | +1 943-238-5942 |
| Email | atlantadhamaka@gmail.com |
| Address | 1880 Cherokee Creek Trl, Cumming GA 30041 |
| Instagram | [@atlanta_dhamaka_events](https://www.instagram.com/atlanta_dhamaka_events/) |
| YouTube | [@AtlantaDhamaka](https://www.youtube.com/@AtlantaDhamaka) |

---

## Tech stack

- Static HTML pages (no framework)
- Shared CSS (`css/styles.css`)
- Shared header, footer, nav, and form logic (`js/site.js`)
- HoboHost PHP gallery listing (`gallery-list.php`)
- Optional Node scripts to regenerate pages and check links

---

## Project structure

```
atlantadhamaka/
├── index.html              # Home
├── contact.html
├── reviews.html
├── social.html             # Instagram + YouTube Shorts
├── sitemap.html / sitemap.xml
├── robots.txt
├── 404.html
├── favicon.svg
├── css/
│   └── styles.css
├── js/
│   └── site.js             # Header, footer, nav, contact form, gallery
├── gallery.html
├── gallery-list.php        # Lists images/gallery on HoboHost
├── services/               # Service detail pages
├── events/                 # Event type pages
├── images/gallery/         # Customer-uploaded gallery photos
├── scripts/
│   ├── build-pages.mjs     # Generate service/event HTML from templates
│   └── check-links.mjs     # Link checker
├── build.bat               # Builds HoboHost zip
├── CREDITS.md
└── README.md
```

---

## Pages

### Main

| Page | Path |
|------|------|
| Home | `index.html` |
| Contact | `contact.html` |
| Reviews | `reviews.html` |
| Social Media | `social.html` |
| Sitemap | `sitemap.html` |
| 404 | `404.html` |

### Services (`services/`)

| Service | File |
|---------|------|
| Services index | `index.html` |
| Full Event Planning | `planning.html` |
| DJ Services | `dj.html` |
| MC / Host | `emcee.html` |
| Cultural Program | `cultural-program.html` |
| Photography & Video | `photo-videography.html` |
| Backdrops & Photo Booth | `backdrops.html` |
| Decor | `decor.html` |
| Catering | `catering.html` |
| Dance Choreo | `dance-choreo.html` |
| Event Hall | `event-hall.html` |
| Airbnb | `airbnb.html` |
| Photo 360 | `photo-360.html` |

### Events (`events/`)

| Event | File |
|-------|------|
| Events index | `index.html` |
| Wedding | `wedding.html` |
| Graduation | `graduation.html` |
| Birthdays | `birthdays.html` |
| Anniversary | `anniversary.html` |

---

## How the site works

### Shared chrome

Every page includes empty `#site-header` and `#site-footer` elements. `js/site.js` fills them with the brand nav, service/event menus, contact block, social links, copyright, and the Vega credit line.

Pages set:

- `data-base` on `<html>` for correct relative links from nested folders (e.g. `../` under `services/` and `events/`)
- `data-page` on `<body>` for the current nav highlight

### Contact form

On the contact page, the plan form builds a summary (name, phone, occasion, date, guests, services, notes) for call / email / copy — it does not post to a backend.

### Social Media

YouTube Shorts, Instagram reels, and Google reviews refresh via one HoboHost cron: `cron/refresh-feeds.php` writes `data/feeds.json` (and reel thumbnails under `images/instagram/reels/`). The Social and Reviews pages load that JSON in the browser.

- YouTube: public Atom feed (no key)
- Instagram: best-effort scrape (keeps previous if blocked)
- Google reviews: Places API — copy `cron/config.sample.php` → `cron/config.php` and set `google_places_api_key` + `google_place_id`

cPanel cron (every 3 hrs / 8×/day): `0 */3 * * * /usr/local/bin/php /home/USER/public_html/cron/refresh-feeds.php`

### Gallery

Upload photos to `images/gallery/` on HoboHost. `gallery-list.php` lists them for `gallery.html`.

---

## Local development

Open any HTML file in a browser, or serve the folder with a simple static server:

```bash
npx serve .
```

No build step is required for day-to-day edits to HTML, CSS, or `js/site.js`.

### Regenerate pages (optional)

```bash
node scripts/build-pages.mjs
```

### Check links (optional)

```bash
node scripts/check-links.mjs
```

### HoboHost package

```bat
build.bat
```

Upload `dist\atlantadhamaka-hobohost.zip` (or `dist\hobohost\`) to `public_html`.

---

## Credits

See [CREDITS.md](CREDITS.md).

**Designed and Developed by Vega Global Services LLP**
