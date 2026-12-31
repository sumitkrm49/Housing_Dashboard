# NCRPB Urban Knowledge Portal

A bilingual, static knowledge portal on transit-oriented development, land value capture, development control regulations and affordable housing. No server code, database, login or cookies for tracking. It is built with Eleventy, as the Architecture and Build Plan recommends.

## Publish the review build on GitHub Pages

Use the **website** package (already built).

1. In the `TOD` repository choose **Add file > Upload files**.
2. Unzip the package. Drag in the `assets` folder first and commit. GitHub accepts up to 100 files at a time.
3. Upload everything else, including the `hi` folder, and commit. The new `index.html` replaces the draft.
4. Wait a minute, then open https://ncrplanner-cmd.github.io/TOD/

The yellow "Review build" bar stays until NCRPB approves the portal. To remove it, change `true` to `false` in `assets/js/site-config.js`.

## Change content (source package)

Install Node.js 18 or later, then run `npm install` once and `npm run build` after each change. The finished site appears in `_site`. `npm run serve` shows a live preview.

| To change | Edit |
|---|---|
| Primer text | `src/content/en/*.md` and `src/content/hi/*.md` |
| State rules, FAR, parking | `src/_data/states.json`, `src/_data/cities.json` |
| PMAY-U figures | `src/_data/pmay.json` |
| Document library | `src/_data/docs.json`; put PDFs in `src/assets/docs/` |
| References | `src/_data/refs.json`; cite in text as `[@id]` |
| Case studies, glossary, checklist | the matching file in `src/_data/` |
| Hindi for headings, labels and tools | `src/_data/hi.json` (English text on the left, Hindi on the right) |
| "Last updated" date | `src/_data/site.json` |
| Feasibility dashboard rates | rates table at the top of `src/assets/js/feasibility.js` |

After a build, `untranslated.txt` lists text that still appears in English on Hindi pages. The CSV downloads are rebuilt from the same data as the charts.

## Move to NIC hosting

Copy `_site` to the VM and adapt `deploy/nginx.conf`, which sets HTTPS and the security headers. All links are relative, so the portal works in a subfolder or on its own subdomain.

## GIGW 3.0: where the build stands

This is a working checklist against the areas named in the Build Plan, not a certificate.

| Requirement | Status |
|---|---|
| English and Hindi, language switch on every page | Built. Hindi needs review by NCRPB's Hindi officer; long policy pages, document notes and the feasibility dashboard are still partly in English |
| Responsive layout, consistent navigation, search, sitemap | Built |
| WCAG 2.1 AA | Automated axe-core checks pass in light and dark mode. Manual keyboard and screen-reader testing is still needed |
| Text size, contrast mode, skip link, screen reader page | Built |
| Privacy, terms, copyright, linking, accessibility and content policies | Drafted. NCRPB to approve |
| State Emblem and NCRPB logo | NCRPB to supply; replace `src/assets/img/icon.svg` in `src/_includes/base.njk` |
| Web Information Manager and contact details | NCRPB to supply; edit `src/pages/feedback.njk` |
| Security headers, no third-party calls, no inline scripts | Built. Headers take effect on the NIC server, not on GitHub Pages |
| Security audit by a CERT-In empanelled auditor | To be done on staging |
| Accessible PDFs | The three PDFs have not been checked |
| STQC certification | After launch |

## Credits

Fonts: Anek and Mukta by Ek Type (SIL Open Font License). Map: Leaflet (BSD 2-Clause). Search: Lunr (MIT). District boundaries: DataMeet, CC BY 2.5 India.
