# TownMingle: Virginia Data Center Corridor

A static site served by Cloudflare. No build step: every page is plain HTML.

## Pages
| Page | What it does |
|---|---|
| `index.html` | Home: hero, tracker highlights, alerts sign-up, gear picks, sections, advertiser call to action |
| `tracker.html` | Project tracker with map (Leaflet + OpenStreetMap), status filters, county filter, tips form |
| `gear.html` | Safety & security gear guides by trade, with Amazon affiliate links |
| `jobs.html` | Job board (paid posts) + free training resources |
| `directory.html` | Contractor & services directory with Free / Featured / Category leader pricing |
| `living.html` | Town guides for crews who travel in |
| `advertise.html` | Advertising products, pricing, standards, inquiry form |
| `about.html` | About, affiliate disclosure, safety disclaimer, privacy |
| `events.html` | The original TownMingle DMV events guide ("Off the clock") |

## Where to edit
- **`assets/config.js`**: contact email, Amazon Associates tag, Stripe Payment Links, prices, tracker "last checked" date. Fill these in first.
- **`data/data.js`**: all content: projects, gear, towns, directory categories, **listings** (`TM_LISTINGS`), **job posts** (`TM_JOBS`), resources.
- `assets/style.css` / `assets/site.js`: shared design, header, footer and helpers.

## How payments work
Every "buy" button (`data-buy="..."`) opens the matching Stripe Payment Link from `config.js`.
If a link is empty, the button opens an email request instead, so nothing breaks before Stripe is set up.

## Adding a paid listing or job
After payment, add an entry to `TM_LISTINGS` or `TM_JOBS` in `data/data.js` (examples are in the comments) and push.
