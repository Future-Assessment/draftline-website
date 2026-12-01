# Draftline website

The public website about Draftline, in Danish (`da/`) and English (`en/`). Plain HTML and CSS, no build step, served
by GitHub Pages from the root of `main`. It holds no Draftline source code: Draftline's repository is private and
stays so.

- `index.html` sends visitors to `da/` or `en/` from the browser's language, with links for when scripts are off.
- Every page exists in both languages under the same file name; the language link in the header points to the
  other one. Change both when you change one.
- `assets/site.css`: navy, warm paper and rust as in the Draftline presentations (light and dark follow the system). Source Serif 4 and IBM Plex Sans are served from `assets/fonts/` (SIL Open Font License), so no visitor is sent to Google. No cookies.
- `assets/img/` holds screenshots from the demo group of a throwaway test server (invented names and content).
- `404.html` uses absolute links to `/draftline-website/`; change them if the address changes.
- `GLOSSARY.md` lists the Danish words for the app's names.

To look at it locally, open `en/index.html` in a browser; all links are relative.

Page counts: GoatCounter (draftline.goatcounter.com), without cookies; the script tag is in each page's `<head>`
(not in the root redirect or the 404 page). The About pages say so.
