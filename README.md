# QC Electrical Services website

Plain HTML, CSS and JavaScript. Nothing to install or build.

## Run it
    python3 -m http.server 8000 --bind 127.0.0.1
Open http://localhost:8000. Press Ctrl+C to stop.

## Where things are
- `index.html`: home page and contact form
- `panel-upgrades.html`, `adu-remodel.html`, `commercial.html`: service pages
- `css/style.css`: styling (colors are at the top)
- `js/main.js`: mobile menu and contact form
- `images/logo.svg`: logo for black backgrounds (website header)
- `images/logo-for-white-background.svg`: logo for white paper and documents
- `images/icon.svg`: browser tab icon
- `images/`: put future job photos here too

The header and footer are repeated in all four HTML files, so change them in each.

## Before publishing
- Confirm quintin@qcelectricalservices.com receives mail.
- Confirm the license is active and matches the business at cslb.ca.gov.
- Have Quintin review the wording.

## Search setup, once the final web address is known
1. Add a canonical link to each page and create `sitemap.xml` with the full addresses.
2. Submit the sitemap in Google Search Console.
3. Put the website link on his Google Business Profile, with the same name and phone number.
4. Add real job photos with descriptive file names and alt text.

## Advertising wording
Before adding "insured" or "bonded" to the site, check California Business and
Professions Code section 7027.4. It limits how contractors may use those words.
