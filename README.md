# Elvis Kipkemoi — UI/UX Product Design Portfolio

Static portfolio site (HTML/CSS/jQuery, no build step). Open `index.html` in a browser or serve the folder with any static host (GitHub Pages, Netlify, VS Code Live Server).

## Structure

```
index.html                 Home: about, featured case studies, all work (filterable), services, testimonials, experience, clients, contact
404.html                   Not-found page (GitHub Pages serves it automatically)
sitemap.xml, robots.txt    Search engine files
showcases/*.html           One page per case study (35)
assets/css/theme.css       Base template styles (light + .theme-dark)
assets/css/custom.css      Site-specific components & dark-mode fixes — edit this, not theme.css
assets/js/functions.js     Sliders, filters, lightbox, contact form, theme toggle
assets/images/…            Project screenshots (WebP) and logos; og-cover.jpg is the link-preview image
```

## Adding a case study

1. Copy an existing page in `showcases/` (e.g. `kq-cargo.html`) and update the title, meta description, project details, images and tags.
2. Add a tile for it in the **All Work** grid of `index.html` (`id="portfolio"`, `category-1` web / `category-2` system / `category-3` mobile). Add it to **Featured Case Studies** (`id="blog"`) only if it's a flagship project.
3. Update the **Previous / Next** links on the neighbouring pages.
4. Add its URL to `sitemap.xml`.
5. Save screenshots as WebP (about quality 80) to keep the site fast.

Use relative paths only (`../assets/...` from `showcases/`, `showcases/...` from `index.html`). Root-relative paths like `/assets/...` break on GitHub Pages project sites.

## Dark mode

The toggle in the header adds `theme-dark` to `<body>` and remembers the choice in `localStorage`; first-time visitors get their system preference. Avoid hard-coded colours in inline styles — add a class in `custom.css` with a `.theme-dark` variant instead.

## Contact form

Submitted to [Web3Forms](https://web3forms.com) via AJAX (the access key in the form is public by design). Includes a honeypot field for spam.

## Old URLs

Renamed case-study pages (e.g. `pride-clinic.html` → `kq-forticare-hmis.html`) keep a small redirect file under the old name so previously shared links still work.

## Live URL

Canonical links, `og:url`, `og:image`, `sitemap.xml`, `robots.txt` and the `<base>` in `404.html` assume
`https://dynastyelvis.github.io/ui-ux-portfolio/`. If you move to a custom domain, find-and-replace that URL across the repo.
