# Superior Nitrogen Service — landing page

Bilingual (EN / FR) single-page site for superiorn2.com. Static files, no build step: open `index.html` or serve the folder.

    python3 -m http.server 8000

## Structure
| Path | Purpose |
| --- | --- |
| `index.html` | Page shell. Loads React + Babel from CDN, the design-system bundle, then the sections. |
| `copy.js` | All strings, both locales (`SNS_COPY.en` / `.fr`) and `SNS_CONTACT` (403.598.4077 / info@superiorn2.com). Edit copy here, not in the JSX. |
| `site-chrome.jsx` | Header (utility bar, anchor nav, EN/FR toggle, CTA) and footer. |
| `landing-sections.jsx` | Hero, stat band, services, about, coverage, news. |
| `contact-section.jsx` | Crew-request form, confirm dialog, toast. |
| `styles.css` + `tokens/` | Design tokens: colours, type, spacing, elevation, motion. Link `styles.css` only. |
| `_ds_bundle.js` | Compiled design-system components (Button, ServiceCard, Field, Input, Select, Tag, Toast, …). |
| `assets/logos/` | Supplied SNS lockups and monograms, navy / white / black / grey. |
| `assets/icons/` | 30 Lucide SVGs, served locally. |
| `assets/photos/` | Four field photographs. |

## Language
English is the default; the EN/FR pills switch every string and the choice persists in `localStorage`. French is a translation prepared for this proposal — **have a francophone review it before publishing**, especially the service-line names.

## Before going live
- Babel transpiles the JSX in the browser. Fine for review; for production move to a real build (Vite) or precompile the JSX.
- Confirm the four figures on the navy stat band. 2013 and the seven service lines come from the current site; "13 yrs" and "24 hr dispatch" are placeholders and the band says so on screen.
- Point the form at a real endpoint — it currently only fires the confirmation toast.
- Replace the photographs with high-resolution originals.

## Git
    git init
    git add .
    git commit -m "Landing page: bilingual EN/FR, SNS design system"
    git remote add origin https://github.com/Otuzji/SNS.git
    git branch -M main
    git push -u origin main
