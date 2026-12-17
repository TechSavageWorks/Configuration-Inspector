# Network diagram

**Network diagram** (sidebar, under **Site map**) draws documentation pages for the site from the configurations and
monitoring exports you have open. Since 5.78.0 it is a regular feature: it uses the same diagram engine as
NetworkDiagramStudio, so both apps draw the same pages from the same files.

## What it draws

- **Network page:** firewalls, switches and access points with their front panels and numbered ports where the model's
  layout is known, the cables between them with the port at each end, and a legend of connection types.
- **Site map page,** one **Port map** sheet per switch (front panel, VLAN key and a port inventory table), **Wireless
  connections** pages and **VLANs and routing** pages.

The pages are drawn in the background the first time you open the page, so you can keep using the app while a large
site is drawn. They are drawn again when you open or close a file.

## Choosing what is drawn

- **Access points** draws the access points cabled to the drawn devices.
- **Every other device** draws every device a monitoring export lists, not only the devices you opened configurations
  for. It starts ticked when fewer than two configurations are open, because one switch alone says little; untick it to
  draw only the configured devices.

## Downloads

- **Visio:** every page in one editable Visio (.vsdx) file.
- **This page (SVG):** the page shown, as a picture.
- **Printable pages:** one HTML file to print or save as PDF.
- **Edit in NetworkDiagramStudio:** a project file to open in NetworkDiagramStudio when you want to move devices and
  cables by hand.

## Limits

- The pages cannot be edited inside Config Inspector; use **Edit in NetworkDiagramStudio** for that.
- Links and devices added by hand under **Site map > Edit links** are shown on the Site map, not yet on these pages.
- A configuration restored from an earlier session without its original text is not drawn; open the file again.
- A file NetworkDiagramStudio cannot read is listed under the import notes below the page instead of being drawn.

## The earlier diagram tool

Config Inspector 5.75.1 and earlier had a diagram tool of its own (switched off from 5.69.0), with an editor, vendor
Visio stencils and hardware packs. It was removed in 5.78.0 in favour of the shared engine. Stencil files, hardware
packs and diagram edits saved by it are no longer used. Its code is in the repository history at tag `v5.75.1`, and
the owner's requests for it are kept for diagram work in
[agents/retired-network-diagram.md](agents/retired-network-diagram.md).

## For developers

- `webview/nds_engine.js` is generated from NetworkDiagramStudio by `python3 scripts/sync-nds-engine.py <NDS checkout>`;
  fix drawing problems in NetworkDiagramStudio and sync, never edit the generated file.
- The page is `ndsPage()` in `webview/index.html`; the engine runs in a worker (`ndsCall`, `ndsJob`).
- Test: `node tests/nds-diagram-browser.cjs`.
