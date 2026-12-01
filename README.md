# Elvis Kipkemoi — UI/UX Product Design Portfolio

Static portfolio site (HTML/CSS/jQuery, no build step). Open `index.html` in a browser or serve the folder with any static host (GitHub Pages, Netlify, VS Code Live Server).

## Structure

```
index.html                 Home: about, featured work, services, testimonials, résumé, case studies, contact
showcases/*.html           One page per case study (35)
assets/css/theme.css       Base template styles (light + .theme-dark)
assets/css/custom.css      Site-specific components & dark-mode fixes — edit this, not theme.css
assets/js/functions.js     Sliders, filters, lightbox, contact form, theme toggle
assets/images/…            Project screenshots and logos
assets/resume/*.pdf        Downloadable résumés
```

## Adding a case study

1. Copy an existing page in `showcases/` (e.g. `kq-cargo.html`) and update the title, meta description, project details, images and tags.
2. Add a card for it in the **Case Studies** section of `index.html` (`id="blog"`).
3. Update the **Previous / Next** links on the neighbouring pages.

Use relative paths only (`../assets/...` from `showcases/`, `showcases/...` from `index.html`). Root-relative paths like `/assets/...` break on GitHub Pages project sites.

## Dark mode

The toggle in the header adds `theme-dark` to `<body>` and remembers the choice in `localStorage`; first-time visitors get their system preference. Avoid hard-coded colours in inline styles — add a class in `custom.css` with a `.theme-dark` variant instead.

## Contact form

Submitted to [Web3Forms](https://web3forms.com) via AJAX (the access key in the form is public by design). Includes a honeypot field for spam.

## Old URLs

Renamed case-study pages (e.g. `pride-clinic.html` → `kq-forticare-hmis.html`) keep a small redirect file under the old name so previously shared links still work.
