# Agent rules index

The detailed rules that used to live in [`AGENTS.md`](../../AGENTS.md), moved word for word on 2026-12-15 so `AGENTS.md` stays short enough for every agent to load whole (at most 16,000 characters). Nothing was deleted and these rules still apply. Before you change a feature, search this folder for the feature, file or function you are touching and read what it says.

## Adding a rule

Give a new rule the next free number (rule 1 if `rules/` does not exist yet), put its full text in `rules/` (ten rules per file: `001-010.md`, `011-020.md` ..., each rule headed by `<a id="rule-N"></a>` and `## Rule N: <title>`) and add its line under "Numbered rules" below, in the same pull request. Numbers never change or get reused. To change a moved section, edit its file here. Add a short line to `AGENTS.md` only when every change needs the rule; CI fails when `AGENTS.md` grows past 16,000 characters (`docs/REPOSITORY_STANDARDS.md` section 5).

## Sections still in AGENTS.md

- [Standing release rules](../../AGENTS.md#standing-release-rules)
- [Repository standards (all contributors and AI tools)](../../AGENTS.md#repository-standards-all-contributors-and-ai-tools)
- [Cloud agent handoffs](../../AGENTS.md#cloud-agent-handoffs)

## Numbered rules

- [Rule 1](rules/001-010.md#rule-1): the client report and client workbook share one data path and one set of report options; the workbook never writes formulas.
- [Rule 2](rules/001-010.md#rule-2): Content-Security-Policy in `index.html`; add exactly the source a feature needs, with a test.
- [Rule 3](rules/001-010.md#rule-3): the Windows build is skipped for docs-only changes and already-released versions (`scripts/windows_build_needed.py`).
- [Rule 4](rules/001-010.md#rule-4): the Troubleshoot page works on plain device descriptions built in index.html; address and route logic stays vendor-neutral in troubleshoot.js.
- [Rule 5](rules/001-010.md#rule-5): make every review with `reviewFor()` so your own rules and lifecycle notes are included; evidence never shows the raw matched line.
- [Rule 6](rules/001-010.md#rule-6): the Plan page reuses the Troubleshoot device descriptions; planning.js loads after troubleshoot.js.
- [Rule 7](rules/001-010.md#rule-7): workspace files reuse the update snapshot; never store secrets when they are to be left out.
- [Rule 8](rules/001-010.md#rule-8): when a Visio problem is fixed, add a check for it to visio_check.js with a test that breaks the file that way.

## Moved sections

- [Gotchas (part 1 of 2)](gotchas-1.md)
- [Gotchas (part 2 of 2)](gotchas-2.md)
- [Retired: the app's own network diagram](retired-network-diagram.md) (reference only; the code was removed in 5.78.0)

## Gotchas: what each part covers

[Part 1](gotchas-1.md):

- Network diagram (owner decision, 5.72.0, made the default in 5.78.0): the app draws its diagrams wit…
- Site map links (owner request: ports must be clear and never sit on a line): `SWSiteMap.layout` give…
- Site map like a monitoring map (owner request, 5.75.0: "like Auvik"): every `siteMapModel()` link ge…
- Site map link clean-up (`siteMapModel`): a neighbour on a logical interface (`logical()`: VLAN/loopb…
- Site overview link checks (`SWSiteOverview.linkChecks(models, links, {key, isSwitch})` in site_overv…
- CLI dialects with Cisco-like interface names (Arista EOS, Huawei VRP) must be
- `tests/mikrotik-tests.cjs` compares every fixture with the 5.13.0 baseline;
- The GitHub releases API allows 60 unauthenticated requests per hour per IP,
- Pages that stack several panels must be excluded from the `list-view` layout
- The detailed network map renderer already has a `collapsed` variable in scope;
- Neighbor ports from monitoring exports can be wrong; `correctLinkPort()` in index.html
- Device names and IPv4 addresses in tables and detail rows become `.entity-link`
- `site_map.js` layout keeps its own copies of devices in `layout.nodes`; anything added to
- Site links come from `siteMapModel()`: imported links, then `configLinks()` (described
- Supplementary data (`webview/evidence.js` parsing, `webview/site_map.js` layout) is
- Auvik uses placeholder port names ("Some Interface", "Wired Interface"); treat them as
- Pages that scroll as a whole must not contain vertical scroll areas (nested scrollbars
- Headers are pinned by `pinHeaders()` after every `renderContent()` on pages that scroll
- Elements that use `display:flex` (such as `.site-link-row`) override the `hidden`
- Dropdowns are in-app (owner request): the `ui-pickers` script at the end of index.html opens a style…
- Repository move (5.75.1; feed on TechSavageWorks from 5.77.0): the updater accepts release downloads under `TechSavage1989` or `TechSavag…
- The updater UI (`updateCardBody`, `updateWhatsNew`, `updateTransfer` in index.html) renders release
- Hardware from ports (owner request: no blank faceplates): `portsModel()` in hardware.js names the mo…
- Links from configurations (`configLinks` in index.html): only the closest name matches count, LAG

[Part 2](gotchas-2.md):

- Neighbor port corrections (`correctLinkPort`) apply to the diagram and to `liveFor()` neighbors;
- Messages (`toast`) are a popover in the top layer so they show over dialogs; don't move
- Ports the data does not name: a link with an empty port ends on its own point on the device edge (`s…
- Full-window layout (owner request): `main` has no max-width; the diagram view (`main.diagram-main`) …
- Keep one design language: side panels use `.side-panel-body` with `.device-info-row`
- Release executables are signed in CI (Azure Artifact Signing, OIDC, `docs/CODE_SIGNING.md`). Signing…
- `index.html` is the single-file build: never edit code or styles in it. The app's own code lives in
