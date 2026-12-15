# Gotchas (part 2 of 2)

Moved word for word from `AGENTS.md` on 2026-12-15 so `AGENTS.md` stays short enough for every agent to load whole. These rules still apply. The short working rules are in [`AGENTS.md`](../../AGENTS.md); every moved section is listed in [the index](README.md).

## Gotchas
- Diagram editor drags go through `dragPoint()` (Shift locks to one axis); link type speed and cable
  type live in `kindStyle()` with the rest of the style, so legend and lines stay in step.
- Label bands are per device (`d.bt`/`d.bb`, from `bandFor`); never use the `BAND` constant for
  plate geometry. A split diagram's first page must keep every device below the focus.
- Neighbor port corrections (`correctLinkPort`) apply to the diagram and to `liveFor()` neighbors;
  keep both in step.
- Device details are stacked with the device (owner request): name above the faceplate, model
  and address below (`HEAD`/`FOOT` inside `dev.h`, `drawHeader`, `fitHeader`). Don't bring back
  a side label column; keep port `py` offsets including `HEAD`.
- Messages (`toast`) are a popover in the top layer so they show over dialogs; don't move
  `#toast` back into normal flow.
- Device sizes (owner request, like NDS's device scale): edits `scale[key]` and `scaleAll`. `render()` scales a
  device after its planners and `fit()` (`d.s`; unscaled values in `d.u` and each slot's `u`) and draws it unscaled
  through `unscaled()`, then `scaleShapes()`. Code that reads device-relative geometry after that step gets scaled
  values; drawing code gets unscaled ones. Linked ports stay at least a grid step apart (the size is clamped).
- Pages by hand (owner request): edits `pages[key]=n` (2, 3, ... with no gaps) and `pageRows[n]`; `diagram()` with
  `o.page` keeps that page's devices, and every link between pages ends at an off-page reference on both pages
  (role `offpage`: an endpoint on faceplates, an `off:<key>` box with `ref:true` on box pages). Those pages follow
  the main page in tabs and downloads and are edited with the same edits (each device is on one page).
- Editor selection (owner request): Shift/Ctrl-click adds on press and removes on release without a move, so a
  Shift-drag still moves the selection; Shift locks to the axis the first few pixels chose (`d.axis`). A click that
  selects must refresh the edit bar (`renderContentBar`).
- Port maps (owner request: the sheet layout of the owner's switchport diagram builder, but the app's own
  faceplates, never the builder's squares): `portMapPages` draws one sheet per device with `drawPlate` (NDS panels,
  NDS chassis, stencils, classic plates) and `fills` entries `{vlan:true,...}` that `vlanMark` draws on each jack:
  native VLAN fill (`vlanColors`, one colour per VLAN on every sheet), tagged dots, voice diamond, trunk outline
  (`TRUNK_COLORS`), black stack ports (`hw.links`). The port table lives on separate `inventoryPages` (page choice
  `inventory`). Sheets use `sheetPage`; `Flow.make` builds custom pages; `portPos` already includes the group's x.
- Ports the data does not name: a link with an empty port ends on its own point on the device edge (`slot.unknown`,
  label "port ?"), never on `dev.slot('')`. `siteMapModel` first fills an empty far port from the far device's
  interface alias that the near port's description names (one match only, not already used).
- Stack ring cables (internal, not straight drops) choose their sides together (`rings`, every assignment for up to
  10 cables) by the fewest crossings with each other and with side links; on a side the shorter span takes the inner
  lane. Watch `var` names in the stack planner: it shares one function scope (`n` is the member count).
- Shortest paths (owner request: no climbing over a device only to come back down): `diagram()` re-renders with
  `view.sides` (per `device|port>far` key) when a stack's or chassis' cheapest edge, judged from the drawn geometry
  (moves included), differs from the row-based one; `o.rowSides` turns it off for tests. The header strip is measured
  from the topmost drawn device, not row 0, so moved layouts keep the space above them usable.
- Doc page tabs: pages whose titles differ only by " (n)" or " (continued)" are one tab that scrolls through them
  (`docGroups`/`stackPages` in index.html; "Visio page" exports `shown.stack`); wireless pages keep numbered tabs.
- Port inventory rows group consecutive ports with identical settings ("1/1-49 (49)"); keep every cell single-line
  (an unknown admin state shows only the link counts), or the pages multiply again.
- Side exits (owner request: no loops over or under a stack moved beside the device it joins): `view.sides` may give a
  stack terminal 'left'/'right' (chosen with top/bottom by the shortest-path pass; chassis keep top/bottom). Such a
  terminal has `t.exit`, keeps `t.side` = its row's direction, gets a gap track (`gy`) but no side lane, and `geo()`
  starts its route beside the stack at the gap height heading out (`exitY`; the first routed run is moved from the
  grid row onto `exitY`, `sideEntry` puts its label beside the stack).
- Full-window layout (owner request): `main` has no max-width; the diagram view (`main.diagram-main`) hides the file
  notice and source row, keeps one row of page tabs (scrolling sideways), a slim title bar and an edit bar whose arrange
  and line bars sit inline, so the drawing gets most of the height.
- Side entry (owner request): after routing, a stack link whose route passes beside the stack at its member's gap height
  leaves the gap straight out sideways (or with one turn to a horizontal run of its route) instead of using the side lane
  to the top or bottom edge; kept only when shorter with no added crossing or overlap; `g.sideEntry` moves the port
  label beside the stack. Hand-moved links take their labels along (`follow` in the label pass).
- Layout choice with Fit to drawing: the smallest square (`max(w,h)`) plus 40 per hop, 40 per bend and 0.5 per px of
  link (`rate` in `diagram()`); fixed sheets keep the largest print. Tidy links (`o.tidy`/`edits.tidy`, the edit
  bar's button) routes in `view.routeOrder` 0-3 and keeps the cleanest drawing.
- No pointless jogs: a cleanup pass after the side entry removes a short step (<= 4 grid steps) between two runs going
  the same way, either orientation and every style, when that adds no crossing or overlap and the two changed
  stretches pass no device (`vClear`, `boxHit`); jogs that avoid a crossing stay. Chassis leader steps on one module
  never share a height (`byPl` pass), whatever edge their links leave by; zones join rows within 2 px.
- Unknown ports end on a dashed "?" jack drawn at the edge point. Port map sheets put Trunks / LAGs and Port
  descriptions under the VLAN key when they do not fit under the ports (`GX`/`GW`/`GP`); faceplates shrink for them
  only when neither place has room. Member bars are 13 px with 3 px between members.
- VLANs and routing lists each address once: VLAN interfaces in the VLANs table, routed ports in the port inventory
  (when it is on), the rest under "Other routed interfaces".
- Endpoint fans (owner request: no needless bends or crossings): after routing, a device's links to its row of
  endpoints are rebuilt as Z shapes in the band between them (`fan` pass after `straightenEnd`); the track order is a
  search over the pairwise cost `W` (line i nearer the device than line j), kept only when it adds no crossing, bend
  or overlap (`clash`, `bendsOf`, `clearRun`). Endpoint rows then shift a few grid steps (a small DP over the row) so no
  box's link lines up end to end with another link's port column; a box straight over its own port never moves.
  `tests/diagram-variety-tests.cjs` checks right angles on every line (an NDS chassis lane must be `snap`ped against
  its own plate's x, not the column's first plate) and AP fans on a middle stack member.
- Keep one design language: side panels use `.side-panel-body` with `.device-info-row`
  label/value rows, details drawers use `.detail-summary`/`.detail-cell`, and lists in
  narrow panels are rows (`.site-link-row`), never multi-column tables.
- Release executables are signed in CI (Azure Artifact Signing, OIDC, `docs/CODE_SIGNING.md`). Signing changes
  the EXE bytes, so the portable ZIP and SHA256SUMS are rebuilt after signing; keep that order if the packaging
  steps move. Never add a client secret or certificate file to the repository or its secrets.
- `index.html` embeds the `webview/*.js` modules; run
  `python3 webview/embed_features.py` after editing them (CI fails on drift).
