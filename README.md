# Draftline website

The public website about Draftline, in Danish (`da/`) and English (`en/`). Plain HTML and CSS, no build step, served
by GitHub Pages from the root of `main`. It holds no Draftline source code: Draftline's repository is private and
stays so.

- `index.html` sends every visitor to `da/` (the site is Danish first; English is one click away), with links for when scripts are off.
- Every page exists in both languages under the same file name; the language link in the header points to the
  other one. Change both when you change one.
- `assets/site.css`: navy, warm paper and rust as in the Draftline presentations (the site starts light; a button in the header switches to dark, remembered in the browser's localStorage). Source Serif 4 and IBM Plex Sans are served from `assets/fonts/` (SIL Open Font License), so no visitor is sent to Google. No cookies.
- `assets/img/` holds screenshots from the demo group of a throwaway test server (invented names and content).
- The site is served at https://draftline.dk/ (custom domain on GitHub Pages; `CNAME` holds the name, DNS is at
  Simply.com). Pages carry absolute URLs to it in canonical, hreflang and Open Graph tags, and `404.html` links from `/`.
- `GLOSSARY.md` lists the Danish words for the app's names.

To look at it locally, open `da/index.html` in a browser; all links are relative.

Page counts: GoatCounter (draftline.goatcounter.com), without cookies; the script tag is in each page's `<head>`
(not in the root redirect or the 404 page). The About pages say so.
Clicks are counted on links marked `data-goatcounter-click="<what>-<page>-<lang>"` (test group, e-mail, team page,
language switch) and by `assets/apply.js` when the application form is sent (`apply-form-<lang>`, never its content).
Give new links worth counting the same kind of name. Visit times etc. come from the export script `scripts/website/stats.js` in the (private) Draftline repository.

Search engines: every page has an absolute `canonical`, `hreflang` links to both languages and `x-default` (the
language chooser), and Open Graph tags with a 1200×630 preview image (`assets/img/og-da.jpg`, `og-en.jpg`).
`sitemap.xml` lists the ten pages with their language alternates; GitHub Pages can't serve a robots.txt at the
host root, so submit the sitemap in Google Search Console (a URL-prefix property for this address). Update
`lastmod` in the sitemap when pages change.

Caching: GitHub Pages lets browsers keep files for 10 minutes, so the pages load `site.css` and the scripts with
`?v=…`. Change that value in every page (search for `?v=`) whenever the CSS or a script changes.
