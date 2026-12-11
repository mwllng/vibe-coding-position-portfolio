# Trust takes more than code

Independent Vibe Coding position portfolio by Lingling Wang. This is a separate static Site, with its own repository and hosting identity. It does not change or deploy the surrounding personal portfolio.

## Public links

- Website: https://mwllng.github.io/vibe-coding-position-portfolio/
- Source: https://github.com/mwllng/vibe-coding-position-portfolio
- Sites-hosted copy: https://lingling-vibe-position.linglingwang831.chatgpt.site

GitHub Pages publishes the checked-in `dist/` directory automatically when `main` changes. The same workflow can be run manually from the Actions tab. No build or dependency installation is needed.

## Local preview

Serve `dist/` with any static HTTP server, for example `python3 -m http.server 4381 --directory dist`. The page also opens directly from `dist/index.html`.

## Content

The argument examines trust, distributed control, and responsibility through three selected experiments: Adopting My Human, Frienzone, and Finger Arcade. Each case connects making to Hayles, Turing, or Weizenbaum. A synthesis section connects the three cases and readings into one position. Terra Garden Planner and Everglow Christmas Tree remain in a separate Additional experiments section, after the argument and readings, with the same layout, screenshots, journal context, and live links. The source appendix covers only the six original projects in the supplied Vibe Coding Slide Deck. The Boat, Hollow, and Before Your Eyes are inspirations rather than the author's Git projects and are not included as project evidence.

Screenshots were extracted from the supplied PDF. Text synthesizes the author's journals and recorded design decisions, with AI assistance and the author's stated preference for a more cautious position. No user testing outcomes or product adoption claims are inferred. Review first-person prose before submitting as coursework.

Four linked GitHub repositories are private; their visibility has not changed. The argument includes readable summaries so it does not depend on source access. Everglow's original hosted Site was located separately from its local Git history, which has no configured remote. Hosted access and browser-local memory persistence are labeled on the page.

The owner explicitly authorized making Everglow's hosted Site public for classmates on December 11, 2026. Its source and browser-local persistence model were not changed.

## Interaction and access

All five project presentations share one layout in `dist/projects.css`: title and description, screenshot stage on the left, reflection and project action on the right, then a matching two-column context area. Three selected experiments form the main evidence; two additional experiments follow the synthesis and readings. On phones, every project follows the same stacked reading order. Images use `object-fit: contain` to preserve the full interface. The main evidence index links only the three selected cases.

Native `details` elements expose Git milestones and project history without JavaScript. The small script keeps only one project archive entry open at a time. All content remains available if scripting is disabled. Reduced motion is respected.

`.openai/hosting.json` declares this standalone Site and the static output directory. To incorporate the page into another portfolio later, copy the self-contained `dist/` files and update relative asset paths as appropriate; do not reuse this Site's project ID.

## Verification

- Local HTTP response: 200.
- Browser inspection at 1440, 768, and 390 pixels: no overflow, broken images, console errors, or failing headline checks after revision.
- All internal fragment targets and local image references checked.
- Git archive: mouse and keyboard expansion, collapse, and single-open behavior verified.
- Frontend source lint: 0 failures. Design checker: 0 failures with genuine figure captions excluded from the eyebrow heuristic.
- External source repository access is labeled, not made public. A linked prototype's camera tracking was not retested as part of this portfolio build.
