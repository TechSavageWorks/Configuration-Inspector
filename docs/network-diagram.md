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

## Visio checklist

**Visio checklist** (next to **Visio**) makes the Visio file and checks it in the app before you open it in Visio. The
checks cover what made Visio refuse earlier exports:

- every part Visio needs is in the file (document, pages, window settings, custom properties);
- every XML part is well formed, and every part has the right content type;
- every link between parts leads to a part in the file;
- Visio is told to rebuild the drawing when it opens (the fix for error 271);
- every page is there, named once and sized, and the file has as many pages as the app drew;
- every page has shapes, each with its own ID;
- device shapes use masters with numeric IDs that are in the file and linked from their page (empty shapes in 5.54);
- cables are glued to shapes on the same page.

A failed check names the part at fault. Below the checks are six things to look at in Visio itself, which no file check
can see: the file opens without a repair or error message, the page tabs (named), front panels instead of empty boxes,
cables staying attached when a device is dragged, labels readable at 100%, and print preview. Tick them as you go; the
ticks are kept for the open site until the app is closed. **Download Visio file** saves the file that was checked.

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
