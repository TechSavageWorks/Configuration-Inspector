<p align="center">
  <img src="docs/images/logo.png" width="112" alt="Configuration Inspector logo: a document with a network tree and a magnifying glass on a dark navy tile">
</p>

<h1 align="center">Configuration Inspector</h1>

<p align="center"><b>Explore saved network configurations, follow object relationships and compare snapshots, all locally on your computer.</b></p>

<p align="center">
  <a href="https://github.com/TechSavageWorks/Configuration-Inspector/releases/latest"><img src="https://img.shields.io/github/v/release/TechSavageWorks/Configuration-Inspector?label=latest&color=1765c5" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Windows-x64-0b1f43" alt="Windows x64">
  <img src="https://img.shields.io/badge/runtime-WebView2-0b1f43" alt="Microsoft Edge WebView2 runtime">
  <img src="https://img.shields.io/badge/analysis-local-ff8b17" alt="Local analysis">
  <img src="https://img.shields.io/badge/code-signed-08b9f2" alt="Code-signed">
</p>

<p align="center">
  <a href="#download">Download</a> · <a href="#getting-started">Get started</a> · <a href="#features">Features</a> · <a href="#screenshots">Screenshots</a> · <a href="#updates-and-settings">Updates</a> · <a href="#development">Development</a>
</p>

<p align="center">
  <img src="docs/images/hero.png" width="900" alt="Configuration Inspector main window">
</p>

## Features

Configuration Inspector is for network engineers who need to understand, review and compare saved switch, router and firewall configurations without touching the devices.

<table>
  <tr>
    <td width="33%" valign="top"><h3>🔎 Find settings</h3>Browse recognized sections, follow related objects and search everything, with the original source one click away.</td>
    <td width="33%" valign="top"><h3>🔌 Interfaces</h3>Physical port layouts, VLANs, interface groups and device information where the export has the detail.</td>
    <td width="33%" valign="top"><h3>🗺️ Site map and diagrams</h3>Open several configurations and monitoring exports to see a whole site and its links, and download it as Visio pages.</td>
  </tr>
  <tr>
    <td valign="top"><h3>⚖️ Compare</h3>Compare snapshots object by object or line by line, then copy a plain-language change summary.</td>
    <td valign="top"><h3>📋 Review and report</h3>Configuration review findings, exports with redaction, a printable client report and an Excel workbook.</td>
    <td valign="top"><h3>🔒 Local and safe</h3>Configurations are analyzed on your computer, sensitive values are masked, and updates are signed and verified.</td>
  </tr>
</table>

### Explore a configuration

- **Find useful settings:** browse recognized configuration sections and follow related objects without losing access to original source.
- **Understand interfaces and topology:** inspect physical layouts, VLANs, interface groups and device information where the export provides enough detail.
- **Global search:** search every original field, parsed object, section and source line of the active configuration, and supplementary data too.

### See a whole site

- **Site overview:** open several configurations and compare their NTP, DNS, syslog, SNMP, local users and spanning-tree settings, VLAN names, shared subnets and duplicate IP addresses on one page, and check both ends of each link for mismatched native VLANs, trunk VLANs and link aggregation.
- **Add live network data:** open Auvik site or device reports (.xlsx or .csv) and show command output (routes, interface status, LLDP / CDP neighbors, MAC and ARP tables). The app draws a **site map** of firewalls and switches with the ports that connect them (device icons, link types, VLANs on each end of a link, attached-device counts, map views, export), and adds link state, neighbors and the devices seen on each port to the matching configuration.
- **Network diagram:** network, site map, port map, wireless and VLAN pages drawn from the open files by the same engine as NetworkDiagramStudio, downloaded as an editable Visio file, SVG or printable pages.
- **Visio checklist:** checks the Visio file before you open it (every part present, well-formed XML, links between parts, masters, page names and sizes, shape IDs, cables glued to shapes) and lists the six things to look at once it is open in Visio, with tick boxes.

### Troubleshoot

- **Find an address:** enter an IPv4 address to see which interface it is configured on, which connected subnets and VLANs contain it (with their gateway address), the route each open device would use to reach it, the firewall address objects that include it, and, from imported ARP and MAC tables, its MAC address and the switch port it was seen on.
- **Trace a path:** enter a source and a destination to follow the traffic hop by hop through the open configurations: the source's gateway, each device's connected subnet or route (longest match, VRF aware; routes and route policies that name address objects or groups are resolved), and where it ends: delivered, dropped for lack of a route, handed to a next hop outside the open devices, or caught in a routing loop. Shut-down interfaces, matching policy routes and an unclear gateway are pointed out. Firewall rules and NAT are not checked.

### Keep your work

- **Workspace file:** save everything open (configurations, monitoring and show-command data, site map edits, report options, the open comparison and the current page) in one `.ciworkspace` file, and open it later or hand it to a colleague. Passwords and keys are left out unless you choose to keep them.

### Plan

- **Find free subnets:** give a range (10.20.0.0/16) and a size (/26, or "50 hosts") to list the blocks that no open configuration uses yet, with the subnets already used in that range and where. A route that covers the whole range is treated as a summary, not as a subnet in use.
- **Free addresses in a subnet:** see which addresses in a subnet are taken (interfaces, route next hops, host address objects and ARP entries from live data, each with where it was seen) and the free ranges.
- **VLAN IDs:** every VLAN ID used across the open devices with its names, IDs that carry different names on different devices, and the next free IDs (1002 to 1005 are skipped).
- "Free" means not seen in the open files: check DHCP leases, devices that are not open and your IP plan before using an address.

### Compare and report

- **Compare snapshots:** inspect matched objects and their properties side by side, or compare configuration text/files with aligned lines and synchronized scrolling. Copy a plain-language **change summary** for a ticket or change record.
- **Review findings and export:** inspect configuration review results, including unused objects, undefined or unused VLANs, access ports in VLAN 1 and trunks that carry every VLAN, and create reports for further analysis.
- **Client report:** a printable report that summarizes every open configuration: devices, port usage, VLANs, IP addresses and findings.
- **Client workbook (Excel):** the same report as an .xlsx workbook, with a summary sheet and one sheet each for ports, logical interfaces, VLANs, IP addresses and findings, with frozen, filterable headings.
- **Your rules:** add review checks of your own (a configuration must include, or must not include, a line or a /pattern/, for every device or only those whose vendor, model or name you give) and lifecycle notes (end-of-sale and end-of-support dates for a model or firmware version). They show up in the configuration review, review exports, the client report and the workbook. Export them to a file to back them up or share them.
- **Report options:** choose the title, who it is prepared for, which devices and sections to include, all ports or only those in use, and which finding levels to show. Both the report and the workbook follow them.

Imported configurations are analyzed **locally**. Optional device-specification downloads request public hardware definitions without sending configuration contents. A built-in Content-Security-Policy keeps text from an imported file from loading or sending anything outside the app.

## Screenshots

<details>
<summary>Site map built from an Auvik site export</summary>

<img src="docs/images/site-map.png" alt="Site map with a firewall, core switch and access switches">

</details>

<details>
<summary>Network diagram drawn from a configuration and a site export</summary>

<img src="docs/images/network-diagram.png" alt="Network diagram page: a firewall, core switch, three access switches and a printer, with the port at each end of every cable">

</details>

<details>
<summary>Port map sheet of the Network diagram</summary>

<img src="docs/images/network-diagram-pages.png" alt="Port map sheet of the core switch with its front panel, VLAN key and port inventory table">

</details>

<details>
<summary>Visio checklist</summary>

<img src="docs/images/visio-checklist.png" alt="Visio checklist window: ten file checks passed, then six steps to check in Visio">

</details>

<details>
<summary>Interfaces at a glance with stack member port layouts</summary>

<img src="docs/images/interfaces-at-a-glance.png" alt="Interfaces at a glance with stack member port layouts">

</details>

<details>
<summary>Aligned text comparison with change map</summary>

<img src="docs/images/compare-text.png" alt="Aligned text comparison with change map">

</details>

<details>
<summary>Configuration review findings</summary>

<img src="docs/images/config-review.png" alt="Configuration review findings">

</details>

<details>
<summary><b>More screenshots</b></summary>

### Find useful settings

<details>
<summary>Configuration sections with related records</summary>

<img src="docs/images/configuration-sections.png" alt="Configuration sections with related records">

</details>

<details>
<summary>Object details with source and copy actions</summary>

<img src="docs/images/object-details.png" alt="Object details with source and copy actions">

</details>

<details>
<summary>Interface table with VLAN membership</summary>

<img src="docs/images/interface-table.png" alt="Interface table with VLAN membership">

</details>

<details>
<summary>Compact interface map</summary>

<img src="docs/images/network-map.png" alt="Compact interface map">

</details>

<details>
<summary>Search results across fields, objects and source</summary>

<img src="docs/images/global-search.png" alt="Search results across fields, objects and source">

</details>

### Site and live data

<details>
<summary>Live link state and neighbors on the interface table</summary>

<img src="docs/images/live-interfaces.png" alt="Interface table with live link state and connected devices">

</details>

<details>
<summary>Plain-language change summary</summary>

<img src="docs/images/change-summary.png" alt="Plain-language change summary">

</details>

<details>
<summary>Common settings, VLANs and addressing across every open configuration</summary>

<img src="docs/images/site-overview.png" alt="Site overview comparing settings across three switches">

</details>

### Compare, review and export

<details>
<summary>Side-by-side configuration object comparison</summary>

<img src="docs/images/compare-configurations.png" alt="Side-by-side configuration object comparison">

</details>

<details>
<summary>Convert and export with redaction</summary>

<img src="docs/images/convert-and-export.png" alt="Convert and export with redaction">

</details>

<details>
<summary>Printable client report</summary>

<img src="docs/images/client-report.png" alt="Printable client report">

</details>

<details>
<summary>Troubleshoot: find an address</summary>

<img src="docs/images/troubleshoot.png" alt="Troubleshoot page showing the connected subnets, routes and ARP entry for 10.0.10.25">

</details>

<details>
<summary>Troubleshoot: trace a path</summary>

<img src="docs/images/troubleshoot-trace.png" alt="Path trace from 10.0.10.25 to 8.8.8.8 through a core switch and a router">

</details>

<details>
<summary>Save workspace</summary>

<img src="docs/images/save-workspace.png" alt="Save workspace dialog with the file name, what the file will hold and the option to leave out passwords and keys">

</details>

<details>
<summary>Plan: find free subnets</summary>

<img src="docs/images/plan.png" alt="Plan page listing the free /26 subnets in 10.20.0.0/16 and the subnets two switches already use">

</details>

<details>
<summary>Plan: free addresses in a subnet</summary>

<img src="docs/images/plan-addresses.png" alt="Free address ranges in 10.20.0.0/24 and the three addresses in use, with where each was seen">

</details>

<details>
<summary>Your rules: your own review checks</summary>

<img src="docs/images/own-rules.png" alt="Your rules page with three review rules, their severity and whether each one has a finding on the open SonicWall demo">

</details>

<details>
<summary>Your rules: lifecycle notes</summary>

<img src="docs/images/own-rules-lifecycle.png" alt="Lifecycle notes for a firmware version and a model, with end-of-support dates and replacement">

</details>

<details>
<summary>Your rules in the configuration review</summary>

<img src="docs/images/own-rules-review.png" alt="Configuration review filtered to Lifecycle, showing that firmware 7.1.2 reaches end of support in 195 days">

</details>

<details>
<summary>Report options for the client report and Excel workbook</summary>

<img src="docs/images/report-options.png" alt="Report options dialog with title, devices, sections, port and finding choices">

</details>

</details>

## Download

<p>
  <a href="https://github.com/TechSavageWorks/Configuration-Inspector/releases/latest"><b>⬇️ Get the latest release</b></a> · <a href="https://github.com/TechSavageWorks/Configuration-Inspector/releases">All releases</a>
</p>

| File | What it is |
| --- | --- |
| `Config_Inspector_Portable.zip` | Portable package for Windows x64: `Config_Inspector.exe` with launch instructions and third-party notices. Extract it and run the program. |
| `Config_Inspector.exe` | The signed program on its own. |
| `Config_Inspector.html` | Browser-based edition. It uses browser-managed storage and links to downloads; installation and restart are desktop-only. |
| `Config_Inspector_Icon.svg` | The application icon. |
| `Config_Inspector_Portable.zip.sha256` | Hash of the portable ZIP. |
| `SHA256SUMS` | Hashes of the release files. |

Microsoft Edge WebView2 Evergreen Runtime must already be installed. The ZIP added to 5.18.0 contains that release's exact existing executable; its original downloads and checksum file are unchanged.

## Requirements

| Requirement | Details |
| --- | --- |
| Desktop | Windows x64 with Microsoft Edge WebView2 Evergreen Runtime |
| Installation | One portable executable; use a writable local application folder for updates |
| Inputs | Saved configurations in supported formats; recognition varies by vendor, syntax and export |
| Online access | Required for update checks and optional public hardware definitions, not local configuration analysis |

> **Treat exports as evidence, not live telemetry.** Unsupported syntax remains available in original source and is not interpreted as effective configuration. Missing hardware details or runtime state must not be assumed. Review findings against the device and its vendor documentation before making changes.

Arista EOS and Huawei VRP configuration text is recognized under its own vendor name; Huawei VRP coverage is narrower than the Cisco-style CLI adapters. For feature coverage and limitations, see [network features](webview/NETWORK_FEATURES.txt), [security features](webview/SECURITY_FEATURES.txt), [hardware layouts](webview/HARDWARE_LAYOUTS.txt) and [device specifications](webview/DEVICE_SPECIFICATIONS.txt).

## Getting started

1. Open [the latest release](https://github.com/TechSavageWorks/Configuration-Inspector/releases/latest) and download **`Config_Inspector_Portable.zip`** for Windows x64.
2. Extract all files into a writable local folder and launch **`Config_Inspector.exe`** from there (not inside the ZIP viewer). **Microsoft Edge WebView2 Evergreen Runtime** must already be installed; no companion application files are needed.
3. Open or drag in a saved network configuration. Use the sidebar to explore the recognized sections, interfaces and linked objects.
4. Inspect the original source when a field needs context. Load another configuration when you want to compare snapshots, then export the results you need to keep.

Prefer a browser-based edition? The same release includes **`Config_Inspector.html`**.

## How to use

- **Overview:** opens with a **Device summary** (hostname, vendor, model, firmware, addresses, services and counts), the top review findings, interfaces at a glance and a policy summary.
- **Sidebar:** **Workspace** (overview, device information, review, site overview and comparison), the configuration areas found in the export, and **Source & export**.
- **View source:** on any section page, shows the original configuration lines for that section.
- **Search:** the top search box, **/** or **Ctrl/Cmd+K** searches the active configuration.
- **Site:** **Add files** to open more configurations or monitoring data, then **Site overview**, **Site map** and **Network diagram**.
- **Troubleshoot:** **Troubleshoot** in the sidebar; type an address under **Find an address**, or a source and destination under **Trace a path**, and press **Enter**. Open every configuration on the path with **Add files** first.
- **Plan:** **Plan** in the sidebar; fill in **Find free subnets** (range and size), **Free addresses in a subnet** or **VLAN IDs** and press **Enter**. Open every configuration of the site with **Add files** first so nothing in use is missed.
- **Your rules:** **Your rules** in the sidebar; fill in **Add a rule** (name, **Must include** or **Must not include**, the text or /pattern/, optional **Applies to**, severity) or **Add a lifecycle note** (model or firmware, dates, replacement) and press **Enter**. Results appear under **Config review** in the **Your rules** and **Lifecycle** areas. **Export rules** and **Import rules** move them between computers.
- **Compare:** **Compare configs** in the sidebar, then **Config objects**, **Config text / files** or **Migration validation**.
- **Report:** **Convert & export → Client report**, then **Print or save as PDF**; **Client workbook → Download XLSX** gives the same content in Excel. **Report options** chooses the title, devices, sections, ports and finding levels for both.
- **Recent files:** reopen a recent configuration from the start screen.
- **Save workspace:** **Save workspace** at the bottom of the sidebar writes one `.ciworkspace` file with every open configuration, supplementary data, site map edits, report options, the open comparison and the current page. Open it again with **Add files** (or drag it in) to pick up where you left off. **Leave out passwords and keys** is on by default.

| Keys | What they do |
| --- | --- |
| / or Ctrl/Cmd+K | Search the active configuration |
| F7 / Shift+F7 | Next / previous difference in a text comparison |
| Arrows, Page Up/Down, Home/End | Move through the focused change map |
| Esc | Leave the full-screen site map |

<details>
<summary><b>Pages, sidebar and interface map</b></summary>

The **Overview** opens with a **Device summary**: hostname, vendor and OS, model or stack, firmware, serial number, management address, default gateway, DNS, NTP, syslog, time zone and domain, with port usage, VLAN, route or rule and finding counts. The top review findings, interfaces at a glance and policy summary follow. Original export fields and file details sit in collapsed sections on **Device information**. On any section page, **View source** on the file line shows the original configuration lines for that section. Long port lists are shortened to ranges such as `Gi1/0/1-20`, and the full list appears on hover.

Interfaces at a glance shows all interfaces by default, including unused ports and logical interfaces. Use **Hide unused** within a group to condense it, and **Show unused** to restore the full view. Loading a configuration starts with all interfaces visible.

Reopen a recent configuration from **Recent files** on the start screen (desktop app, Microsoft Edge and Google Chrome). In **Convert & export**, **Client report** creates one printable HTML document for every open configuration; open it and choose **Print or save as PDF**. **Client workbook** saves the same content as an Excel workbook, and **Report options** chooses what both include. The sidebar groups pages into **Workspace** (overview, device information, review, site overview and comparison), the configuration areas found in the export, and **Source & export**. Click a section heading to collapse it; the choice is remembered, and the section holding the current page always stays open. Hover over an item for a short description.

In the **Interface map**, every group (port types, VLAN interfaces, zones, connected devices) and every interface with subinterfaces starts collapsed, so the map opens as a short overview. Click a group heading to expand or collapse it, or use **Expand all** and **Collapse all**, in both the detailed and compact maps. Searching or filtering by zone opens the groups that contain matches.

Headers stay at the top while you scroll: page tabs, each panel's title with its search, filter and sort controls, and table column headings.

Use the sidebar to move between recognized configuration views, follow object links for context, and compare snapshots before exporting your findings. Consult original source for unsupported or ambiguous settings; this app does not apply changes to devices.

</details>

<details>
<summary><b>Global configuration search</b></summary>

Use the top search box, **/** or **Ctrl/Cmd+K** to search the active configuration
across original fields, parsed objects, native sections, displayed source text
and configuration-derived findings. Results identify their source and context;
**Open object**, **Original field**, **Raw text** and other destination buttons
reveal the corresponding location. **Back to search results** restores the query,
options, selected result and scroll position. **Return to previous view** restores
the previous workspace, including comparison inputs and filters.

Expand **Search options** for All/Any terms, Match case, Whole word and section,
source or context filters. Examples: `uplink "branch office"`, `dns -disabled`,
and `"10.0.0.1" -"backup route"`. Exclusions always reject a matching location;
All/Any combines positive terms within one field, object, finding or source line,
not unrelated locations. Whole word uses Unicode letter/number/underscore
boundaries; punctuation is literal. Regex is intentionally not enabled.

Every non-overlapping occurrence is retained, including repeated matches in one
location. Use the result's Previous/Next controls to inspect each occurrence;
40 matching locations render per page, with no silent result cap. Counts include
**separately labeled representations**, not deduplicated underlying source
statements: an object, original field and source line may represent the same
setting. Source line numbers refer to the safe displayed configuration text;
normalization or missing snapshot source is explained in coverage notes. Raw
source covers all contexts and is labeled accordingly, rather than assigned to
a context without proven source mapping. Unknown
content is searchable where it is retained by the importer and permitted by the
existing masking rules. The app does not infer omitted device state.

Search is local and read-only. Hidden sensitive values are redacted before
indexing, matching and counting; revealing them still requires the existing
visibility control. Indexes/results are invalidated on replacement or masking
changes. Large searches yield to the UI and superseded work is canceled.

</details>

<details>
<summary><b>Site overview</b></summary>

Open two or more configurations from the same site (**Add files**) and choose **Site overview** in the sidebar. A row of tabs at the top (**Settings**, **VLANs**, **Duplicate addresses**, **Shared subnets**, **Device mentions**, **Link checks**, each with its count) shows one section at a time; the page scrolls as one and the tabs and column headings stay at the top. It compares only what the exports contain:

- **Settings consistency:** NTP and DNS servers, DNS domain, syslog and SNMP destinations, SNMP location, local user accounts, time zone and spanning-tree mode. Values that differ from the most common one are highlighted; "Not in export" means the setting is absent from that file.
- **VLANs across devices:** where each VLAN exists, its name and port count on each device, and VLANs whose names differ.
- **Duplicate IP addresses** configured on more than one device, and **shared subnets** that interfaces on different devices belong to.
- **Descriptions naming another device**, such as `Uplink to CORE-SW1`. Running configurations do not include live CDP/LLDP neighbor tables, so the page does not claim physical links. Add neighbor data (below) to see the real links on the **Site map**.
- **Link checks:** both ends of every link between two open configurations are compared, and each finding names the device and port at each end:
  - **Native VLAN differs:** the two ends send untagged traffic in different VLANs.
  - **Trunk VLANs differ:** a VLAN is tagged on one end only, so it does not pass the link (an end that allows every VLAN is not compared).
  - **Trunk on one end only**, **link aggregation on one end only**, and aggregations with a different number of member ports on each side.
  - **Spanning-tree root:** no switch sets a bridge priority, several share the lowest one, or the switch that wins has fewer links than another.
  - Links come from imported neighbor data when there is any, otherwise from port descriptions that name the other device.

</details>

<details>
<summary><b>Supplementary data and the site map</b></summary>

Configurations say how a device is set up; monitoring exports and command output say what was actually connected and up. Open them with **Add files**, drag them in, or paste command output into **Paste**: Neighbours a monitoring tool reports on VLAN interfaces, loopbacks or tunnels are routing neighbours, not cables, so they are not drawn as links, and a switch port reported against both a firewall's data port and its HA heartbeat port is drawn to the data port.

- **Auvik site export** (.xlsx): every device with its type, model, addresses, serial and software, every interface with its link state and neighbor, routes, end-of-support dates and known vulnerabilities.
- **Auvik device report** (.xlsx): one device's interfaces, neighbors, MAC table (FDB), ARP table, routes, networks and CPU / memory. Individual Auvik tables saved as **.csv** work too, as does any CSV with local port, neighbor and neighbor port columns.
- **Show command output** (.txt, .log or pasted): `show ip route` (IOS, IOS-XE, NX-OS, AOS-CX, FortiGate `get router info routing-table`, Linux `ip route`), `show interfaces status`, `show ip interface brief`, `show interfaces description`, `show interfaces`, `show lldp neighbors` (brief and detail, including Arista, AOS-CX and AOS-S formats), `show cdp neighbors` (brief and detail), `show mac address-table` and `show ip arp`. Several commands can be in one file; the hostname in the prompt (`SW1#`) tells the app which device they belong to.

Data is matched to an open configuration by hostname, or by an interface address. Output without a hostname applies to the configuration that is open; you can change the match under **Applies to** on the **Supplementary data** page.

- **Site map** (sidebar, once any file contains links): firewalls at the top, then switches by how far they are from the edge, each with an icon for its kind (firewall, router, switch, access point, printer, camera, phone, server and more). Every link is a right-angled line that ends in a tag on each device showing the port (or ports) it uses there, so the ports never sit on top of the lines; cables between two devices are separate links, each with its own ports, unless an open configuration puts them in the same LAG; a LAG is one thicker link that lists its member ports. Lines are styled by how the link was found, as listed in the legend: **cabled** (reported by LLDP / CDP or a monitoring export, solid), **wireless** (a Wi-Fi port or radio on one end, dotted), **inferred from configurations** (port descriptions, aggregates and default gateways, dashed), **WAN circuits** (dark) and links **added by hand**. Point at a link for a card with every cable between the two devices, with the port, VLANs (native and tagged, from the open configuration or the export), link state and speed at each end; click it for the full connection details. Neighbors that monitoring tools report on a VLAN interface, or on an interface that is down beside the real one, are not drawn as extra cables. Access points and other endpoints are grouped on the switch they connect to as count badges by kind (for example 3 access points, 2 cameras, 1 printer); tick **Show access points** to draw them. Choose **Hybrid view** (every link), **Physical view** (only what the imported data reports) or **Configuration view** (only what the configurations imply), and click any device kind or link kind in the legend to hide or show it. The map fills the window, and the full screen button gives it the whole window (**Esc** to leave). Click a device for its details in a side panel with **Overview** (status, type, model, addresses, MAC addresses, networks, serial number, software, firmware, description, attached devices and connections), **VLANs** and **Ports** (each port's link state, VLANs, description and far end) tabs; double-click a device marked **Config** to open its configuration, and use **Find a device** on large sites. Scroll the mouse wheel over the map to zoom around the pointer, use the **−**, **+**, **Fit** and **100%** buttons, drag the map to move it, and use the download button to export the map as an SVG or PNG picture. **Edit links** fixes what the files don't show: **Add link** draws a cable, **Add device** adds a device without a configuration (a provider router, an unmanaged switch), and **Links** lists every link with where it comes from, to remove the wrong ones. These changes are kept on this computer for the site.
- **Live data on configuration pages:** the **Overview** device summary shows links up, neighbors and CPU / memory; ports at a glance get a green dot for links that are up and an outline for links that are down; the **Interfaces** table adds **Link**, **Connected to**, **Speed**, **Devices seen** and **Errors** columns; and the interface details show everything collected for that port, including MAC addresses with the IP addresses found in any imported ARP table.
- **In the matching sections:** **Routing** adds **Routing table (live)** and **ARP table (live)** tabs, **Switching** adds **Neighbors (live)** and **MAC address table (live)**, and **System & management** adds **Monitoring data (live)**. The **Interface map** shows a live link dot and the neighbor on each interface, plus a **Connected devices (live)** group; map search also finds neighbor names.
- **Linked names and addresses:** device names and addresses in tables, side panels and details (Site overview, duplicate addresses, supplementary data and more) open that device's configuration (at the named interface) when it is open, or its imported details otherwise.
- **Neighbor details:** click a neighbor anywhere it is listed to see its hostname, type, model or platform, IP and MAC addresses, capabilities, serial number and software, and each link to the open configuration with both ports, link state and the remote port's MAC address.
- **Supplementary data** page: a row of tabs at the top. **Files** lists imported files, what was recognized in each and which configuration each applies to (**Applies to**). The other tabs each show one table for the open configuration: **Neighbors**, **Interface state**, **Routing table**, **ARP table** and **Networks**. Site exports add **Network devices**, **Past last support date** and **Known vulnerabilities**. Each table has a filter and shows 100 rows at a time with **Show more**, and the page scrolls as one, with no scroll areas inside it; the tab row stays at the top while you scroll.

Values in these tables (MAC and IP addresses, ports, device names) can be copied by clicking them, and **Copy table** copies the rows shown with their column names for a spreadsheet or ticket.


Supplementary data describes the network when it was collected. It is never merged into a configuration or an export, is kept in memory only, and is cleared with **Clear workspace**. Older `.xls` workbooks are not supported; save them as .xlsx or CSV.

</details>

<details>
<summary><b>Compare configurations</b></summary>

Open **Compare configs** in the sidebar and select a mode. **Migration validation** is for device replacements and vendor changes: put the original configuration on the left and the new one on the right, and it lists everything that is different, missing or only on the new device. The two everyday modes are:

- **Config objects:** choose the left/current and right/comparison configurations
  using files or pasted settings. Review paired objects and original fields;
  filter by added, removed, changed or unchanged state, category and search.
  Matching uses supported vendor, context, type and name. Renames remain
  additions/removals and ambiguous duplicate identities are not guessed. When
  exactly one removed and one added object of the same type and context have
  identical settings apart from the name, both cards show a **Possible rename**
  hint naming the other object; counts and filters are unchanged.
- **Config text / files:** compare loaded configuration source or independent
  UTF-8 files/pasted text. Aligned line numbers, change highlights, synchronized
  scrolling and Previous/Next difference (also F7 / Shift+F7) help review changes.
  Large comparisons render 500 aligned rows per page; navigation crosses pages.
  Bounded alignment may use a clearly labeled approximate fallback.

In **Config objects**, **Change summary** lists every change in plain language (for example `Untagged VLANs: 10 → 30` or `Tagged VLANs: removed 100`), grouped by category, with sensitive values always masked. Copy it or download it as text for a ticket or change record.

Both modes are **read-only**. The double-arrow **Swap sides** button between the
inputs swaps their contents and names; the same control remains between the
compact identity summaries when inputs are hidden. It is keyboard accessible and
works with a single loaded side.
Both modes keep their controls visible while results scroll within the window.
Use **Hide inputs** to reclaim review space without losing either configuration;
the compact summary keeps Current/Comparison identities and filenames visible.
Both sides always support replace, paste and clear. **Use imported** selects any
compatible configuration already open in the workspace, without reopening or
reparsing its file. It is available on both sides in all three views, including
the compact summary when inputs are hidden. Loaded-source masking is preserved;
the picker displays only filenames and configuration identity metadata.
Object results are grouped by
actual categories; expanded original-setting tables scroll independently and
continue into the result list at their boundary.

The text mode's vertical **change map** shows added, removed and changed lines
across the entire aligned comparison, with an outline for the visible area. Click
the map to jump both panes, or focus it and use arrows, Page Up/Down and Home/End.
Press and drag anywhere on the map—track, marker or viewport outline—to scroll
both panes, including across 500-row pages; release or cancel the pointer to stop.
Click/keyboard navigation and ordinary synchronized scrolling remain available.

Config Objects has a **Sections** sidebar and a geometry-based change map. Click a
section to jump within the results; the active section follows scrolling. The
object map reflects real card heights and expanded details, with colors for added,
removed, changed and unchanged objects. Click markers, press and drag anywhere on
the map, or use keyboard navigation. Object sections can be collapsed from their
headings; that choice is retained while switching modes or filters. Collapsed sections show
labeled, per-state counts at the actual heading rather than pretending hidden
cards occupy scroll space. A section bookmark or collapsed map marker expands
the section before navigating. Unchanged objects use neutral markers when the
active filters include them. Both bookmarks and maps describe **this results page
only** and refresh with filters, pagination, resizing or input changes.

The **All original fields** mode also has a change map based on the actual visible
field rows and their added/removed/changed state. Its map is limited to the current
filtered results page and supports click, press-and-drag anywhere and keyboard
navigation. All three modes share the same loader position and centered Swap sides
button. The text mode’s loaded-source secrets control stays in the results toolbar;
it does not shift the loaders or change direct-text acknowledgment rules.

Direct text inputs are limited to 5 MB each and require acknowledgment before
displaying unmasked contents.
Loaded sources follow the sensitive-value setting; masking can hide secret-only
text differences, while object comparison still reports the change. CRLF/LF line
endings compare equivalently; a missing final newline remains visible. These are
comparison tools, not an editor, merge tool or full Notepad++ plugin replacement.

</details>

<details>
<summary><b>Network diagram</b></summary>

**Network diagram** (sidebar, once configurations or monitoring exports are open) draws the site's documentation pages with the same engine as NetworkDiagramStudio, in the background: a network page with front panels and the port at each end of every cable, a site map, a port map sheet per switch, wireless connections, and VLANs and routing. Pick a page from the tabs; scroll to zoom, drag to move, or use **Fit** and **100%**.

- **Access points** draws the access points cabled to the drawn devices. **Every other device** draws every device the monitoring exports list; it starts ticked when fewer than two configurations are open.
- **Visio** downloads every page as one editable Visio file, **This page (SVG)** the page shown, and **Printable pages** one HTML file to print or save as PDF.
- **Visio checklist** makes the Visio file and checks it before you open it: every part Visio needs, well-formed XML, content types, links between parts, the settings that make Visio rebuild the drawing, page names and sizes, shape IDs, the device masters and the cables glued to shapes. Below the checks are six steps to look at in Visio (it opens without an error, every page tab, front panels, cables stay attached, readable labels, print preview), with tick boxes; **Download Visio file** saves the file that was checked.
- **Edit in NetworkDiagramStudio** downloads a project file to move devices and cables by hand there; pages cannot be edited inside Config Inspector.

More detail is in [docs/network-diagram.md](docs/network-diagram.md).

</details>

## Updates and settings

Open **App settings → App updates**, or use the update notice in the corner of the window. Choose **Download update**, then **Review and restart**. Automatic checks start as soon as the interface is ready and run every six hours while the app is open; nothing downloads or restarts automatically. See [UPDATING.md](docs/UPDATING.md) for installation, rollback, storage and trust details.

| What | Where |
| --- | --- |
| App data (desktop) | `%LOCALAPPDATA%\ConfigInspectorWebView`, or the folder chosen in **App settings** (takes effect on the next launch) |
| Browser edition data | Browser-managed storage |
| Imported configuration files | Stay in their original locations |
| Theme | **Dark** / **Light** button at the top of the window (remembered) |

<details>
<summary><b>Updating the app in detail</b></summary>

Open **App settings → App updates**, or use the update notice in the corner of the window. It shows the installed and new versions side by side and a **What’s new** card with the highlights of the release (**All release notes** expands the rest). Choose **Download update**: a progress bar shows how much has downloaded and the percentage, then turns green while the download is verified. Then choose **Review and restart**, which lists what happens during the restart, and confirm installation after saving your work.

Automatic checks start as soon as the interface is ready and run every six hours while the app is open, pausing for the delay GitHub reports if it limits requests. They can be disabled; **Later** hides that release’s notice for 24 hours without hiding a newer release. **Help → Check for updates** opens the update controls and checks immediately. Nothing downloads or restarts automatically.

Updates come from this repository's stable GitHub Releases (`TechSavageWorks/Configuration-Inspector`). The downloaded executable must match the release's SHA-256 digest, size, product identity, architecture and version. From 5.74.0, `Config_Inspector.exe` is **Authenticode signed** with Azure Artifact Signing (check **Properties → Digital Signatures** in Explorer); the hashes add a check against corrupted or mismatched downloads.

During an update, loaded configurations and the comparison are encrypted using Windows DPAPI for the current account and restored after restart. The temporary workspace handoff is removed after successful restoration; interrupted transactions may retain the encrypted file. A previous executable is kept for recovery.

Close additional copies of the same executable before installing and keep the application folder writable. A failed download leaves the current executable unchanged. Update checks do not send configuration contents or require GitHub credentials.

See [UPDATING.md](docs/UPDATING.md) for installation, rollback, storage and trust details.

</details>

<details>
<summary><b>Storage and privacy</b></summary>

Dropdowns and suggestion lists open a menu in the app's own style. A suggestion list (such as a model or cable type) shows every choice when you click it, even when the box already holds text, and narrows as you type. Text boxes show a **×** button while they hold text, to clear them in one click.

The **Dark** / **Light** button at the top of the window switches between the dark and light themes (the choice is remembered). Open **App settings** from the sidebar or native File menu to choose the desktop data folder and manage stored app data. The default desktop location is **`%LOCALAPPDATA%\ConfigInspectorWebView`**, outside the executable folder; changing the location takes effect on the next launch.

- Imported configuration files remain in their original locations.
- **Recent files** on the start screen remember only each file's name, device name, vendor and location, never its contents. Reopening reads the file again from its folder. Remove entries, use **Clear list**, or delete stored data to forget them.
- Device-specification downloads can be disabled in **Device information**; cached definitions remain available offline.
- **Delete stored data** also removes update caches, backups and update preferences. It does not delete configuration files or exports. Read the [storage guide](webview/APP_STORAGE.txt) before clearing data you may need for recovery.
- Never commit private configuration exports or credentials to this repository.

</details>

## Troubleshooting

- **The app does not open or shows an empty window:** Install the **Microsoft Edge WebView2 Evergreen Runtime**, then extract the ZIP to a local folder and run **`Config_Inspector.exe`** from there, not from inside the ZIP viewer.
- **Windows warns about an unrecognized app:** Releases from 5.74.0 are signed, but SmartScreen can still warn about a new signed release until it has built up reputation. Check the publisher under **Properties → Digital Signatures**, and the download against **`Config_Inspector_Portable.zip.sha256`** or **`SHA256SUMS`** from the same release, before running it.
- **Trace a path says "Leaves the open devices" or "Start not found":** the trace only follows devices whose configurations are open. Add the configuration of the next hop it names, or of the source's gateway, with **Add files**.
- **A rule of mine reports a line as missing that is there:** a rule matches lines as the **Source** view shows them. For SonicWall and other key-value exports that is `name = value`; copy the text from the Source view into the rule. Plain text ignores case; a /pattern/ is a JavaScript regular expression.
- **A setting is missing from the structured views:** Unsupported or ambiguous syntax is kept in original source rather than interpreted. Use **global search** with **Raw text**, or open the object's original source.
- **"The application folder is not writable":** Move the executable to a folder your account can write to, then use **App settings → App updates** again.
- **"Close other copies of this app before installing the update":** Close every other window running the same executable, then choose **Review and restart** again.
- **"GitHub has temporarily limited update requests":** Several copies on the same network share GitHub's request allowance. Automatic checks pause for the delay GitHub reports and then resume; **Help → Check for updates** can be retried later.
- **The updated version does not start:** The previous executable is restored automatically if the new one does not finish opening within 90 seconds. For manual recovery, see [Installation and recovery](docs/UPDATING.md#installation-and-recovery).
- **Supplementary data does not appear on a configuration:** The hostname in the export or prompt must match the configuration's hostname (the domain is ignored), or one of its interface addresses must match. Otherwise choose the configuration under **Applies to** on the **Supplementary data** page.
- **Visio shows an error or empty shapes when opening the diagram:** open **Network diagram > Visio checklist**. A failed file check names the part at fault; send the Visio file with that list when you report it.
- **The Network diagram leaves out a configuration:** a configuration restored from an earlier session without its original text can't be drawn; open the file again. Links added under **Site map > Edit links** are not on the diagram pages yet.
- **Hardware details are missing or out of date:** Specification downloads use exact model matches and can be disabled in **Device information**; cached definitions work offline. Refresh them there, or see [device specifications](webview/DEVICE_SPECIFICATIONS.txt).

## Development

Read [AGENTS.md](AGENTS.md) and the [development handoff](docs/DEVELOPMENT_HANDOFF.md) first; the shared organization standard is in [docs/REPOSITORY_STANDARDS.md](docs/REPOSITORY_STANDARDS.md). Use **Node.js 20 or later** and **Python 3**.

```sh
npm ci
npm run test:core
python3 -m unittest discover -s scripts -p "test_*.py" -v
```

`webview/index.html` is the single-file build that the app ships and the tests load. Edit the sources instead: `webview/app.js` (the interface), `webview/app.css` (styles), `webview/core.js` and `webview/importers.js` (parsing) and the feature modules in `webview/`, then run `python3 webview/embed_features.py` to rebuild it.

The **Network diagram** is drawn by NetworkDiagramStudio's engine (`webview/nds_engine.js`, generated by `scripts/sync-nds-engine.py`); see [docs/network-diagram.md](docs/network-diagram.md).

<details>
<summary><b>Build, checks and release safeguards</b></summary>

Source, vendor importers, public example fixtures, tests and the editable [application icon](webview/icon.svg) are included. Use **Node.js 20 or later** and **Python 3**.

Run parser, model and presentation regressions:

```sh
npm ci
npm test
```

Run browser update-interface checks:

```sh
npx playwright install chromium
npm run test:browser
```

Run the quick core checks that gate every pull request and release (fast unit tests, launch and main-feature browser smoke tests, and the slower tests of the areas a change touches):

```sh
npm run test:core
```

On Windows, install Visual Studio Build Tools with the **C++ desktop workload and Windows SDK**, then run:

```bat
npm ci --ignore-scripts
scripts\build-windows.cmd
```

This produces `dist/Config_Inspector.exe`, `dist/Config_Inspector_Portable.zip`, its `.sha256` sidecar and the existing HTML/icon/checksum downloads, and runs Windows update replacement/rollback tests. The ZIP uses an explicit file allowlist and is CRC/hash checked against the exact executable; no local data or build-directory glob is packaged. Linux cross-compilation uses [webview/build.sh](webview/build.sh) with MinGW-w64. The standalone C++ protocol suite builds from `tests/update-protocol-tests.cpp` with C++17.

For an authorized application release:

1. Change `VERSION`, then run `python scripts/version.py` and `python webview/embed_features.py`.
2. Add release notes in `docs/releases/VERSION.md` using the actual version number and commit the changes to `main`.
3. The [build workflow](.github/workflows/build-release.yml) runs the quick core checks and Windows installation tests, then publishes only after checks pass. The complete regression and browser suite runs every night in the [nightly workflow](.github/workflows/nightly-full-tests.yml).

Keep the public download name `Config_Inspector.exe`. Installation preserves the user's chosen filename and folder. Existing published versions are not overwritten; documentation-only updates must not bump `VERSION`. For an existing version, the publish job only adds missing portable ZIP/sidecar assets from its downloaded, digest-verified published EXE, never the rebuilt CI binary. It refuses conflicting assets and never replaces `SHA256SUMS`. GitHub source archives provide versioned source downloads. No separate publishing credential or update service is needed.

The supplied editable SVG is the [canonical application icon](docs/ICONS.md); pinned build tooling derives the PNG/Windows ICO and verifies the embedded browser/native artwork for future releases.

Third-party WebView2 and public device-catalog notices are included in [webview](webview/). Native updater fixtures do not replace interactive WebView2 testing on Windows.

</details>
