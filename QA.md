# Delivery checks

## Production and source

- Production build completed: English/French homepages, five case studies in each language, a 404 page and self-hosted assets.
- Five Node tests pass: translation-key parity and project content; complete case studies; real navigation/CV and no fake form; local asset/route integrity and CV byte equality; HTTP serving beneath a `/portfolio/` repository subpath.
- JavaScript syntax checked for the application and rendering modules.
- Canonical links, language alternates, absolute social images and the sitemap are built using the actual GitHub Pages URL supplied by the deployment action.
- GitHub Pages workflow action versions were checked against official release tags. The `base_url` output used from `configure-pages` was confirmed in its action manifest. The remote build, tests and deployment jobs have passed.

## Browser checks

- English default content and first-visit light theme checked.
- French navigation, translated case studies, page titles and descriptions checked.
- Language and dark-theme selections persist after navigation and refresh.
- Desktop, tablet and mobile layouts inspected at 320, 390, 768 and 1440 CSS pixels. English home, pfSense and Fakhama were checked across all four widths; the six French views were inspected across the same range. No horizontal overflow remained in the observed states.
- An initial overflow in Fakhama's typographic overview was corrected and rechecked.
- Project filters show the appropriate development/security projects.
- Mobile menu opens and closes, and closes after selecting a navigation link.
- Project-image dialogs open, support Escape and return focus to their trigger.
- Copy-email action reports successful copying in the browser. The email action is a real `mailto:` link.
- The French CV download was triggered in the browser and matched the supplied PDF. Automated tests now check both language-specific downloads, including their HTTP response bytes on homepages and project pages beneath a repository subpath.
- No broken source images or browser-console errors/warnings were found in the final observed views.
- The mobile hero retains the Contact action alongside project exploration and CV download.

## Content and scope

- UCA dates remain summer 2026, two months. No PFE availability dates have been added.
- Original project screenshots are used without inventing dashboards or results.
- pfSense prevention claims and ChainSOC evidence claims preserve the documented limits. Proposed improvements are labelled separately.
- Fakhama and TOMOBILTEK have typographic previews, not fabricated app screenshots. Only verified repository links are shown.
- The original CV source, PDF and backups were not modified by this website project.

Saved browser captures are in the local `qa/` folder. This was browser/manual and automated route/content testing, not a formal WCAG certification, exhaustive device lab or Lighthouse benchmark. The source is now pushed to `IsmailErra/IsmailErra.github.io`; GitHub Pages is configured to use the included Actions workflow.

## English CV update

- English CV translated from the latest French LaTeX source, with the same verified facts, portrait, one-page design and selected projects/certifications. Original French source and PDF unchanged.
- XeLaTeX compiled twice without layout warnings. PDF verified as one A4 page; rendered page inspected for legibility, overlap and clipping.
- Standard and raw `pdftotext` extraction both preserve the technical content and logical section order; visible glyph bounds fit within the page.
- English pages use the English PDF; French pages retain the original French PDF. Both assets are byte-checked against their source PDFs by the build tests.
- LaTeX sources and portrait are included in `cv/` for future editing; production pages only serve PDFs from `public/assets/`.
