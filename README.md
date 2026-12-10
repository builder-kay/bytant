# Bytant Technologies Website

A static website for Bytant Technologies, a Ghanaian technology and innovation company. Its two business pillars are technology services for clients and independent product innovation.

## Site architecture

- `index.html` — company introduction, brands, services preview, Bytant product preview, audiences, process, open source and contact calls to action.
- `about.html` — company profile, two business pillars and working values.
- `mission-vision.html` — mission, vision and values.
- `services.html` — services grouped into software, AI and automation, design, and data/security/technology.
- `products.html` — Bytant's own products, with selected EsiVan_Lare and Mejor Updates client projects in a separate section.
- `work.html` — client collaborations and Bytant products, filterable by work type and relevant product areas.
- `case-esivanlare.html` and `case-mejorupdates.html` — detailed client case studies based on the live websites and their published content.
- `contact.html` — accessible project inquiry form that prepares a WhatsApp message for review before sending.
- `privacy.html` — website privacy information.

## Technology

The site uses plain HTML, CSS and JavaScript. There is no build step or package manager. Fonts and product/hero images are served locally; the homepage uses Font Awesome from a CDN for existing icons.

Serve the folder with any static web server, for example `python -m http.server 8000`, then open `http://localhost:8000`.

## Updating content

### Services

The four service groupings and their examples are in `services.html`. The homepage service carousel and detailed service modal content are in `index.html` and `service-details.js`. Keep the scope of security and other specialist work accurate; do not imply certifications that have not been verified.

### Products

Product cards appear in `products.html`, the homepage preview in `index.html`, and the portfolio in `work.html`. Use the optimized WebP screenshots under `assets/img/products/`. Product links currently point to the official GovFlow, Apomuden Triage and Crib Africa sites.

Apomuden Triage copy includes a health guidance disclaimer. Keep it visible wherever that product is presented.

### Client work

`work.html` contains selected client names approved for display and a note that other work remains private at clients' request. Add a case study only when its client, contribution, visuals and share permission are confirmed. `work-filters.js` hides filter controls that have no matching work.

### Contact

The contact form does not post data to a Bytant server. `script.js` formats the provided fields into a WhatsApp message addressed to the verified Team Bytant number. The visitor reviews and sends the message themselves. Direct contact details are in the page footers and contact panel.

## Search and metadata

Each public page has a unique title, description, canonical URL and Open Graph metadata. `robots.txt` references `sitemap.xml`. Structured organization data is on the homepage; update it only with verified company information.

## Assets and motion

Use existing assets under `assets/img/`. The hero uses `assets/img/bytant-team-hero.webp`; product screenshots use WebP. The site honors reduced-motion preferences and pauses hero motion while the page is hidden.
