# Gotchas (part 2 of 2)

Moved word for word from `AGENTS.md` on 2026-12-15 so `AGENTS.md` stays short enough for every agent to load whole. These rules still apply. The short working rules are in [`AGENTS.md`](../../AGENTS.md); every moved section is listed in [the index](README.md).

## Gotchas
- Neighbor port corrections (`correctLinkPort`) apply to the diagram and to `liveFor()` neighbors;
  keep both in step.
- Messages (`toast`) are a popover in the top layer so they show over dialogs; don't move
  `#toast` back into normal flow.
- Ports the data does not name: a link with an empty port ends on its own point on the device edge (`slot.unknown`,
  label "port ?"), never on `dev.slot('')`. `siteMapModel` first fills an empty far port from the far device's
  interface alias that the near port's description names (one match only, not already used).
- Full-window layout (owner request): `main` has no max-width; the diagram view (`main.diagram-main`) hides the file
  notice and source row, keeps one row of page tabs (scrolling sideways), a slim title bar and an edit bar whose arrange
  and line bars sit inline, so the drawing gets most of the height.
- Keep one design language: side panels use `.side-panel-body` with `.device-info-row`
  label/value rows, details drawers use `.detail-summary`/`.detail-cell`, and lists in
  narrow panels are rows (`.site-link-row`), never multi-column tables.
- Release executables are signed in CI (Azure Artifact Signing, OIDC, `docs/CODE_SIGNING.md`). Signing changes
  the EXE bytes, so the portable ZIP and SHA256SUMS are rebuilt after signing; keep that order if the packaging
  steps move. Never add a client secret or certificate file to the repository or its secrets.
- `index.html` is the single-file build: never edit code or styles in it. The app's own code lives in
  `webview/app.js` (UI controller), `app.css` (styles), `core.js` (SWCore parser), `importers.js`, `demo.js` and
  `ui_pickers.js`, plus the feature modules (`webview/*.js`); run `python3 webview/embed_features.py` after editing
  any of them (CI fails on drift). Only the page markup and the small theme/matrix scripts and styles stay in
  index.html itself.
