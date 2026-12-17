
(function(){
  'use strict';
  var C=window.SWCore,h=C.escapeHTML;
  var icons={
    maximize:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    minimize:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    overview:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
    ports:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9v6m5-6v6m5-6v6M7 12h10"/>',
    layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    shield:'<path d="m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
    shuffle:'<path d="M3 6h4c5 0 5 12 10 12h4m-4-4 4 4-4 4M3 18h4c2 0 3-2 4-4m2-4c1-2 2-4 4-4h4m-4-4 4 4-4 4"/>',
    box:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 10 9-5M3 8l9 5v9M7 5l10 6"/>',
    grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    route:'<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 9v7a3 3 0 0 0 3 3h6M9 6h6a3 3 0 0 1 0 6H9"/>',
    link:'<path d="m10 14 4-4m-6 7-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 8a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-2 2" transform="translate(1 -1) scale(.92)"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a6 6 0 0 1 3 4v3"/>',
    file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6M8 13h8m-8 4h6"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1-2 3 2 2-1 3 2 3 3-1 3 3 3-1 1-3 3-1 2-3-2-2 1-3-2-3-3 1-3-3-3 1Z"/>',
    more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    network:'<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="7" height="6" rx="1"/><rect x="15" y="16" width="7" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
    search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
    download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
    refresh:'<path d="M20 7a9 9 0 1 0 1 9M20 3v5h-5"/>',
    upload:'<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',
    compare:'<path d="M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    left:'<path d="m15 5-7 7 7 7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1.1-1.5 2M12 16h.01"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
    eyeOff:'<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A11 11 0 0 1 12 5c4 0 7 2 10 7a18 18 0 0 1-3.2 4.1M6.2 6.2A21 21 0 0 0 2 12c3 5 6 7 10 7a12 12 0 0 0 5.8-1.8"/>',
    eye:'<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7S5 17 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
    cloud:'<path d="M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1-1 8H7Z"/>',
    sort:'<path d="m8 9 4-4 4 4m-8 6 4 4 4-4"/>',
    code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
    check:'<path d="m5 12 4 4L20 5"/>',
    alert:'<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3h.01"/>',
    idcard:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="10" r="2"/><path d="M5.5 16c.6-1.4 1.6-2 3-2s2.4.6 3 2M14 9h4m-4 4h4"/>',
    building:'<path d="M4 21V6l8-3 8 3v15M2 21h20M10 21v-4h4v4M8 8h2m4 0h2M8 12h2m4 0h2"/>',
    map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/>',
    interfacemap:'<rect x="8" y="2" width="8" height="5" rx="1"/><path d="M12 7v4M5 11h14M5 11v4M12 11v4M19 11v4"/><circle cx="5" cy="18" r="2.2"/><circle cx="12" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/>',
    diagram:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6"/><rect x="7" y="11" width="4" height="3"/><rect x="13" y="16" width="4" height="3"/><path d="M9 14v3.5h4"/>',
    database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    tag:'<path d="M3 12V3h9l9 9-9 9-9-9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    hash:'<path d="M10 3 8 21M16 3l-2 18M4 8h17M3 16h17"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    chassis:'<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M5.5 11h2v2h-2zm4 0h2v2h-2zm4 0h2v2h-2zM18 12h1"/>',
    tunnel:'<path d="M3 20V11a9 9 0 0 1 18 0v9M7 20v-9a5 5 0 0 1 10 0v9M2 20h20"/>',
    failover:'<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
    zones:'<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 2.4"/><rect x="7.5" y="7.5" width="9" height="9" rx="1"/>',
    filter:'<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
    sliders:'<path d="M4 6h9m4 0h3M4 12h3m4 0h9M4 18h11m4 0h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-4 4 3 3m-6 0 2 2"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    cert:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 8h10M7 11h5"/><circle cx="16" cy="16" r="2.5"/><path d="m14.6 18-1 3.5 2.4-1 2.4 1-1-3.5"/>',
    hub:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8M5.6 18.4l2.8-2.8m7.2-7.2 2.8-2.8"/>',
    phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
    activity:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    radar:'<path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3"/><path d="m12 7 4 2v3c0 2.2-1.8 3.6-4 4.5-2.2-.9-4-2.3-4-4.5V9l4-2Z"/>'
  };
  // One distinct icon per page in the navigation (the categories' own icons are fallbacks).
  var VIEW_ICONS={netdiagram:'diagram',overview:'overview',deviceinfo:'idcard',findings:'alert',site:'building',sitemap:'network',evidence:'database',compare:'compare',topology:'interfacemap',matrix:'grid',ips:'hash',
    interfaces:'ports',vlans:'layers',switching:'chassis',links:'link',zones:'zones',sdwan:'cloud',policies:'shield',acls:'filter',nat:'shuffle',addresses:'box',services:'tag',routes:'route',vpn:'tunnel',network:'sliders',
    security:'radar',authentication:'key',identities:'users',deviceusers:'user',certificates:'cert',system:'settings',other:'more',dns:'globe',dhcp:'hub',monitoring:'activity',availability:'failover',voice:'phone',
    plaintext:'file',sections:'list',raw:'code',exports:'download'};
  function viewIcon(id,fallback){return VIEW_ICONS[id]||fallback;}
  function icon(name,extra){return '<svg class="icon '+(extra||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||icons.file)+'</svg>';}
  function applyTheme(value,remember){
    if(value!=='light'&&value!=='dark')return;
    if(document.documentElement){document.documentElement.setAttribute('data-theme',value);document.documentElement.style.colorScheme=value;}
    // The toolbar button switches to the other theme: a moon in light mode, a sun in dark mode.
    var choice=document.getElementById('theme-choice'),other=value==='dark'?'light':'dark';if(choice){choice.setAttribute('aria-label','Switch to '+other+' mode');choice.title='Switch to '+other+' mode';choice.setAttribute('aria-pressed',String(value==='dark'));var lb=choice.querySelector('.theme-toggle-label');if(lb)lb.textContent=other==='dark'?'Dark':'Light';}
    var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute('content',value==='dark'?'#111a29':'#f1f4f9');
    if(remember)try{if(window.SWDesktop&&typeof window.SWDesktop.setTheme==='function')window.SWDesktop.setTheme(value);else window.localStorage.setItem('config-studio.theme',value);}catch(e){}
  }
  function initializeTheme(){
    var saved='light';try{saved=window.SWDesktop&&window.SWDesktop.theme||window.localStorage.getItem('config-studio.theme')||'light';}catch(e){}
    applyTheme(saved==='dark'?'dark':'light',false);
  }
  var workspace=[];
  // Recent files: browser file references and display names only, never contents.
  var IMPORT_EXTENSIONS=['.ciworkspace','.exp','.txt','.json','.conf','.cfg','.xml','.tar','.set','.log','.backup','.rsc','.xlsx','.csv'];
  var recentFiles=null;try{recentFiles=window.SWRecentFiles?window.SWRecentFiles.create(window.SWRecentFilesStore?{store:window.SWRecentFilesStore}:{}):null;}catch(e){recentFiles=null;}
  var recentList=[],recentNotice='';
  function refreshRecent(){if(recentFiles&&recentFiles.interrupted()&&!recentNotice){recentNotice='Recent files were turned off because a file could not be reopened last time. Your configuration files are unchanged.';return recentFiles.recover().then(function(){if(!state.model)renderContent();},function(){});}if(!recentFiles||!recentFiles.supported())return Promise.resolve();return recentFiles.list().then(function(items){recentList=items;if(!state.model)renderContent();},function(){recentList=[];});}
  async function importRemembering(pairs){
    for(var pair of pairs){var before=workspace.length;await importMany([pair.file],'primary');var m=workspace.length>before?workspace[workspace.length-1]:state.model&&state.model.meta.filename===pair.file.name?state.model:null;
      if(m&&pair.handle&&recentFiles)try{await recentFiles.remember(pair.handle,{name:pair.file.name,device:m.meta.name,vendor:m.meta.vendor});}catch(e){}}
    return refreshRecent();
  }
  function chooseImportFiles(){
    state.importTarget='primary';
    if(!recentFiles||!recentFiles.supported()){document.getElementById('import-file').click();return;}
    recentFiles.choose(IMPORT_EXTENSIONS).then(function(handles){return Promise.all(handles.map(function(h){return h.getFile().then(function(file){return {file:file,handle:h};});}));}).then(importRemembering).catch(function(err){if(err&&err.name==='AbortError')return;document.getElementById('import-file').click();});
  }
  function openRecent(id){
    if(!recentFiles||state.busy)return;
    recentFiles.open(id).then(function(r){return importRemembering([{file:r.file,handle:r.handle}]);}).catch(function(err){toast(err&&err.message?err.message:'The recent file could not be opened.');refreshRecent();});
  }
  function recentSection(){
    if(recentNotice)return '<section class="recent-files" aria-label="Recent files"><p class="recent-files-note">'+h(recentNotice)+'</p></section>';
    if(!recentFiles||!recentFiles.supported()||!recentList.length)return '';
    function when(t){var d=new Date(t);return Number.isFinite(d.getTime())?d.toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';}
    return '<section class="recent-files" aria-label="Recent files"><div class="recent-files-head"><h3>Recent files</h3><button class="quiet-button" data-action="recent-clear">Clear list</button></div><ul>'+recentList.map(function(r){return '<li><button class="recent-file-open" data-action="recent-open" data-recent-id="'+h(r.id)+'" title="Open '+h(r.name)+'">'+icon('file')+'<span class="recent-file-text"><strong>'+h(r.device||r.name)+'</strong><small>'+h([r.device?r.name:'',r.vendor,when(r.openedAt)].filter(Boolean).join(' / '))+'</small></span></button><button class="icon-button recent-file-remove" data-action="recent-remove" data-recent-id="'+h(r.id)+'" aria-label="Remove '+h(r.name)+' from recent files" title="Remove from list">'+icon('close')+'</button></li>';}).join('')+'</ul><p class="recent-files-note">Only file names and locations are remembered. Files are read again from their original folder.</p></section>';
  }
  var state={review:null,findingsQuery:'',findingsSeverity:'all',findingsArea:'all',findingsLimit:40,model:null,comparison:null,ipRecords:[],view:'overview',query:'',globalQuery:'',filter:'all',page:1,pageSize:40,sortKey:'',sortDir:1,
    hideSensitive:true,redactExport:true,trouble:{address:'',source:'',destination:''},plan:{range:'',size:'/24',subnet:'',vlanStart:''},rulesForm:{check:'exclude',severity:'Warning',target:'model'},reportOptions:{title:'',preparedFor:'',sections:{},ports:'all',findings:'all'},reportExcluded:new Set(),overviewTab:'topology',activeRecord:null,drawerQuery:'',drawerLimit:200,compareFilter:'all',compareMode:'records',compareCategory:'all',compareText:null,compareLoadersCollapsed:false,compareLeftCleared:false,compareModeState:{},exportFormat:'json',importTarget:'primary',busy:false,
    nativeSection:'',nativeSourceOpen:false,nativeSections:[],rawQuery:'',rawPage:1,rawWrap:true,rawCache:null,
    collapsedInterfaces:new Set(),searchCollapsedInterfaces:new Set(),interfaceNodes:new Map(),ipVersionFilter:'all',ipMode:'configured',
    ruleFrom:'',ruleTo:'',mapQuery:'',mapZone:'',showUnassigned:false,unusedSections:new Set(),hiddenGlanceSections:new Set(),sourceSections:new Set(),overviewCollapsed:new Set(),mapCollapsed:new Set(),mapSearchCollapsed:new Set(),mapOpen:new Set(),drawerHistory:[],technicalOpen:false,sourceOpen:false,scope:'',showEmpty:false,categoryTabs:{addresses:'objects',services:'objects',identities:'users'}};
  var recordTabs={addresses:[{id:'objects',label:'Individual objects'},{id:'groups',label:'Groups'}],services:[{id:'objects',label:'Individual services'},{id:'groups',label:'Groups'}],identities:[{id:'users',label:'Users'},{id:'groups',label:'Groups'},{id:'authentication',label:'Authentication'}]};
  recordTabs.certificates=[{id:'objects',label:'Certificates'},{id:'authorities',label:'Certificate authorities'},{id:'service-profiles',label:'Service TLS profiles'}];
  recordTabs.security=[];recordTabs.acls=[{id:'objects',label:'Access control lists'}];
  recordTabs.routes=[{id:'routes',label:'Routes'}];
  recordTabs.identities=[{id:'users',label:'Users'},{id:'groups',label:'User groups'}];
  recordTabs.authentication=[];
  recordTabs.dns=[{id:'servers',label:'DNS servers'},{id:'hosts',label:'Host records'},{id:'forwarding',label:'Forwarding rules'},{id:'zones',label:'DNS zones'}];
  recordTabs.vpn=[{id:'ipsec',label:'IPsec VPN'},{id:'ssl',label:'SSL VPN'},{id:'globalprotect',label:'GlobalProtect'},{id:'l2tp',label:'L2TP VPN'},{id:'pptp',label:'PPTP VPN'},{id:'wireguard',label:'WireGuard'},{id:'other',label:'Other VPNs'}];
  recordTabs.sdwan=[{id:'members',label:'Members'},{id:'rules',label:'Traffic rules'}];
  recordTabs.dhcp=[{id:'pools',label:'Address pools'},{id:'reservations',label:'Reservations'},{id:'relay',label:'Relay'}];
  recordTabs.switching=[{id:'aggregation',label:'Link aggregation'},{id:'stack',label:'Stacking'},{id:'mirroring',label:'Port mirroring'}];
  recordTabs.links=[{id:'pairs',label:'Interface pairs'},{id:'switches',label:'Switches & bridges'},{id:'bundles',label:'Aggregation & redundancy'}];
  function recordTab(r){if(r.category==='vpn')return /^(?:remote-access|ssl-vpn-server|l2tp-server|sslvpn)$/.test(r.family)?'remote-access':'tunnels';if(r.category==='network'&&networkSection(r)==='dns')return /dns-host|dns-record/.test(r.family)?'hosts':/forward/.test(r.family)?'forwarding':/dns-zone/.test(r.family)?'zones':'servers';if(r.category==='routes'){var rs=r.summary||{};return rs.routeType==='Gateway definition'?'gateways':!hasDetailValue(rs.destination)||rs.routingSetting==='Yes'||r.family==='routing-protocol'||/dynamic routing configuration/i.test(rs.routeType||'')?'settings':'routes';}if(r.category==='network'&&networkSection(r)==='dhcp'){var kind=(r.family||'')+' '+(r.summary.kind||'');return /relay|helper|bootp/i.test(kind)?'relay':/reservation|static|lease|binding/i.test(kind)?'reservations':/pool|server|dhcppool|dhcp.network/i.test(kind)||r.summary.ranges||r.summary.start?'pools':'settings';}if(r.category==='switching'){var section=String(r.summary.section||r.family||'settings').toLowerCase();return /lag|lacp|aggregate|aggregation|port-channel|etherchannel/.test(section)?'aggregation':/stp|spanning/.test(section)?'spanning-tree':/stack|vsf|vsx|virtual-chassis/.test(section)?'stack':/poe|power-over/.test(section)?'poe':/lldp|cdp|discovery/.test(section)?'lldp':/mirror|span$/.test(section)?'mirroring':'settings';}if(['sdwan','links'].includes(r.category))return r.summary.section||'settings';if(r.summary.kind==='Group'||r.category==='identities'&&/^(user-group|usergroup|localgroup|groupobj)$/i.test(r.family)&&r.index!=='global')return 'groups';if(r.category==='identities')return r.summary.kind==='User'||/^(user|usr|userobj)$/i.test(r.family)&&r.index!=='global'?'users':'authentication';return 'objects';}
  var legacyRecordTab=recordTab;recordTab=function(r){if(r.summary.featureSection)return r.summary.featureSection;if(r.category==='vpn')return window.SWNetwork.vpnProtocol(r);if(r.category==='certificates'){var type=(r.family||'')+' '+(r.summary.profileType||'');return /ssl-tls-service-profile/i.test(type)?'service-profiles':/trusted-root-CA|CertificateAuthority|(?:^| )vpn certificate ca(?:$| )|ca-profile/i.test(type)?'authorities':'objects';}return legacyRecordTab(r);};
  function availableTabs(id){
    if(!categoryInfo(id))return [];
    var all=sectionPrimaryRecords(id),rows=all.filter(function(r){return !r.summary.featureRoot;}),featureRows=all.filter(function(r){return !!r.summary.featureRoot;}),explicit=recordTabs[id]&&recordTabs[id].length,labels={interfaces:'Interfaces',vlans:'VLANs',zones:'Zones',policies:'Rules',nat:'NAT rules',authentication:'Authentication servers',deviceusers:'Device accounts',security:'Profiles and rules',certificates:'Certificates',system:'Device and management',network:'Network configuration'},tabs=(explicit?recordTabs[id]:[{id:'objects',label:labels[id]||categoryInfo(id).label}]).map(function(tab){return {id:tab.id,label:tab.label,count:explicit?rows.filter(function(r){return recordTab(r)===tab.id;}).length:rows.length};});
    tabs=tabs.filter(function(tab){return state.showEmpty||tab.count>0;});
    var featureOrder={system:['feature-time','feature-access'],monitoring:['feature-syslog','feature-snmp','feature-sflow','feature-netflow','feature-alerts'],voice:['feature-networks','feature-sip','feature-provisioning','feature-h323'],availability:['feature-cluster','feature-monitoring','feature-gateway']},order=featureOrder[id]||[];featureRows=featureRows.slice().sort(function(a,b){var ai=order.indexOf(a.summary.featureSection),bi=order.indexOf(b.summary.featureSection);return (ai<0?99:ai)-(bi<0?99:bi);});
    if(window.SWNetwork.pages[id]){var networkOrder=Object.keys(window.SWNetwork.pages[id]).map(function(k){return 'feature-network-'+k;});featureRows.sort(function(a,b){var ai=networkOrder.indexOf(a.summary.featureSection),bi=networkOrder.indexOf(b.summary.featureSection);return (ai<0?99:ai)-(bi<0?99:bi);});}
    var seen=new Set();featureRows.forEach(function(r){if(seen.has(r.summary.featureSection))return;seen.add(r.summary.featureSection);tabs.push({id:r.summary.featureSection,label:r.summary.featureLabel,count:featureRows.filter(function(other){return other.summary.featureSection===r.summary.featureSection;}).length});});
    var related=relatedSettingGroups(id).reduce(function(n,g){return n+g.rows.length;},0);
    if(related||state.showEmpty)tabs.push({id:'related',label:'Related settings',count:related});
    if(id==='security'){var order=window.SWSecurity.sections.map(function(s){return 'feature-security-'+s[0];}).concat(['objects','related']);tabs.sort(function(a,b){return order.indexOf(a.id)-order.indexOf(b.id);});}
    return tabs.concat(liveTabs(id));
  }
  function activeTab(){var tabs=availableTabs(state.view),saved=state.categoryTabs[state.view];return (tabs.find(function(t){return t.id===saved;})||tabs[0]||{}).id;}
  var el={sidebar:document.getElementById('sidebar'),heading:document.getElementById('page-heading'),notice:document.getElementById('workspace-notice'),
    content:document.getElementById('content'),modal:document.getElementById('modal'),drawer:document.getElementById('drawer'),global:document.getElementById('global-search')};
  var titles={netdiagram:['Network diagram','Network pages drawn from the open configurations and monitoring exports, for Visio, SVG or print.'],sitemap:['Site map','Devices and connections from imported monitoring and neighbor data.'],evidence:['Supplementary data','Monitoring exports and command output matched to your configurations.'],deviceinfo:['Device information','Device identity and configuration details.'],findings:['Configuration review','Evidence, recommended resolutions and documented guidance for this configuration.'],sections:['Configuration sections','Every section retained from the imported configuration.'],overview:['Configuration overview','A clear view of your network device configuration.'],topology:['Interface map','Each interface of this configuration grouped by zone, network and connected device.'],
    matrix:['Zone policy matrix','Inspect configured access rules between zones.'],ips:['Device IP addresses','Addresses assigned to device interfaces, VLAN interfaces and management interfaces.'],
    raw:['All original fields','Every parsed setting, including unfamiliar and repeated keys.'],plaintext:['Raw configuration','View, search, copy, or download the configuration as readable text.'],compare:['Compare configurations','Review item and field changes between two configuration snapshots.'],
    exports:['Convert & export','Turn the configuration into readable, reusable files.'],site:['Site overview','Every open configuration side by side: common settings, VLANs, shared subnets and duplicate addresses.'],plan:['Plan','Find free subnets, free addresses and free VLAN IDs across every open configuration before you add something new.'],rules:['Your rules','Your own review rules and lifecycle notes, added to the configuration review of every device you open.'],trouble:['Troubleshoot','Find where an address lives and trace the path between two addresses through the open configurations.'],search:['Search results','Find configuration fields across every category.']};
  var familyNames={gav:'Gateway antivirus',ips:'Intrusion prevention',cfs:'Content filtering',appcontrol:'Application control',capture:'Capture ATP',geoip:'Geo-IP filtering',botnet:'Botnet filtering',dpi:'Deep packet inspection',sslvpn:'SSL VPN',netextender:'NetExtender',ldap:'LDAP',radius:'RADIUS',dns:'DNS',dhcp:'DHCP',snmp:'SNMP'};
  var networkCategories=[{id:'authentication',label:'Authentication',icon:'lock',description:'LDAP, RADIUS, TACACS+, SSO and other authentication settings.'},{id:'deviceusers',label:'Device users',icon:'users',description:'Device login accounts, administrators and operators.'},{id:'dns',label:'DNS',icon:'globe',description:'Configured DNS servers, name resolution and domain settings.'},{id:'dhcp',label:'DHCP & relay',icon:'network',description:'Address pools, reservations, relay destinations and client settings.'}];
  networkCategories.push({id:'acls',label:'Switch ACLs',icon:'shield',description:'Ordered switch access control lists and their interface or VLAN attachments.'},{id:'monitoring',label:'Monitoring & logging',icon:'search',description:'Syslog, SNMP, flow collectors and notification destinations.'},{id:'availability',label:'High availability',icon:'link',description:'Cluster peers, synchronization and gateway redundancy.'},{id:'voice',label:'Voice & VoIP',icon:'network',description:'Voice networks, phone provisioning and SIP/H.323 handling.'});
  function categoryInfo(id){if(id==='policies')return {id:'policies',label:'Policies',icon:'shield',description:'Access rules, schedules and related policy configuration.'};if(id==='nat')return {id:'nat',label:'Virtual IPs & NAT',icon:'network',description:'Address translation, port forwarding, virtual servers and NAT pools.'};if(id==='security')return {id:'security',label:'Security',icon:'lock',description:'Security profiles and settings grouped by their function.'};if(id==='identities')return {id:'identities',label:'Users',icon:'users',description:'User accounts and user groups.'};if(id==='sdwan')return {id:'sdwan',label:'WAN & failover',icon:'network',description:'SD-WAN members, load balancing, failover and link monitoring.'};if(id==='network')return {id:'network',label:'Network services',icon:'network',description:'Additional connectivity and network service settings.'};return networkCategories.find(function(c){return c.id===id;})||C.CATEGORIES.find(function(c){return c.id===id;});}
  function networkSection(r){if(r.summary&&['dns','dhcp'].includes(r.summary.section))return r.summary.section;var family=r.family||'',text=family+' '+(r.name||'');if(/dhcp|bootp/i.test(family))return 'dhcp';if(/dns|name.server|name.resolution/i.test(family))return 'dns';return /dhcp|relay|helper|bootp/i.test(text)?'dhcp':/dns|name.server|name.resolution/i.test(text)?'dns':'network';}
  function partialConfiguration(){return !!(state.model&&(state.model.meta.partial||/partial|delta|script|command/i.test(state.model.meta.configurationKind||'')));}
  function switchMode(){return !!(state.model&&state.model.meta.deviceType!=='firewall'&&(state.model.meta.deviceType==='switch'||['aruba-aos','aruba-cx','aruba-instant-on','cisco','juniper','meraki'].includes(state.model.meta.vendorId)));}
  function readableKey(key){var labels={ip:'IP address',mask:'Subnet mask',network:'Network',mtu:'MTU',vrf:'VRF / routing context',vlan:'VLAN ID',vlanName:'VLAN name',nativeVLAN:'Native / PVID',untaggedVLANs:'Untagged VLANs',taggedVLANs:'Tagged VLANs',allowedVLANs:'Allowed VLANs',voiceVLAN:'Voice VLAN',poe:'Power over Ethernet',stp:'Spanning tree',ntpServers:'Time servers',interfaceType:'Interface type',portMode:'Port VLAN mode',aggregate:'Link aggregation group',dns:'DNS servers',dns6:'IPv6 DNS servers',relayTargets:'DHCP relay destinations',relayServers:'DHCP relay destinations',accessVLAN:'Access VLAN',savedServers:'Saved relay destinations',savedDNSServers:'Saved DNS server addresses',maxAge:'Maximum age',forwardDelay:'Forward delay',servers:'Server addresses',mac:'MAC address',ipVersion:'IP version',helpers:'DHCP relay destinations',autoNegotiation:'Auto negotiation',advertisedSpeeds:'Advertised speeds',frameTypes:'Accepted frames',ingressFiltering:'VLAN ingress filtering',vlanFiltering:'VLAN filtering',igmpSnooping:'IGMP snooping',physicalPort:'Physical connector',breakoutLane:'Breakout lane'};return labels[key]||key.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ').replace(/^./,function(c){return c.toUpperCase();});}
  function summaryValue(value){return Array.isArray(value)?value.map(function(v){return typeof v==='object'?JSON.stringify(v):v;}).join(', '):typeof value==='object'?JSON.stringify(value):String(value);}
  function inScope(r){if(!state.scope)return true;if(r.recordId)r=recordById(r.recordId)||r;return r.scope===state.scope||(r.scopes||[]).includes(state.scope)||['addresses','services'].includes(r.category)&&(state.model.scopeParents&&state.model.scopeParents[state.scope]||[]).includes(r.scope);}
  function isIndividualAccount(r){
    var s=r.summary||{},family=String(r.family||'').toLowerCase();
    if(!/^(user|administrator|operator)$/i.test(s.kind||''))return false;
    if(!/^(user|usr|userobj|administrator|local-user|switch-account)$/.test(family))return false;
    if(!r.name||/^(?:User \d+|Identity settings|Authentication settings)$/i.test(r.name))return false;
    if(!state.model.meta.vendorId||state.model.meta.vendorId==='sonicwall')return (r.fields||[]).some(function(e){return /^(?:userObjId|userObjName|userName|usrName|user_username|user_name|extSwUserAccountUserName)$/i.test(e.base||'')&&String(e.value).trim();});
    return true;
  }
  function isUserGroup(r){return /^(?:Group|User group)$/i.test(r.summary.kind||'')||/^(?:user-group|usergroup|localgroup|groupobj)$/i.test(r.family||'');}
  function isDeviceAccount(r){
    if(r.summary.accountType==='device'&&r.family==='device-user-group')return true;
    if(!isIndividualAccount(r))return false;
    var v=r.summary||{};
    return /^(?:Administrator|Operator)$/i.test(v.kind||'')||/^(?:administrator|switch-account)$/.test(r.family||'')||['aruba-aos','aruba-cx','aruba-instant-on','cisco','juniper','meraki'].includes(state.model.meta.vendorId)||/^(?:administrator|admin|super-admin|super_admin|superuser|manager|operator)$/i.test(v.role||'')||/^(?:device|administrative|management)$/i.test(v.accountType||'')||/(?:^|,\s*)(?:SonicWall |Limited |Read-Only )?Administrators(?:,|$)/i.test(v.groups||'');
  }
  function allRecords(id){
    if(!state.model)return [];
    var features=state.model.records.filter(function(r){return r.summary.featureRoot===id&&inScope(r);});
    if(id==='acls')return (state.model.categories.security||[]).filter(function(r){return inScope(r)&&(r.family==='access-list'||Array.isArray(r.aclEntries));});
    if(['monitoring','availability','voice'].includes(id))return features;
    if(['identities','authentication','deviceusers'].includes(id))return (state.model.categories.identities||[]).filter(function(r){if(!inScope(r)||r.summary.featureRoot)return false;var account=isIndividualAccount(r),group=isUserGroup(r),device=isDeviceAccount(r);return id==='deviceusers'?device:id==='identities'?group&&!device||account&&!device:!account&&!group&&!device;}).sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true})||(a.scope||'').localeCompare(b.scope||'');}).concat(features);
    var rows=['dns','dhcp','network'].includes(id)?(state.model.categories.network||[]).filter(function(r){return networkSection(r)===id;}):state.model.categories[id]||[];return rows.filter(function(r){return !(id==='security'&&(r.family==='access-list'||Array.isArray(r.aclEntries)))&&inScope(r)&&!r.summary.featureRoot&&!window.SWFeatures.replaces(state.model,r);}).concat(features);
  }
  // Primary navigation is a projection. The full model remains authoritative for
  // references, source inspection, comparisons and lossless exports.
  function objectValue(value){
    return hasDetailValue(value)&&! /^(?:0\.0\.0\.0|::|0:0:0:0:0:0:0:0|00:00:00:00:00:00|-1|4294967295|none|null|undefined)$/i.test(String(value).trim());
  }
  function primaryRecord(r){
    if(r.summary.featureRoot)return window.SWFeatures.facts(r).length>0;
    if(window.SWSecurity&&window.SWSecurity.replaces(state.model,r))return false;
    if(window.SWNetwork&&window.SWNetwork.replaces(state.model,r))return false;
    var s=r.summary||{},f=String(r.family||'').toLowerCase(),vendor=state.model.meta.vendorId,sonic=!vendor||vendor==='sonicwall';
    function any(keys){return keys.some(function(k){return objectValue(s[k]);});}
    function raw(pattern){return (r.fields||[]).some(function(e){return pattern.test(e.base||'')&&objectValue(e.value);});}
    function named(pattern){return sonic?(r.fields||[]).some(function(e){return pattern.test(e.base||'')&&String(e.value).trim()!=='';}):String(r.name||'').trim()!=='';}
    function endpoint(keys){return keys.some(function(k){return objectValue(s[k]);});}
    if(r.category==='other')return false;
    if(r.category==='interfaces')return sonic?raw(/^(?:iface_ifnum|iface_name|ifaceName|interfaceName|ifaceIfaceName)$/i):true;
    if(r.category==='vlans')return any(['vlan','vlanName','ports','untaggedPorts','taggedPorts','ip'])||!sonic&&!!r.name;
    if(r.category==='zones')return named(/^(?:zoneObjId|zoneObjName|zoneName)$/i);
    if(r.category==='addresses')return named(/^(?:addrObj(?:V6)?(?:Id|Name)|addrGrp(?:Id|Name)|addressObjName|fqdnObjName)$/i)||any(['value','dynamicFilter','members']);
    if(r.category==='services')return named(/^(?:svcObj(?:Id|Name)|svcGrp(?:Id|Name)|serviceObjName|serviceGroupName)$/i)||any(['members','start','ports'])&&s.ports!=='Not specified';
    if(r.category==='policies')return !sonic||raw(/^(?:policy(?:Name|Action|SrcNet|DstNet|SrcZone|DstZone|SrcIface|DstIface)|accessRuleName|firewallRuleName|fwRuleName)$/i);
    if(r.category==='nat')return !sonic||raw(/^(?:natPolicy(?:Name|OrigSrc|OrigDst|TransSrc|TransDst|OrigSvc)|natRuleName)$/i);
    if(r.category==='routes'){
      if(hasDetailValue(s.destination))return true; // Includes explicit default and discard routes.
      if(s.routeType==='Gateway definition')return any(['gatewayAddress','gateway','interface']);
      if(f==='routing-protocol')return any(['routerId','neighbors','networks','interface'])||objectValue(s.autonomousSystem)&&s.autonomousSystem!=='0';
      if(/(?:ospf|rip|bgp).*settings|routing-engine/.test(f)){var mode=C.field(r,['ZOspfMode','ZOspf3Mode','swZOspfMode','swZOspf3Mode','ZRipMode','swZRipMode','ZRipngMode','swZRipngMode'],'');return any(['routerId'])||mode!==''&&!/^(?:0|off|disable|disabled)$/i.test(mode)&&any(['interface','area'])||s.status==='Enabled'&&any(['interface','area']);}
      return any(['gateway','interface'])||named(/^(?:pbrObjId|routePolicyName|rpolName|staticRouteName)$/i);
    }
    if(r.category==='vpn'){
      if(r.relatedRecordId&&f==='sslvpn')return false;
      if(/^(?:ipsec-global|netextender-settings|dynamic-ipsec|ike|ike-gateway)$/.test(f))return false;
      if(/^(?:remote-access|ssl-vpn-server|l2tp-server|sslvpn)$/.test(f))return any(['interfaces','interface','addressPools','start','end','local','remote']);
      return named(/^(?:vpnPolicyName|vpnName|ipsecName|sslVpnName|ikeName)$/i)||any(['peer','remoteGateway','local','remote','tunnelInterface','ikeGateways']);
    }
    if(r.category==='identities'){
      if(r.family==='device-user-group'&&s.accountType==='device')return true;
      if(isIndividualAccount(r))return true;
      if(isUserGroup(r))return named(/^(?:userGroupObjId|userGroupName|localGroupName|groupObjName|groupObjId)$/i)||(r.members||[]).length>0;
      if(endpoint(['server','secondaryServer','identityProvider','ssoUrl']))return true;
      return !sonic&&/authentication-profile|authentication-sequence/.test(f)&&r.name!==f+' settings'&&any(['authMethod','members']);
    }
    if(r.category==='network'){
      var section=networkSection(r);
      if(section==='dns')return dnsServerEntries(r).length>0||any(['domain','dnsHostname','searchDomains','ip','target'])||/^(?:dns-host|dns-forwarding|dns-zone)$/.test(f)&&!!r.name;
      if(section==='dhcp'){
        if(/lease/.test(f)&&! /reservation/.test(f))return false;
        if(/relay|helper|bootp/.test(f))return any(['servers','relayTargets','relayServers','server','savedServers']);
        if(/reservation|static|binding/.test(f))return any(['ip','mac','hostname','clientId']);
        return f==='dhcp'&&s.mode==='dhcpServer'&&any(['interface'])||any(['ranges','start','end','network','prefixRanges'])||/^(?:dhcppool|dhcp6?-server|dhcp-pool)$/.test(f)&&any(['interface','gateway','mask']);
      }
      return any(['server','managementIp','apn','ssid','primaryWAN','secondaryWAN','targets'])||named(/^(?:sonicPointN?ObjId|bwObjId|NMobjId)$/i);
    }
    if(r.category==='links')return !sonic||any(['interfaces','members']);
    if(r.category==='sdwan')return s.section!=='settings';
    if(r.category==='switching'&&r.family==='stack'&&s.member&&state.model.records.some(function(other){return other.summary.hardwareMember==='Yes'&&other.summary.member===s.member&&other.scope===r.scope;}))return false;
    if(r.category==='switching'&&r.family==='stack'&&!s.model&&/^vsf$/i.test(s.settings||'')&&window.SWHardware&&window.SWHardware.inventory(state.model).members.length)return false;
    if(r.category==='switching')return !sonic&&!/^(?:settings|module)$/.test(f)||any(['managementIp','ip','interfaces','members'])||raw(/^(?:extSwInstanceSwitchName|extSwInstanceSerialNum)$/i);
    if(r.category==='security')return f==='access-list';
    if(r.category==='certificates')return any(['subject','issuer','certificate'])||!sonic&&r.name!==r.family&&!/ settings$/.test(r.name)||raw(/^(?:certName|certificateName|pkiPrefNameThirdCert)$/i);
    if(r.category==='system'){
      if(f==='device'||sonic&&f==='system'&&r.index==='global')return true;
      if(f==='schedules')return raw(/^schedObjId$/i)&&any(['scheduleDays','startTime','endTime']);
      if(f==='ha')return any(['heartbeatInterfaces'])||s.status==='Enabled'||s.haMode&&s.haMode!=='standalone';
      return any(['server','ntpServers','managementIp'])||!sonic&&/^(?:time|snmp|syslog|logging|management|schedule)$/.test(f);
    }
    return false;
  }
  function records(id){return allRecords(id).filter(primaryRecord);}
  // Each configuration parent owns separate entity and related-setting views.
  // This changes presentation only; the imported model and record IDs are intact.
  function isRelatedSetting(r,id){
    if(r.summary.featureRoot)return false;
    var tab=recordTab(r);
    return id==='routes'&&tab!=='routes'||id==='sdwan'&&['checks','thresholds','settings'].includes(tab)||id==='switching'&&['spanning-tree','poe','lldp','settings'].includes(tab)||id==='authentication'&&/authentication-profile|authentication-sequence/.test(r.family||'');
  }
  function sectionPrimaryRecords(id){return records(id).filter(function(r){return !isRelatedSetting(r,id);});}
  function featureValue(r,f){var ref=f.ref?(recordById(f.value)||C.resolve(state.model,f.ref,f.value,'',r.scope)):null;if(!ref)return f.value;var value=recName(ref);if(r.summary.networkFeature){var s=ref.summary||{},preview=s.value||s.ip||s.ports;if(!preview&&s.networkFeature){var fs=window.SWFeatures.facts(ref);preview=fs.filter(function(p){return /^(?:External address|Internal address|Pool start|Pool address|Server address|Server port|External port|Translated port)(?: \d+)?$/.test(p.label);}).map(function(p){return p.value;}).join(' / ');}if(preview&&preview!==value)value+=' / '+preview;}return value;}
  function relatedSettingFields(r){
    if(r.summary.featureRoot)return window.SWFeatures.facts(r).filter(function(f){return f.critical;}).map(function(f){var ref=f.ref?C.resolve(state.model,f.ref,f.value,'',r.scope):null;return {key:'feature:'+f.label,label:f.label,value:featureValue(r,f),recordId:ref&&ref.id||'',via:f.via||'',viaLabel:f.viaLabel||''};});
    var s=displaySummary(r),fields=[['gatewayAddress','Gateway IP'],['gateway','Next hop'],['remoteGateway','Remote gateway'],['peer','Peer'],['localAddress','Local address'],['routerId','Router ID'],['autonomousSystem','Autonomous system'],['neighbors','Neighbors'],['networks','Networks'],['servers','Servers'],['server','Server'],['targets','Targets'],['ip','IP address'],['dns','DNS servers'],['domain','Domain'],['interface','Interface'],['interfaces','Interfaces'],['members','Members'],['healthCheck','Health check'],['latency','Latency limit (ms)'],['jitter','Jitter limit (ms)'],['packetLoss','Packet loss limit (%)'],['authMethod','Authentication'],['mode','Mode'],['protocol','Protocol'],['algorithm','Load distribution'],['priority','Priority'],['bridgePriority','Bridge priority']];
    var seen=new Set();return fields.filter(function(pair){var value=s[pair[0]];if(!objectValue(value)||/^(?:Any|All)$/i.test(String(value))||seen.has(String(value)))return false;seen.add(String(value));return true;}).map(function(pair){return {key:pair[0],label:pair[1],value:summaryValue(s[pair[0]])};});
  }
  function relatedSettingGroups(id){
    if(!categoryInfo(id))return [];
    var rows=allRecords(id).filter(function(r){
      if(primaryRecord(r))return isRelatedSetting(r,id);
      if(id==='routes')return false;
      // Only recognizable settings with useful values, never raw flag collections.
      if(!/^(?:routing-protocol|.*(?:ospf|bgp|rip).*settings|routing-engine|ike-gateway|ike|ipsec-global|netextender-settings|dhcp-settings|dns-cache|password-policy|radius-accounting|sdwan-settings|spanning-tree|lldp|poe|wan-failover)$/.test(r.family||''))return false;
      return relatedSettingFields(r).some(function(f){return !['protocol','mode','priority','algorithm'].includes(f.key);});
    });
    var groups=new Map(),labels={routes:{gateways:'Gateway definitions',settings:'Routing protocols and settings'},sdwan:{checks:'Health checks',thresholds:'SLA thresholds',settings:'SD-WAN settings'},switching:{'spanning-tree':'Spanning tree',poe:'Power over Ethernet',lldp:'Discovery',settings:'Switching settings'}};
    rows.forEach(function(r){var key=(labels[id]||{})[recordTab(r)]||({vpn:'VPN settings',authentication:'Authentication profiles and settings',dns:'DNS settings',dhcp:'DHCP settings',identities:'Account settings',deviceusers:'Account settings'})[id]||'Related configuration';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);});
    return Array.from(groups,function(g){return {label:g[0],rows:g[1]};});
  }
  function relatedSettingsKey(){return state.view+':'+activeTab()+':'+state.scope;}
  // A shared field schema keeps the same facts in the same columns, even
  // when an individual record has fewer configured values. Source facts and
  // exports retain their complete vendor-specific labels and values.
  function configurationListFields(r){
    var result=[],byKey=new Map();
    relatedSettingFields(r).forEach(function(f){
      if(/^(?:Configured state|Policy state)$/i.test(f.label)&&f.value===r.summary.status&&/^(?:Disabled|Inactive)$/.test(f.value))return;
      var label=f.label.replace(/^(Member|Client address pool|Original source|Original destination|Internal destination|Translated source|Accessible network|Split tunnel network|Health monitor|Server|Pool address|Local network|Remote network|Service|Original service|Translated service|Access rule service|Disabled rule service|Excluded rule service|Member service|Listener service|Allowed inbound traffic)s? \d+$/i,'$1'),key=label.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
      var aliases={'peer':'remote gateway','local network':'local networks','remote network':'remote networks','client address pool':'client address pools','member':'members','server':'servers','interface':'interfaces'};
      if(/^local selector /.test(key)){key='local networks';label='Local networks';}
      if(/^remote selector /.test(key)){key='remote networks';label='Remote networks';}
      key=aliases[key]||key;
      var value=f.value;
      if(r.category==='nat'){
        if(/^(?:service|original service|translated service|access rule service|disabled rule service|excluded rule service|member service|listener service)$/.test(key)){var role=({'original service':'Original','translated service':'Translated','access rule service':'Access rule','disabled rule service':'Disabled rule','excluded rule service':'Excluded by rule','member service':'Member','listener service':'Listener'})[key]||'';value=(role?role+': ':'')+value;key='services';label='Services';}
        else if(/^(?:protocol|service type|(?:external|internal|translated|source|destination|translated source|server|target) ports?|allowed inbound traffic)$/.test(key)){var portRole=key==='allowed inbound traffic'?'Inbound':label.replace(/ ports?$/i,'');value=portRole+': '+value;key='service ports';label='Protocol and ports';}
      }
      if(r.category==='vpn'){
        if(/^(?:tunnel|web) mode$/.test(key)){value=(key==='tunnel mode'?'Tunnel':'Web')+': '+value;key='access modes';label='Access modes';}
        else if(/^client pool (?:start|end)$/.test(key)){value=(key.endsWith('start')?'Start':'End')+': '+value;key='client address range';label='Client address range';}
        else if(/^(?:listening|tunnel) interface$/.test(key)){value=(key.startsWith('listening')?'Listening':'Tunnel')+': '+value;key='vpn interfaces';label='Interfaces';}
      }
      if(key==='members')label='Members';if(key==='client address pools')label='Client address pools';if(key==='local networks')label='Local networks';if(key==='remote networks')label='Remote networks';
      if(r.summary.featureRoot==='nat')key=({'external address':'original destination','internal address':'internal destination'})[key]||key;
      var entry={value:value,recordId:f.recordId||'',via:f.via||'',viaLabel:f.viaLabel||''},previous=byKey.get(key);if(previous){if(!previous.entries.some(function(p){return p.value===entry.value&&p.recordId===entry.recordId&&p.via===entry.via;})){previous.values.push(value);previous.entries.push(entry);}return;}
      var field={key:key,label:label,values:[value],entries:[entry],sourceKey:f.key};result.push(field);byKey.set(key,field);
    });
    return result;
  }
  function configurationListSchema(rows,fields){
    var columns=new Map(),order=0;
    rows.forEach(function(r){fields.get(r.id).forEach(function(f){if(!columns.has(f.key))columns.set(f.key,{key:f.key,label:f.label,order:order++,count:0});columns.get(f.key).count++;});});
    function priority(f){
      if(f.key==='access modes')return 1;
      if(f.key==='services')return 1;
      if(/address|\bip\b|subnet|gateway|\bpeer\b|network|pool (?:start|end)/i.test(f.label))return 0;
      if(/members?|neighbors?|servers?|collector|targets?|hosts?|dns/i.test(f.label))return 1;
      if(/ports?|service/i.test(f.label))return 2;
      if(/interfaces?|vlan/i.test(f.label))return 3;
      return 4;
    }
    function compare(a,b){return priority(a)-priority(b)||(priority(a)===4?b.count-a.count:0)||a.order-b.order;}
    var ordered=Array.from(columns.values()).sort(compare),selected=ordered.slice(0,6),required=new Set(['services','service ports']);
    ordered.filter(function(f){return required.has(f.key);}).forEach(function(f){if(selected.some(function(p){return p.key===f.key;}))return;for(var i=selected.length-1;i>=0;i--)if(!required.has(selected[i].key)){selected[i]=f;break;}});
    return selected.sort(compare);
  }
  function relatedSettingsPanel(groups,hasPrimary){
    var key=relatedSettingsKey(),saved=(state.relatedSettings||{})[key]||{},query=saved.query||'',terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean),total=groups.reduce(function(n,g){return n+g.rows.length;},0),matched=0,exportRows=[];
    var showContexts=new Set(groups.flatMap(function(g){return g.rows.map(function(r){return r.scope||'global';});})).size>1;
    var body=groups.map(function(g,index){
      var fields=new Map(g.rows.map(function(r){return [r.id,configurationListFields(r)];})),schema=configurationListSchema(g.rows,fields),typed=g.rows.some(function(r){return r.summary.securityKind||r.summary.networkKind;}),rows=g.rows.filter(function(r){var text=(recName(r)+' '+relatedSettingFields(r).map(function(f){return C.redactValue(f.key,f.value,state.hideSensitive);}).join(' ')).toLowerCase();return terms.every(function(t){return text.includes(t);});});matched+=rows.length;exportRows=exportRows.concat(rows);if(!rows.length)return '';var limit=(saved.limits||{})[index]||20;
      function cell(f){if(!f)return '<span class="related-setting-field related-setting-empty" aria-hidden="true"></span>';var entries=f.entries||f.values.map(function(value){return {value:value};});return '<span class="related-setting-field" data-list-field="'+h(f.key)+'"><small>'+h(f.label)+'</small><strong>'+entries.slice(0,4).map(function(entry){var value=C.redactValue(f.sourceKey,entry.value,state.hideSensitive),ref=entry.recordId&&recordById(entry.recordId),via=entry.via&&recordById(entry.via);return '<span class="related-setting-entry">'+(ref?'<button class="list-reference" data-record="'+h(ref.id)+'">'+h(value)+'</button>':h(value))+(via?'<small class="list-reference-origin">From <button class="list-reference" data-record="'+h(via.id)+'">'+h(entry.viaLabel||recName(via))+'</button></small>':'')+'</span>';}).join('')+(entries.length>4?'<span class="related-setting-more">'+(entries.length-4)+' more in details</span>':'')+'</strong></span>';}
      return '<section class="related-group">'+(groups.length>1||activeTab()==='related'?'<h3>'+h(g.label)+'<span class="count-label">'+rows.length+'</span></h3>':'')+'<div class="related-setting-list'+(typed?' has-types':'')+'" data-field-count="'+schema.length+'" style="--list-field-count:'+Math.max(1,schema.length)+';--list-medium-count:'+Math.max(1,Math.min(3,schema.length))+';--list-narrow-count:'+Math.max(1,Math.min(2,schema.length))+'">'+rows.slice(0,limit).map(function(r){
        var own=fields.get(r.id),cells=schema.map(function(column){var f=own.find(function(f){return f.key===column.key;});return f?Object.assign({},f,{label:column.label}):null;}),hasCells=cells.some(Boolean),type=r.summary.securityKind||r.summary.networkKind||'';
        // Unrelated settings with no shared facts still keep a useful preview.
        // Such records have no matching field that could align with this schema.
        var shown=hasCells?cells:own.slice(0,4),status=/^(?:Disabled|Inactive)$/.test(r.summary.status||'')?statusChip(r.summary.status):'',context=showContexts?'<small class="configuration-context-chip">'+h(r.scope||'global')+'</small>':'';
        return '<article class="related-setting" data-record="'+h(r.id)+'"><button class="related-setting-header related-setting-open'+(status||context?' has-metadata':'')+'" data-record="'+h(r.id)+'"><span class="related-setting-identity"><span class="related-setting-name">'+h(recName(r))+'</span>'+(typed?'<small class="configuration-type"'+(!type?' aria-hidden="true"':'')+'>'+h(type)+'</small>':'')+'</span>'+(status||context?'<span class="related-setting-meta">'+status+context+'</span>':'')+icon('chevron')+'</button>'+(shown.length?'<span class="related-setting-values"'+(!hasCells?' data-distinct-fields="true"':'')+'>'+shown.map(cell).join('')+'</span>':'')+'</article>';
      }).join('')+'</div>'+(rows.length>limit?'<button class="quiet-button" data-related-more="'+index+'">Show '+Math.min(20,rows.length-limit)+' more</button>':'')+'</section>';
    }).join('');
    if(state.currentTable)state.currentTable.rows=exportRows;
    var tab=availableTabs(state.view).find(function(t){return t.id===activeTab();}),title=tab?tab.label:'Related settings';
    return '<section id="category-panel" class="panel related-settings" role="region" aria-labelledby="page-title"><div class="panel-head"><h2 class="panel-title">'+h(title)+'</h2><span class="count-label">'+total+' '+(total===1?'item':'items')+'</span><button class="button small" data-action="related-csv">'+icon('download')+'Export CSV</button></div><div id="related-settings" class="related-settings-body">'+(total>5?'<label class="table-search related-search">'+icon('search')+'<input id="related-settings-query" type="search" value="'+h(query)+'" placeholder="Find configurations..." aria-label="Find configurations"></label>':'')+(matched?body:'<p class="support-note">'+(total?'No matching configurations.':'No configurations recognized in this context.')+'</p>')+'</div></section>';
  }
  function supportingRecords(r){
    var refs=r.references||{},explicit=new Set(Object.values(refs).flat()),shared={vpn:['ipsec-global','netextender-settings'],dhcp:['dhcp-settings'],dns:['dns-cache'],identities:['password-policy'],authentication:['password-policy','radius-accounting']},section=r.category==='network'?networkSection(r):r.category;
    return state.model.records.filter(function(other){
      if(other.id===r.id||primaryRecord(other)||(other.scope||'global')!==(r.scope||'global'))return false;
      if(section==='vpn'&&window.SWNetwork.vpnProtocol(other)!==window.SWNetwork.vpnProtocol(r.nativeRecordId?recordById(r.nativeRecordId)||r:r))return false;
      return other.relatedRecordId===r.id||r.relatedRecordId===other.id||explicit.has(other.id)||other.index==='global'&&(shared[section]||[]).includes(other.family);
    });
  }
  function supportingConfiguration(r,excluded){
    var rows=supportingRecords(r).filter(function(other){return !excluded||!excluded.has(other.id);});if(!rows.length)return '';
    return '<details class="technical-details secondary-settings"><summary>Supporting configuration</summary><div class="technical-body"><div class="record-list">'+rows.map(recordListButton).join('')+'</div></div></details>';
  }
  function count(id){return new Set(records(id).concat(relatedSettingGroups(id).flatMap(function(g){return g.rows;})).map(function(r){return r.id;})).size;}
  function configurationCategories(){return C.CATEGORIES.concat(networkCategories).filter(function(c){return c.id!=='other';}).map(function(c){return categoryInfo(c.id);}).filter(function(c){return count(c.id)||liveTabs(c.id).length||state.showEmpty&&(!['links','sdwan'].includes(c.id)||state.model.meta.vendorId==='fortigate'||(state.model.categories[c.id]||[]).length);});}
  function scopedFields(){return state.model?state.model.entries.filter(inScope):[];}
  function scopedIPs(){return state.ipRecords.filter(inScope);}
  function hasView(id){if(categoryInfo(id))return count(id)>0||liveTabs(id).length>0;if(id==='topology')return count('interfaces')>0;if(id==='matrix')return count('policies')>0;if(id==='ips')return configuredIPRows().length>0;return true;}
  function ensureRelevantView(){if(!state.showEmpty&&!hasView(state.view))state.view='overview';}
  function vendorMode(){return state.model&&state.model.meta.vendorId&&state.model.meta.vendorId!=='sonicwall';}
  function selectorLabel(){return state.model&&state.model.meta.vendorId==='fortigate'?'zone / interface':'zone';}
  function interfaceSelectors(r){return state.model.meta.vendorId==='fortigate'?(r.zones&&r.zones.length?r.zones:[r.name]):r.summary.zone?[r.summary.zone]:[];}
  function interfaceRuleTargets(r){return r.zoneBindings&&r.zoneBindings.length?r.zoneBindings:interfaceSelectors(r).map(function(v){return {zone:v,scope:r.scope};});}
  function isWan(r){return /^wan$/i.test(r.summary.role||'')||/^wan$/i.test(zoneName(r.summary.zone,r.scope));}
  function short(s,n){s=String(s||'');return s.length>(n||60)?s.slice(0,(n||60)-1)+'...':s;}
  function chip(value,color){return '<span class="chip '+(color||'')+'">'+h(value)+'</span>';}
  function statusChip(value){
    var color=value==='Enabled'||value==='Allow'||value==='Up'?'green':value==='Disabled'?'':/Deny|Discard|Reject|Removed/.test(value)?'red':value==='Added'?'green':value==='Changed'?'amber':'';
    return chip(value,color);
  }
  function recName(r){
    if(r.category==='network'&&r.family==='dns'&&r.name==='DNS settings')return 'DNS servers';
    return /^(Security settings|Network settings|Identity settings|VPN )/.test(r.name)&&familyNames[r.family]?(familyNames[r.family]+(r.index==='global'?'':' #'+r.index)):r.name;
  }
  // Sidebar sections collapse from their heading; the choice is remembered on this
  // computer. The section holding the current page always stays open.
  var NAV_KEY='config-inspector-nav-collapsed',navCollapsed=(function(){try{var v=JSON.parse(localStorage.getItem(NAV_KEY)||'[]');return new Set(Array.isArray(v)?v.filter(function(x){return typeof x==='string';}):[]);}catch(e){return new Set();}})();
  function saveNavCollapsed(){try{localStorage.setItem(NAV_KEY,JSON.stringify(Array.from(navCollapsed)));}catch(e){}}
  function navSection(label,items,fixed){
    if(!items)return '';var key=label.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,''),current=items.indexOf(' aria-current="page"')>=0,open=fixed||current||!navCollapsed.has(key);
    if(fixed)return '<div class="nav-group" data-nav-group="'+key+'"><div class="nav-section">'+h(label)+'</div><div class="nav-group-items">'+items+'</div></div>';
    return '<div class="nav-group'+(open?'':' collapsed')+'" data-nav-group="'+key+'"><button class="nav-section nav-section-toggle" data-nav-toggle="'+key+'" aria-expanded="'+open+'"'+(current?' title="Contains the current page"':'')+'><span>'+h(label)+'</span>'+icon('chevron','nav-section-chevron')+'</button><div class="nav-group-items"'+(open?'':' hidden')+'>'+items+'</div></div>';
  }
  function navItem(view,label,ico,total){
    ico=viewIcon(view,ico);
    var active=state.view===view;
    var info=titles[view]||categoryInfo(view),tip=info?(Array.isArray(info)?info[1]:info.description):'';
    return '<button class="nav-item'+(active?' active':'')+'" data-view="'+h(view)+'"'+(active?' aria-current="page"':'')+(tip?' title="'+h(tip)+'"':'')+'>'+icon(ico)+'<span>'+h(label)+'</span>'+(total===undefined?'':'<span class="nav-count">'+h(total)+'</span>')+'</button>';
  }
  function configurationNavItem(c){
    var selected=state.view===c.id,tabs=selected?availableTabs(c.id):[];if(tabs.length<2)tabs=[];var rootButton=navItem(c.id,c.label,c.icon,count(c.id)||undefined);if(tabs.length)rootButton=rootButton.replace(' aria-current="page"','');
    return '<div class="configuration-nav-root">'+rootButton+(tabs.length?'<div class="nav-subsections" role="group" aria-label="'+h(c.label)+' subsections">'+tabs.map(function(tab){var current=activeTab()===tab.id;return '<button class="nav-subsection'+(current?' active':'')+'" data-section-parent="'+h(c.id)+'" data-section-child="'+h(tab.id)+'"'+(current?' aria-current="page"':'')+'><span>'+h(tab.label)+'</span><small>'+tab.count+'</small></button>';}).join('')+'</div>':'')+'</div>';
  }
  function renderNav(){
    var previousScroll=el.sidebar.querySelector('.nav-scroll'),navScrollTop=previousScroll?previousScroll.scrollTop:0;
    var visibleCategories=new Set(configurationCategories().map(function(c){return c.id;}));
    function group(label,ids){var items=ids.filter(function(id){return categoryInfo(id)?visibleCategories.has(id):state.showEmpty||hasView(id);}).map(function(id){var c=categoryInfo(id);return c?configurationNavItem(c):id==='topology'?navItem(id,'Interface map','interfacemap'):id==='matrix'?navItem(id,'Policy matrix','grid'):id==='ips'?navItem(id,'Device IP addresses','globe',configuredIPRows().length):'';}).join('');return navSection(label,items);}
    el.sidebar.innerHTML='<div class="brand"><span class="brand-mark"><img class="brand-app-icon" src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4bWxuczppPSJodHRwOi8vbnMuYWRvYmUuY29tL0Fkb2JlSWxsdXN0cmF0b3IvMTAuMC8iIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+CiAgPHRpdGxlPkNvbmZpZyBJbnNwZWN0b3IgSWNvbi5zdmc8L3RpdGxlPgogIDxnIGlkPSJMYXllcl8xIj4KICAgIDxnIGk6ZXh0cmFuZW91cz0ic2VsZiI+CiAgICAgIDxnIGlkPSJhcHAtdGlsZSI+CiAgICAgICAgPHBhdGggaWQ9IlJvdW5kZWRfQmFja2dyb3VuZF9UaWxlIiBkYXRhLW5hbWU9IlJvdW5kZWQgQmFja2dyb3VuZCBUaWxlIiBkPSJNMTI0IDE2IEwzODggMTYgQzQ0Ny42NSAxNiA0OTYgNjQuMzUgNDk2IDEyNCBMNDk2IDM4OCBDNDk2IDQ0Ny42NSA0NDcuNjUgNDk2IDM4OCA0OTYgTDEyNCA0OTYgQzY0LjM1IDQ5NiAxNiA0NDcuNjUgMTYgMzg4IEwxNiAxMjQgQzE2IDY0LjM1IDY0LjM1IDE2IDEyNCAxNiBaIiBmaWxsPSIjMjQzNDRiIi8+CiAgICAgIDwvZz4KICAgICAgPGcgaWQ9IkNvbmZpZ3VyYXRpb25fRG9jdW1lbnQiIGRhdGEtbmFtZT0iQ29uZmlndXJhdGlvbiBEb2N1bWVudCI+CiAgICAgICAgPHBhdGggaWQ9IkRvY3VtZW50IiBkPSJNMTMyIDg4IEwyOTIgODggTDM1MiAxNDggTDM1MiAzNjggQzM1MiAzODUuNjcgMzM3LjY3IDQwMCAzMjAgNDAwIEwxMzIgNDAwIEMxMTQuMzMgNDAwIDEwMCAzODUuNjcgMTAwIDM2OCBMMTAwIDEyMCBDMTAwIDEwMi4zMyAxMTQuMzMgODggMTMyIDg4IFoiIGZpbGw9IiNmN2Y5ZmMiLz4KICAgICAgICA8cGF0aCBpZD0iQ29ybmVyIiBkPSJNMjkyIDg4IEwyOTIgMTI4IEMyOTIgMTM5LjA1IDMwMC45NSAxNDggMzEyIDE0OCBMMzUyIDE0OCBaIiBmaWxsPSIjYmRjYWU4Ii8+CiAgICAgICAgPHBhdGggaWQ9IlNlY29uZF9Db25maWd1cmF0aW9uX0xpbmUiIGRhdGEtbmFtZT0iU2Vjb25kIENvbmZpZ3VyYXRpb24gTGluZSIgZD0iTTE0NCAxNjQgTDI2MCAxNjQgQzI2NC40MiAxNjQgMjY4IDE2Ny41OCAyNjggMTcyIEwyNjggMTcyIEMyNjggMTc2LjQyIDI2NC40MiAxODAgMjYwIDE4MCBMMTQ0IDE4MCBDMTM5LjU4IDE4MCAxMzYgMTc2LjQyIDEzNiAxNzIgTDEzNiAxNzIgQzEzNiAxNjcuNTggMTM5LjU4IDE2NCAxNDQgMTY0IFoiIGZpbGw9IiNiZGNhZTgiLz4KICAgICAgICA8cGF0aCBpZD0iRmlyc3RfQ29uZmlndXJhdGlvbl9MaW5lIiBkYXRhLW5hbWU9IkZpcnN0IENvbmZpZ3VyYXRpb24gTGluZSIgZD0iTTE0NCAxMjggTDIyOCAxMjggQzIzMi40MiAxMjggMjM2IDEzMS41OCAyMzYgMTM2IEwyMzYgMTM2IEMyMzYgMTQwLjQyIDIzMi40MiAxNDQgMjI4IDE0NCBMMTQ0IDE0NCBDMTM5LjU4IDE0NCAxMzYgMTQwLjQyIDEzNiAxMzYgTDEzNiAxMzYgQzEzNiAxMzEuNTggMTM5LjU4IDEyOCAxNDQgMTI4IFoiIGZpbGw9IiM1Mzc1ZDgiLz4KICAgICAgPC9nPgogICAgICA8ZyBpZD0iTmV0d29ya19EaWFncmFtIiBkYXRhLW5hbWU9Ik5ldHdvcmsgRGlhZ3JhbSI+CiAgICAgICAgPHBhdGggaWQ9Ik5ldHdvcmtfQ29ubmVjdGlvbl9MaW5lcyIgZGF0YS1uYW1lPSJOZXR3b3JrIENvbm5lY3Rpb24gTGluZXMiIGQ9Ik0yMjQgMjM1IEwyMjQgMjc2IE0xNjAgMzEwIEwxNjAgMjc2IEwyODggMjc2IEwyODggMzEwIiBmaWxsPSJub25lIiBzdHJva2U9IiMyNDM0NGIiIHN0cm9rZS13aWR0aD0iMTYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgogICAgICAgIDxwYXRoIGlkPSJUb3BfTmV0d29ya19EZXZpY2UiIGRhdGEtbmFtZT0iVG9wIE5ldHdvcmsgRGV2aWNlIiBkPSJNMjE0IDIxMCBMMjM0IDIxMCBDMjM5LjUyIDIxMCAyNDQgMjE0LjQ4IDI0NCAyMjAgTDI0NCAyNDAgQzI0NCAyNDUuNTIgMjM5LjUyIDI1MCAyMzQgMjUwIEwyMTQgMjUwIEMyMDguNDggMjUwIDIwNCAyNDUuNTIgMjA0IDI0MCBMMjA0IDIyMCBDMjA0IDIxNC40OCAyMDguNDggMjEwIDIxNCAyMTAgWiIgZmlsbD0iIzUzNzVkOCIvPgogICAgICAgIDxwYXRoIGlkPSJMZWZ0X05ldHdvcmtfRGV2aWNlIiBkYXRhLW5hbWU9IkxlZnQgTmV0d29yayBEZXZpY2UiIGQ9Ik0xNTAgMzA0IEwxNzAgMzA0IEMxNzUuNTIgMzA0IDE4MCAzMDguNDggMTgwIDMxNCBMMTgwIDMzNCBDMTgwIDMzOS41MiAxNzUuNTIgMzQ0IDE3MCAzNDQgTDE1MCAzNDQgQzE0NC40OCAzNDQgMTQwIDMzOS41MiAxNDAgMzM0IEwxNDAgMzE0IEMxNDAgMzA4LjQ4IDE0NC40OCAzMDQgMTUwIDMwNCBaIiBmaWxsPSIjNTM3NWQ4Ii8+CiAgICAgICAgPHBhdGggaWQ9IlJpZ2h0X05ldHdvcmtfRGV2aWNlIiBkYXRhLW5hbWU9IlJpZ2h0IE5ldHdvcmsgRGV2aWNlIiBkPSJNMjc4IDMwNCBMMjk4IDMwNCBDMzAzLjUyIDMwNCAzMDggMzA4LjQ4IDMwOCAzMTQgTDMwOCAzMzQgQzMwOCAzMzkuNTIgMzAzLjUyIDM0NCAyOTggMzQ0IEwyNzggMzQ0IEMyNzIuNDggMzQ0IDI2OCAzMzkuNTIgMjY4IDMzNCBMMjY4IDMxNCBDMjY4IDMwOC40OCAyNzIuNDggMzA0IDI3OCAzMDQgWiIgZmlsbD0iIzUzNzVkOCIvPgogICAgICA8L2c+CiAgICAgIDxnIGlkPSJNYWduaWZ5aW5nX0dsYXNzIiBkYXRhLW5hbWU9Ik1hZ25pZnlpbmcgR2xhc3MiPgogICAgICAgIDxwYXRoIGlkPSJIYW5kbGVfT3V0bGluZSIgZGF0YS1uYW1lPSJIYW5kbGUgT3V0bGluZSIgZD0iTTM2NyAzNjYgTDQyMiA0MjEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzI0MzQ0YiIgc3Ryb2tlLXdpZHRoPSI0OCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgICAgICAgPHBhdGggaWQ9IkJsdWVfSGFuZGxlIiBkYXRhLW5hbWU9IkJsdWUgSGFuZGxlIiBkPSJNMzY3IDM2NiBMNDIyIDQyMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNTM3NWQ4IiBzdHJva2Utd2lkdGg9IjI4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICAgICAgICA8cGF0aCBpZD0iT3V0ZXJfTGVuc19SaW5nIiBkYXRhLW5hbWU9Ik91dGVyIExlbnMgUmluZyIgZD0iTTM5OCAzMjUgQzM5OCAzNjQuNzY0IDM2NS43NjQgMzk3IDMyNiAzOTcgQzI4Ni4yMzYgMzk3IDI1NCAzNjQuNzY0IDI1NCAzMjUgQzI1NCAyODUuMjM2IDI4Ni4yMzYgMjUzIDMyNiAyNTMgQzM2NS43NjQgMjUzIDM5OCAyODUuMjM2IDM5OCAzMjUgWiIgZmlsbD0iIzI0MzQ0YiIvPgogICAgICAgIDxwYXRoIGlkPSJCbHVlX0xlbnNfUmluZyIgZGF0YS1uYW1lPSJCbHVlIExlbnMgUmluZyIgZD0iTTM4OCAzMjUgQzM4OCAzNTkuMjQyIDM2MC4yNDIgMzg3IDMyNiAzODcgQzI5MS43NTggMzg3IDI2NCAzNTkuMjQyIDI2NCAzMjUgQzI2NCAyOTAuNzU4IDI5MS43NTggMjYzIDMyNiAyNjMgQzM2MC4yNDIgMjYzIDM4OCAyOTAuNzU4IDM4OCAzMjUgWiIgZmlsbD0iIzUzNzVkOCIvPgogICAgICAgIDxwYXRoIGlkPSJMZW5zX0NlbnRlciIgZGF0YS1uYW1lPSJMZW5zIENlbnRlciIgZD0iTTM2NiAzMjUgQzM2NiAzNDcuMDkxIDM0OC4wOTEgMzY1IDMyNiAzNjUgQzMwMy45MDkgMzY1IDI4NiAzNDcuMDkxIDI4NiAzMjUgQzI4NiAzMDIuOTA5IDMwMy45MDkgMjg1IDMyNiAyODUgQzM0OC4wOTEgMjg1IDM2NiAzMDIuOTA5IDM2NiAzMjUgWiIgZmlsbD0iI2Y3ZjlmYyIvPgogICAgICAgIDxwYXRoIGlkPSJDb25uZWN0aW9uX0luc2lkZV9MZW5zIiBkYXRhLW5hbWU9IkNvbm5lY3Rpb24gSW5zaWRlIExlbnMiIGQ9Ik0zMDYgMzI1IEwzNDYgMzI1IE0zMjYgMzA1IEwzMjYgMzQ1IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZGNhZTgiIHN0cm9rZS13aWR0aD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogICAgICAgIDxwYXRoIGlkPSJEZXZpY2VfSW5zaWRlX0xlbnMiIGRhdGEtbmFtZT0iRGV2aWNlIEluc2lkZSBMZW5zIiBkPSJNMzIwIDMxMyBMMzMyIDMxMyBDMzM1LjMxIDMxMyAzMzggMzE1LjY5IDMzOCAzMTkgTDMzOCAzMzEgQzMzOCAzMzQuMzEgMzM1LjMxIDMzNyAzMzIgMzM3IEwzMjAgMzM3IEMzMTYuNjkgMzM3IDMxNCAzMzQuMzEgMzE0IDMzMSBMMzE0IDMxOSBDMzE0IDMxNS42OSAzMTYuNjkgMzEzIDMyMCAzMTMgWiIgZmlsbD0iIzI0MzQ0YiIvPgogICAgICA8L2c+CiAgICA8L2c+CiAgPC9nPgo8L3N2Zz4K" alt="" aria-hidden="true"></span><div class="brand-name">Config Inspector</div></div>'+
      '<div class="nav-scroll">'+navSection('WORKSPACE',navItem('overview','Overview','overview')+(state.model?navItem('deviceinfo','Device information','ports')+navItem('findings','Config review','alert',configurationFindings().filter(function(f){return f.kind!=='Retained setting';}).length)+navItem('trouble','Troubleshoot','radar')+navItem('plan','Plan','sliders')+(workspace.length>1?navItem('site','Site overview','network',workspace.length):''):'')+(siteMapAvailable()?navItem('sitemap','Site map','network')+navItem('netdiagram','Network diagram','layers'):'')+(evidenceSets.length?navItem('evidence','Supplementary data','layers',evidenceSets.length):'')+navItem('compare','Compare configs','compare')+navItem('rules','Your rules','shield',ownRulesCount()||undefined),true)+(state.model?
      group('NETWORK',['topology','interfaces','vlans','zones','links','sdwan','routes','dns','dhcp','voice','network','ips'])+
      group('SWITCHING',['switching','acls'])+group('POLICIES & SECURITY',['policies','matrix','nat','vpn','security'])+
      group('OBJECTS',['addresses','services'])+group('USERS & AUTHENTICATION',['identities','authentication','deviceusers'])+group('DEVICE & MANAGEMENT',['system','monitoring','availability','certificates'])+
      navSection('SOURCE & EXPORT',navItem('plaintext','Raw configuration','file')+navItem('sections','Configuration sections','layers')+navItem('raw','All original fields','code',scopedFields().length)+navItem('exports','Convert & export','download')):'')+'</div>'+
      '<div class="sidebar-bottom">'+
      '<button class="nav-item subtle-nav" data-action="app-settings">'+icon('settings')+'App settings</button><button class="nav-item subtle-nav" data-action="help">'+icon('help')+'Help & format support</button>'+(workspace.length||evidenceSets.length?'<button class="nav-item subtle-nav" data-action="workspace-save">'+icon('download')+'Save workspace</button>':'')+'<button class="nav-item subtle-nav" data-action="clear">'+icon('trash')+'Clear workspace</button></div>';
    var nextScroll=el.sidebar.querySelector('.nav-scroll');if(nextScroll)nextScroll.scrollTop=navScrollTop;
  }
  function renderHeading(){
    var ci=categoryInfo(state.view),title=ci?[ci.label,ci.description]:titles[state.view]||titles.overview;
    var demo=state.model&&state.model.meta.demo,subsection=ci&&state.model?availableTabs(state.view).find(function(t){return t.id===activeTab();}):null,parentLabel=subsection&&subsection.label!==ci.label?ci.label:'';
    if(subsection)title=[subsection.label,ci.description];
    el.global.disabled=!state.model&&!evidenceSets.length;
    el.heading.innerHTML='<div class="heading"><div><div class="eyebrow"><span class="tiny-dot"></span>'+(state.model?h(deviceIdentity().name):'NETWORK CONFIGURATION')+' '+(state.model?chip(state.model.meta.vendor||'SonicWall','blue'):'')+' '+(state.model&&deviceIdentity().model?chip(deviceIdentity().model,''):'')+' '+(demo?chip('DEMO','purple'):'')+'</div>'+(parentLabel?'<div class="section-context">'+h(parentLabel)+'</div>':'')+'<h1 id="page-title" tabindex="-1">'+h(title[0])+'</h1>'+(state.model?'':'<p>'+h(title[1])+'</p>')+'</div>'+
      '<div class="heading-actions">'+(state.model?'':'<div class="configuration-import-actions" role="group" aria-label="Import configuration"><button class="button primary" data-action="open-file">'+icon('upload')+'Open configuration file</button><button class="button" data-action="paste-settings">'+icon('code')+'Paste settings</button></div>')+'</div></div>';
    if(demo)el.notice.innerHTML='<div class="notice">'+icon('info')+'<span>You are exploring an example configuration. Import a configuration to inspect your device.</span><button data-action="import">Import your file '+icon('chevron')+'</button></div>';
    else if(state.model)el.notice.innerHTML='<div class="notice neutral">'+icon('file')+'<span>'+h(short(state.model.meta.filename,75))+' &nbsp; / &nbsp; '+state.model.entries.length.toLocaleString()+' fields &nbsp; / &nbsp; '+h(state.model.meta.format)+'</span><span class="notice-actions">'+(['overview','raw','search','compare','plaintext','sections','exports','site','sitemap','evidence','diagram'].includes(state.view)?'':'<button data-action="toggle-section-source" aria-pressed="'+state.sourceSections.has(sectionSourceKey())+'">'+icon('code')+(state.sourceSections.has(sectionSourceKey())?'Hide source':'View source')+'</button>')+'<button data-action="export">Export '+icon('download')+'</button></span></div>';
    else el.notice.innerHTML='';
    if(partialConfiguration()&&state.model.meta.sourceKind==='Binary backup')el.notice.innerHTML+='<div class="notice partial-config-notice" role="note">'+icon('info')+'<span><strong>Binary backup.</strong> Recognized settings are interpreted. Additional fields remain in source configuration.</span></div>';
    else if(partialConfiguration())el.notice.innerHTML+='<div class="notice partial-config-notice" role="note">'+icon('info')+'<span><strong>Partial configuration / command script.</strong> Only included settings are shown. Omitted settings and the existing device state are unknown.</span></div>';
    if(state.model){var scopes=state.model.meta.contexts||[];el.notice.innerHTML+='<div class="workspace-context">'+(scopes.length>1?'<label for="workspace-scope">Configuration context <select class="select" id="workspace-scope"><option value="">All contexts</option>'+scopes.map(function(s){return '<option value="'+h(s)+'"'+(state.scope===s?' selected':'')+'>'+h(s)+'</option>';}).join('')+'</select></label>':'<span></span>')+'<details class="workspace-view-options"><summary>View options</summary><label title="Include sections and subsections with no recognized records in this context"><input type="checkbox" id="show-empty-sections"'+(state.showEmpty?' checked':'')+'>Show empty sections and subsections</label><button class="quiet-button" data-action="import-coverage">'+icon('info')+'Import coverage</button></details></div>';}
  }
  function render(){renderNav();renderHeading();renderWorkspace();renderContent();}
  function view(id,options){
    if(id==='diagram')id='netdiagram';
    if(state.search&&(state.view==='search'||state.search.target)){restoreSearchSnapshot(state.search);state.search.target=null;state.search.savedView=null;if(state.search.abort)state.search.abort.abort();state.search.generation++;}
    clearTimeout(globalTimer);
    state.view=id;state.liveQuery='';state.evidenceLimit=100;state.query='';state.filter='all';state.ipVersionFilter='all';state.page=1;state.sortKey='';state.sortDir=1;
    if(categoryInfo(id)){var tabs=availableTabs(id);state.categoryTabs[id]=options&&tabs.some(function(t){return t.id===options.subsection;})?options.subsection:(tabs[0]||{}).id;}
    if(id==='policies'&&options&&options.matrix){state.ruleFrom=options.matrix.source;state.ruleTo=options.matrix.destination;}
    if(id!=='search'){state.globalQuery='';el.global.value='';}
    el.sidebar.classList.remove('open');render();
    el.content.scrollTop=0;window.scrollTo({top:0,behavior:'instant'});document.getElementById('page-title')?.focus({preventScroll:true});
  }
  function setModel(model){
    invalidateGlobalSearch(true);
    state.compareLeftCleared=false;
    if(!workspace.includes(model))workspace.push(model);
    clearTimeout(globalTimer);
    state.model=model;state.review=reviewFor(model);state.findingsQuery='';state.findingsSeverity='all';state.findingsArea='all';state.findingsKind='attention';state.findingsLimit=40;state.nativeSections=window.SWImporters.configurationSections(model);state.nativeSection='';state.nativeSourceOpen=false;state.comparison=null;state.ipRecords=C.ipInventory(model);state.ipMode='configured';
    state.rawQuery='';state.rawPage=1;state.rawCache=null;state.rawWrap=true;state.relatedSettings={};
    state.recordMap=new Map(model.records.map(function(r){return [r.id,r];}));
    state.interfaceTree=C.interfaceHierarchy(model.categories.interfaces);
    state.interfaceUsageCache=null;state.interfaceNodes=new Map(state.interfaceTree.nodes.map(function(n){return [n.record.id,n];}));
    state.collapsedInterfaces=new Set();state.searchCollapsedInterfaces=new Set();
    state.ruleFrom='';state.ruleTo='';state.mapQuery='';state.mapZone='';state.showUnassigned=false;state.mapCollapsed=new Set();state.mapSearchCollapsed=new Set();state.mapOpen=new Set();state.drawerHistory=[];state.technicalOpen=false;state.sourceOpen=false;
    state.categoryTabs={routes:'routes',addresses:'objects',services:'objects',identities:'users'};state.showEmpty=false;state.unusedSections=new Set();state.hiddenGlanceSections=new Set();state.sourceSections=new Set();state.overviewCollapsed=new Set();state.overviewTab='topology';
    if(window.SWDesktop)window.SWDesktop.setLoaded(true);
    state.hideSensitive=true;state.globalQuery='';el.global.value='';state.activeRecord=null;state.scope='';
    if(el.drawer.open)el.drawer.close();view('overview');
    watchDeviceSpecifications(model);
  }
  function welcome(){
    return '<div class="welcome"><div class="welcome-icon">'+icon('upload')+'</div><h2>Open your firewall or switch configuration</h2><p>Choose a configuration file or drop it anywhere in this window. Vendor detection is automatic. Explore the settings and export a readable report.</p><div class="welcome-buttons"><button class="button primary" data-action="open-file">'+icon('upload')+'Open configuration file</button><button class="button" data-action="paste-settings">'+icon('code')+'Paste settings</button></div><div class="supported-vendors"><span>SonicWall EXP</span><span>FortiGate FortiOS text</span><span>Palo Alto XML / set</span><span>Generic JSON / XML</span><span>Sophos Firewall XML / TAR</span><span>Aruba AOS / AOS-CX</span><span>Cisco IOS / NX-OS</span><span>Arista EOS</span><span>Huawei VRP</span><span>Juniper Junos</span><span>Meraki JSON</span><span>MikroTik RouterOS</span></div><div class="welcome-steps"><span><b>1</b> Open a configuration</span><span><b>2</b> Explore networks and settings</span><span><b>3</b> Export or compare</span></div><small>25 MB maximum / processed on this computer</small><button class="quiet-button example-button" data-action="demo">Explore an example configuration</button><button class="quiet-button example-button" data-action="help">Supported formats and export instructions</button>'+recentSection()+'</div>';
  }
  var mapObserver;
  function queueMapConnections(){
    if(mapObserver)mapObserver.disconnect();
    if(!el.content.querySelector)return;
    var canvas=el.content.querySelector('.central-web');if(!canvas)return;
    function drawLines(){
      var svg=canvas.querySelector('.web-connections'),hub=canvas.querySelector('.web-device-node');if(!svg||!hub)return;
      var bounds=canvas.getBoundingClientRect(),center=hub.getBoundingClientRect(),x=center.left-bounds.left+center.width/2,paths=[];
      canvas.querySelectorAll('.map-zone-panel').forEach(function(node){
        var r=node.getBoundingClientRect(),left=r.right<=center.left,right=r.left>=center.right,sx=left?center.left-bounds.left:right?center.right-bounds.left:x,sy=center.top-bounds.top+center.height/2,tx=left?r.right-bounds.left:right?r.left-bounds.left:r.left-bounds.left+r.width/2,ty=r.top-bounds.top+r.height/2;
        paths.push('<path d="M '+sx+' '+sy+' L '+tx+' '+ty+'"/>');
      });svg.innerHTML=paths.join('');svg.setAttribute('viewBox','0 0 '+bounds.width+' '+bounds.height);
    }
    if(typeof ResizeObserver!=='undefined'){mapObserver=new ResizeObserver(drawLines);mapObserver.observe(canvas);}
    if(typeof requestAnimationFrame==='function')requestAnimationFrame(drawLines);else setTimeout(drawLines,0);
  }
  // Headers stay pinned on pages that scroll as a whole: page-level tab or filter rows
  // first, then each panel's title row and toolbars, then its table column headings.
  // (Pages with their own table scroll area already keep their toolbar and headings.)
  var PAGE_BARS='.evidence-tabs,.findings-toolbar',PANEL_HEADS='.panel-head,.toolbar,.map-collapse-all';
  // The site map page fits the window: the map frame and the device panel take the
  // remaining height so the page itself never scrolls (the panel scrolls on its own).
  function fitSiteMapToWindow(root){
    var box=root.querySelector('.site-map-page .site-map-scroll,.diagram-page-view .site-map-scroll'),side=root.querySelector('.site-map-page.with-detail .site-map-detail');if(!box&&!side)return;
    var top=root.getBoundingClientRect().top,pad=parseFloat(getComputedStyle(root).paddingBottom)||0;
    // The side panel first: until it is limited, its full height would count as overflow
    // and shrink the map.
    // Full screen: the map and its panel fill the window.
    var fullPage=root.querySelector('.site-map-page.full');if(fullPage){if(side){side.style.maxHeight='';side.style.maxHeight=Math.max(240,window.innerHeight-side.getBoundingClientRect().top-12)+'px';}if(box){box.style.height='';box.style.height=Math.max(300,window.innerHeight-box.getBoundingClientRect().top-14)+'px';}return;}
    if(side){side.style.maxHeight='';var sh=Math.max(240,root.clientHeight-(side.getBoundingClientRect().top-top+root.scrollTop)-pad);side.style.maxHeight=sh+'px';}
    if(box&&box.closest('.diagram-page-view.full')){box.style.height=Math.max(300,window.innerHeight-box.getBoundingClientRect().top)+'px';if(box.getAttribute('data-autofit')){box.removeAttribute('data-autofit');fitSiteZoom(box);}return;}
    if(box){box.style.height='';var h=Math.max(300,root.clientHeight-(box.getBoundingClientRect().top-top+root.scrollTop)-pad);box.style.height=h+'px';var over=root.scrollHeight-root.clientHeight;if(over>0)box.style.height=Math.max(300,h-over)+'px';}
    if(side){var extra=root.scrollHeight-root.clientHeight;if(extra>0)side.style.maxHeight=Math.max(240,parseFloat(side.style.maxHeight)-extra)+'px';}
    for(var pass=0;pass<3;pass++){var more=root.scrollHeight-root.clientHeight;if(more<=0)break;if(box)box.style.height=Math.max(300,parseFloat(box.style.height)-more)+'px';if(side)side.style.maxHeight=Math.max(240,parseFloat(side.style.maxHeight)-more)+'px';}
    if(root.scrollHeight<=root.clientHeight)root.scrollTop=0;
    if(box&&box.getAttribute('data-autofit')){box.removeAttribute('data-autofit');fitSiteZoom(box);}
  }
  function pinHeaders(){
    var root=el.content;if(!root||!root.querySelectorAll||typeof getComputedStyle!=='function')return;
    root.querySelectorAll('[data-pinned]').forEach(function(x){x.style.position='';x.style.top='';x.style.zIndex='';x.removeAttribute('data-pinned');});
    root.querySelectorAll('[data-unclipped]').forEach(function(x){x.style.overflow='';x.removeAttribute('data-unclipped');});
    fitSiteMapToWindow(root);root.querySelectorAll('.diagram-pop[open]').forEach(placePop);
    if(root.classList.contains('list-view')||state.view==='compare')return;
    function scrollsBetween(node,stop){for(var n=node.parentElement;n&&n!==stop;n=n.parentElement){var o=getComputedStyle(n).overflowY;if(o==='auto'||o==='scroll'||o==='hidden')return true;}return false;}
    function pin(node,top,z){node.style.position='sticky';node.style.top=top+'px';node.style.zIndex=z;node.setAttribute('data-pinned','true');}
    var base=0;Array.from(root.querySelectorAll(PAGE_BARS)).filter(function(b){return !b.closest('.panel')&&!scrollsBetween(b,root);}).forEach(function(b){pin(b,base,8);base+=b.offsetHeight;});
    Array.from(root.querySelectorAll('.panel')).filter(function(panel){return !panel.parentElement.closest('.panel')&&!scrollsBetween(panel,root)&&getComputedStyle(panel).position!=='sticky';}).forEach(function(panel){
      var offset=base;Array.from(panel.children).filter(function(c){return c.matches(PANEL_HEADS)&&c.offsetHeight;}).forEach(function(c){pin(c,offset,6);c.classList.add('pinned-header');offset+=c.offsetHeight;});
      // A table wrapper that allows scrolling but has nothing to scroll would trap the
      // header; let it overflow so the header can pin to the page instead.
      panel.querySelectorAll('thead').forEach(function(head){for(var n=head.parentElement;n&&n!==panel;n=n.parentElement){var st=getComputedStyle(n);if(/auto|scroll|hidden/.test(st.overflowY)&&n.scrollHeight<=n.clientHeight+1&&n.scrollWidth<=n.clientWidth+1){n.style.overflow='visible';n.setAttribute('data-unclipped','true');}}if(!scrollsBetween(head,root))pin(head,offset,5);});
    });
  }
  if(typeof window.addEventListener==='function')window.addEventListener('resize',function(){pinHeaders();});
  function renderContent(){renderContentView();pinHeaders();}
  function renderContentView(){
    ensureSearchStyles();
    if(state.view==='search'&&state.search){var advanced=el.content.querySelector('[data-gs-advanced]');if(advanced)state.search.advanced=advanced.open;}
    if(state.search&&state.search.target&&typeof queueMicrotask==='function')queueMicrotask(mountGlobalSearchTarget);
    if(mapObserver)mapObserver.disconnect();
    if(state.comparisonNavigationCleanup){state.comparisonNavigationCleanup();state.comparisonNavigationCleanup=null;}
    if(state.compareText&&window.SWTextComparison)window.SWTextComparison.unmount(state.compareText);
    var main=el.content.closest&&el.content.closest('main');if(main){main.classList.toggle('comparison-main',state.view==='compare');main.classList.toggle('search-main',state.view==='search');main.classList.toggle('diagram-main',state.view==='netdiagram');}
    el.content.classList.toggle('search-view',state.view==='search');
    el.content.classList.remove('comparison-view','compare-loaders-collapsed');
    if(state.view==='compare'){el.content.classList.add('comparison-view');if(state.compareLoadersCollapsed)el.content.classList.add('compare-loaders-collapsed');}
    el.content.classList.remove('list-view','with-related-settings','related-subsection-view');el.content.classList.remove('matrix-view');
    // Each comparison mode owns a bounded results viewport; the outer workspace never scrolls.
    if(state.model&&!['overview','deviceinfo','topology','matrix','exports','findings','compare','site','trouble','plan','rules','sitemap','evidence','netdiagram'].includes(state.view))el.content.classList.add('list-view');
    if(state.view==='matrix')el.content.classList.add('matrix-view');
    if(state.view==='compare'){el.content.innerHTML=comparePage();if(state.compareMode==='text'&&window.SWTextComparison)window.SWTextComparison.mount(el.content,state.compareText,renderContent);else {mountObjectComparisonScroll(el.content);if(typeof window!=='undefined'&&window.SWComparisonNavigation)state.comparisonNavigationCleanup=window.SWComparisonNavigation.mount(el.content,{collapsedSections:state.compareCollapsedSections||(state.compareCollapsedSections=new Set())});}return;}
    if(state.view==='sitemap'){el.content.innerHTML=siteMapPage();return;}
    // 5.75 and earlier stored the old Network diagram view as 'diagram'.
    if(state.view==='diagram')state.view='netdiagram';
    if(state.view==='netdiagram'&&!siteMapAvailable())state.view='overview';
    if(state.view==='netdiagram'){el.content.innerHTML=ndsPage();if(state.ndsFit&&nds.pages){state.ndsFit=false;fitSiteZoom(el.content.querySelector('.nds-scroll'));}return;}
    if(state.view==='evidence'){el.content.innerHTML=evidencePage();return;}
    if(state.view==='rules'){el.content.innerHTML=rulesPage();return;}
    if(state.view==='search'&&!state.model&&evidenceSets.length){el.content.innerHTML=supplementaryOnlySearch();return;}
    if(!state.model){el.content.innerHTML=welcome();return;}
    if(state.view==='search'){el.content.classList.remove('list-view');el.content.innerHTML=searchPageHTML(globalSearchSession());return;}
    if(state.view==='findings'){el.content.innerHTML=findingsPage();return;}
    if(state.view==='deviceinfo'){el.content.innerHTML=deviceInformationPage();return;}
    if(state.view==='overview'){el.content.innerHTML=overview();queueMapConnections();return;}
    if(state.view==='topology'){el.content.innerHTML=sectionSourcePanel(contextSourceSpec())+mapModes()+(state.compactMap?compactNetworkMap():topologyPanel(true))+routeCards();queueMapConnections();return;}
    if(state.view==='matrix'){el.content.innerHTML=sectionSourcePanel(contextSourceSpec())+matrixPanel();return;}
    if(state.view==='exports'){el.content.innerHTML=exportsPage();return;}
    if(state.view==='site'){el.content.innerHTML=sitePage();return;}
    if(state.view==='trouble'){el.content.innerHTML=troublePage();return;}
    if(state.view==='plan'){el.content.innerHTML=planPage();return;}
    if(state.view==='sections'){el.content.innerHTML=nativeSectionsPage();return;}
    if(state.view==='plaintext'){el.content.innerHTML=rawConfigurationPage();return;}
    el.content.innerHTML=tablePage();
  }
  function preserveInput(callback){
    var active=document.activeElement,id=active&&active.id,start=active&&active.selectionStart,end=active&&active.selectionEnd;
    callback();
    if(id){var next=document.getElementById(id);if(next&&next!==active){next.focus({preventScroll:true});if(typeof start==='number')try{next.setSelectionRange(start,end);}catch(e){}}}
  }
  function statCard(viewId,label,value,note,ico){
    return '<button class="stat" data-view="'+viewId+'"><span class="stat-top">'+h(label)+'<span class="stat-icon">'+icon(ico)+'</span></span><div class="stat-number">'+value.toLocaleString()+'</div>'+(note?'<div class="stat-note">'+note+'</div>':'')+'</button>';
  }

  function deviceIdentity(record){
    if(!state.model)return {};
    var meta=state.model.meta,local=record?[record]:records('system').filter(function(r){return r.family==='device'||r.summary.model||r.summary.deviceName;});
    function values(key){return Array.from(new Set(local.map(function(r){return key==='name'?r.summary.deviceName||r.summary.hostname||(r.family==='device'?r.name:''):r.summary[key];}).filter(Boolean)));}
    var names=values('name'),models=values('model'),products=values('productName'),firmwares=values('firmware'),serials=values('serial'),multiple=!record&&names.length>1&&new Set(local.map(function(r){return r.scope||'global';})).size>1;
    var allowMeta=!record&&!multiple&&(!state.scope||meta.vendorId!=='meraki');
    function pick(items,key){var value=items.length===1?items[0]:allowMeta?meta[key]||'':'';if(key==='model'&&window.SWHardware){var inventory=window.SWHardware.inventory(state.model);if(!value&&(!record||record.scope==='global'))value=inventory.model;if(inventory.members.length&&/^hpstack/i.test(value))return Array.from(new Set(inventory.members.map(function(m){return m.model;}).filter(Boolean))).join(' / ');return window.SWHardware.canonical(value);}return value;}
    return {name:multiple?'Multiple devices':pick(names,'name')||(record&&record.family==='device'?record.name:'')||state.scope||meta.name,model:models.length>1?'Multiple models: '+models.join(', '):pick(models,'model')||pick(products,'productName'),productName:pick(products,'productName'),firmware:firmwares.length>1?'Multiple firmware versions':pick(firmwares,'firmware'),serial:pick(serials,'serial')};
  }
  function interfaceStack(r){return window.SWHardware&&state.model?window.SWHardware.coordinates(state.model,r).stack:null;}
  function interfaceVLANs(r){
    var s=r.summary||{},native=s.nativeVLAN||s.accessVLAN||'',untagged=s.untaggedVLANs||'',tagged=s.taggedVLANs||'',allowed=s.allowedVLANs||'';
    if(interfaceStack(r))return {nativeVLAN:'',untaggedVLANs:'',taggedVLANs:''};
    if(/^(?:All VLANs|Not explicitly limited)$/i.test(allowed))tagged=untagged?'All except '+untagged:'All VLANs';
    else if(/^All except /i.test(allowed)){var excluded=Array.from(new Set(allowed.replace(/^All except /i,'').split(/,\s*/).concat(untagged.split(/,\s*/)).filter(Boolean)));tagged='All except '+excluded.join(', ');}
    else if(/^Prior allowed list unavailable/i.test(allowed))tagged=allowed.replace(/^Prior allowed list unavailable/,'Prior tagged list unavailable');
    else if(!tagged&&allowed)tagged=allowed.split(/,\s*/).filter(function(v){return !untagged.split(/,\s*/).includes(v);}).join(', ');
    return {nativeVLAN:native,untaggedVLANs:untagged,taggedVLANs:tagged};
  }
  function interfaceKind(r){
    var s=r.summary||{},name=String(r.name||''),type=[s.interfaceType,s.portType,s.kind,s.type,r.family].filter(Boolean).join(' '),mode=s.mode||'';
    var kinds={physical:['Physical port','ports'],aggregate:['Link aggregation','link'],bridge:['Switch / bridge','network'],vlan:['VLAN interface','layers'],subinterface:['Subinterface','layers'],tunnel:['Tunnel / virtual link','cloud'],loopback:['Loopback','route'],management:['Management interface','settings'],wireless:['Wireless interface','globe'],cellular:['Cellular / modem interface','globe'],serial:['Serial interface','link'],coax:['Coaxial interface','link'],virtual:['Virtual interface','network'],other:['Interface','network']};
    var key='other';
    if(/aggregate|aggregation|redundant|port.channel|802\.3ad|\b(?:lagg?|lacp|bond)\b/i.test(type)||/^(?:port-channel|po|ae|bond|lagg?\s*|trk)\d+$/i.test(name))key='aggregate';
    else if((/virtual.wire|portshield|bridge|hard.switch|soft(?:ware)?.switch|^switch$/i.test(type)||/portshield|wire|bridge|transparent/i.test(mode))&&!(/^X\d+$/i.test(name)||/physical|ethernet|switch.port/i.test(type)))key='bridge';
    else if(/^vme(?:\.\d+)?$/i.test(name))key='virtual';
    else if(/loopback/i.test(type)||/^(?:lo|loopback)\d*(?:\.\d+)?$/i.test(name))key='loopback';
    else if(/tunnel|vdom.link|ipsec|virtual.link|vxlan|geneve|wireguard|openvpn|ip6?gre|gretap|l2tp|pptp|6in4|6to4|ipip|ppp(?:oe)?|\b(?:gre|sit|ip6tnl|vti)\b/i.test(type)||/^(?:(?:tunnel|tun|tap|st|gre|ipsec|wg|vxlan|ppp)\d+(?:\.\d+)?|ssl\..+|ipsec\..+|vti\d+)$/i.test(name))key='tunnel';
    else if(/wireless|wifi|vap|wlan|ieee802\.11/i.test(type)||/^(?:wlan|wifi|wlp|ath)\d+/i.test(name))key='wireless';
    else if(/docsis|coax|cable.modem/i.test(type)||/^cable\d+/i.test(name))key='coax';
    else if(/serial|isdn/i.test(type)||/^(?:t1|e1|t3|e3|dsl|adsl|vdsl)(?:[ -](?:interface|port|link))?$/i.test(s.interfaceType||s.portType||'')||/^(?:serial|se|bri|dialer)\d+(?:[\/.].*)?$/i.test(name))key='serial';
    else if(state.model&&state.model.meta.vendorId==='sonicwall'&&/^U[01]$/i.test(name))key='cellular';
    else if(/cellular|wwan|lte|modem|gsm|cdma|5g.modem/i.test(type)||/^(?:cellular|wwan|lte|modem)\d*(?:[\/].*)?$/i.test(name))key='cellular';
    else if(/management|oob/i.test(type)||/^(?:mgmt\d*|management\d*(?:[\/].*)?|oobm|fxp\d+(?:\.\d+)?|me\d+(?:\.\d+)?)$/i.test(name))key='management';
    else if(/\bSVI\b|\bVLAN(?: interface)?\b|vlanif|l3.vlan/i.test(type)||/^(?:vlan\s*\d+|vlanif\d+|irb(?:\.\d+)?|bdi\d+)$/i.test(name))key='vlan';
    else if(/subinterface|sub-interface|logical.unit/i.test(type)||s.vlan&&String(s.vlan)!=='0'&&s.parent||/(?:\.\d+|:V\d+)$/i.test(name)&&s.parent||/^(?:ge|xe|et|fe)-\d+\/\d+\/\d+\.\d+$/i.test(name))key='subinterface';
    else if(window.SWHardware&&state.model&&window.SWHardware.port(state.model,r))key='physical';
    else if(/physical|ethernet|switch.port|base[- ]?[tx]|sfp|optical|gpon|xgspon|epon/i.test(type)||s.portConnector||/^(?:[a-z]+-\d+\/\d+\/\d+|[a-z-]*\d+(?:\/\d+)+|[A-Z]\d+|port\d+|ethernet\d*|eth\d+|en(?:o|p|s|x)[a-z0-9]+|X\d+|lan\d*|wan\d*|dmz\d*|\d+)$/i.test(name))key='physical';
    else if(/virtual|veth|docker|container|macvlan|ipvlan|dummy|logical|switch/i.test(type)||/^(?:veth|docker|virbr|dummy)\w*$/i.test(name))key='virtual';
    return {key:key,label:kinds[key][0],icon:kinds[key][1]};
  }
  function portSpeedLabel(value){
    var v=String(value||'').trim().toLowerCase().replace(/,/g,'');
    if(!v||/^(?:auto|auto-negotiate|autoneg|automatic|0)$/i.test(v))return '';
    var m=v.match(/^(?:fixed\s+|speed\s+)?(\d+(?:\.\d+)?)\s*(tbps|tbit\/s|tbit|tb|t|gbps|gbit\/s|gbit|gb|ge|g|mbps|mbit\/s|mbit|mb|me|m|bps)?(?:[\s_-]*(?:full|half|auto)(?:[\s_-]*duplex)?)?$/i);
    if(!m)return '';var n=Number(m[1]),unit=m[2]||'';
    if(/^t/.test(unit))n*=1000000;else if(/^g/.test(unit))n*=1000;else if(unit==='bps')n/=1000000;
    if(![10,100,1000,2500,5000,10000,25000,40000,50000,100000,200000,400000,800000,1600000].includes(n))return '';
    return n>=1000?n/1000+'G':n+'M';
  }
  function firewallPortHardware(r){
    var meta=state.model&&state.model.meta||{},owner=window.SWDeviceSpecs&&window.SWDeviceSpecs.manager.forRecord(state.model,r),exact=owner?owner.target.model:'',model=String(exact||(!window.SWDeviceSpecs?meta.model:'')||'').toUpperCase().replace(/[\s_-]/g,'').replace(/^SONICWALL/,''),name=String(r.name||'').toLowerCase(),vendor=String(meta.vendorId||meta.vendor||'').toLowerCase(),n,layout;
    if(/sonicwall/.test(vendor)){
      var x=name.match(/^x(\d+)$/);n=x?Number(x[1]):-1;
      if(/^TZ(?:300|400|500|600)W?$/.test(model)){var count={TZ300:5,TZ400:7,TZ500:8,TZ600:10}[model.replace(/W$/,'')];if(n>=0&&n<count)layout=['RJ45','1G'];}
      if(/^TZ(?:270|370|470|570|670)W?$/.test(model)){
        var t=Number(model.match(/\d+/)[0]),count=8;
        if(n>=0&&n<count)layout=['RJ45','1G'];
        if(n>=8&&n<=9&&t>=470)layout=['SFP+',t===470?'2.5G':t===570?'5G':'10G'];
      }
      if(/^NSA(?:3600|4600|5600)$/.test(model)&&n>=0&&n<=17)layout=n<12?['RJ45','1G']:n<16?['SFP','1G']:['SFP+','10G'];
      if(model==='NSA4700'&&n>=0&&n<=29)layout=n<24?['RJ45','1G']:['SFP+','10G'];
      if(model==='NSA6700'&&n>=0&&n<=33)layout=n<16?['RJ45','1G']:n<20?['RJ45','10G']:n<24?['SFP+','10G']:n<32?['SFP28','25G']:['QSFP+','40G'];
      if(/^NSA(?:3600|4600|5600|4700|6700)$/.test(model)&&/^(?:mgmt|m0)$/.test(name))layout=['RJ45','1G'];
    }
    if(/forti/.test(vendor)&&/^(?:FGT|FG|FORTIGATE)(?:90|91)G$/.test(model)){
      if(/^(?:port[1-8]|[ab])$/.test(name))layout=['RJ45','1G'];
      if(/^(?:wan[12]|x[12])$/.test(name))layout=['Shared RJ45 / SFP+','10G'];
    }
    if(/forti/.test(vendor)&&/^(?:FGT|FG|FORTIGATE)(?:120|121)G$/.test(model)){
      var port=name.match(/^port(\d+)$/);n=port?Number(port[1]):-1;
      if(n>=1&&n<=16||/^(?:mgmt|ha)$/.test(name))layout=['RJ45','1G'];
      if(n>=17&&n<=24)layout=['SFP','1G'];
      if(/^x[1-4]$/.test(name))layout=['SFP+','10G'];
    }
    return layout?{form:layout[0],rate:layout[1],basis:'Model layout: '+(exact||meta.model)}:null;
  }
  function interfaceMedia(r){
    if(!['physical','management'].includes(interfaceKind(r).key))return null;
    var s=r.summary||{},form=s.portConnector||'',rate=s.portCapacity||'',basis=s.portIdentification||'',media='';
    var catalog=window.SWDeviceSpecs&&window.SWDeviceSpecs.manager.hardware(state.model,r),hardware=window.SWHardware&&window.SWHardware.port(state.model,r)||firewallPortHardware(r);if(hardware){if(/^Model layout:/i.test(basis)){form=hardware.form;rate=hardware.rate;basis=hardware.basis;}else {form=form||hardware.form;rate=rate||hardware.rate;basis=basis||hardware.basis;}}
    if(catalog){if(!form&&catalog.form){form=catalog.form;basis=catalog.basis;}if(!rate&&catalog.rate){rate=catalog.rate;basis=basis||catalog.basis;}}
    // Normalize structured field names across export formats, never descriptions or port names.
    var connectorKeys=/^(?:media|mediatype|physicalmedia|physicaltype|portmedia|porttype|connector|connectortype|transceiver|transceivertype|sfptype|ifacemedia|ifacemediatype|ifacephytype|ifacetype|interfacemedia|interfacemediatype)$/i;
    var evidence=(r.fields||[]).filter(function(f){return connectorKeys.test(String(f.base||f.key).replace(/[^a-z0-9]/gi,''));}).map(function(f){return String(f.value||'');});
    (r.fields||[]).forEach(function(f){var m=String(f.value||'').match(/^(?:media[- ]type|transceiver[- ]type|port[- ]media|connector[- ]type)\s+(.+)$/i);if(m)evidence.push(m[1]);});
    var formalTypes=[s.interfaceType,s.portType].filter(function(v){return /base[- ]|rj[- ]?45|sfp|qsfp|osfp|cfp|xfp|gbic|xenpak|^(?:gpon|xgpon|xgspon|epon)$/i.test(v||'');});
    evidence=evidence.concat([s.mediaType,s.media,s.transceiverType,s.connector]).concat(formalTypes).filter(Boolean).join(' ');
    function connector(value){
      var v=String(value||'').trim(),module=v.match(/\b(QSFP[- ]?DD|QSFP112|QSFP56|QSFP28|QSFP\+|QSFPP|OSFP|SFP112|SFP56|SFP28|SFP\+|SFPP|SFP|CFP8|CFP4|CFP2|CFP|XFP|XENPAK|GBIC|X2|CX4)(?=$|[\s,;/_-])/i),copper=/\b(?:rj[- ]?45|copper|[\d.]+(?:g|m)?base[- ]?tx?)\b/i.test(v),fiber=/\b(?:fiber|fibre|optical|[\d.]+(?:g|m)?base[- ]?(?:sx|lx|sr|lr|er|zx)(?:\d+)?|gpon|xgpon|xgspon|epon)\b/i.test(v);
      if(/^SFP \/ SFP\+$/i.test(v))return {form:'SFP / SFP+',media:''};
      if(/^RJ45 or SFP\+$/i.test(v))return {form:'RJ45 or SFP+',media:''};
      if(/base[- ]?t1[ls]?\b|single.pair/i.test(v))return {form:'Single-pair Ethernet',media:'Copper'};
      if(module)module[1]=module[1].toUpperCase().replace('QSFPP','QSFP+').replace('SFPP','SFP+').replace(/^QSFP[ -]?DD$/,'QSFP-DD');
      if(/\b(?:shared|combo)\b/i.test(v)||(copper&&(module||fiber)&&/\bor\b|\//i.test(v)))return {form:'Shared RJ45 / '+(module?module[1].toUpperCase():'SFP'),media:''};
      if(/^SFP \/ SFP\+$/i.test(v))return {form:'SFP / SFP+',media:''};
      if(/^RJ45 or SFP\+$/i.test(v))return {form:'RJ45 or SFP+',media:''};
      if(module)return {form:module[1].toUpperCase(),media:module[1].toUpperCase()==='CX4'?'Copper':/\bdac\b|twinax|direct[- ]attach/i.test(v)?'Direct attach cable':copper?'Copper':fiber?'Fiber':''};
      if(copper)return {form:'RJ45',media:'Copper'};
      if(fiber)return {form:'Optical',media:'Fiber'};
      if(/\bdac\b|twinax|direct[- ]attach|base[- ]?cr\d*\b/i.test(v))return {form:'Pluggable',media:'Direct attach cable'};
      return null;
    }
    var normalized=connector(form);if(normalized){form=normalized.form;media=normalized.media;}
    var selected=connector(evidence);
    if(selected){
      // A fiber selection identifies the medium, but does not establish SFP versus SFP+.
      if(selected.form==='Optical'&&/^(?:SFP|QSFP|OSFP|CFP|XFP|XENPAK|GBIC)/.test(form))media='Fiber';
      else {form=selected.form;media=selected.media;}
      basis=(basis?basis+'; ':'')+'Explicit media configuration';
    }
    var ratedMatch=evidence.match(/\b(\d+(?:\.\d+)?)\s*(G|M)?(?:BASE[- ]?(?:T|SX|LX|SR|LR|ER|ZX)\d*|bps|bit\/s)\b/i);
    var evidenceRate=ratedMatch?portSpeedLabel(ratedMatch[1]+(ratedMatch[2]||'')):formalTypes.length&&window.SWDeviceSpecs?window.SWDeviceSpecs.portType(formalTypes[0]).rate:'';
    if(evidenceRate&&!rate)rate=evidenceRate;
    var speed=String(s.speed||C.field(r,['speed','link-speed','iface_speed','ifaceSpeed','ifSpeed','port-speed','linkSpeed','linkNegotiation'])||'').trim();
    if(!speed)speed=(r.fields||[]).filter(function(f){return /^(?:speed|linkspeed|ifacespeed|portspeed|linknegotiation)$/i.test(String(f.base||f.key).replace(/[^a-z0-9]/gi,''));}).map(function(f){return f.value;})[0]||'';
    var configuredRate=portSpeedLabel(speed);
    if(!form&&!media&&!rate&&!configuredRate)return null;
    var displayRate=configuredRate||rate,label=[rate,form==='RJ45'?'Copper':form||media||'Physical port'].filter(Boolean).join(' ');
    if(configuredRate)label+=' / Configured speed: '+configuredRate;
    return {form:form,rate:rate,displayRate:displayRate,media:media,basis:basis,label:label,configuredRate:configuredRate,catalog:catalog,hardware:hardware};
  }
  function interfaceKindIcon(r,physicalView){
    var kind=interfaceKind(r),media=interfaceMedia(r),generic='<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M9 16h6"/>';
    if(media&&physicalView){media=Object.assign({},media,{form:physicalView,displayRate:'',rate:'',label:physicalView+' / '+r.name});}
    if(!media){var physical=['physical','management'].includes(kind.key),type=r.summary.interfaceType||r.summary.portType||r.summary.kind||r.summary.type||'',label=physical?kind.label+' / Connector unspecified':kind.label+(kind.key==='other'&&type?' / '+type:'');return '<span class="interface-kind-icon" title="'+h(label)+'" aria-label="'+h(label)+'">'+(physical?'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+generic+'</svg>':icon(kind.icon))+'</span>';}
    var shape=/^Shared|RJ45 or/.test(media.form)?'<path d="M1 5h10v9H8v4H4v-4H1zM14 6h9v12h-9zM17 9h3v6h-3z"/>':(!media.form||media.form==='Pluggable'||media.form==='Single-pair Ethernet')?generic:media.form==='RJ45'?'<path d="M3 5h18v11h-5v4H8v-4H3zM7 6v4m3-4v4m4-4v4m3-4v4"/>':media.form==='CX4'?'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h12M6 14h12M8 8v8m4-8v8m4-8v8"/>':'<rect x="2" y="6" width="20" height="12" rx="1"/><path d="M5 9h5v6H5zm9 0h5v6h-5z"/>';
    return '<span class="interface-kind-icon port-media" title="'+h(media.label+(media.basis?' / '+media.basis:''))+'" aria-label="'+h(media.label)+'"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+shape+'</svg>'+(media.displayRate||media.rate?'<span class="port-media-label">'+h(media.displayRate||media.rate)+'</span>':'')+'</span>';
  }

  function interfaceModule(r){
    if(interfaceKind(r).key!=='physical')return '';
    var name=String(r.name),match=name.match(/^([A-Za-z]+)\d+$/);if(match&&match[1].length===1&&!/^X$/i.test(match[1]))return 'Module '+match[1];
    match=name.match(/^([A-Za-z-]*\d+(?:\/\d+)*)\/\d+$/);return match?match[1]:'';
  }
  function interfaceIsInactive(r){
    var s=r.summary||{};
    return /^(?:disabled|disable|inactive|shutdown|down)$/i.test(String(s.status||''))||/^unassigned$/i.test(String(s.mode||''));
  }
  function interfaceHasIP(r){
    return [r.summary.ip].concat((r.addresses||[]).map(function(a){return a.ip;})).some(function(ip){var v=String(ip||'').split('/')[0];return v&&v!=='0.0.0.0'&&v!=='255.255.255.255'&&!/^0*(?::0*)+$/.test(v)&&(C.ipv4(v)!==null||C.ipv6(v));});
  }
  function interfaceHasAssignment(r){
    var s=r.summary||{};
    function vlan(value,list){var v=String(value||'').trim();if(list&&/^all$/i.test(v))return true;return v.split(/[,\s]+/).some(function(part){var m=part.match(/^(\d+)(?:-(\d+))?$/);return m&&Number(m[1])>=1&&Number(m[1])<=4094&&(!m[2]||list&&Number(m[2])>=Number(m[1])&&Number(m[2])<=4094);});}
    function port(value){if(value===undefined||value===null||/^(?:|-1|4294967295|65535|none|undefined|not specified|unassigned|auto)$/i.test(String(value).trim()))return false;var target=C.resolve(state.model,'interfaces',String(value),null,r.scope);return !!(target&&target.id!==r.id);}
    if(['vlan','accessVLAN','nativeVLAN','voiceVLAN'].some(function(k){return vlan(s[k],false);})||['untaggedVLANs','taggedVLANs','allowedVLANs'].some(function(k){return vlan(s[k],true);}))return true;
    if(state.model.meta.vendorId==='juniper'&&['accessVLAN','nativeVLAN','untaggedVLANs','taggedVLANs','allowedVLANs'].some(function(k){return String(s[k]||'').split(/[,\s]+/).some(function(v){return /^[a-z_][\w.-]*$/i.test(v)&&!/^(?:none|unset|undefined|disabled)$/i.test(v);});}))return true;
    if(/^(?:cisco|juniper)$/.test(state.model.meta.vendorId||'')&&/^trunk$/i.test(s.portMode||''))return true;
    if(s.aggregate&&port(s.aggregate))return true;
    if((r.members||[]).some(port)&&/aggregate|bridge|switch|redundant|portshield/i.test([r.family,s.mode,s.type,s.portType].join(' ')))return true;
    if(port(s.parent)&&/subinterface|logical|tunnel/i.test(s.portType||s.interfaceType||''))return true;
    return /^(?:DHCP|PPPoE)(?:\b|$)/i.test(s.mode||'');
  }
  function interfaceHasFunctionalUse(r){return interfaceHasIP(r)||interfaceHasAssignment(r)||!!(window.SWHardware&&window.SWHardware.coordinates(state.model,r).stack)||interfaceUsage().has(r.id);}
  function functionalInterfaceReference(r){
    if(interfaceIsInactive(r))return false;
    if(r.summary.routingSetting==='Yes'&&r.summary.status!=='Enabled')return false;
    if(r.category!=='switching')return true;
    var family=r.family||'',section=r.summary.section||'';
    if(/stp|spanning|lldp|cdp|poe|power.over|qos|port-settings/i.test(family+' '+section))return false;
    // SonicWall exports these per-port records even when their feature is off.
    var flags={'switch-mirror':['if_l2cfg_mirror_enable'],'switch-vlan':['if_l2cfg_vlan_trk_enabled','if_l2cfg_vlan_trunked'],'switch-aggregation':['if_l2cfg_lag_enabled']};
    if(Object.prototype.hasOwnProperty.call(flags,family))return flags[family].some(function(key){return C.bool(C.field(r,key))==='Enabled';});
    return /aggregation|aggregate|lag|lacp|bridge|mirror|vlan|stack|vsf|vsx|virtual.chassis/i.test(family+' '+section);
  }
  function interfaceUsage(){
    if(state.interfaceUsageCache)return state.interfaceUsageCache;
    var all=state.model.records,ports=state.model.categories.interfaces||[],used=new Set(),major=['routes','dhcp','policies','nat','vpn','links','switching','vlans','sdwan'];
    var candidates=all.filter(function(r){return !r.summary.featureRoot&&primaryRecord(r)&&(major.includes(r.category)||r.category==='network'&&networkSection(r)==='dhcp')&&functionalInterfaceReference(r);});
    var zones=all.filter(function(r){return r.category==='zones'&&!interfaceIsInactive(r)&&candidates.some(function(c){return ['policies','nat','vpn','sdwan'].includes(c.category)&&relationshipRoles(c,r).length;});});
    ports.forEach(function(p){if(candidates.concat(zones).some(function(r){return relationshipRoles(r,p).some(function(role){return role!=='Source configuration record';});}))used.add(p.id);});
    // A used aggregate, bridge, or subinterface makes its participating ports meaningful.
    var changed=true;
    while(changed){changed=false;ports.forEach(function(p){if(interfaceIsInactive(p)||!(interfaceHasIP(p)||interfaceHasAssignment(p)||used.has(p.id)))return;ports.forEach(function(target){if(target.id===p.id||used.has(target.id))return;var member=(p.members||[]).some(function(name){var found=C.resolve(state.model,'interfaces',String(name),null,p.scope);return found&&found.id===target.id;});var parentUse=(interfaceHasAssignment(p)||/subinterface|logical|tunnel/i.test(p.summary.portType||p.summary.interfaceType||''))&&relationshipRoles(p,target).includes('Parent interface');if(member||parentUse){used.add(target.id);changed=true;}});});}
    state.interfaceUsageCache=used;return used;
  }
  function interfaceHasConfiguredDetails(r){
    return interfaceHasFunctionalUse(r)||storedInterfaceAddresses(r).some(function(a){return !/snapshot/i.test(a.label)&&a.ip!=='255.255.255.255';});
  }
  function interfaceVisualState(r){
    var s=r.summary,mode=s.mode||'';
    if(interfaceIsInactive(r))return /^unassigned$/i.test(mode)?'unassigned':'disabled';
    if(window.SWHardware&&window.SWHardware.coordinates(state.model,r).stack)return 'layer2';
    if(/^(?:DHCP|PPPoE)(?:\b|$)/i.test(mode))return 'dynamic';
    if(interfaceHasIP(r))return 'addressed';
    if(interfaceHasAssignment(r)||interfaceUsage().has(r.id))return 'layer2';
    return 'unassigned';
  }
  function interfaceGlanceState(r){
    if(!interfaceHasConfiguredDetails(r))return 'unconfigured';
    return interfaceUnusedInOverview(r)?'saved-inactive':interfaceVisualState(r);
  }
  function interfaceUnusedInOverview(r){
    return interfaceIsInactive(r)||!interfaceHasFunctionalUse(r);
  }
  function isGlanceSection(key){return /^(?:hardware|glance):/.test(key);}
  function unusedInterfacesShown(key){return isGlanceSection(key)?!state.hiddenGlanceSections.has(key):state.unusedSections.has(key);}
  function unusedControl(key,items){
    var unused=items.filter(interfaceUnusedInOverview),saved=unused.filter(interfaceHasConfiguredDetails).length,shown=unusedInterfacesShown(key);
    return unused.length?'<button class="button small unused-control" data-unused-section="'+h(key)+'" aria-expanded="'+shown+'">'+(shown?'Hide':'Show')+' unused ('+unused.length+')</button><span class="unused-count">'+(saved?saved+' with saved settings':'')+'</span>':'';
  }
  function listedInterface(r,key){return !interfaceUnusedInOverview(r)||unusedInterfacesShown(key);}
  function interfaceOwner(r){var owner=r.recordId?recordById(r.recordId):r.category==='interfaces'?r:null;return owner&&owner.category==='interfaces'?owner:null;}
  function interfaceRetainedState(r){
    if(!interfaceHasConfiguredDetails(r)||!interfaceUnusedInOverview(r))return null;
    var status=String(r.summary.status||''),mode=String(r.summary.mode||'');
    if(/^disabled$/i.test(status))return {label:'Configured · Disabled',reason:'Saved settings are present, but the interface is administratively disabled in this configuration.'};
    if(/^unassigned$/i.test(mode))return {label:'Configured · Unassigned',reason:'Saved settings are present, but the interface is marked unassigned in this configuration.'};
    return {label:'Configured · Assignment unknown',reason:'Saved settings are present, but no supported address or interface assignment was identified.'};
  }
  function hardwareAtGlance(rows,badge){
    if(!window.SWHardware)return {html:'',shown:0,used:new Set()};
    var HW=window.SWHardware,inv=HW.inventory(state.model),physical=rows.filter(function(r){var kind=interfaceKind(r).key;return kind==='physical'||kind==='management'&&(!inv.members.length||HW.coordinates(state.model,r).member);}),frames=new Map(),used=new Set(),shown=0;
    physical.forEach(function(r){var c=HW.coordinates(state.model,r),key=(r.scope||'global')+'|'+c.member;if(!frames.has(key))frames.set(key,{key:key,member:c.member,scope:r.scope||'global',modules:new Map()});var frame=frames.get(key),slot=/^[A-Z]$/.test(c.slot)?c.slot:'',moduleKey=slot||'fixed';if(!frame.modules.has(moduleKey))frame.modules.set(moduleKey,{slot:slot,model:c.model,profile:c.profile,rows:[],recordId:c.recordId});frame.modules.get(moduleKey).rows.push(r);used.add(r.id);});
    function moduleHTML(frame,module){
      var key='hardware:'+frame.key+':'+(module.slot||'fixed'),visible=module.rows.filter(function(r){return listedInterface(r,key);});shown+=visible.length;
      function cell(r,index,bank,layout){var position=HW.position(layout||bank,index),row=position.row,col=position.column,pos=' style="grid-row:'+row+';grid-column:'+col+'" data-port-position="'+row+':'+col+'"';if(!r||!listedInterface(r,key))return '<span class="hardware-port-gap"'+pos+' aria-hidden="true"></span>';var coordinate=HW.coordinates(state.model,r),stack=coordinate.stack,html=badge(r,bank.displayForm||bank.form),local=String(coordinate.local).replace(/^(?:GigabitEthernet|TenGigabitEthernet|FastEthernet|TwentyFiveGigE|FortyGigabitEthernet|HundredGigE)/i,'').replace(/^(?:ethernet\d*\/|port|internal|uplink|vcp)/i,'');if(state.model.meta.vendorId==='mikrotik'){var identity=r.summary.defaultName||r.name;local=identity.replace(/^sfp-sfpplus(\d+)$/i,'S$1').replace(/^sfp(\d+)$/i,'S$1').replace(/^qsfp(?:plus|28)(\d+)[-:](\d+)$/i,'Q$1.$2').replace(/^ether(\d+)$/i,'E$1');}html=html.replace('<span class="glance-port-name">'+h(r.name)+'</span>','<span class="glance-port-name">'+h(local)+'</span>');if(stack)html=html.replace('</button>','<span class="hardware-stack-label">'+h(stack.technology+stack.link)+'</span></button>');return '<span class="hardware-port-cell'+(stack?' hardware-stack-port':'')+'" data-port-name="'+h(r.name)+'"'+pos+'>'+html+'</span>';}
      var p=module.profile,body='',unplaced=new Set(module.rows.map(function(r){return r.id;}));
      function face(banks,side,inventoryOnly){
        banks=banks.filter(function(b){return !b.optional||module.rows.some(function(r){return HW.coordinates(state.model,r).bank===b;});});if(!banks.length)return '';
        var groups=banks.map(function(bank){var mapped=inventoryOnly?remaining:bank.names.map(function(n){return module.rows.find(function(r){return String(HW.coordinates(state.model,r).local).toLowerCase()===n.toLowerCase();});});mapped.forEach(function(r){if(r)unplaced.delete(r.id);});return {bank:bank,mapped:mapped};}),compact=!unusedInterfacesShown(key)&&groups.some(function(g){return g.mapped.some(function(r){return !r||!listedInterface(r,key);});});
        if(compact)groups.forEach(function(g){g.mapped=g.mapped.filter(function(r){return r&&listedInterface(r,key);});});groups=groups.filter(function(g){return g.mapped.length;});if(!groups.length)return '';
        groups.forEach(function(g){g.layout=Object.assign({},g.bank,compact||inventoryOnly?{rows:Math.min(g.bank.rows,g.mapped.length),rowOffset:0}:{});g.columns=Math.ceil(g.mapped.length/g.layout.rows);});
        var columns=groups.reduce(function(n,g){return n+g.columns;},0),faceRows=Math.max.apply(null,groups.map(function(g){return g.layout.rows+(g.layout.rowOffset||0);})),gap=Math.max(0,groups.length-1)*6;
        return '<div class="hardware-side'+(inventoryOnly?' hardware-inventory':'')+'" data-side="'+side+'" data-hardware-vendor="'+h(state.model.meta.vendorId||'')+'">'+(inventoryOnly?'<span class="hardware-side-label">Port inventory / physical positions unverified</span>':!p.verified||p.banks.some(function(b){return b.side!==side;})?'<span class="hardware-side-label">'+(side==='rear'?'Rear ports':p.verified?'Front ports':'Model port groups')+'</span>':'')+'<div class="hardware-face-scroll"><div class="hardware-face" role="group" data-port-layout="'+(compact?'compact':inventoryOnly?'inventory':'physical')+'" aria-label="'+(compact?'Visible ports in compact order':'Port layout')+'" style="--face-columns:'+columns+';--face-gap-space:'+gap+'px;--face-natural-width:'+(columns*34+gap)+'px;grid-template-columns:'+groups.map(function(g){return g.columns+'fr';}).join(' ')+'">'+groups.map(function(g){var bank=g.bank;
          return '<div class="hardware-bank" data-connector="'+h(bank.displayForm||bank.form)+'"><span class="hardware-bank-label" title="'+h(bank.label+' / '+bank.form+' / '+bank.rate)+'">'+h((bank.mirror||/^Shared/.test(bank.form)?'Shared ':'')+(bank.rate||bank.label))+'<small>'+h(bank.displayForm||bank.form)+'</small></span><div class="hardware-bank-grid" style="grid-template-rows:repeat('+faceRows+',var(--port-height));grid-template-columns:repeat('+g.columns+',minmax(0,1fr))">'+g.mapped.map(function(r,i){return cell(r,i,bank,g.layout);}).join('')+'</div></div>';
        }).join('')+'</div></div></div>';
      }
      if(p&&visible.length)['front','rear'].forEach(function(side){body+=face(p.banks.filter(function(b){return b.side===side;}),side,false);});
      else if(!visible.length)body='<p class="hardware-empty">No configured ports included in this view.</p>';
      var remaining=visible.filter(function(r){return !p||unplaced.has(r.id);});if(remaining.length)body+='<div class="hardware-other-ports">'+face([{label:p?'Other ports':'Ports',names:remaining.map(function(r){return r.name;}),form:'',rate:'',rows:2}],'inventory',true)+'</div>';
      var heading=module.slot?'<div class="hardware-module-head"><div><strong>'+(p&&p.banks.every(function(b){return b.side==='rear';})?'Rear slot ':'Slot ')+h(module.slot)+'</strong><span>'+h(module.model||(p&&p.uncertain?'':p&&p.title)||'')+'</span></div>'+(module.recordId?'<button class="quiet-button" data-record="'+h(module.recordId)+'">Details</button>':'')+'</div>':'';
      return '<section class="hardware-module" data-hardware-scope="'+h(frame.scope)+'" data-hardware-slot="'+h(module.slot)+'" data-hardware-model="'+h(module.model)+'">'+heading+body+(p&&p.uncertain?'<p class="hardware-layout-note">'+h(module.slot?'Module type not included.':'Model unspecified. Uplink capacity depends on the CX 6000 or 6100 model.')+'</p>':'')+'<div class="hardware-module-foot">'+unusedControl(key,module.rows)+'<button class="quiet-button" data-action="identify-hardware" title="Identify the exact model or module SKU">'+(p?'Model':'Identify model')+'</button>'+(!p?'<span class="unused-count">Physical layout unavailable for this model</span>':'')+'</div></section>';
    }
    var html=Array.from(frames.values()).sort(function(a,b){return a.scope.localeCompare(b.scope)||Number(a.member)-Number(b.member);}).map(function(frame){var modules=Array.from(frame.modules.values()).sort(function(a,b){return a.slot.localeCompare(b.slot);}),slotted=modules.some(function(m){return m.slot;}),member=inv.members.find(function(m){return m.id===frame.member;}),model=member?member.model:slotted?inv.model:modules[0].model,backplane=!!(HW.profile(model)||{}).backplane,heading=member?(inv.technology==='Backplane stacking'?'Stack':inv.technology||'Stack')+' member '+frame.member:slotted?'Modular chassis':'Device',main=modules.filter(function(m){return backplane?!m.slot:!slotted||m.slot;});
      return '<article class="hardware-chassis'+(slotted&&!backplane?' modular-chassis':'')+'" data-hardware-member="'+h(frame.member)+'"><header class="hardware-chassis-head"><div><span class="hardware-unit-label">'+h(heading)+'</span><h3>'+h(model||modules[0].profile&&modules[0].profile.title||state.model.meta.name||'Hardware inventory')+'</h3></div><div class="hardware-chassis-actions"><span>'+h(member&&member.priority?'Priority '+member.priority:'')+'</span><button class="quiet-button" data-action="toggle-hardware-scale" aria-pressed="false">Enlarge</button></div></header><div class="hardware-chassis-modules'+(slotted&&!backplane?' has-module-slots':'')+'">'+main.map(function(m){return moduleHTML(frame,m);}).join('')+'</div>'+(backplane?'<div class="hardware-rear-modules">'+modules.filter(function(m){return m.slot;}).map(function(m){return moduleHTML(frame,m);}).join('')+(member&&inv.technology==='Backplane stacking'?'<div class="hardware-stacking-summary"><strong>Backplane stacking</strong><span>Dedicated rear module</span><span>Port cabling is not included in this export.</span></div>':'')+'</div>':slotted&&modules.some(function(m){return !m.slot;})?'<div class="hardware-management"><h4>Management ports</h4>'+modules.filter(function(m){return !m.slot;}).map(function(m){return moduleHTML(frame,m);}).join('')+'</div>':'')+'</article>';
    }).join('');
    return {html:html,shown:shown,used:used};
  }
  function interfacesAtGlance(){
    var rows=records('interfaces').slice().sort(function(a,b){return (a.scope||'').localeCompare(b.scope||'')||a.name.localeCompare(b.name,undefined,{numeric:true});});
    if(!rows.length)return '';
    var total=rows.length,unused=rows.filter(interfaceUnusedInOverview),retained=unused.filter(interfaceHasConfiguredDetails).length;

    var labels={unconfigured:'Unconfigured',addressed:'Addressed',layer2:'Layer 2',dynamic:'Dynamic',unassigned:'No address / assignment identified',disabled:'Disabled',unknown:'Unspecified','saved-inactive':'Configured but unassigned',configured:'Configured / assignment unspecified'},counts={};rows.forEach(function(r){var k=interfaceGlanceState(r);counts[k]=(counts[k]||0)+1;});
    function badge(r,physicalView){var s=displaySummary(r),status=interfaceVisualState(r),displayState=interfaceGlanceState(r),configured=interfaceHasConfiguredDetails(r),retainedState=interfaceRetainedState(r),kind=interfaceKind(r),addresses=(r.addresses||[]).map(function(v){return v.ip+(v.mask?' / '+v.mask:'');}).join(', ')||s.ip||storedInterfaceAddresses(r).map(function(a){return a.label+': '+a.ip+(a.mask?' / '+a.mask:'')+(a.gateway?' / Gateway '+a.gateway:'');}).join('; ')||(/DHCP|PPPoE/i.test(s.mode)?'Assigned dynamically':s.mode==='Unassigned'?'Unassigned':'No IP configured'),details=[r.name,retainedState?retainedState.reason:'','Type: '+kind.label,configured?'IP configuration or meaningful configuration use identified':'Unconfigured: no IP configuration or meaningful configuration use identified','Configuration: '+labels[displayState],'Administrative state: '+(s.status||'Not specified'),'Address: '+addresses,s.network?'Network: '+s.network:'',s.vlan?'VLAN: '+s.vlan:'',s.nativeVLAN?'Native / PVID: '+s.nativeVLAN:'',s.untaggedVLANs?'Untagged VLAN: '+s.untaggedVLANs:'',s.taggedVLANs?'Tagged VLANs: '+s.taggedVLANs:'',s.comment?'Description: '+s.comment:'',(s.mtu||C.field(r,['mtu','iface_mtu','ifaceMtu']))?'MTU: '+(s.mtu||C.field(r,['mtu','iface_mtu','ifaceMtu'])):'',s.speed?'Speed setting: '+s.speed:'',s.duplex?'Duplex: '+s.duplex:'',s.poe?'PoE: '+s.poe:'',r.scope&&state.model.meta.contexts&&state.model.meta.contexts.length>1?'Context: '+r.scope:''].concat(liveDetails(r)).filter(Boolean).join(' / ');return '<button class="interface-badge '+status+liveBadgeClass(r)+(retainedState?' has-retained-settings':'')+'" data-retained-state="'+(retainedState?'true':'false')+'" data-record="'+h(r.id)+'" data-display-state="'+displayState+'" data-configured="'+configured+'" data-interface-kind="'+kind.key+'" title="'+h(details)+'" aria-label="'+h(details)+'">'+interfaceKindIcon(r,physicalView)+'<span class="glance-port-name">'+h(r.name)+'</span></button>';}
    function portRows(items){var modules=new Map();items.forEach(function(r){var module=interfaceModule(r);if(!modules.has(module))modules.set(module,[]);modules.get(module).push(r);});if(items.length>24&&modules.size>1&&modules.size<=24)return Array.from(modules).map(function(pair){return '<div class="glance-module"><span>'+h(pair[0]||'Other ports')+'</span><div class="interface-glance-badges">'+pair[1].map(badge).join('')+'</div></div>';}).join('');return '<div class="interface-glance-badges">'+items.map(badge).join('')+'</div>';}
    var groups=[['Ports',['physical']],['Aggregates and bridges',['aggregate','bridge']],['VLANs and subinterfaces',['vlan','subinterface']],['Tunnels and loopbacks',['tunnel','loopback']],['Management and wireless',['management','wireless']],['Other interfaces',['other','virtual','cellular','serial','coax']]],scopes=Array.from(new Set(rows.map(function(r){return r.scope||'';})));
    var physical=hardwareAtGlance(rows,badge),shown=physical.shown,content=physical.html+scopes.map(function(scope){var scoped=rows.filter(function(r){return (r.scope||'')===scope;});return (scopes.length>1?'<h3 class="glance-context">'+h(scope||'Global context')+'</h3>':'')+groups.map(function(group){var items=scoped.filter(function(r){return !physical.used.has(r.id)&&group[1].includes(interfaceKind(r).key);}),key='glance:'+scope+':'+group[0],visible=items.filter(function(r){return listedInterface(r,key);});shown+=visible.length;return items.length?'<div class="glance-group"><div class="glance-group-label">'+icon(interfaceKind(items[0]).icon)+'<span>'+h(group[0])+'</span><small>'+visible.length+' / '+items.length+'</small></div><div class="glance-group-ports">'+(visible.length?portRows(visible):'<span class="unused-count">No assigned interfaces in this group.</span>')+'<div class="group-unused-controls">'+unusedControl(key,items)+'</div></div></div>':'';}).join('');}).join('');
    return '<section class="panel interface-glance"><div class="interface-glance-head"><div><h2 class="panel-title">Interfaces at a glance</h2><p>'+shown+' of '+total+' interfaces shown. '+(retained?'<span class="retained-settings-count">'+retained+' unused or unassigned with retained settings</span>':'')+'</p></div><button class="quiet-button" data-view="interfaces">Interface table '+icon('chevron')+'</button></div><div class="glance-legend compact-status-legend"><span class="glance-state assigned">Assigned</span><span class="glance-state retained">Configured but not in use</span><span class="glance-state unused">Unconfigured</span><span>Hover for details, click to open.</span></div>'+content+'</section>';
  }

  function overviewSection(key,html){
    if(!html)return '';
    var closed=state.overviewCollapsed.has(key);
    return html.replace('<section class="','<section data-overview-section="'+key+'" class="overview-collapsible'+(closed?' is-collapsed':'')+' ')
      .replace(/<div class="(panel-head|interface-glance-head)"/, '<div data-overview-header="'+key+'" class="$1"')
      .replace(/<h2 class="panel-title">([^<]+)<\/h2>/,'<h2 class="panel-title"><button id="overview-toggle-'+key+'" class="overview-section-toggle" data-overview-toggle="'+key+'" aria-expanded="'+!closed+'"><span class="overview-chevron" aria-hidden="true">'+icon('chevron')+'</span>$1</button></h2>');
  }
  function deviceInformationPanel(record,dedicated){
    var identity=deviceIdentity(record),meta=state.model.meta;
    var rows=[['Device name',identity.name],['Model / product',identity.model||identity.productName],['Firmware',identity.firmware],['Manufacturer',meta.vendor],['Product name',identity.model&&identity.productName!==identity.model?identity.productName:''],['Serial number',identity.serial]];
    if(record&&record.scope&&record.scope!=='global')rows.push(['Configuration context',record.scope]);
    rows=rows.filter(function(row){return hasDetailValue(row[1]);});
    if(!rows.length)return '';
    return '<section class="panel device-info-panel"><div class="panel-head"><h2 class="panel-title">'+h(record?identity.name||'Device information':'Device information')+'</h2>'+(dedicated?(record?'<button class="quiet-button" data-record="'+h(record.id)+'">Device details '+icon('chevron')+'</button>':''):'<button class="quiet-button" data-view="deviceinfo">View device information '+icon('chevron')+'</button>')+'</div><div class="side-panel-body">'+rows.map(function(row){return '<div class="device-info-row"><span>'+h(row[0])+'</span><strong>'+copyValue(row[1],row[0])+'</strong></div>';}).join('')+'</div></section>';
  }
  var stopWatchingSpecifications;
  function watchDeviceSpecifications(model){
    if(stopWatchingSpecifications)stopWatchingSpecifications();
    if(!window.SWDeviceSpecs)return;
    var queued=false;
    stopWatchingSpecifications=window.SWDeviceSpecs.manager.watch(model,function(){
      if(queued||state.model!==model)return;queued=true;setTimeout(function(){
        queued=false;if(state.model!==model)return;
        var contentScroll=el.content.scrollTop,sidebar=document.getElementById('sidebar'),sidebarScroll=sidebar.scrollTop,drawerBody=el.drawer.querySelector('.drawer-body'),drawerScroll=drawerBody&&drawerBody.scrollTop;
        preserveInput(function(){
          if(['overview','deviceinfo','topology','interfaces','exports'].includes(state.view))renderContent();
          if(el.drawer.open&&state.activeRecord&&state.activeRecord.category==='interfaces'){renderDrawer();var body=el.drawer.querySelector('.drawer-body');if(body)body.scrollTop=drawerScroll;}
        });
        el.content.scrollTop=contentScroll;sidebar.scrollTop=sidebarScroll;
      },0);
    });
  }
  function deviceSpecificationsPanel(){
    if(!window.SWDeviceSpecs)return '';
    var catalog=window.SWDeviceSpecs.manager,entries=catalog.entries(state.model),loading=catalog.loading(state.model);
    return '<section class="panel device-specifications"><div class="panel-head"><h2 class="panel-title">Device specifications</h2><div class="specification-controls"><button class="quiet-button" data-action="auto-specs" aria-pressed="'+catalog.enabled()+'">Automatic downloads: '+(catalog.enabled()?'On':'Off')+'</button><button class="button small" data-action="refresh-specs"'+(loading||!entries.length?' disabled':'')+'>'+icon('refresh')+(loading?'Checking...':'Refresh')+'</button></div></div><div class="side-panel-body"><p class="support-note">Model hardware from the NetBox Community Device Type Library. Exact model or SKU matches only. Downloads contain no configuration data.</p>'+(entries.length?entries.reduce(function(groups,entry){var key=String(entry.target.model||'').toUpperCase()+'|'+(entry.target.scope||'global')+'|'+entry.status;var same=groups.find(function(g){return g.key===key;});if(same){if(entry.target.member)same.members.push(entry.target.member);}else groups.push({key:key,entry:entry,members:entry.target.member?[entry.target.member]:[]});return groups;},[]).map(function(group){
      var entry=group.entry,result=entry.result,spec=result&&result.spec,status=entry.status==='loading'?'Checking for model specifications...':result?(result.stale?'Using cached specifications':'Specifications available'):!catalog.enabled()&&entry.status==='pending'?'Automatic downloads are off':entry.error||'Waiting to check model specifications',groups=new Map();
      if(spec)spec.interfaces.forEach(function(p){var hardware=window.SWDeviceSpecs.catalogPort(result,p),key=(hardware.form||p.type)+'|'+hardware.rate;if(!groups.has(key))groups.set(key,{form:hardware.form||p.type,rate:hardware.rate,count:0});groups.get(key).count+=window.SWDeviceSpecs.portCount(p);});
      var facts=spec?[['Catalog model',spec.model],['Part number',spec.partNumber],['PoE capable ports',spec.interfaces.filter(function(p){return p.poe_mode==='pse';}).reduce(function(n,p){return n+window.SWDeviceSpecs.portCount(p);},0)||'']].filter(function(p){return p[1];}):[],secondary=spec?[['Rack height',spec.rackUnits?spec.rackUnits+' U':''],['Weight',spec.weight&&spec.weightUnit?spec.weight+' '+spec.weightUnit:''],['Airflow',spec.airflow]].filter(function(p){return p[1];}):[];
      var showRates=Array.from(groups.values()).some(function(g){return g.rate;});
      return '<article class="specification-model"><h3>'+h(entry.target.model)+(group.members.length?' <small>'+(group.members.length>1?'Stack members '+h(group.members.join(', ')):'Stack member '+h(group.members[0]))+'</small>':entry.target.scope!=='global'?' <small>'+h(entry.target.scope)+'</small>':'')+'</h3><p class="support-note" role="status">'+h(status)+'</p>'+facts.map(function(p){return '<div class="device-info-row"><span>'+h(p[0])+'</span><strong>'+h(p[1])+'</strong></div>';}).join('')+(groups.size?'<table class="specification-ports"><caption>Model interface types</caption><thead><tr><th>Count</th><th>Connector / type</th>'+(showRates?'<th>Rated capacity</th>':'')+'</tr></thead><tbody>'+Array.from(groups.values(),function(g){return '<tr><td>'+h(g.count)+'</td><td>'+h(g.form)+'</td>'+(showRates?'<td>'+h(g.rate)+'</td>':'')+'</tr>';}).join('')+'</tbody></table>':'')+(result?'<details class="technical-details"><summary>Specification source and additional details</summary><div class="technical-body">'+secondary.map(function(p){return '<div class="device-info-row"><span>'+h(p[0])+'</span><strong>'+h(p[1])+'</strong></div>';}).join('')+'<p><a href="'+h(result.source)+'" target="_blank" rel="noopener noreferrer">NetBox Community model definition</a> / CC0 1.0</p><p>Retrieved '+h(new Date(result.at).toISOString().slice(0,10))+'. Blob SHA '+h(result.sha)+'.</p><p>Model capabilities do not establish configured speed, fitted optics, installed expansion modules or interface use. Configuration values take priority. Verified vendor references override known conflicting catalog values.</p>'+(result.stale&&entry.error?'<p>'+h(entry.error)+'</p>':'')+'</div></details>':'')+'</article>';
    }).join(''):'<p class="support-note">This configuration does not identify an exact device model or SKU.</p>')+'<p class="support-note">Checks run in the background when a model is opened. Specifications are cached locally and refreshed after seven days. Saved specifications remain available offline and are included in HTML reports.</p></div></section>';
  }
  function deviceInformationPage(){
    var devices=records('system').filter(function(r){return r.family==='device'||r.summary.model||r.summary.deviceName;}),meta=state.model.meta;
    var content=deviceSummaryCard(true);
    if(devices.length){
      content=sectionSourcePanel({title:'Device information',rows:devices})+content;
      content+=devices.map(function(r){
        var friendly=friendlyDetails(r),facts=friendly.facts.filter(function(f){return hasDetailValue(f.value);});
        var original=(r.fields||[]).filter(function(f){return hasDetailValue(f.value);});
        if(!facts.length&&!original.length&&!friendly.comment)return '';
        return '<details class="panel device-record-information technical-section"><summary class="panel-head"><h2 class="panel-title">Device settings from the export'+(devices.length>1?' · '+h(recName(r)):'')+'</h2><span class="support-note">Original values</span></summary><div class="device-record-body">'+'<p class="detail-actions"><button class="button small" data-record="'+h(r.id)+'">Open details '+icon('chevron')+'</button></p>'+(r.scope&&r.scope!=='global'?'<p class="support-note">Context: '+h(r.scope)+'</p>':'')+(friendly.comment?'<p class="detail-description">'+copyValue(friendly.comment,'description')+'</p>':'')+detailFactGroups(r,facts)+friendly.extra+(original.length?'<details class="technical-details"><summary>All device fields <span>'+original.length+'</span></summary><dl class="field-list">'+original.map(function(f){return '<div class="field-pair"><dt>'+copyValue(C.friendlyFieldName?C.friendlyFieldName(f.base||f.key):readableKey(f.base||f.key),'field name')+'</dt><dd>'+copyValue(C.redactValue(f.key,f.value,state.hideSensitive),f.key)+'</dd></div>';}).join('')+'</dl></details>':'')+'</div></details>';
      }).join('');
    }
    var rows=[['Source file',meta.filename],['Source format',meta.format],['Configuration type',meta.sourceKind==='Binary backup'?'RouterOS binary backup':partialConfiguration()?'Partial configuration / command script':meta.configurationKind||'Exported configuration snapshot'],['Configuration context',state.scope],['Hardware ID',meta.hardwareId],['Product name',meta.productName],['Device type',meta.deviceType]];
    rows=rows.filter(function(row){return hasDetailValue(row[1]);});
    var fileDetails=rows.length?'<details class="panel technical-section"><summary class="panel-head"><h2 class="panel-title">Source file details</h2><span class="support-note">File, format and configuration type</span></summary><div class="side-panel-body">'+rows.map(function(row){return '<div class="device-info-row"><span>'+h(row[0])+'</span><strong>'+copyValue(row[1],row[0])+'</strong></div>';}).join('')+'</div></details>':'';
    return '<div class="device-information-page">'+content+deviceSpecificationsPanel()+fileDetails+'</div>';
  }
  // Device summary: the facts an engineer checks first, shared by Overview and
  // Device information. Values come from the parsed model; nothing is inferred.
  // Supplementary data: monitoring exports and show-command output, joined with open
  // configurations by device name or interface address. It describes collected state,
  // never the configuration, and is kept in memory only.
  var evidenceSets=[],evidenceSeq=0,liveCache=new Map(),addressCache=new WeakMap(),evidenceMemo={};
  function SE(){return window.SWEvidence;}
  function evidenceVersion(){return evidenceSeq+':'+workspace.length+':'+evidenceSets.map(function(s){return s.id+'='+(s.assigned?workspace.indexOf(s.assigned):'auto');}).join(',');}
  function memo(){var v=evidenceVersion();if(evidenceMemo.version!==v)evidenceMemo={version:v,models:new Map(),devices:null};return evidenceMemo;}
  function modelInterfaceAddresses(m){var c=addressCache.get(m);if(c)return c;c=new Set();((m.categories&&m.categories.interfaces)||[]).forEach(function(r){(r.addresses||[]).forEach(function(a){if(a.ip)c.add(String(a.ip).split('/')[0]);});String(r.summary&&r.summary.ip||'').split(/[\s,;]+/).forEach(function(x){x=x.split('/')[0];if(/^\d+\.\d+\.\d+\.\d+$/.test(x))c.add(x);});});addressCache.set(m,c);return c;}
  function evidenceDeviceInfo(){
    var cache=memo();if(cache.devices)return cache.devices;var map=new Map();
    evidenceSets.forEach(function(s){SE().deviceList(s.ev).forEach(function(d){var x=map.get(d.key);if(!x){map.set(d.key,Object.assign({},d,{ips:d.ips.slice(),sources:[s.ev.source]}));return;}['type','model','serial','software','status'].forEach(function(k){if(!x[k]&&d[k])x[k]=d[k];});d.ips.forEach(function(ip){if(!x.ips.includes(ip))x.ips.push(ip);});if(!x.sources.includes(s.ev.source))x.sources.push(s.ev.source);});});
    cache.devices=map;return map;
  }
  function modelForDevice(name){
    var key=SE().deviceKey(name);if(!key)return null;var cache=memo();if(cache.models.has(key))return cache.models.get(key);
    var m=workspace.find(function(x){return SE().deviceKey(x.meta.name)===key;})||null;
    if(!m){var info=evidenceDeviceInfo().get(key);if(info&&info.ips.length&&!info.generic)m=workspace.find(function(x){var a=modelInterfaceAddresses(x);return info.ips.some(function(ip){return a.has(ip);});})||null;}
    cache.models.set(key,m);return m;
  }
  function evidenceOwner(set,device){if(set.assigned&&(!device||!set.ev.device||SE().deviceKey(device)===SE().deviceKey(set.ev.device)))return set.assigned;return device?modelForDevice(device):null;}
  function liveFor(m){
    if(!m||!evidenceSets.length||!SE())return null;var version=evidenceVersion(),cached=liveCache.get(m);if(cached&&cached.version===version)return cached.live;
    var X=SE(),live={interfaces:new Map(),routes:[],arp:[],neighbors:[],sources:[],device:null,utilization:null,alerts:null,networks:[]};
    function port(name){var k=X.interfaceKey(name);if(!k)return null;if(!live.interfaces.has(k))live.interfaces.set(k,{name:X.interfaceLabel(name),macs:new Set(),sources:new Set()});return live.interfaces.get(k);}
    evidenceSets.forEach(function(set){var ev=set.ev,used=false;
      ev.interfaces.forEach(function(i){if(evidenceOwner(set,i.device)!==m)return;var x=port(i.name);if(!x)return;used=true;['description','admin','oper','speed','duplex','mac','type','media','inputErrors','outputErrors','crc','ip','mode'].forEach(function(k){var v=i[k];if(v!==undefined&&v!==null&&v!=='')x[k]=v;});if(i.vlans&&i.vlans.length)x.vlans=i.vlans;x.sources.add(ev.source);});
      ev.links.forEach(function(l){[[l.a,l.b],[l.b,l.a]].forEach(function(p){if(!p[0].port||evidenceOwner(set,p[0].device)!==m)return;var x=port(p[0].port);if(!x)return;used=true;x.sources.add(ev.source);var extra=p[0]===l.a?{ip:l.ip||'',platform:l.platform||'',portDescription:l.portDescription||'',chassis:l.chassis||'',capabilities:l.capabilities||''}:{};if(!x.neighbor||!x.neighbor.port)x.neighbor=Object.assign({device:p[1].device,port:p[1].port,source:l.source},extra);live.neighbors.push(Object.assign({local:x.name,device:p[1].device,port:p[1].port,source:l.source},extra));});});
      ev.routes.forEach(function(r){if(evidenceOwner(set,r.device)===m){live.routes.push(r);used=true;}});
      ev.arp.forEach(function(a){if(evidenceOwner(set,a.device)===m){live.arp.push(a);used=true;}});
      ev.mac.forEach(function(a){if(!a.mac||evidenceOwner(set,a.device)!==m)return;var x=port(a.iface);if(x){x.macs.add(a.mac);used=true;}});
      if(ev.scope==='device'&&evidenceOwner(set,ev.device)===m){used=true;if(ev.utilization)live.utilization=ev.utilization;if(ev.alerts)live.alerts=ev.alerts;if(ev.networks.length)live.networks=ev.networks;}
      if(used)live.sources.push(set);});
    if(!live.sources.length){liveCache.set(m,{version:version,live:null});return null;}
    evidenceDeviceInfo().forEach(function(d){if(!live.device&&(d.model||d.type)&&modelForDevice(d.name)===m)live.device=d;});
    var ipByMac=new Map();evidenceSets.forEach(function(s){s.ev.arp.forEach(function(a){if(a.mac&&a.ip&&!ipByMac.has(a.mac))ipByMac.set(a.mac,a.ip);});});
    live.interfaces.forEach(function(x){x.hosts=Array.from(x.macs).map(function(mac){return {mac:mac,ip:ipByMac.get(mac)||''};});});
    // The same port correction as the diagram (correctLinkPort): a neighbor reported on a down
    // port that the far end's description places on another port of this device.
    live.neighbors.forEach(function(n){var l={aPort:n.local,bPort:n.port};try{correctLinkPort(l,{name:m.meta.name},{name:n.device});}catch(e){return;}if(l.aPort!==n.local){n.reported=n.local;n.local=l.aPort;n.correction=l.correction;}if(l.bPort!==n.port){n.reportedPort=n.port;n.port=l.bPort;n.correction=l.correction;}});
    var seen=new Set();live.neighbors=live.neighbors.filter(function(n){var k=X.interfaceKey(n.local)+'|'+X.deviceKey(n.device);if(seen.has(k))return false;seen.add(k);return true;}).sort(function(a,b){return a.local.localeCompare(b.local,undefined,{numeric:true});});
    liveCache.set(m,{version:version,live:live});return live;
  }
  function liveInterface(r){var live=r&&r.category==='interfaces'?liveFor(state.model):null;return live?live.interfaces.get(SE().interfaceKey(r.name))||null:null;}
  function liveLink(x){if(!x)return '';if(/down|disabled/i.test(x.admin||''))return 'Admin down';if(!x.oper)return '';return /^up$/i.test(x.oper)?'Up':/^down$/i.test(x.oper)?'Down':x.oper;}
  function liveValue(r,key){var x=liveInterface(r);if(!x)return '';
    if(key==='link')return liveLink(x);
    if(key==='speed')return [x.speed&&!/^auto$/i.test(x.speed)?x.speed:'',x.duplex&&!/auto/i.test(x.duplex)?x.duplex.replace(/^\w/,function(c){return c.toUpperCase();})+' duplex':''].filter(Boolean).join(', ');
    if(key==='neighbor')return x.neighbor?x.neighbor.device+(x.neighbor.port?' · '+x.neighbor.port:''):'';
    if(key==='hosts'){var n=(x.hosts||[]).length;if(!n)return '';var ips=x.hosts.filter(function(o){return o.ip;}).map(function(o){return o.ip;});return n+(n===1?' MAC':' MACs')+(ips.length?' · '+ips.slice(0,2).join(', ')+(ips.length>2?' +'+(ips.length-2):''):'');}
    if(key==='errors'){var parts=[];if(x.inputErrors)parts.push(x.inputErrors+' input');if(x.crc)parts.push(x.crc+' CRC');if(x.outputErrors)parts.push(x.outputErrors+' output');return parts.join(', ');}
    return '';
  }
  function liveDetails(r){var x=liveInterface(r);if(!x)return [];return ['Live link: '+(liveLink(x)||'Not reported'),liveValue(r,'speed')?'Live speed: '+liveValue(r,'speed'):'',x.neighbor?'Connected to: '+liveValue(r,'neighbor'):'',x.hosts&&x.hosts.length?'Devices seen: '+liveValue(r,'hosts'):''];}
  function liveBadgeClass(r){var link=liveLink(liveInterface(r));return link==='Up'?' live-up':link==='Down'||link==='Admin down'?' live-down':'';}
  function liveSummaryRows(){
    var live=liveFor(state.model);if(!live)return [];var up=0,down=0;live.interfaces.forEach(function(x){var l=liveLink(x);if(l==='Up')up++;else if(l)down++;});
    var u=live.utilization,neighbors=live.neighbors.filter(function(n){return !SE().genericDevice(n.device);}).length;
    return [['Links up (live)',up+down?up+' of '+(up+down)+' reported interfaces':''],['Neighbors (live)',live.neighbors.length?live.neighbors.length+' connections'+(neighbors<live.neighbors.length?' ('+neighbors+' named devices)':''):''],['CPU / memory (live)',u?'CPU '+Math.round(u.cpu*100)+'% · memory '+Math.round(u.memory*100)+'%':'']];
  }
  function liveInterfacePanel(r){
    var x=liveInterface(r);if(!x)return '';var desc=x.description&&x.description!==(displaySummary(r).comment||'')?x.description:'';
    var rows=[['Link',liveLink(x)],['Speed / duplex',liveValue(r,'speed')],['Connected to',liveValue(r,'neighbor')],['Description reported',desc],['MAC address',x.mac],['Errors',liveValue(r,'errors')],['VLANs reported',(x.vlans||[]).map(function(v){return v.id+(v.name?' ('+v.name+')':'');}).join(', ')]].filter(function(row){return hasDetailValue(row[1]);});
    var hosts=(x.hosts||[]).slice(0,40);
    return '<section class="live-panel" aria-label="Live data"><h3 class="detail-label">Live data</h3><p class="live-note">From '+h(Array.from(x.sources).join(', '))+'. This is the state when the data was collected, not the configuration.</p><div class="detail-summary live-facts">'+rows.map(function(row){return '<div class="detail-cell"><span>'+h(row[0])+'</span>'+copyValue(row[1],row[0])+'</div>';}).join('')+'</div>'+
      (hosts.length?'<h4 class="live-subhead">Devices seen on this port <span>'+x.hosts.length+'</span><button class="quiet-button live-copy-all" data-copy-value="'+h(['MAC address\tIP address'].concat(x.hosts.map(function(o){return o.mac+'\t'+(o.ip||'');})).join('\n'))+'">'+icon('copy')+'Copy all</button></h4><table class="data live-table"><thead><tr><th>MAC address</th><th>IP address</th></tr></thead><tbody>'+hosts.map(function(o){return '<tr><td class="mono">'+copyValue(o.mac,'MAC address')+'</td><td class="mono">'+(o.ip?copyValue(o.ip,'IP address'):'<span class="data-muted">Not in an ARP table</span>')+'</td></tr>';}).join('')+'</tbody></table>'+(x.hosts.length>hosts.length?'<p class="live-note">'+(x.hosts.length-hosts.length)+' more on the Supplementary data page.</p>':''):'')+'</section>';
  }
  async function importEvidenceBytes(bytes,filename){
    if(!window.SWEvidence)return false;
    var status=document.getElementById('import-status');if(status)status.innerHTML='<span class="spinner"></span>Reading supplementary data...';
    try{var ev=await window.SWEvidence.load(bytes,filename);if(!ev)return false;addEvidence(ev,{name:filename,bytes:bytes});return true;}
    finally{if(status)status.innerHTML='';}
  }
  function addEvidence(ev,raw){
    var set={id:++evidenceSeq,ev:ev,assigned:null,raw:raw||null};
    if(!ev.device&&ev.scope==='device'&&state.model)set.assigned=state.model;
    evidenceSets.push(set);liveCache=new Map();
    var target=set.assigned||(ev.device?modelForDevice(ev.device):null),parts=[];
    if(ev.scope==='site'&&ev.devices.length)parts.push(ev.devices.length+' devices');if(ev.links.length)parts.push(ev.links.length+' links');if(ev.interfaces.length)parts.push(ev.interfaces.length+' interfaces');if(ev.routes.length)parts.push(ev.routes.length+' routes');
    if(el.modal.open)el.modal.close();
    if(ev.scope==='site'||!state.model)state.view=ev.links.length?'sitemap':'evidence';
    if(el.drawer.open)el.drawer.close();
    render();
    toast('Added '+ev.source+(ev.device?' for '+ev.device:'')+(parts.length?': '+parts.join(', '):'')+'.'+(ev.scope==='device'&&!target?' No open configuration matches this device yet; choose one on the Supplementary data page.':target&&target!==state.model?' It applies to '+target.meta.name+'.':''));
  }
  function removeEvidence(id){evidenceSets=evidenceSets.filter(function(s){return s.id!==id;});evidenceSeq++;liveCache=new Map();if(!evidenceSets.length&&(state.view==='evidence'||state.view==='sitemap'))state.view='overview';render();}
  // A site can be drawn from configurations alone; links come from imported neighbor data,
  // from what the configurations say about each other, or are added by hand.
  // Network diagram: pages drawn by NetworkDiagramStudio's engine (webview/nds_engine.js, generated), started in a
  // background worker the first time the page is opened.
  var nds={key:'',pages:null,busy:false,error:'',page:0,aps:true,others:null,othersShown:false,worker:null,seq:0,notes:[],counts:null,waiting:{}};
  // The engine reads the same files the app has open: each configuration's text and each supplementary file.
  function ndsSources(){var out=[],missing=0;workspace.forEach(function(m){if(typeof m.decodedText==='string'&&m.decodedText){var name=String(m.meta.filename||m.meta.name||'configuration');if(!/\.(txt|cfg|conf|config|log|rsc|cli|xml|exp)$/i.test(name))name+='.txt';out.push({name:name,data:m.decodedText});}else missing++;});
    evidenceSets.forEach(function(s){if(s.raw)out.push({name:s.raw.name,data:s.raw.bytes});else missing++;});return {files:out,missing:missing};}
  function ndsKey(){return workspace.map(function(m){return (m.meta.filename||'')+':'+(m.decodedText||'').length;}).join('|')+'#'+evidenceSets.map(function(s){return s.id;}).join(',')+'#'+nds.aps+nds.others;}
  // Runs inside the worker (and on the page when workers are not available).
  function ndsJob(E,job,keep){
    if(job.cmd==='build')return (async function(){
      var p={name:job.name,devices:[],links:[],warnings:[],stencils:{},optics:{},layout:{order:[],corePages:[],coreExclude:[],includeAPs:false,pageSetup:E.newPageSetup(),snapping:{enabled:true}}};
      var sources=await E.readSources(job.files.map(function(f){return new File([f.data],f.name);}));E.ensureEvidence(p).sources.push.apply(p.evidence.sources,sources);E.composeEvidence(p);
      // The default scope of NetworkDiagramStudio: configured devices and the access points cabled to them.
      var config=new Set(p.devices.filter(function(d){return d.fromConfig;}).map(function(d){return d.id;})),kinds=new Map(p.devices.map(function(d){return [d.id,d.kind];})),keepIds=new Set(config);
      if(job.aps)p.links.forEach(function(l){if(config.has(l.a)&&kinds.get(l.b)==='ap')keepIds.add(l.b);if(config.has(l.b)&&kinds.get(l.a)==='ap')keepIds.add(l.a);});
      // With fewer than two configurations open, every device is drawn (one switch alone says little) until the box is changed.
      var others=job.others==null?config.size<2:job.others;
      p.devices.forEach(function(d){d.hidden=!others&&config.size>0&&!keepIds.has(d.id);});E.applyAutomaticOrder(p);
      var devices=p.devices.filter(function(d){return !d.hidden;}),ids=new Set(devices.map(function(d){return d.id;})),links=[],excluded=[];
      p.links.forEach(function(l){var a=ids.has(l.a),b=ids.has(l.b);if(a&&b)links.push(l);else if(a)excluded.push([l.a,l.ap]);else if(b)excluded.push([l.b,l.bp]);});
      var scoped=Object.assign({},p,{devices:devices,links:links,excludedPeerPorts:excluded}),pages=E.buildPages(scoped);keep.project=p;keep.scoped=scoped;keep.pages=pages;
      return {pages:pages.map(function(g){return {name:g.displayName||g.name,svg:g.svg,width:g.width,height:g.height};}),notes:(p.warnings||[]).slice(0,40),counts:{devices:p.devices.length,shown:devices.length,links:links.length,configured:config.size},others:others};})();
    if(job.cmd==='visio')return E.exportVisio(keep.scoped,keep.pages);
    if(job.cmd==='print')return E.printDocument(keep.pages);
    if(job.cmd==='project')return JSON.stringify({format:'NetworkDiagramStudio',schema:1,project:keep.project});
  }
  function ndsEngineText(){var t=document.getElementById('nds-engine');return t?t.textContent:'';}
  var ndsLocal=null;
  function ndsCall(job){var id=++nds.seq;return new Promise(function(resolve,reject){
    function local(){try{if(!ndsLocal){var E=window.NDSEngine||(window.NDSEngine=new Function(ndsEngineText()+';return NDSEngine;')());ndsLocal={E:E,keep:{}};}Promise.resolve(ndsJob(ndsLocal.E,job,ndsLocal.keep)).then(resolve,reject);}catch(e){reject(e);}}
    if(nds.worker===false||typeof Worker==='undefined'||typeof Blob==='undefined'){local();return;}
    try{if(!nds.worker){var src=ndsEngineText()+'\nvar ndsJob='+ndsJob.toString()+',keep={};self.onmessage=function(e){Promise.resolve().then(function(){return ndsJob(NDSEngine,e.data.job,keep);}).then(function(r){self.postMessage({id:e.data.id,result:r});},function(x){self.postMessage({id:e.data.id,error:String(x&&x.message||x)});});};';
        nds.worker=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
        nds.worker.onmessage=function(e){var w=nds.waiting[e.data.id];if(!w)return;delete nds.waiting[e.data.id];if(e.data.error)w.reject(new Error(e.data.error));else w.resolve(e.data.result);};
        nds.worker.onerror=function(){var pending=nds.waiting;nds.waiting={};try{nds.worker.terminate();}catch(e){}nds.worker=false;Object.keys(pending).forEach(function(k){pending[k].retry();});};}
      nds.waiting[id]={resolve:resolve,reject:reject,retry:local};nds.worker.postMessage({id:id,job:job});}
    catch(e){nds.worker=false;local();}});}
  function ndsRefresh(){var key=ndsKey();if(nds.key===key&&(nds.pages||nds.busy||nds.error))return;var src=ndsSources();nds.key=key;nds.pages=null;nds.error='';nds.missing=src.missing;
    if(!src.files.length){nds.error='Open a configuration or a monitoring export first.';return;}
    if(nds.busy&&nds.worker){try{nds.worker.terminate();}catch(e){}nds.worker=null;nds.waiting={};ndsLocal=null;}
    nds.busy=true;ndsCall({cmd:'build',name:siteTitle(),files:src.files,aps:nds.aps,others:nds.others}).then(function(r){if(nds.key!==key)return;nds.busy=false;nds.pages=r.pages;nds.notes=r.notes;nds.counts=r.counts;nds.othersShown=!!r.others;if(nds.page>=r.pages.length)nds.page=0;if(state.view==='netdiagram'){state.ndsFit=true;renderContent();}},
      function(e){if(nds.key!==key)return;nds.busy=false;nds.error='The diagram could not be drawn: '+(e&&e.message||e);if(state.view==='netdiagram')renderContent();});}
  function ndsSvg(g){return String(g.svg||'').replace(/<svg\b([^>]*)>/,function(m,a){var vb=/viewBox="([^"]+)"/.exec(a),box=vb?vb[1].split(/[\s,]+/).map(Number):[0,0,g.width||1200,g.height||800],z=state.ndsZoom||1;a=a.replace(/\s(?:width|height)="[^"]*"/g,'');return '<svg'+a+' class="nds-svg" data-w="'+box[2]+'" data-h="'+box[3]+'" width="'+Math.round(box[2]*z)+'" height="'+Math.round(box[3]*z)+'">';});}
  function ndsPage(){ndsRefresh();
    var head='<section class="panel nds-panel"><div class="panel-head"><h2 class="panel-title">Pages'+(nds.counts?' <span class="panel-count">'+nds.counts.shown+' of '+nds.counts.devices+' devices · '+nds.counts.links+' links'+(nds.pages?' · '+nds.pages.length+' pages':'')+'</span>':'')+'</h2><div class="site-map-tools"><label class="check-row inline"><input type="checkbox" id="nds-aps"'+(nds.aps?' checked':'')+'><span>Access points</span></label><label class="check-row inline"><input type="checkbox" id="nds-others"'+((nds.others==null?nds.othersShown:nds.others)?' checked':'')+'><span>Every other device</span></label>'+
      '<button class="button small" data-nds-save="visio"'+(nds.pages?'':' disabled')+'>'+icon('download')+'Visio</button><button class="button small" data-nds-save="checklist"'+(nds.pages?'':' disabled')+' title="Check the Visio file, then what to look at in Visio">'+icon('check')+'Visio checklist</button><button class="button small" data-nds-save="svg"'+(nds.pages?'':' disabled')+'>This page (SVG)</button><button class="button small" data-nds-save="print"'+(nds.pages?'':' disabled')+'>Printable pages</button><button class="button small" data-nds-save="project"'+(nds.pages?'':' disabled')+' title="Open this file in NetworkDiagramStudio to move devices and cables">Edit in NetworkDiagramStudio</button></div></div>';
    if(nds.busy)return head+'<div class="nds-status"><span class="spinner"></span>Drawing the network pages… Large sites can take a little while; you can keep using the app.</div></section>';
    if(nds.error||!nds.pages)return head+'<div class="nds-status">'+h(nds.error||'Nothing to draw yet.')+'</div></section>';
    var g=nds.pages[nds.page]||nds.pages[0],tabs=nds.pages.map(function(x,i){return '<button class="nds-tab'+(i===nds.page?' active':'')+'" data-nds-page="'+i+'" role="tab" aria-selected="'+(i===nds.page)+'">'+h(x.name)+'</button>';}).join('');
    var note=nds.missing?'<p class="live-note">'+nds.missing+' opened file'+(nds.missing>1?'s were':' was')+' restored without '+(nds.missing>1?'their':'its')+' original text and '+(nds.missing>1?'are':'is')+' not drawn; open '+(nds.missing>1?'them':'it')+' again to include '+(nds.missing>1?'them':'it')+'.</p>':'';
    var notes=nds.notes&&nds.notes.length?'<details class="nds-notes"><summary>'+nds.notes.length+' import note'+(nds.notes.length>1?'s':'')+'</summary><ul>'+nds.notes.map(function(n){return '<li>'+h(n)+'</li>';}).join('')+'</ul></details>':'';
    return head+'<div class="nds-tabs" role="tablist" aria-label="Pages">'+tabs+'</div>'+note+'<div class="site-map-viewport nds-viewport"><div class="site-map-zoom" role="group" aria-label="Zoom"><button class="icon-button" data-sitemap-zoom="out" aria-label="Zoom out" title="Zoom out">−</button><span class="zoom-level" aria-live="polite">'+Math.round((state.ndsZoom||1)*100)+'%</span><button class="icon-button" data-sitemap-zoom="in" aria-label="Zoom in" title="Zoom in">+</button><button class="button small" data-sitemap-zoom="fit" title="Fit the whole page">Fit</button><button class="button small" data-sitemap-zoom="reset" title="Actual size">100%</button></div><div class="site-map-scroll nds-scroll" title="Scroll to zoom, drag to move">'+ndsSvg(g)+'</div></div>'+notes+'</section>';}
  function ndsSave(kind){if(!nds.pages)return;var base=String(siteTitle()).replace(/[^\w.-]+/g,'-').replace(/^-+|-+$/g,'')||'network';
    if(kind==='checklist'){showVisioChecklist(base);return;}
    if(kind==='svg'){var g=nds.pages[nds.page];download(g.svg,base+'-'+String(g.name).replace(/[^\w.-]+/g,'-')+'.svg','image/svg+xml');return;}
    ndsCall({cmd:kind}).then(function(r){if(kind==='visio')download(r,base+'.vsdx','application/vnd.ms-visio.drawing');else if(kind==='print')download(r,base+'-pages.html','text/html;charset=utf-8');else download(r,base+'.nds.json','application/json');},function(e){toast('That file could not be made: '+(e&&e.message||e));});}
  // Visio checklist (owner roadmap): makes the Visio file, checks it (webview/visio_check.js), and lists what to look at
  // once it is open in Visio. The ticks are kept for the open site until the app is closed.
  function visioChecklistHtml(base,v){
    var head=modalHeader('Visio checklist','Checks the Visio file before you open it, then what to look at in Visio.');
    if(!v||v.busy)return head+'<div class="modal-body visio-check"><div class="nds-status"><span class="spinner"></span>Making and checking the Visio file…</div></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>';
    if(v.error)return head+'<div class="modal-body visio-check"><div class="error-box">'+h(v.error)+'</div></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>';
    var r=v.result,bad=r.checks.filter(function(c){return !c.ok;}).length,ticks=state.visioTicks&&state.visioTicks.key===nds.key?state.visioTicks.done:{};
    var rows=r.checks.map(function(c){return '<li class="visio-row '+(c.ok?'ok':'bad')+'">'+icon(c.ok?'check':'alert')+'<span><strong>'+h(c.label)+'</strong>'+(c.detail?'<small>'+h(c.detail)+'</small>':'')+'</span></li>';}).join('');
    var steps=window.SWVisioCheck.visioSteps(r.pages).map(function(st){return '<li><label class="visio-step"><input type="checkbox" data-visio-step="'+h(st.id)+'"'+(ticks[st.id]?' checked':'')+'><span><strong>'+h(st.label)+'</strong>'+(st.hint?'<small>'+h(st.hint)+'</small>':'')+'</span></label></li>';}).join('');
    var done=Object.keys(ticks).filter(function(k){return ticks[k];}).length;
    return head+'<div class="modal-body visio-check" data-visio-check>'+
      '<h3 class="report-option-title">File checks <span class="chip '+(bad?'red':'green')+'">'+(bad?bad+' problem'+(bad>1?'s':''):'All '+r.checks.length+' passed')+'</span></h3>'+
      '<ul class="visio-rows">'+rows+'</ul>'+
      (bad?'<p class="support-note">Visio may refuse this file or show parts of it empty. Download it anyway to look, and send the file with this list when you report it.</p>':'')+
      '<h3 class="report-option-title">In Visio <span class="chip" data-visio-done>'+done+' of 6 checked</span></h3>'+
      '<p class="support-note visio-lead">Download the file, open it in Microsoft Visio and tick each step as you check it.</p><ul class="visio-steps">'+steps+'</ul></div>'+
      '<div class="modal-foot"><button class="button" data-action="close-modal">Close</button><button class="button primary" data-action="visio-check-download">'+icon('download')+'Download Visio file</button></div>';
  }
  function showVisioChecklist(base){
    var V=window.SWVisioCheck;if(!V||!nds.pages)return;var key=nds.key;state.visioCheck={busy:true,base:base,key:key};openModal(visioChecklistHtml(base,state.visioCheck));el.modal.classList.add('visio-modal');
    ndsCall({cmd:'visio'}).then(function(blob){return V.check(blob,{pages:nds.pages.map(function(g){return g.name;})}).then(function(result){return {blob:blob,result:result};});}).then(function(x){
      if(!state.visioCheck||state.visioCheck.key!==key)return;state.visioCheck={base:base,key:key,blob:x.blob,result:x.result};
      if(el.modal.open&&el.modal.classList.contains('visio-modal')){el.modal.innerHTML=visioChecklistHtml(base,state.visioCheck);}},
      function(e){if(!state.visioCheck||state.visioCheck.key!==key)return;state.visioCheck={base:base,key:key,error:'The Visio file could not be made: '+(e&&e.message||e)};if(el.modal.open&&el.modal.classList.contains('visio-modal'))el.modal.innerHTML=visioChecklistHtml(base,state.visioCheck);});
  }
  function visioCheckDownload(){var v=state.visioCheck;if(!v||!v.blob)return;download(v.blob,v.base+'.vsdx','application/vnd.ms-visio.drawing');}
  function visioStepTick(input){if(!state.visioTicks||state.visioTicks.key!==nds.key)state.visioTicks={key:nds.key,done:{}};state.visioTicks.done[input.getAttribute('data-visio-step')]=input.checked;
    var done=Object.keys(state.visioTicks.done).filter(function(k){return state.visioTicks.done[k];}).length,label=el.modal.querySelector('[data-visio-done]');if(label)label.textContent=done+' of 6 checked';}
  function siteMapAvailable(){return evidenceSets.some(function(s){return s.ev.links.length;})||workspace.length>0||siteEdits().devices.length>0;}
  function siteEditKey(){return siteTitle();}
  function siteEdits(){if(!state.siteEditsAll){try{state.siteEditsAll=JSON.parse(localStorage.getItem('config-inspector-site-edits')||'{}');}catch(e){state.siteEditsAll={};}}var e=state.siteEditsAll[siteEditKey()]||{};return {devices:e.devices||[],links:e.links||[],removed:e.removed||[]};}
  function saveSiteEdits(change){var e=siteEdits();change(e);state.siteEditsAll[siteEditKey()]=e;try{localStorage.setItem('config-inspector-site-edits',JSON.stringify(state.siteEditsAll));}catch(err){}state.siteEditsVersion=(state.siteEditsVersion||0)+1;siteMapRerender();}
  function linkId(a,aPort,b,bPort){var X=SE(),x=X.deviceKey(a)+'|'+X.interfaceKey(aPort||''),y=X.deviceKey(b)+'|'+X.interfaceKey(bPort||'');return x<y?x+'~'+y:y+'~'+x;}
  // Links the configurations imply: a port described with another device's name, and a
  // default gateway that is another device's address. The port toward the other device is
  // the described port, the subinterface's parent, or the trunk carrying the VLAN.
  function configLinks(){var X=SE(),out=[],models=workspace.slice();if(models.length<2)return out;
    function val(v){v=String(v==null?'':v).trim();return /^(?:not specified|none|n\/a|-)$/i.test(v)?'':v;}
    // Ports described with the other device's name; only the closest matches (a port naming
    // "...-IDF-SW01" loses to ports naming "...-IDF-STACK" in full).
    function names(m,other){var k=X.deviceKey(other.meta.name),hits=[],best=0;(m.categories.interfaces||[]).forEach(function(r){var d=alnum(r.summary&&r.summary.comment);if(!d||!k)return;for(var len=k.length;len>=Math.max(6,Math.ceil(k.length*0.6));len--){if(d.indexOf(k.slice(0,len))>=0){hits.push({r:r,len:len});best=Math.max(best,len);return;}}});return hits.filter(function(x){return x.len===best;}).map(function(x){return x.r;});}
    // The physical ports behind described interfaces: a link aggregation's members, and every
    // member of an aggregation one described port belongs to.
    function members(m,list){var all=m.categories.interfaces||[],out=[];function push(n){if(n&&out.indexOf(n)<0)out.push(n);}
      list.forEach(function(r){var s=r.summary||{},mem=val(s.members),agg=val(s.aggregate);if(mem)mem.split(/[,\s]+/).filter(Boolean).forEach(push);else if(agg){var a=all.find(function(x){return x.name===agg;}),am=a&&val(a.summary&&a.summary.members);if(am)am.split(/[,\s]+/).filter(Boolean).forEach(push);else push(r.name);}else if(window.SWSiteMap.physicalPort(r.name))push(r.name);});
      return out.sort(function(x,y){return x.localeCompare(y,undefined,{numeric:true});});}
    // Ports already joined to another device by an earlier link: a gateway link does not reuse them.
    function usedBy(m){var k=X.deviceKey(m.meta.name),set=new Set();out.forEach(function(l){if(l.a===k&&l.aPort)set.add(l.aPort);if(l.b===k&&l.bPort)set.add(l.bPort);});return set;}
    function lagOf(m,name){var all=m.categories.interfaces||[],r=all.find(function(x){return x.name===name;}),agg=r&&val(r.summary&&r.summary.aggregate),a=agg&&all.find(function(x){return x.name===agg;});return a?members(m,[a]):name?[name]:[];}
    // Uplink ports that name no device ("uplink_to_core"): the far end of a described link when no
    // port there names this device and no other configuration claims them.
    function uplinks(m){var list=(m.categories.interfaces||[]).filter(function(r){var d=alnum(r.summary&&r.summary.comment);return d&&/uplink|tocore|coreuplink|tomdf|^core$/.test(d)&&!models.some(function(o){return o!==m&&names(m,o).indexOf(r)>=0;});});return members(m,list);}
    function physical(m,r,other,avoid){if(!r)return '';var s=r.summary||{};if(val(s.parent))return val(s.parent);if(val(s.members))return val(s.members).split(/[,\s]+/).filter(Boolean)[0];if(window.SWSiteMap.physicalPort(r.name)&&!/^(?:vlan|vl)\s*\d/i.test(r.name))return r.name;var vm=String(r.name).match(/(\d+)$/),vid=val(s.vlan)||(vm&&/vlan|vl/i.test(r.name)?vm[1]:'');if(!vid)return r.name;
      var trunks=(m.categories.interfaces||[]).filter(function(x){var t=x.summary||{};return window.SWSiteMap.physicalPort(x.name)&&!/^(?:vlan|vl)\s*\d/i.test(x.name)&&!/disabled|shut/i.test(t.status||'')&&!(avoid&&avoid.has(x.name))&&(String(t.nativeVLAN)===vid||String(t.taggedVLANs||'').split(/[,\s]+/).indexOf(vid)>=0);}),k=other?alnum(other.meta.name).slice(0,8):'';
      var named=trunks.find(function(x){return k&&alnum(x.summary&&x.summary.comment).indexOf(k)>=0;});if(named)return named.name;
      // An aggregated trunk is the likelier uplink than a lone trunk port.
      // A port (or its aggregation) described for something else ("Channel to storage switches") is the
      // last choice; among the rest an aggregated trunk is the likelier uplink than a lone trunk port.
      var all=m.categories.interfaces||[],descOf=function(x){var t=x.summary||{},d=val(t.comment),agg=val(t.aggregate);if(!d&&agg){var a=all.find(function(y){return y.name===agg;});d=a?val(a.summary&&a.summary.comment):'';}return d;},free=trunks.filter(function(x){return !descOf(x);}),pool=free.length?free:trunks;
      var lag=pool.filter(function(x){return val(x.summary&&x.summary.aggregate);}).map(function(x){return x.name;}).sort(function(a,b){return a.localeCompare(b,undefined,{numeric:true});});if(lag.length)return lag[0];var tagged=pool.filter(function(x){return /trunk/i.test(x.summary&&x.summary.portMode||'')||val(x.summary&&x.summary.taggedVLANs);});return (tagged.length?tagged:pool).map(function(x){return x.name;}).sort(function(a,b){return b.localeCompare(a,undefined,{numeric:true});})[0]||r.name;}
    function ipOf(r){var s=r.summary||{},ip=val(s.ip);return ip?ip.split('/')[0]:'';}
    function inSubnet(ip,r){var s=r.summary||{},net=val(s.network);if(!net||!ip)return false;var m=net.match(/^([\d.]+)\/(\d+)$/);if(!m)return false;function n(x){return x.split('.').reduce(function(a,b){return a*256+Number(b);},0);}var bits=Number(m[2]),mask=bits?Math.pow(2,32)-Math.pow(2,32-bits):0;return Math.floor(n(ip)/Math.pow(2,32-bits))===Math.floor(n(m[1])/Math.pow(2,32-bits));}
    var seen=new Set();function add(a,ap,b,bp,why){var id=X.deviceKey(a.meta.name)+'~'+X.deviceKey(b.meta.name),id2=X.deviceKey(b.meta.name)+'~'+X.deviceKey(a.meta.name);if(seen.has(id)||seen.has(id2))return;seen.add(id);out.push({a:X.deviceKey(a.meta.name),b:X.deviceKey(b.meta.name),aPort:ap||'',bPort:bp||'',source:'configuration',why:why});}
    // Each described link once per cable (owner request: aggregated uplinks land on their real
    // ports): both ends' members paired in port order, which the configurations cannot confirm.
    models.forEach(function(a){models.forEach(function(b){if(a===b)return;var ra=names(a,b);if(!ra.length)return;var id=X.deviceKey(a.meta.name)+'~'+X.deviceKey(b.meta.name),id2=X.deviceKey(b.meta.name)+'~'+X.deviceKey(a.meta.name);if(seen.has(id)||seen.has(id2))return;
      var rb=names(b,a),pa=members(a,ra),pb=rb.length?members(b,rb):[],why=a.meta.name+' '+ra[0].name+' is described as "'+val(ra[0].summary.comment)+'"',viaUplink=false;
      if(!pb.length){var up=uplinks(b);if(up.length&&(up.length===pa.length||pa.length<=1&&up.length===1)){pb=up;viaUplink=true;}}
      if(pa.length>1&&pb.length===pa.length){seen.add(id);pa.forEach(function(p,i){out.push({a:X.deviceKey(a.meta.name),b:X.deviceKey(b.meta.name),aPort:p,bPort:pb[i],source:'configuration',why:why+'; '+(viaUplink?b.meta.name+' '+pb[i]+' is one of its uplink ports ("'+val(((b.categories.interfaces||[]).find(function(r){return r.name===pb[i];})||{summary:{}}).summary.comment)+'")':b.meta.name+' '+pb[i]+' is described as linking back')+'. Aggregated ports are paired in port order; the configurations do not say which cable joins which port.'});});return;}
      var ap0=pa.length?pa[0]:physical(a,ra[0],b),bp0=pb.length?pb[0]:rb.length?physical(b,rb[0],a):'';
      // A described VLAN interface: the far end is the trunk there that carries the same VLAN.
      if(!bp0){var vm=String(ra[0].name).match(/(\d+)$/),vid=val(ra[0].summary&&ra[0].summary.vlan)||(vm&&/vlan|vl/i.test(ra[0].name)?vm[1]:'');if(vid)bp0=physical(b,{name:'Vlan'+vid,summary:{vlan:vid}},a);}
      var la=lagOf(a,ap0),lb=lagOf(b,bp0);if(la.length>1&&la.length===lb.length){seen.add(id);la.forEach(function(p,i){out.push({a:X.deviceKey(a.meta.name),b:X.deviceKey(b.meta.name),aPort:p,bPort:lb[i],source:'configuration',why:why+'; both ends are aggregated ('+la.length+' ports each), paired in port order.'});});return;}
      add(a,ap0,b,bp0,why+(viaUplink&&pb.length?'; '+b.meta.name+' '+pb[0]+' is its uplink port':''));});});
    models.forEach(function(a){(a.categories.routes||[]).forEach(function(rt){var s=rt.summary||{};if(!/^0\.0\.0\.0\/0$/.test(val(s.destination)))return;String(val(s.configuredGateways)||val(s.gateway)).split(/[;,\s]+/).forEach(function(gw){gw=(gw.match(/\d+\.\d+\.\d+\.\d+/)||[''])[0];if(!gw)return;
      models.forEach(function(b){if(a===b)return;var owner=(b.categories.interfaces||[]).find(function(r){return ipOf(r)===gw;});if(!owner)return;var local=(a.categories.interfaces||[]).find(function(r){return ipOf(r)&&inSubnet(gw,r);}),ap=physical(a,local,b,usedBy(a)),bp=physical(b,owner,a,usedBy(b)),why=a.meta.name+' uses '+b.meta.name+' ('+gw+') as its default gateway';
        // Both ends in link aggregations of the same size: one link per member pair.
        var la=lagOf(a,ap),lb=lagOf(b,bp),id=X.deviceKey(a.meta.name)+'~'+X.deviceKey(b.meta.name),id2=X.deviceKey(b.meta.name)+'~'+X.deviceKey(a.meta.name);
        if(la.length>1&&la.length===lb.length&&!seen.has(id)&&!seen.has(id2)){seen.add(id);la.forEach(function(p,i){out.push({a:X.deviceKey(a.meta.name),b:X.deviceKey(b.meta.name),aPort:p,bPort:lb[i],source:'configuration',why:why+'; both ends are aggregated ('+la.length+' ports each), paired in port order.'});});return;}
        add(a,ap,b,bp,why);});});});});
    return out;}

  function evidenceDate(ev){return ev.created?' · '+ev.created:'';}
  function cellText(c){return c&&c.html?String(c.text||c.html.replace(/<[^>]+>/g,'')):String(c==null?'':c);}
  function evidenceCell(c,i,label){var body;if(c&&c.html)body=c.html+(c.copy===false||!c.text?'':copyValue(c.text,label,true));else if(c===''||c==null)body='<span class="data-muted">—</span>';else body=copyValue(String(c),label);return '<td'+(i===0?' class="name-cell"':'')+'>'+body+'</td>';}
  function evidenceRowsHTML(rows,headers){return rows.map(function(r){return '<tr>'+r.map(function(c,i){return evidenceCell(c,i,headers[i]);}).join('')+'</tr>';}).join('');}
  function tableTSV(headers,rows){return [headers.join('\t')].concat(rows.map(function(r){return r.map(cellText).join('\t');})).join('\n');}
  function evidenceTable(title,headers,rows,limit,empty){
    limit=limit||200;if(!rows.length)return empty?'<section class="panel evidence-panel"><div class="panel-head"><h2 class="panel-title">'+h(title)+'</h2></div><p class="live-note evidence-empty">'+h(empty)+'</p></section>':'';
    return '<section class="panel evidence-panel"><div class="panel-head"><h2 class="panel-title">'+h(title)+' <span class="panel-count">'+rows.length.toLocaleString()+'</span></h2></div><div class="data-wrap evidence-wrap"><table class="data"><thead><tr>'+headers.map(function(x){return '<th scope="col">'+h(x)+'</th>';}).join('')+'</tr></thead><tbody>'+evidenceRowsHTML(rows.slice(0,limit),headers)+'</tbody></table></div>'+(rows.length>limit?'<p class="live-note">Showing the first '+limit+' of '+rows.length.toLocaleString()+'.</p>':'')+'</section>';
  }
  // One section of the Supplementary data page at a time: a filter, the whole table in
  // the page flow (no inner scroll area) and "Show more" for long tables.
  function evidenceSection(sec){
    var q=String(state.evidenceQuery||'').trim().toLowerCase(),rows=q?sec.rows.filter(function(r){return r.map(cellText).join(' ').toLowerCase().includes(q);}):sec.rows,limit=state.evidenceLimit||100,shown=rows.slice(0,limit);
    return '<section class="panel evidence-panel" data-evidence-section="'+h(sec.id)+'"><div class="panel-head"><h2 class="panel-title">'+h(sec.title)+' <span class="panel-count">'+(q?rows.length.toLocaleString()+' of ':'')+sec.rows.length.toLocaleString()+'</span></h2><span class="evidence-head-actions"><button class="button small" data-copy-value="'+h(tableTSV(sec.headers,rows))+'" title="Copy the rows shown as tab-separated text">'+icon('copy')+'Copy table</button><label class="table-search evidence-search">'+icon('search')+'<input id="evidence-query" type="search" value="'+h(state.evidenceQuery||'')+'" placeholder="Filter this table..." aria-label="Filter '+h(sec.title)+'" autocomplete="off"></label></span></div>'+(sec.note?'<p class="live-note evidence-note">'+h(sec.note)+'</p>':'')+
      (rows.length?'<div class="evidence-wrap"><table class="data"><thead><tr>'+sec.headers.map(function(x){return '<th scope="col">'+h(x)+'</th>';}).join('')+'</tr></thead><tbody>'+evidenceRowsHTML(shown,sec.headers)+'</tbody></table></div>':'<p class="live-note evidence-empty">No rows match this filter.</p>')+
      (rows.length>shown.length?'<div class="evidence-more"><span>Showing '+shown.length.toLocaleString()+' of '+rows.length.toLocaleString()+'</span><button class="button small" data-evidence-more="100">Show 100 more</button><button class="button small" data-evidence-more="all">Show all</button></div>':'')+'</section>';
  }
  function evidenceSections(){
    var X=SE(),list=[],live=liveFor(state.model),link=function(m,label){return {html:'<button class="table-link" data-workspace="'+workspace.indexOf(m)+'">'+h(label)+'</button>',text:label};};
    if(state.model&&live){
      var group=state.model.meta.name;
      list.push({id:'neighbors',group:group,title:'Neighbors',note:'Click a port or device for hostname, addresses, MAC addresses and both ends of each link.',headers:['Local port','Connected device','Remote port','IP address','Source'],rows:live.neighbors.map(function(n){return [{html:neighborButton(n.device,n.local,n.local)+(n.reported?' <span class="muted" title="'+h(n.correction||'')+'">(reported '+h(n.reported)+')</span>':''),text:n.local+(n.reported?' (reported '+n.reported+')':'')},{html:neighborButton(n.device,n.local),text:n.device},n.port+(n.reportedPort?' (reported '+n.reportedPort+')':''),neighborIP(n),n.source];})});
      var ports=Array.from(live.interfaces.values()).filter(function(x){return liveLink(x)||x.speed||(x.hosts&&x.hosts.length);}).sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true});});
      list.push({id:'ports',group:group,title:'Interface state',headers:['Interface','Link','Speed','Description reported','Devices seen'],rows:ports.map(function(x){var ips=(x.hosts||[]).filter(function(o){return o.ip;}).map(function(o){return o.ip;});return [x.name,liveLink(x)?{html:statusChip(liveLink(x)),text:liveLink(x),copy:false}:'',x.speed||'',x.description||'',x.hosts&&x.hosts.length?x.hosts.length+(ips.length?' ('+ips.slice(0,3).join(', ')+(ips.length>3?', …':'')+')':''):''];})});
      list.push({id:'routes',group:group,title:'Routing table',note:'Routes reported when the data was collected, not the configured static routes.',headers:['Destination','Protocol','Next hop','Interface','Distance / metric'],rows:live.routes.map(function(r){return [r.prefix,r.protocol||'',r.nextHop||(r.iface?'Directly connected':''),r.iface||'',[r.distance,r.metric].filter(function(v){return v!==''&&v!=null;}).join(' / ')];})});
      list.push({id:'arp',group:group,title:'ARP table',headers:['IP address','MAC address','Interface'],rows:live.arp.map(function(a){return [a.ip,a.mac,a.iface];})});
      list.push({id:'networks',group:group,title:'Networks',headers:['Network','Name','Type','Devices'],rows:live.networks.map(function(n){return [n.network,n.name,n.type,n.devices];})});
    }
    var site=evidenceSets.filter(function(s){return s.ev.scope==='site';});
    if(site.length){
      var lifecycle=[],vulns=[],today=new Date().toISOString().slice(0,10);site.forEach(function(s){lifecycle=lifecycle.concat(s.ev.lifecycle);vulns=vulns.concat(s.ev.vulnerabilities);});
      var past=lifecycle.filter(function(l){return l.lastSupport&&l.lastSupport<=today;}).sort(function(a,b){return a.lastSupport.localeCompare(b.lastSupport);});
      var infra=Array.from(evidenceDeviceInfo().values()).filter(function(d){return window.SWSiteMap&&window.SWSiteMap.infra(window.SWSiteMap.role(d));}).sort(function(a,b){return a.name.localeCompare(b.name);});
      list.push({id:'devices',group:'Site',title:'Network devices',headers:['Device','Type','Model','Addresses','Software','Configuration'],rows:infra.map(function(d){var m=modelForDevice(d.name);return [d.name,d.type,d.model,d.ips.slice(0,3).join(', ')+(d.ips.length>3?' +'+(d.ips.length-3):''),d.software||'',m?link(m,'Open'):''];})});
      list.push({id:'support',group:'Site',title:'Past last support date',headers:['Device','Model','Serial number','Last support','Software maintenance ended'],rows:past.map(function(l){var m=modelForDevice(l.device);return [m?link(m,l.device):l.device,l.model,l.serial,l.lastSupport,l.softwareEnd];})});
      list.push({id:'vulnerabilities',group:'Site',title:'Known vulnerabilities',headers:['CVE','Severity','Devices','Known exploited','Description'],rows:vulns.map(function(v){return [v.cve,v.score,v.devices,v.exploited,v.description];})});
    }
    return list.filter(function(x){return x.rows.length;});
  }
  function evidencePage(){
    var X=SE(),sections=evidenceSections(),ids=['files'].concat(sections.map(function(x){return x.id;}));
    if(!ids.includes(state.evidenceTab))state.evidenceTab=sections.length?sections[0].id:'files';
    var tabs='<div class="compare-mode-toolbar evidence-tabs" role="group" aria-label="Supplementary data sections"><button class="button'+(state.evidenceTab==='files'?' primary':'')+'" data-evidence-tab="files" aria-pressed="'+(state.evidenceTab==='files')+'">'+icon('file')+'Files <span class="tab-count">'+evidenceSets.length+'</span></button>'+
      sections.map(function(x,i){return (i===0||sections[i-1].group!==x.group?'<span class="evidence-tab-group">'+h(x.group)+'</span>':'')+'<button class="button'+(state.evidenceTab===x.id?' primary':'')+'" data-evidence-tab="'+x.id+'" aria-pressed="'+(state.evidenceTab===x.id)+'">'+h(x.title)+' <span class="tab-count">'+x.rows.length.toLocaleString()+'</span></button>';}).join('')+'</div>';
    if(state.evidenceTab!=='files'){var sec=sections.find(function(x){return x.id===state.evidenceTab;});return '<div class="evidence-page">'+tabs+evidenceSection(sec)+'</div>';}
    var files='<section class="panel evidence-files"><div class="panel-head"><h2 class="panel-title">Imported supplementary files</h2><button class="quiet-button" data-action="open-file">'+icon('upload')+'Add files</button></div><p class="live-note">Monitoring exports and command output show the network as it was when they were collected. They are matched to open configurations by device name or interface address, and are never written into a configuration.</p><div class="evidence-file-list">'+
      evidenceSets.map(function(s){var ev=s.ev,auto=ev.device?modelForDevice(ev.device):null,owner=s.assigned||auto;
        var select=ev.scope==='device'?'<label class="evidence-assign">Applies to <select class="select" data-evidence-assign="'+s.id+'"><option value="">'+(ev.device?'Automatic'+(auto?' ('+h(auto.meta.name)+')':' (no match)'):'Not assigned')+'</option>'+workspace.map(function(m,i){return '<option value="'+i+'"'+(s.assigned===m?' selected':'')+'>'+h(m.meta.name||m.meta.filename)+'</option>';}).join('')+'</select></label>':'<span class="chip">'+(ev.devices.length||X.deviceList(ev).length)+' devices</span>';
        return '<div class="evidence-file" data-evidence-file="'+s.id+'"><div class="evidence-file-main"><strong>'+h(ev.filename||'Pasted output')+'</strong><small>'+h(ev.source)+(ev.device?' · '+h(ev.device):'')+h(evidenceDate(ev))+'</small><div class="evidence-sections">'+ev.sections.map(function(x){return '<span class="chip">'+h(x.label)+' '+x.count.toLocaleString()+'</span>';}).join('')+'</div></div><div class="evidence-file-actions">'+select+(owner&&owner!==state.model?'<button class="button small" data-workspace="'+workspace.indexOf(owner)+'">Open '+h(owner.meta.name)+'</button>':'')+'<button class="icon-button" data-remove-evidence="'+s.id+'" aria-label="Remove '+h(ev.filename||'supplementary data')+'">'+icon('close')+'</button></div></div>';}).join('')+'</div></section>';
    var note=state.model&&!liveFor(state.model)?'<section class="panel evidence-panel"><p class="live-note evidence-empty">None of the imported files describe '+h(state.model.meta.name)+'. Choose it under <strong>Applies to</strong> above, or import its monitoring report or command output.</p></section>':'';
    return '<div class="evidence-page">'+tabs+files+note+'</div>';
  }
  function siteMapModel(){
    var X=SE(),devices=new Map(),links=[];
    function dev(name){var key=X.deviceKey(name);if(!key)return null;if(!devices.has(key)){var info=evidenceDeviceInfo().get(key)||{},m=modelForDevice(name);devices.set(key,{key:key,name:info.name||name,type:info.type||'',model:info.model||(m?deviceIdentityFor(m):''),ips:info.ips||[],serial:info.serial||'',software:info.software||'',generic:X.genericDevice(name),open:m?workspace.indexOf(m):-1,hasPorts:false,vendorRole:m?modelRole(m):''});}return devices.get(key);}
    // Monitoring tools also report neighbours on logical interfaces (a VLAN interface, loopback or tunnel):
    // those are routing neighbours, not cables, and would draw ports that do not exist (owner's site).
    var LOGICAL=/^(?:vlan|vlanif|irb|bvi|loopback|tunnel|null)[\s._-]*\d*(?:\s*\(.*\))?$/i;
    // Named VLAN interfaces (DEFAULT_VLAN) and interfaces the export types as virtual are logical too.
    function logical(device,port){port=String(port||'').trim();if(!port)return false;if(LOGICAL.test(port)||/^default[_ -]?vlan$/i.test(port)||/_vlan$/i.test(port))return true;var i=evidencePort(device,port);return !!(i&&/virtual|vlan|loopback|tunnel/i.test(i.type||''));}
    var halves=[];
    evidenceSets.forEach(function(s){s.ev.links.forEach(function(l){var a=dev(l.a.device),b=dev(l.b.device);if(!a||!b)return;var la=logical(l.a.device,l.a.port),lb=logical(l.b.device,l.b.port);if(la||lb){if(la!==lb&&a!==b)halves.push({a:a.key,b:b.key,aPort:la?'':l.a.port,bPort:lb?'':l.b.port,source:l.source,media:l.media||'',an:a.name,bn:b.name});return;}if(/\d/.test(l.a.port))a.hasPorts=true;if(/\d/.test(l.b.port))b.hasPorts=true;links.push({a:a.key,b:b.key,aPort:l.a.port,bPort:l.b.port,source:l.source,media:l.media||''});});});
    // A pair joined only through a VLAN interface on one end (port 45 to the far switch's VLAN 1, and that
    // switch's port g9 to this one's VLAN interface) is still cabled: one physical port named on each side
    // makes one cable; otherwise each named port is drawn with the far port not reported.
    (function(){var cabled=new Set(links.map(function(l){return [l.a,l.b].sort().join('~');})),pairs=new Map();
      halves.forEach(function(x){var k=[x.a,x.b].sort().join('~');if(cabled.has(k))return;var first=x.a<x.b,g=pairs.get(k)||pairs.set(k,{a:first?x.a:x.b,b:first?x.b:x.a,an:first?x.an:x.bn,bn:first?x.bn:x.an,ap:[],bp:[],source:x.source}).get(k),pa=first?x.aPort:x.bPort,pb=first?x.bPort:x.aPort;
        if(pa&&!g.ap.some(function(p){return X.interfaceKey(p)===X.interfaceKey(pa);}))g.ap.push(pa);if(pb&&!g.bp.some(function(p){return X.interfaceKey(p)===X.interfaceKey(pb);}))g.bp.push(pb);});
      pairs.forEach(function(g){if(g.ap.length===1&&g.bp.length===1){links.push({a:g.a,b:g.b,aPort:g.ap[0],bPort:g.bp[0],source:g.source,why:'Each device reports the other on its VLAN interface: '+g.an+' on port '+g.ap[0]+', '+g.bn+' on port '+g.bp[0]});return;}
        g.ap.forEach(function(p){links.push({a:g.a,b:g.b,aPort:p,bPort:'',source:g.source});});g.bp.forEach(function(p){links.push({a:g.a,b:g.b,aPort:'',bPort:p,source:g.source});});});
      links.forEach(function(l){[[l.a,l.aPort],[l.b,l.bPort]].forEach(function(e){if(/\d/.test(e[1]||'')){var d=devices.get(e[0]);if(d)d.hasPorts=true;}});});})();
    // A switch port reported against two ports of one firewall (its data port and its HA heartbeat or
    // management port, which share an address) is cabled to the data port.
    (function(){var HA=/^(?:ha\d*|hasync|heartbeat|mgmt\d*)$/i,groups=new Map();links.forEach(function(l,i){[[l.a,l.aPort,l.b,l.bPort],[l.b,l.bPort,l.a,l.aPort]].forEach(function(e){var k=e[0]+'|'+X.interfaceKey(e[1]||'')+'>'+e[2];if(!e[1])return;(groups.get(k)||groups.set(k,[]).get(k)).push({i:i,far:String(e[3]||'').trim()});});});
     var drop=new Set();groups.forEach(function(list){if(list.length<2)return;var data=list.filter(function(x){return !HA.test(x.far);});if(data.length&&data.length<list.length)list.forEach(function(x){if(HA.test(x.far))drop.add(x.i);});});if(drop.size)links=links.filter(function(l,i){return !drop.has(i);});})();
    // One port carries one cable. A port reported against several ports of the same device keeps the
    // far ports that are up and that no other port of this device is also reported against (a firewall
    // interface that is down, listed beside the real one on two switch ports).
    (function(){var groups=new Map(),uses=new Map();function pk(d,p){return d+'|'+X.interfaceKey(p||'');}
      links.forEach(function(l,i){if(!l.aPort||!l.bPort||l.source==='manual')return;[[l.a,l.aPort,l.b,l.bPort],[l.b,l.bPort,l.a,l.aPort]].forEach(function(e){var k=pk(e[0],e[1])+'>'+e[2];(groups.get(k)||groups.set(k,[]).get(k)).push({i:i,far:e[3],farDev:e[2]});var u=pk(e[2],e[3])+'<'+e[0],set=uses.get(u)||uses.set(u,new Set()).get(u);set.add(X.interfaceKey(e[1]));});});
      var drop=new Set();groups.forEach(function(list,k){if(list.length<2)return;var near=k.split('>')[0].split('|')[0];
        var bad=list.filter(function(x){var d=devices.get(x.farDev),ev=d&&evidencePort(d.name,x.far),down=ev&&/down/i.test(ev.oper||'')&&!/up/i.test(ev.oper||'');return down||uses.get(pk(x.farDev,x.far)+'<'+near).size>1;});
        if(bad.length&&bad.length<list.length)bad.forEach(function(x){drop.add(x.i);});});
      if(drop.size)links=links.filter(function(l,i){return !drop.has(i);});})();
    // A neighbour reported without its port (owner's site: a switch's B12 "Inside-FW" to the second firewall,
    // port unknown): the far device's interface whose alias or description the near port's description names
    // ("Inside" -> port2) when exactly one does and no other link uses it.
    links.forEach(function(l){[['a','aPort','b','bPort'],['b','bPort','a','aPort']].forEach(function(e){if(String(l[e[3]]||'').trim()||!String(l[e[1]]||'').trim())return;var near=devices.get(l[e[0]]),far=devices.get(l[e[2]]),fm=far&&modelForDevice(far.name);if(!near||!fm)return;
      var nm=modelForDevice(near.name),nk=X.interfaceKey(l[e[1]]),nr=nm&&(nm.categories.interfaces||[]).find(function(r){return X.interfaceKey(r.name)===nk;}),ev=evidencePort(near.name,l[e[1]]),desc=alnum(nr&&nr.summary&&nr.summary.comment||ev&&ev.description||'');if(desc.length<4)return;
      var taken=new Set();links.forEach(function(o){if(o.a===far.key&&o.aPort)taken.add(X.interfaceKey(o.aPort));if(o.b===far.key&&o.bPort)taken.add(X.interfaceKey(o.bPort));});
      var hits=(fm.categories.interfaces||[]).filter(function(r){var a=alnum(r.summary&&r.summary.comment||'');return a.length>=4&&window.SWSiteMap.physicalPort(r.name)&&!taken.has(X.interfaceKey(r.name))&&(desc.indexOf(a)>=0||a.indexOf(desc)>=0);}),best=Math.max.apply(null,[0].concat(hits.map(function(r){return alnum(r.summary.comment).length;})));hits=hits.filter(function(r){return alnum(r.summary.comment).length===best;});
      if(hits.length===1){l[e[3]]=hits[0].name;l.why=near.name+' '+l[e[1]]+' is described as "'+String(nr&&nr.summary.comment||ev&&ev.description).trim()+'", the alias of '+far.name+' '+hits[0].name+' (the export did not name the port)';}});});
    workspace.forEach(function(m){dev(m.meta.name);});
    // Devices and links added by hand, and links the configurations imply where no imported
    // link joins the two devices; links removed by hand are left out.
    // Provider circuits: each WAN interface of a configuration (role WAN, or a WAN, untrust,
    // outside or internet zone) is drawn as a circuit on that port, with its address and
    // gateway; Show > WAN circuits hides them.
    workspace.forEach(function(m){var own=dev(m.meta.name);if(!own)return;var gws={};(m.categories.routes||[]).forEach(function(rt){String(rt.summary&&rt.summary.configuredGateways||'').split(/;\s*/).forEach(function(x){var mm=x.match(/^\s*([^:]+):\s*([\d.]+)/);if(mm)gws[mm[1].trim().toLowerCase()]=mm[2];});});
      (m.categories.interfaces||[]).forEach(function(r){var s=r.summary||{},role=String(s.role||'').toLowerCase(),zone=String(s.zone||'').toLowerCase(),ip=String(s.ip||'').trim();if(!(role==='wan'||/\b(?:wan|untrust|outside|internet)\b/.test(zone)))return;if(!ip||/not specified/i.test(ip))return;
        var label=String(s.comment||'').trim()||r.name,gw=gws[r.name.toLowerCase()]||String(s.gateway||'').replace(/not specified/i,'').trim(),key='wan:'+own.key+':'+X.interfaceKey(r.name);
        devices.set(key,{key:key,name:label+' circuit',type:'Circuit',model:[ip+(s.mask&&!/\//.test(ip)?'':''),gw?'gateway '+gw:''].filter(Boolean).join(' · '),ips:[ip.split('/')[0]],generic:false,open:-1,hasPorts:false});var parent=String(s.parent||'').replace(/not specified/i,'').trim();links.push({a:own.key,b:key,aPort:parent||r.name,bPort:'',source:'configuration',why:m.meta.name+' '+r.name+(parent?' (on '+parent+')':'')+' is a WAN interface'});});});
    var se=siteEdits();se.devices.forEach(function(d){var x=dev(d.name);if(x){if(d.type)x.type=d.type;if(d.model)x.model=d.model;if(d.ip&&x.ips.indexOf(d.ip)<0)x.ips=[d.ip].concat(x.ips);x.manual=true;}});
    var paired=new Set(links.map(function(l){return [l.a,l.b].sort().join('~');}));
    configLinks().forEach(function(l){if(paired.has([l.a,l.b].sort().join('~')))return;if(devices.has(l.a)&&devices.has(l.b))links.push(l);});
    se.links.forEach(function(l){var a=dev(l.a),b=dev(l.b);if(a&&b)links.push({a:a.key,b:b.key,aPort:l.aPort||'',bPort:l.bPort||'',source:'manual'});});
    if(se.removed.length){var gone=new Set(se.removed);links=links.filter(function(l){return !gone.has(linkId(devices.get(l.a).name,l.aPort,devices.get(l.b).name,l.bPort));});}
    evidenceDeviceInfo().forEach(function(d){if(window.SWSiteMap.infra(window.SWSiteMap.role(d)))dev(d.name);});
    links.forEach(function(l){correctLinkPort(l,devices.get(l.a),devices.get(l.b));});
    // Keep one link per port pair across files.
    var seen=new Set();links=links.filter(function(l){var a=l.a+'|'+X.interfaceKey(l.aPort),b=l.b+'|'+X.interfaceKey(l.bPort),k=a<b?a+'~'+b:b+'~'+a;if(seen.has(k))return false;seen.add(k);return true;});
    // Monitoring tools list each member of a stack as its own device ("STACK-1 Member 2") joined by stack
    // ports: that is the stack itself, not more switches.
    (function(){var gone=new Set();devices.forEach(function(d,k){var m=/^(.+?)\s+member\s*\d+$/i.exec(d.name||'');if(m&&X.deviceKey(m[1])!==k&&devices.has(X.deviceKey(m[1]))&&d.open<0&&!d.manual)gone.add(k);});
      if(gone.size){gone.forEach(function(k){devices.delete(k);});links=links.filter(function(l){return !gone.has(l.a)&&!gone.has(l.b);});}})();
    links.forEach(function(l){l.kind=siteLinkKind(l);});
    return {devices:Array.from(devices.values()),links:links};
  }
  // Neighbor tables sometimes name the wrong local port (an export reported a firewall's
  // down "ha" port for a link that its "x3" port carries). When the far end's configured
  // or reported description names this device and one of its ports, and the reported
  // port is not up while the described one is, use the described port and keep the
  // reported one for reference.
  function alnum(v){return String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
  function devicePortNames(name){var X=SE(),key=X.deviceKey(name),out=[],m=modelForDevice(name);if(m)(m.categories.interfaces||[]).forEach(function(r){if(r.name)out.push(r.name);});evidenceSets.forEach(function(set){set.ev.interfaces.forEach(function(i){if(i.name&&X.deviceKey(i.device)===key)out.push(i.name);});});return out;}
  function portDescription(name,port){var X=SE(),m=modelForDevice(name),pk=X.interfaceKey(port),d='';if(m)(m.categories.interfaces||[]).some(function(r){if(X.interfaceKey(r.name)===pk&&r.summary&&r.summary.comment){d=String(r.summary.comment);return true;}return false;});if(!d){var e=evidencePort(name,port);d=e&&e.description||'';}return d;}
  function portUp(name,port){var e=evidencePort(name,port);return e?/^up/i.test(e.oper||''):null;}
  function correctLinkPort(l,A,B){if(!A||!B)return;[[A,'aPort',B,'bPort'],[B,'bPort',A,'aPort']].forEach(function(s){var near=s[0],far=s[2],desc=alnum(portDescription(far.name,l[s[3]])),nk=SE().deviceKey(near.name);if(!desc||!nk)return;
    // Descriptions often shorten the name (no model suffix), so accept its longest
    // leading part of at least 60%.
    var at=-1,len=nk.length;for(;len>=Math.max(6,Math.ceil(nk.length*0.6));len--){at=desc.indexOf(nk.slice(0,len));if(at>=0)break;}if(at<0)return;var rest=desc.slice(at+len),best='';
    devicePortNames(near.name).forEach(function(p){var k=alnum(p);if(k&&rest.indexOf(k)===0&&!/\d/.test(rest.charAt(k.length)||'')&&k.length>alnum(best).length)best=p;});
    if(!best||alnum(best)===alnum(l[s[1]]))return;var was=l[s[1]];if(portUp(near.name,was)===true||portUp(near.name,best)===false)return;
    l[s[1]+'Reported']=was;l[s[1]]=best;l.correction=near.name+' '+was+' reported; '+far.name+' '+l[s[3]]+' is described as "'+portDescription(far.name,l[s[3]])+'"';});}
  function deviceIdentityFor(m){try{var inv=window.SWHardware?window.SWHardware.inventory(m):null;return inv&&inv.members&&inv.members[0]&&inv.members[0].model||'';}catch(e){return '';}}
  function modelRole(m){return /^(?:sonicwall|fortinet|fortigate|paloalto|sophos|juniper-srx)$/i.test(m.meta.vendorId||'')||m.categories&&m.categories.policies&&m.categories.policies.length>5?'firewall':'switch';}
  function shortPort(p){return String(p||'').replace(/^TwentyFiveGigE/i,'Twe').replace(/^TenGigabitEthernet/i,'Te').replace(/^GigabitEthernet/i,'Gi').replace(/^FastEthernet/i,'Fa').replace(/^FortyGigabitEthernet/i,'Fo').replace(/^HundredGigE/i,'Hu').replace(/^Port-channel/i,'Po').replace(/^Ethernet/i,'Eth').replace(/\s*\(.*\)$/,'');}
  function liveMapLine(r){var x=liveInterface(r);if(!x)return '';var l=liveLink(x),text=x.neighbor?x.neighbor.device+(x.neighbor.port?' · '+shortPort(x.neighbor.port):''):l==='Up'?'Link up':l;if(!l&&!text)return '';return '<span class="map-live">'+(l?'<i class="live-dot '+(l==='Up'?'up':'down')+'" aria-label="Link '+h(l)+'"></i>':'')+'<span>'+h(text)+'</span></span>';}
  function neighborIP(n){if(n.ip)return n.ip;var d=evidenceDeviceInfo().get(SE().deviceKey(n.device));return d&&d.ips&&d.ips[0]||'';}
  function neighborButton(name,local,label){return '<button class="table-link" data-neighbor-device="'+h(name)+'" data-neighbor-local="'+h(local||'')+'" title="Show details for '+h(name)+'">'+h(label||name)+'</button>';}
  function liveNeighborPanel(key){
    key=key||'zone:live-neighbors';var live=liveFor(state.model);if(!live||!live.neighbors.length||!window.SWSiteMap)return '';var X=SE(),info=evidenceDeviceInfo(),byDev=new Map(),generic=[];
    live.neighbors.forEach(function(n){if(X.genericDevice(n.device)){generic.push(n);return;}var k=X.deviceKey(n.device);if(!byDev.has(k))byDev.set(k,{key:k,name:n.device,ports:[]});byDev.get(k).ports.push(n);});
    var order={firewall:0,router:1,switch:2,controller:3,ap:4,endpoint:5},items=Array.from(byDev.values()).map(function(d){var i=info.get(d.key)||{name:d.name},role=window.SWSiteMap.role(Object.assign({hasPorts:d.ports.some(function(p){return /\d/.test(p.port);})},i,{platform:d.ports[0].platform||''}));return Object.assign(d,{role:role,type:i.type||'',model:i.model||d.ports[0].platform||'',open:modelForDevice(d.name)});}).sort(function(a,b){return order[a.role]-order[b.role]||a.name.localeCompare(b.name);});
    function ports(list){var text=list.map(function(p){return shortPort(p.local)+' ↔ '+(shortPort(p.port)||'?');});return text.slice(0,3).join(', ')+(text.length>3?' +'+(text.length-3):'');}
    var rows=items.map(function(d){return '<article class="map-interface compact-map-row live-neighbor role-'+d.role+'"><button class="map-interface-main" data-neighbor-device="'+h(d.name)+'" data-neighbor-local="" title="'+h([d.name,d.type,d.model].concat(d.ports.map(function(p){return p.local+' ↔ '+(p.port||'?')+' ('+p.source+')';}),['Click for details']).filter(Boolean).join('\n'))+'"><span class="compact-map-name">'+icon('network')+h(d.name)+(d.open?'<small class="map-inactive-label live-config-flag">Config</small>':'')+'</span><span class="map-ip">'+h(d.model||d.type||'')+'</span><span class="map-live">'+h(ports(d.ports))+'</span></button></article>';});
    if(generic.length)rows.push('<article class="map-interface compact-map-row live-neighbor role-endpoint"><button class="map-interface-main" data-evidence-open="neighbors" title="'+h(generic.map(function(p){return p.local+' → '+p.device;}).join('\n'))+'"><span class="compact-map-name">'+icon('network')+generic.length+' unidentified device'+(generic.length>1?'s':'')+'</span><span class="map-live">'+h(ports(generic))+'</span></button></article>');
    var closed=mapClosed(key);return '<section class="map-zone-panel live-neighbors-panel'+(closed?' collapsed':'')+'" data-live-neighbors="true"><div class="map-zone-heading"><h3><button class="map-group-toggle" data-map-collapse="'+h(key)+'" aria-expanded="'+!closed+'">'+icon('chevron','map-group-chevron')+'<span class="live-heading">Connected devices (live)</span></button></h3><span>'+(items.length+generic.length)+'</span></div>'+(closed?'':'<div class="interface-map-grid">'+rows.join('')+'</div>')+'</section>';
  }
  // Everything known about one neighbor: identity from any import, every connection
  // to the open configuration, and both ends of each link.
  function showNeighbor(name,local){
    var X=SE(),key=X.deviceKey(name),info=evidenceDeviceInfo().get(key)||{name:name,ips:[],macs:[]},live=liveFor(state.model)||{neighbors:[]},open=modelForDevice(name);
    var links=live.neighbors.filter(function(n){return X.deviceKey(n.device)===key;});links.sort(function(a,b){return (X.interfaceKey(b.local)===X.interfaceKey(local))-(X.interfaceKey(a.local)===X.interfaceKey(local))||a.local.localeCompare(b.local,undefined,{numeric:true});});
    var macToIP=new Map(),ipToMAC=new Map();evidenceSets.forEach(function(s){s.ev.arp.forEach(function(a){if(a.mac&&a.ip){if(!macToIP.has(a.mac))macToIP.set(a.mac,a.ip);if(!ipToMAC.has(a.ip))ipToMAC.set(a.ip,a.mac);}});});
    function remotePort(port){var found=null;evidenceSets.forEach(function(s){s.ev.interfaces.forEach(function(i){if(!found&&X.deviceKey(i.device)===key&&X.interfaceKey(i.name)===X.interfaceKey(port))found=i;});});return found;}
    function localRecord(port){return records('interfaces').find(function(r){return X.interfaceKey(r.name)===X.interfaceKey(port);});}
    var ips=info.ips.slice();links.forEach(function(l){if(l.ip&&!ips.includes(l.ip))ips.push(l.ip);});
    var macs=(info.macs||[]).slice();links.forEach(function(l){if(l.chassis&&!macs.includes(l.chassis))macs.push(l.chassis);var rp=remotePort(l.port);if(rp&&rp.mac&&!macs.includes(rp.mac))macs.unshift(rp.mac);});ips.forEach(function(ip){var m=ipToMAC.get(ip);if(m&&!macs.includes(m))macs.push(m);});
    var platform=links.map(function(l){return l.platform;}).find(Boolean)||'',caps=links.map(function(l){return l.capabilities;}).find(Boolean)||'';
    var facts=[['Hostname',info.name||name],['Type',info.type],['Model / platform',info.model||platform],['IP addresses',ips.slice(0,8).join(', ')+(ips.length>8?' (+'+(ips.length-8)+' more)':'')],['MAC addresses',macs.slice(0,6).join(', ')+(macs.length>6?' (+'+(macs.length-6)+' more)':'')],['Capabilities',caps],['Serial number',info.serial],['Software',info.software||info.firmware],['Status',info.status],['Description',info.description],['Reported by',(info.sources||[]).join(', ')]].filter(function(r){return hasDetailValue(r[1]);});
    var rows=links.map(function(l){var rec=localRecord(l.local),lx=rec?liveInterface(rec):null,rp=remotePort(l.port),here=X.interfaceKey(l.local)===X.interfaceKey(local);
      return '<tr'+(here?' class="neighbor-current"':'')+'><td class="name-cell">'+(rec?'<button class="table-link" data-neighbor-record="'+h(rec.id)+'">'+h(l.local)+'</button>'+copyValue(l.local,'local port',true):copyValue(l.local,'local port'))+(rec&&rec.summary.comment?'<small>'+h(rec.summary.comment)+'</small>':'')+'</td><td>'+(lx&&liveLink(lx)?statusChip(liveLink(lx)):'<span class="data-muted">—</span>')+(lx&&lx.speed?'<small>'+h(lx.speed)+'</small>':'')+'</td><td>'+(l.port?copyValue(l.port,'remote port'):'<span class="data-muted">Not reported</span>')+(l.portDescription||rp&&rp.description?'<small>'+h(l.portDescription||rp.description)+'</small>':'')+'</td><td class="mono">'+(rp&&rp.mac?copyValue(rp.mac,'remote port MAC address')+(macToIP.get(rp.mac)?'<small>'+copyValue(macToIP.get(rp.mac),'IP address')+'</small>':''):'<span class="data-muted">—</span>')+'</td><td>'+h(l.source||'')+'</td></tr>';}).join('');
    openModal(modalHeader(info.name||name,[info.type,info.model||platform].filter(Boolean).join(' · ')||'Neighbor')+'<div class="modal-body neighbor-details"><dl class="device-summary-facts">'+facts.map(function(r){return '<div><dt>'+h(r[0])+'</dt><dd>'+copyValue(r[1],r[0])+'</dd></div>';}).join('')+'</dl>'+
      '<h3 class="detail-label">Connections to '+h(state.model?state.model.meta.name:'this device')+' <span class="panel-count">'+links.length+'</span></h3>'+(links.length?'<div class="evidence-wrap"><table class="data"><thead><tr><th>Local port</th><th>Link</th><th>Remote port</th><th>Remote port MAC</th><th>Discovered by</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p class="live-note">No connections to the open configuration in the imported data.</p>')+
      '<p class="live-note">From imported supplementary data: the state when it was collected.</p></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button>'+(siteMapAvailable()?'<button class="button" data-neighbor-sitemap="'+h(key)+'">Show on site map</button>':'')+(open&&open!==state.model?'<button class="button primary" data-neighbor-open="'+workspace.indexOf(open)+'">Open configuration</button>':'')+'</div>');
  }
  // Supplementary data shown as tabs in the section it belongs to, next to the
  // configured records: routes and ARP under Routing, neighbors and the MAC table under
  // Switching, collected device facts under System & management.
  function liveTabRows(id){
    var live=liveFor(state.model);if(!live)return null;var X=SE();
    if(id==='live-routes')return {title:'Routing table (live)',note:'Routes the device reported when the data was collected. Configured static routes are on the other tabs.',headers:['Destination','Protocol','Next hop','Interface','Distance / metric'],rows:live.routes.map(function(r){return [r.prefix,r.protocol||'',r.nextHop||(r.iface?'Directly connected':''),r.iface||'',[r.distance,r.metric].filter(function(v){return v!==''&&v!=null;}).join(' / ')];})};
    if(id==='live-arp')return {title:'ARP table (live)',headers:['IP address','MAC address','Interface'],rows:live.arp.map(function(a){return [a.ip,a.mac,a.iface];})};
    if(id==='live-neighbors')return {title:'Neighbors (live)',note:'LLDP, CDP and monitoring neighbors. Click a port or device for details.',headers:['Local port','Connected device','Remote port','IP address','Source'],rows:live.neighbors.map(function(n){return [{html:neighborButton(n.device,n.local,n.local)+(n.reported?' <span class="muted" title="'+h(n.correction||'')+'">(reported '+h(n.reported)+')</span>':''),text:n.local+(n.reported?' (reported '+n.reported+')':'')},{html:neighborButton(n.device,n.local),text:n.device},n.port+(n.reportedPort?' (reported '+n.reportedPort+')':''),neighborIP(n),n.source];})};
    if(id==='live-mac'){var rows=[],ipByMac=new Map();evidenceSets.forEach(function(s){s.ev.arp.forEach(function(a){if(a.mac&&a.ip&&!ipByMac.has(a.mac))ipByMac.set(a.mac,a.ip);});});live.interfaces.forEach(function(x){(x.hosts||[]).forEach(function(o){rows.push([x.name,o.mac,o.ip||ipByMac.get(o.mac)||'']);});});rows.sort(function(a,b){return a[0].localeCompare(b[0],undefined,{numeric:true});});return {title:'MAC address table (live)',note:'MAC addresses learned on each port, with IP addresses from any imported ARP table.',headers:['Interface','MAC address','IP address'],rows:rows};}
    if(id==='live-device'){var d=live.device||{},u=live.utilization,a=live.alerts,rows=[['Model',d.model],['Type',d.type],['Serial number',d.serial],['Software',d.software||d.firmware],['Status',d.status],['Addresses',(d.ips||[]).join(', ')],['CPU (average)',u?Math.round(u.cpu*100)+'%':''],['Memory (average)',u?Math.round(u.memory*100)+'%':''],['Alerts',a?['emergency','critical','warning','informational'].map(function(k){return (a[k]||0)+' '+k;}).join(', '):''],['Reported by',live.sources.map(function(s){return s.ev.source+(s.ev.created?' ('+s.ev.created+')':'');}).join(', ')]].filter(function(r){return hasDetailValue(r[1]);});return {title:'Monitoring data (live)',headers:['Setting','Reported value'],rows:rows};}
    return null;
  }
  function liveTabs(id){
    if(!state.model||!evidenceSets.length)return [];var live=liveFor(state.model);if(!live)return [];
    var map={routes:[['live-routes','Routing table (live)'],['live-arp','ARP table (live)']],switching:[['live-neighbors','Neighbors (live)'],['live-mac','MAC address table (live)']],system:[['live-device','Monitoring data (live)']]};
    return (map[id]||[]).map(function(t){var data=liveTabRows(t[0]);return {id:t[0],label:t[1],count:data?data.rows.length:0};}).filter(function(t){return t.count>0;});
  }
  function liveTabPanel(id){
    var data=liveTabRows(id)||{title:'Live data',headers:[],rows:[]},q=String(state.liveQuery||'').trim().toLowerCase(),rows=q?data.rows.filter(function(r){return r.map(function(c){return c&&c.html?c.text||'':String(c==null?'':c);}).join(' ').toLowerCase().includes(q);}):data.rows,limit=state.evidenceLimit||100,shown=rows.slice(0,limit);
    return '<section class="panel data-panel live-tab-panel" data-live-tab="'+h(id)+'"><div class="panel-head"><h2 class="panel-title">'+h(data.title)+' <span class="panel-count">'+(q?rows.length.toLocaleString()+' of ':'')+data.rows.length.toLocaleString()+'</span></h2><button class="quiet-button" data-view="evidence">Supplementary data '+icon('chevron')+'</button></div>'+(data.note?'<p class="live-note evidence-note">'+h(data.note)+'</p>':'')+
      '<div class="toolbar"><label class="table-search">'+icon('search')+'<input id="live-tab-query" type="search" value="'+h(state.liveQuery||'')+'" placeholder="Filter this table..." aria-label="Filter '+h(data.title)+'" autocomplete="off"></label><span class="spacer"></span><span class="count-label">'+rows.length.toLocaleString()+' rows · from imported supplementary data</span><button class="button small" data-copy-value="'+h(tableTSV(data.headers,rows))+'" title="Copy the rows shown as tab-separated text">'+icon('copy')+'Copy table</button></div>'+
      '<div class="data-wrap"><table class="data"><thead><tr>'+data.headers.map(function(x){return '<th scope="col">'+h(x)+'</th>';}).join('')+'</tr></thead><tbody>'+evidenceRowsHTML(shown,data.headers)+'</tbody></table>'+(rows.length?'':'<div class="table-empty">'+icon('search')+'<div>No matching rows</div></div>')+'</div>'+
      (rows.length>shown.length?'<div class="evidence-more"><span>Showing '+shown.length.toLocaleString()+' of '+rows.length.toLocaleString()+'</span><button class="button small" data-evidence-more="100">Show 100 more</button><button class="button small" data-evidence-more="all">Show all</button></div>':'')+'</section>';
  }
  // Search over supplementary data: devices, live interfaces, neighbors, ARP, MAC table,
  // routes and networks, matched by name, IP or MAC (any MAC notation) and grouped by type.
  function supplementarySearch(query){
    var q=String(query||'').trim().toLowerCase();if(!q||!evidenceSets.length||!SE())return [];
    var X=SE(),hex=q.replace(/[^0-9a-f]/g,''),macLike=/^[0-9a-f]{2,4}([:.\-][0-9a-f]{1,4})+$|^[0-9a-f]{12}$/.test(q)&&hex.length>=4,terms=q.split(/\s+/).filter(Boolean);
    function hit(values,macs){var text=values.filter(Boolean).join(' ').toLowerCase();if(terms.every(function(t){return text.includes(t);}))return true;return macLike&&(macs||[]).some(function(m){return String(m||'').replace(/[^0-9a-f]/gi,'').toLowerCase().includes(hex);});}
    var groups={devices:[],interfaces:[],neighbors:[],arp:[],mac:[],routes:[],networks:[]},ipByMac=new Map();
    evidenceSets.forEach(function(set){set.ev.arp.forEach(function(a){if(a.mac&&a.ip&&!ipByMac.has(a.mac))ipByMac.set(a.mac,a.ip);});});
    evidenceDeviceInfo().forEach(function(d){if(hit([d.name,d.type,d.model,d.serial,d.software].concat(d.ips||[]).concat(d.macs||[]),d.macs))groups.devices.push(d);});
    evidenceSets.forEach(function(set){var ev=set.ev;
      ev.interfaces.forEach(function(i){var n=i.neighbor||{};if(hit([i.device,i.name,i.description,i.mac,i.ip,n.device,n.port],[i.mac]))groups.interfaces.push(i);});
      ev.links.forEach(function(l){if(hit([l.a.device,l.a.port,l.b.device,l.b.port,l.ip,l.platform],[l.chassis]))groups.neighbors.push(l);});
      ev.arp.forEach(function(a){if(hit([a.device,a.ip,a.mac,a.iface],[a.mac]))groups.arp.push(a);});
      ev.mac.forEach(function(m){if(hit([m.device,m.mac,m.iface,m.vlan,ipByMac.get(m.mac)],[m.mac]))groups.mac.push(m);});
      ev.routes.forEach(function(r){if(hit([r.device,r.prefix,r.nextHop,r.iface,r.protocol]))groups.routes.push(r);});
      ev.networks.forEach(function(n){if(hit([n.network,n.name,n.type]))groups.networks.push(n);});});
    var seenMac=new Set();groups.mac=groups.mac.filter(function(m){var k=X.deviceKey(m.device)+'|'+m.mac+'|'+X.interfaceKey(m.iface);if(seenMac.has(k))return false;seenMac.add(k);return true;});
    var seenArp=new Set();groups.arp=groups.arp.filter(function(a){var k=X.deviceKey(a.device)+'|'+a.ip+'|'+a.mac;if(seenArp.has(k))return false;seenArp.add(k);return true;});
    function deviceActions(name){var m=modelForDevice(name),key=X.deviceKey(name);return '<button class="button small" data-neighbor-device="'+h(name)+'" data-neighbor-local="">Details</button>'+(siteMapAvailable()?'<button class="button small" data-neighbor-sitemap="'+h(key)+'">Show on site map</button>':'')+(m?'<button class="button small" data-workspace="'+workspace.indexOf(m)+'">Open configuration</button>':'');}
    function interfaceAction(device,name){var m=modelForDevice(device);if(!m)return '';var rec=(m.categories.interfaces||[]).find(function(r){return X.interfaceKey(r.name)===X.interfaceKey(name);});return rec?'<button class="button small" data-sup-interface="'+workspace.indexOf(m)+'" data-sup-record="'+h(rec.id)+'">Open interface</button>':'';}
    function item(title,copy,meta,actions){return '<article class="gs-sup-item"><div class="gs-sup-main"><strong>'+h(title)+'</strong>'+(copy||[]).filter(Boolean).map(function(v){return copyValue(v,'value',false);}).join('')+'</div>'+(meta?'<div class="gs-sup-meta">'+h(meta)+'</div>':'')+(actions?'<div class="gs-actions">'+actions+'</div>':'')+'</article>';}
    var defs=[
      ['devices','Devices',function(d){return item(d.name,[(d.ips||[])[0],(d.macs||[])[0]],[d.type,d.model,(d.ips||[]).slice(1,4).join(', '),d.serial?'Serial '+d.serial:''].filter(Boolean).join(' · '),deviceActions(d.name));}],
      ['interfaces','Interfaces (live)',function(i){var n=i.neighbor;return item(i.device+' · '+i.name,[i.mac,i.ip],[i.description,i.oper?'Link '+(/down/i.test(i.admin||'')?'admin down':i.oper.toLowerCase()):'',i.speed,n&&n.device?'Connected to '+n.device+(n.port?' '+n.port:''):''].filter(Boolean).join(' · '),interfaceAction(i.device,i.name));}],
      ['neighbors','Neighbors and links',function(l){return item(l.a.device+' '+(l.a.port||'')+' ↔ '+l.b.device+' '+(l.b.port||''),[l.ip],[l.platform,l.source].filter(Boolean).join(' · '),deviceActions(l.b.device));}],
      ['arp','ARP entries',function(a){return item(a.ip+' → '+a.mac,[a.ip,a.mac],[a.device,a.iface].filter(Boolean).join(' · '),'');}],
      ['mac','MAC address table',function(m){var ip=ipByMac.get(m.mac);return item(m.mac+' on '+m.device+' '+m.iface,[m.mac,ip],['VLAN '+(m.vlan||'—'),ip?'IP '+ip+' (ARP)':''].filter(Boolean).join(' · '),interfaceAction(m.device,m.iface));}],
      ['routes','Routes (live)',function(r){return item(r.prefix+(r.nextHop?' via '+r.nextHop:''),[r.prefix,r.nextHop],[r.device,r.protocol,r.iface].filter(Boolean).join(' · '),'');}],
      ['networks','Networks',function(n){return item(n.network+(n.name?' ('+n.name+')':''),[n.network],[n.type,n.devices?n.devices+' devices':''].filter(Boolean).join(' · '),'');}]];
    return defs.map(function(d){return {id:d[0],label:d[1],items:groups[d[0]],render:d[2]};}).filter(function(g){return g.items.length;});
  }
  function supplementarySearchHTML(query,limit){
    var groups=supplementarySearch(query);if(!groups.length)return '';var total=groups.reduce(function(n,g){return n+g.items.length;},0);limit=limit||25;
    return '<section class="gs-sup" aria-label="Supplementary data matches"><h3 class="gs-sup-title">'+icon('layers')+'Supplementary data <span>'+total.toLocaleString()+' matches</span></h3>'+groups.map(function(g){return '<div class="gs-sup-group" data-sup-group="'+g.id+'"><h4>'+h(g.label)+' <span>'+g.items.length.toLocaleString()+'</span></h4>'+g.items.slice(0,limit).map(g.render).join('')+(g.items.length>limit?'<p class="live-note">'+(g.items.length-limit).toLocaleString()+' more. Refine the search to narrow them down.</p>':'')+'</div>';}).join('')+'</section>';
  }
  // The search page: type tabs above the results, supplementary matches grouped by type.
  function searchPageHTML(s){
    var html=window.SWSearchUI.render(s),q=s.query||'',sup=evidenceSets.length?supplementarySearch(q):[],supCount=sup.reduce(function(n,g){return n+g.items.length;},0);
    var labels={object:'Parsed objects',field:'Original fields',section:'Configuration sections',finding:'Findings',source:'Configuration text'},counts={};(s.allResults||[]).forEach(function(r){counts[r.sourceKind]=(counts[r.sourceKind]||0)+1;});
    var active=s.supOnly?'supplementary':s.source||'all';
    var tabs='<div class="compare-mode-toolbar gs-type-tabs" role="group" aria-label="Result types"><button class="button'+(active==='all'?' primary':'')+'" data-gs-type="all" aria-pressed="'+(active==='all')+'">All <span class="tab-count">'+((s.allResults||[]).length+supCount).toLocaleString()+'</span></button>'+Object.keys(labels).filter(function(k){return counts[k];}).map(function(k){return '<button class="button'+(active===k?' primary':'')+'" data-gs-type="'+k+'" aria-pressed="'+(active===k)+'">'+labels[k]+' <span class="tab-count">'+counts[k].toLocaleString()+'</span></button>';}).join('')+(supCount?'<button class="button'+(active==='supplementary'?' primary':'')+'" data-gs-type="supplementary" aria-pressed="'+(active==='supplementary')+'">Supplementary data <span class="tab-count">'+supCount.toLocaleString()+'</span></button>':'')+'</div>';
    var block=active==='all'||active==='supplementary'?supplementarySearchHTML(q,active==='supplementary'?200:10):'';
    var i=html.indexOf('<div class="gs-results"');if(i<0)return html;var j=html.indexOf('>',i)+1;
    if(active==='supplementary')html=html.replace('<section class="global-search-page"','<section class="global-search-page gs-sup-only"');
    return html.slice(0,i)+tabs+html.slice(i,j)+block+html.slice(j);
  }
  function supplementaryOnlySearch(){
    var q=state.globalQuery||el.global.value||'',block=supplementarySearchHTML(q,200);
    return '<section class="panel"><div class="panel-head"><h2 class="panel-title">Search supplementary data</h2></div><div class="side-panel-body gs-sup-standalone">'+(block||'<p class="live-note">No supplementary data matches "'+h(q)+'". Search covers device names, IP and MAC addresses, ports, routes and networks. Open a configuration to search it too.</p>')+'</div></section>';
  }
  // The site's name: from the monitoring export's title, else 'Site'. It names downloads and keys the site's hand edits.
  function siteTitle(){var site=evidenceSets.find(function(x){return x.ev.title;});return site?site.ev.title.replace(/\s+-\s+.*$/,''):'Site';}
  function onDoc(type,fn,capture){if(typeof document.addEventListener==='function')document.addEventListener(type,fn,capture);}
  // Links and devices added or removed by hand (Site map > Edit links), kept on this computer for each site.
  function siteDevicesForEdit(){var model=siteMapModel();return model.devices.slice().sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true});});}
  function portsOfDevice(name){var list=devicePortNames(name).filter(function(p){return window.SWSiteMap.physicalPort(p);});return list.filter(function(x,i,a){return a.indexOf(x)===i;});}
  function showAddLink(){var devs=siteDevicesForEdit(),opts=devs.map(function(d){return '<option value="'+h(d.name)+'">'+h(d.name)+'</option>';}).join('');
    function side(i,label){return '<div class="diagram-meta-grid"><label class="diagram-field stacked"><span class="pop-label">'+label+' device</span><select class="select" data-add-link-dev="'+i+'">'+opts+'</select></label><label class="diagram-field stacked"><span class="pop-label">'+label+' port</span><input class="select" data-add-link-port="'+i+'" list="add-link-ports-'+i+'" placeholder="Type or choose a port"><datalist id="add-link-ports-'+i+'"></datalist></label></div>';}
    openModal(modalHeader('Add a link','A cable the imported data and configurations do not show')+'<div class="modal-body">'+side(0,'First')+side(1,'Second')+'<p class="live-note">The link is shown on the Site map and kept on this computer. Remove it under <b>Edit links &gt; Links</b>.</p></div><div class="modal-foot"><button class="button" data-action="close-modal">Cancel</button><button class="button primary" data-add-link-save>Add link</button></div>');
    [0,1].forEach(function(i){var sel=el.modal.querySelector('[data-add-link-dev="'+i+'"]');if(i&&sel.options.length>1)sel.selectedIndex=1;fillPorts(i);});}
  function fillPorts(i){var sel=el.modal.querySelector('[data-add-link-dev="'+i+'"]'),dl=el.modal.querySelector('#add-link-ports-'+i);if(!sel||!dl)return;dl.innerHTML=portsOfDevice(sel.value).map(function(p){return '<option value="'+h(p)+'"></option>';}).join('');}
  function showAddDevice(){openModal(modalHeader('Add a device','A device with no configuration or imported data, such as a provider router or an unmanaged switch')+'<div class="modal-body"><div class="diagram-meta-grid">'+
      '<label class="diagram-field stacked"><span class="pop-label">Name</span><input class="select" data-add-dev="name" placeholder="ISP-ROUTER"></label><label class="diagram-field stacked"><span class="pop-label">Type</span><select class="select" data-add-dev="type">'+[['Switch','Switch'],['Firewall','Firewall'],['Router','Router'],['Access Point','Access point'],['Wireless Controller','Wireless controller'],['Server','Other device']].map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('')+'</select></label>'+
      '<label class="diagram-field stacked"><span class="pop-label">Model or part number</span><input class="select" data-add-dev="model" placeholder="Optional: JL675A, FG-120G"></label><label class="diagram-field stacked"><span class="pop-label">Address</span><input class="select" data-add-dev="ip" placeholder="Optional"></label></div><p class="live-note">Then use <b>Add link</b> to connect it.</p></div><div class="modal-foot"><button class="button" data-action="close-modal">Cancel</button><button class="button primary" data-add-dev-save>Add device</button></div>');}
  function showSiteLinks(){var model=siteMapModel(),byKey=new Map(model.devices.map(function(d){return [d.key,d];})),se=siteEdits(),SRC={manual:'Added by hand',configuration:'From the configurations'};
    var rows=model.links.map(function(l){var a=byKey.get(l.a),b=byKey.get(l.b),id=linkId(a.name,l.aPort,b.name,l.bPort);return '<div class="site-link-row"><span class="stencil-device"><b>'+h(a.name)+' '+h(shortPort(l.aPort)||'(port unknown)')+' — '+h(b.name)+' '+h(shortPort(l.bPort)||'(port unknown)')+'</b><span class="muted">'+h(SRC[l.source]||'From imported data')+(l.why?' · '+h(l.why):'')+'</span></span><button class="quiet-button" data-site-link-remove="'+h(id)+'" data-manual="'+(l.source==='manual'?'1':'0')+'" data-a="'+h(a.name)+'" data-ap="'+h(l.aPort)+'" data-b="'+h(b.name)+'" data-bp="'+h(l.bPort)+'">'+icon('trash')+'Remove</button></div>';}).join('')||'<p class="empty-mini">No links yet. Use Add link.</p>';
    var removed=se.removed.length?'<h3 class="detail-label">Removed <span class="panel-count">'+se.removed.length+'</span></h3><button class="button small" data-site-links-restore>Bring back removed links</button>':'';
    var mdev=se.devices.length?'<h3 class="detail-label">Devices added by hand</h3>'+se.devices.map(function(d,i){return '<div class="site-link-row"><span><b>'+h(d.name)+'</b> <span class="muted">'+h([d.type,d.model,d.ip].filter(Boolean).join(' · '))+'</span></span><button class="quiet-button" data-site-dev-remove="'+i+'">'+icon('trash')+'Remove</button></div>';}).join(''):'';
    openModal(modalHeader('Site links','Where each link comes from; remove the ones that are wrong')+'<div class="modal-body stencil-dialog">'+rows+removed+mdev+'</div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>');}
  onDoc('change',function(event){var t=event.target;if(t.hasAttribute&&t.hasAttribute('data-add-link-dev'))fillPorts(Number(t.getAttribute('data-add-link-dev')));});
  onDoc('click',function(event){var t=event.target.closest&&event.target.closest('[data-site-add],[data-site-links],[data-add-link-save],[data-add-dev-save],[data-site-link-remove],[data-site-links-restore],[data-site-dev-remove]');if(!t)return;
    if(t.hasAttribute('data-site-add')){if(t.getAttribute('data-site-add')==='link')showAddLink();else showAddDevice();return;}
    if(t.hasAttribute('data-site-links')){showSiteLinks();return;}
    if(t.hasAttribute('data-add-link-save')){var q=function(sel){var x=el.modal.querySelector(sel);return x?x.value.trim():'';},a=q('[data-add-link-dev="0"]'),b=q('[data-add-link-dev="1"]');if(!a||!b||a===b){toast('Choose two different devices.');return;}var l={a:a,aPort:q('[data-add-link-port="0"]'),b:b,bPort:q('[data-add-link-port="1"]')};el.modal.close();saveSiteEdits(function(e){e.links=e.links.concat([l]);});toast('Added a link between '+a+' and '+b+'.');return;}
    if(t.hasAttribute('data-add-dev-save')){var v=function(k){var x=el.modal.querySelector('[data-add-dev="'+k+'"]');return x?x.value.trim():'';},d={name:v('name'),type:v('type'),model:v('model'),ip:v('ip')};if(!d.name){toast('Give the device a name.');return;}el.modal.close();saveSiteEdits(function(e){e.devices=e.devices.filter(function(x){return x.name!==d.name;}).concat([d]);});toast('Added '+d.name+'. Connect it with Add link.');return;}
    if(t.hasAttribute('data-site-link-remove')){var id=t.getAttribute('data-site-link-remove'),manual=t.getAttribute('data-manual')==='1',A=t.getAttribute('data-a'),AP=t.getAttribute('data-ap'),B=t.getAttribute('data-b'),BP=t.getAttribute('data-bp');saveSiteEdits(function(e){if(manual)e.links=e.links.filter(function(l){return linkId(l.a,l.aPort,l.b,l.bPort)!==id;});else if(e.removed.indexOf(id)<0)e.removed=e.removed.concat([id]);});showSiteLinks();return;}
    if(t.hasAttribute('data-site-links-restore')){saveSiteEdits(function(e){e.removed=[];});showSiteLinks();return;}
    if(t.hasAttribute('data-site-dev-remove')){var i=Number(t.getAttribute('data-site-dev-remove'));saveSiteEdits(function(e){var gone=e.devices[i];e.devices=e.devices.filter(function(_,j){return j!==i;});if(gone)e.links=e.links.filter(function(l){return l.a!==gone.name&&l.b!==gone.name;});});showSiteLinks();}});
  // The LAG a link's cable belongs to, from either end's open configuration (the aggregate its port is a member
  // of); cables outside a LAG return '' and are drawn as their own links.
  function siteLinkGroup(data){var X=SE(),byKey=new Map(data.devices.map(function(d){return [d.key,d];})),cache=new Map();
    function agg(key,port){var d=byKey.get(key);if(!d||d.open<0||!port)return '';var m=workspace[d.open],map=cache.get(key);if(!map){map=new Map();(m.categories.interfaces||[]).forEach(function(r){var a=String(r.summary&&r.summary.aggregate||'').trim();if(a&&!/not specified|^none$/i.test(a))map.set(X.interfaceKey(r.name),a);});cache.set(key,map);}var a=map.get(X.interfaceKey(port));return a?key+':'+a.toLowerCase():'';}
    return function(l){return agg(l.a,l.aPort)||agg(l.b,l.bPort);};}
  // A right-angled line with rounded corners through the given points.
  function roundPath(pts){if(pts.length<2)return '';var d='M'+pts[0][0]+' '+pts[0][1];for(var i=1;i<pts.length-1;i++){var p=pts[i],a=pts[i-1],b=pts[i+1],r=Math.min(7,(Math.abs(p[0]-a[0])+Math.abs(p[1]-a[1]))/2,(Math.abs(b[0]-p[0])+Math.abs(b[1]-p[1]))/2),ax=p[0]+Math.sign(a[0]-p[0])*r,ay=p[1]+Math.sign(a[1]-p[1])*r,bx=p[0]+Math.sign(b[0]-p[0])*r,by=p[1]+Math.sign(b[1]-p[1])*r;d+=' L'+ax+' '+ay+' Q'+p[0]+' '+p[1]+' '+bx+' '+by;}var z=pts[pts.length-1];return d+' L'+z[0]+' '+z[1];}
  // Site map pieces in the style of network monitoring maps (owner request: like Auvik's map): an icon for
  // each kind of device, link kinds by how the link was found (each its own line style, in the legend, and
  // shown or hidden by the map view), a card with each cable's ports and VLANs when pointing at a link,
  // and clusters of the devices attached to each switch (count badges by kind).
  var SITE_LINK_KINDS=[['wired','Cabled (discovered)','Reported by LLDP / CDP or a monitoring export'],['wireless','Wireless (discovered)','The export names a Wi-Fi port or radio on one end'],['inferred','Inferred from configurations','Port descriptions, aggregates and default gateways in the open configurations'],['circuit','WAN circuits','WAN interfaces in the open configurations'],['manual','Added by hand','Links you added on the Site links list']];
  var SITE_VIEWS={hybrid:['Hybrid view','Every link',[]],physical:['Physical view','Only links the imported data reports (and links added by hand)',['inferred','circuit']],configured:['Configuration view','Only links the open configurations imply (and links added by hand)',['wired','wireless']]};
  function siteLinkKind(l){if(/^wan:/.test(l.a||'')||/^wan:/.test(l.b||''))return 'circuit';if(l.source==='manual')return 'manual';if(l.source==='configuration')return 'inferred';if(l.media==='wireless')return 'wireless';return 'wired';}
  function siteHiddenKinds(){var v=SITE_VIEWS[state.siteMapView]||SITE_VIEWS.hybrid,out=new Set(v[2]);Object.keys(state.siteMapHideKinds||{}).forEach(function(k){if(state.siteMapHideKinds[k])out.add(k);});return out;}
  // Device kinds: the map role, with endpoints split by what their type, name or model says.
  function siteDeviceKind(d){var role=d.role||window.SWSiteMap.role(d);if(role!=='endpoint')return role;var t=(String(d.type||'')+' '+String(d.name||'')+' '+String(d.model||'')).toLowerCase();
    if(/printer|\bmfp\b|laserjet|officejet|xerox|ricoh|kyocera|lexmark|zebra|plotter/.test(t))return 'printer';
    if(/camera|\bnvr\b|\bdvr\b|hikvision|dahua|verkada|\bcam\d*\b|ipcam|surveillance/.test(t))return 'camera';
    if(/phone|voip|\bsip\b|polycom|yealink|grandstream|\bata\b|intercom/.test(t))return 'phone';
    if(/\bups\b|smart-ups|\bpdu\b|power/.test(t))return 'power';
    if(/\bnas\b|storage|synology|qnap|netapp/.test(t))return 'storage';
    if(/server|esxi|vmware|hyper-v|idrac|\bilo\b|ipmi|proliant|poweredge|virtual machine|hypervisor/.test(t))return 'server';
    if(/workstation|desktop|laptop|computer|\bpc\b|windows|macbook|imac|thinkpad|optiplex|elitebook/.test(t))return 'computer';
    if(/\btv\b|display|projector|crestron|extron|signage/.test(t))return 'display';
    return 'device';}
  var SITE_KIND_LABEL={firewall:['Firewall','Firewalls'],router:['Router','Routers'],switch:['Switch','Switches'],controller:['Controller','Controllers'],ap:['Access point','Access points'],circuit:['Circuit','Circuits'],printer:['Printer','Printers'],camera:['Camera','Cameras'],phone:['Phone','Phones'],power:['Power device','Power devices'],storage:['Storage device','Storage devices'],server:['Server','Servers'],computer:['Computer','Computers'],display:['Display','Displays'],device:['Device','Devices'],endpoint:['Device','Devices']};
  var SITE_ICON_PATHS={firewall:'M2.5 3.5h11v9h-11z M2.5 6.5h11 M2.5 9.5h11 M6 3.5v3 M10 3.5v3 M8 6.5v3 M5 9.5v3 M11 9.5v3',router:'M8 2.5a5.5 5.5 0 1 0 .01 0z M5 8h6 M8 5v6 M9.6 6.4 11 8 9.6 9.6 M6.4 6.4 5 8l1.4 1.6',switch:'M2 5.5h12v5H2z M4 8h1 M6.3 8h1 M8.6 8h1 M10.9 8h1',controller:'M3 3h10v10H3z M5.5 5.5h5v5h-5z M8 1.5V3 M8 13v1.5 M1.5 8H3 M13 8h1.5',ap:'M2.5 6.5a8 8 0 0 1 11 0 M4.6 8.9a5 5 0 0 1 6.8 0 M6.7 11.2a2 2 0 0 1 2.6 0 M8 13.4v.1',circuit:'M4.8 12.5h6.9a2.8 2.8 0 0 0 .3-5.6 4 4 0 0 0-7.7-.6 2.6 2.6 0 0 0 .5 6.2z',printer:'M4.5 6V2.5h7V6 M2.5 6h11v5h-11z M4.5 9h7v4.5h-7z',camera:'M2 5h8.5v6H2z M10.5 7l3.5-2v6l-3.5-2',phone:'M5 2.5h6v11H5z M7 11.5h2 M6.5 4.5h3',power:'M2.5 5h10v6h-10z M12.5 7h1.5v2h-1.5 M7.8 6 6.3 8.2h2.4L7.2 10.4',storage:'M3 4c0-1.1 2.2-1.8 5-1.8s5 .7 5 1.8v8c0 1.1-2.2 1.8-5 1.8S3 13.1 3 12z M3 4c0 1.1 2.2 1.8 5 1.8s5-.7 5-1.8 M3 8c0 1.1 2.2 1.8 5 1.8s5-.7 5-1.8',server:'M3 2.5h10v4.5H3z M3 9h10v4.5H3z M5 4.75h.1 M5 11.25h.1 M8 4.75h3 M8 11.25h3',computer:'M2 3h12v8H2z M6 14h4 M8 11v3',display:'M1.5 3h13v8.5h-13z M5 14h6 M8 11.5V14',device:'M4.5 2h7v12h-7z M7 12h2',endpoint:'M4.5 2h7v12h-7z M7 12h2'};
  // Text cut to fit a width in pixels (an estimate per character class, close enough for node labels).
  var siteFitCtx=null;
  function siteFit(text,px,size,bold){text=String(text||'');var ctx=null;try{if(!siteFitCtx){siteFitCtx=document.createElement('canvas').getContext('2d');siteFitCtx.family=getComputedStyle(document.body).fontFamily||'sans-serif';}ctx=siteFitCtx;ctx.font=(bold?'650 ':'400 ')+size+'px '+ctx.family;}catch(e){ctx=null;}
    function width(t){if(ctx)return ctx.measureText(t).width;var total=0;for(var i=0;i<t.length;i++){var c=t.charAt(i);total+=(/[.,:;|il1!' ]/.test(c)?0.3:/[MW@%]/.test(c)?0.85:/[A-Z0-9#]/.test(c)?0.64:0.53)*size;}return total;}
    if(width(text)<=px)return text;var lo=0,hi=text.length;while(lo<hi){var mid=(lo+hi+1)>>1;if(width(text.slice(0,mid)+'…')<=px)lo=mid;else hi=mid-1;}return text.slice(0,Math.max(1,lo)).replace(/[\s·]+$/,'')+'…';}
  // A 16 x 16 icon drawn at x, y with the given size (SVG paths, so it prints and exports as lines).
  function siteIcon(kind,x,y,size){var s=(size||16)/16;return '<path class="icon-lines" transform="translate('+x+' '+y+') scale('+(+s.toFixed(3))+')" d="'+(SITE_ICON_PATHS[kind]||SITE_ICON_PATHS.device)+'"/>';}
  // A port's VLANs: from the open configuration (native or untagged, tagged; a LAG member inherits its
  // aggregate's), otherwise from the imported interface.
  function sitePortVlans(device,port){if(!port)return '';var X=SE(),m=modelForDevice(device),pk=X.interfaceKey(port);function list(v){return String(v||'').split(/[,\s]+/).filter(function(x){return /^\d+(?:-\d+)?$/.test(x);});}
    if(m){var rows=m.categories.interfaces||[],r=rows.find(function(x){return X.interfaceKey(x.name)===pk;});if(r){var s=r.summary||{},agg=String(s.aggregate||'').trim(),lag=agg&&!/not specified|^none$/i.test(agg)?rows.find(function(x){return X.interfaceKey(x.name)===X.interfaceKey(agg);}):null,ls=lag&&lag.summary||{};
      var native=list(s.nativeVLAN)[0]||list(s.untaggedVLANs)[0]||list(ls.nativeVLAN)[0]||list(ls.untaggedVLANs)[0]||'',tagged=list(s.taggedVLANs);if(!tagged.length)tagged=list(ls.taggedVLANs);tagged=tagged.filter(function(v){return v!==native;});
      var out=[native?(tagged.length?'native VLAN ':'VLAN ')+native:'',tagged.length?'tagged '+(tagged.length>8?tagged.slice(0,8).join(', ')+' +'+(tagged.length-8):tagged.join(', ')):''].filter(Boolean).join(' · ');if(out)return out;}}
    var i=evidencePort(device,port);if(i&&(i.vlans||[]).length){var ids=i.vlans.map(function(v){return v.id;});return 'VLAN'+(ids.length>1?'s ':' ')+(ids.length>8?ids.slice(0,8).join(', ')+' +'+(ids.length-8):ids.join(', '));}
    return '';}
  function sitePortFacts(device,port){var i=port?evidencePort(device,port):null,link=i?liveLink(i):'';return [sitePortVlans(device,port),link?'link '+link.toLowerCase():'',i&&i.speed||''].filter(Boolean).join(' · ');}
  // The card shown while pointing at a link: every cable between the two devices, Auvik style.
  var siteMapLast=null;
  function siteHoverCard(key){var map=siteMapLast;if(!map||key.indexOf('edge:')!==0)return '';var pair=key.slice(5).split('~'),a=map.all.find(function(x){return x.key===pair[0];}),b=map.all.find(function(x){return x.key===pair[1];});if(!a||!b)return '';
    var hidden=siteHiddenKinds(),links=a.links.filter(function(l){return ((l.a===a.key&&l.b===b.key)||(l.a===b.key&&l.b===a.key))&&!hidden.has(l.kind);}).map(function(l){var fromA=l.a===a.key;return {aPort:fromA?l.aPort:l.bPort,bPort:fromA?l.bPort:l.aPort,kind:l.kind||'wired'};}),label={};SITE_LINK_KINDS.forEach(function(k){label[k[0]]=k[1].replace(/ \(.*\)$/,'').toLowerCase();});
    function end(n,p){return '<span class="site-hover-end"><b>'+h(p?shortPort(p):'?')+'</b> on '+h(n.name)+'</span>';}
    return '<div class="site-hover-head">'+links.length+' connection'+(links.length===1?'':'s')+'</div>'+links.map(function(l){var fa=sitePortFacts(a.name,l.aPort),fb=sitePortFacts(b.name,l.bPort);
      return '<div class="site-hover-row">'+end(a,l.aPort)+'<span class="site-hover-kind kind-'+l.kind+'"><i></i>'+h(label[l.kind]||'link')+'</span>'+end(b,l.bPort)+'</div>'+(fa||fb?'<div class="site-hover-meta">'+(fa?'<span>'+h(shortPort(l.aPort)||'?')+': '+h(fa)+'</span>':'')+(fb?'<span>'+h(shortPort(l.bPort)||'?')+': '+h(fb)+'</span>':'')+'</div>':'');}).join('');}
  // Attached devices by kind, for the cluster badges on a device.
  function siteClusters(n){var by=new Map();n.attached.forEach(function(x){var k=siteDeviceKind(x);by.set(k,(by.get(k)||0)+1);});var order=['ap','phone','camera','printer','computer','server','storage','power','display','controller','switch','router','firewall','circuit','device','endpoint'];return Array.from(by,function(e){return {kind:e[0],count:e[1]};}).sort(function(x,y){return order.indexOf(x.kind)-order.indexOf(y.kind);});}
  // The map as a stand-alone SVG: every drawn style written onto its element, so it looks the same
  // outside the app (and as a PNG).
  function siteMapSVGText(){var svg=el.content.querySelector('svg.site-map');if(!svg)return '';var copy=svg.cloneNode(true),src=svg.querySelectorAll('*'),dst=copy.querySelectorAll('*'),PROPS=['fill','fill-opacity','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','opacity','font-size','font-weight','font-family','text-anchor','font-variant-numeric','letter-spacing','text-transform'];
    var drop=[];for(var i=0;i<src.length;i++){if(src[i].classList.contains('edge-hit')||src[i].tagName==='title'){drop.push(dst[i]);continue;}var cs=getComputedStyle(src[i]),style=PROPS.map(function(p){var v=cs.getPropertyValue(p);return v?p+':'+v:'';}).filter(Boolean).join(';');dst[i].setAttribute('style',style);['class','tabindex','role','aria-label'].forEach(function(a){dst[i].removeAttribute(a);});}
    drop.forEach(function(x){if(x.parentNode)x.parentNode.removeChild(x);});
    var w=Number(svg.dataset.w),hh=Number(svg.dataset.h),bg=getComputedStyle(svg.parentNode).backgroundColor||'#fff';copy.setAttribute('xmlns','http://www.w3.org/2000/svg');copy.setAttribute('width',w);copy.setAttribute('height',hh);copy.removeAttribute('class');copy.removeAttribute('role');
    copy.insertBefore(document.createElementNS('http://www.w3.org/2000/svg','rect'),copy.firstChild).setAttribute('style','fill:'+bg);copy.firstChild.setAttribute('width',w);copy.firstChild.setAttribute('height',hh);
    return '<?xml version="1.0" encoding="UTF-8"?>\n'+new XMLSerializer().serializeToString(copy);}
  function siteMapFileBase(){var name=siteTitle();return String(name).replace(/\.[a-z0-9]+$/i,'').replace(/[^\w.-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'site-map';}
  async function exportSiteMap(kind){var text=siteMapSVGText();if(!text){toast('Nothing to export yet.');return;}var base=siteMapFileBase()+'-site-map';
    if(kind==='svg'){download(text,base+'.svg','image/svg+xml');return;}
    var svg=el.content.querySelector('svg.site-map'),w=Number(svg.dataset.w),hh=Number(svg.dataset.h),scale=Math.max(1,Math.min(2,6000/Math.max(w,hh))),img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(text);try{await img.decode();}catch(e){toast('The map could not be drawn as a picture.');return;}
    var c=document.createElement('canvas');c.width=Math.round(w*scale);c.height=Math.round(hh*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(function(blob){if(!blob){toast('The map could not be drawn as a picture.');return;}download(blob,base+'.png','image/png');},'image/png');}
  function siteMapPage(){
    if(!window.SWSiteMap)return '';var data=siteMapModel(),hiddenKinds=siteHiddenKinds(),hideRoles=state.siteMapHideRoles||{},allCounts={},kindCounts={};
    data.devices.forEach(function(d){var r=window.SWSiteMap.role(d);if(r!=='circuit')allCounts[r]=(allCounts[r]||0)+1;});data.links.forEach(function(l){kindCounts[l.kind]=(kindCounts[l.kind]||0)+1;});
    var gone=new Set(data.devices.filter(function(d){return hideRoles[window.SWSiteMap.role(d)];}).map(function(d){return d.key;})),devices=data.devices.filter(function(d){return !gone.has(d.key);}),links=data.links.filter(function(l){return !hiddenKinds.has(l.kind)&&!gone.has(l.a)&&!gone.has(l.b);});
    var map=window.SWSiteMap.layout(devices,links,{showAccess:!!state.siteMapAccess,short:shortPort,groupOf:siteLinkGroup(data)}),q=String(state.siteMapQuery||'').trim().toLowerCase();siteMapLast=map;
    var byKey=new Map(map.nodes.map(function(n){return [n.key,n];})),roleLabel={firewall:'Firewall',router:'Router',switch:'Switch',controller:'Controller',ap:'Access point',endpoint:'Device'};
    var edges=map.edges.map(function(e){var a=byKey.get(e.a),b=byKey.get(e.b);if(!a||!b)return '';
      var path=roundPath(e.route||[]),kind=e.kind||'wired';
      var dim=q&&!(a.name.toLowerCase().includes(q)||b.name.toLowerCase().includes(q)),edgeKey='edge:'+e.a+'~'+e.b,selected=state.siteMapSelected&&(state.siteMapSelected===a.key||state.siteMapSelected===b.key||state.siteMapSelected===edgeKey);
      function tab(t,owner,list){return t?'<g class="port-tab"><title>'+h(owner.name+': '+list.map(function(p){return p||'port not reported';}).join(', '))+'</title><rect x="'+t.x+'" y="'+t.y+'" width="'+t.w+'" height="'+t.h+'" rx="4"/><text x="'+(t.x+t.w/2)+'" y="'+(t.y+t.h/2+4)+'" text-anchor="middle">'+h(t.text)+'</text></g>':'';}
      return '<g class="site-edge kind-'+kind+(dim?' dim':'')+(selected?' selected':'')+(e.ports.length>1?' multi':'')+'" data-sitemap-edge="'+h(edgeKey)+'" data-kind="'+kind+'" role="button" tabindex="0" aria-label="'+h('Connection '+a.name+' to '+b.name+', '+e.ports.map(function(p){return (p.a||'?')+' to '+(p.b||'?');}).join(', '))+'"><path class="edge-hit" d="'+path+'"/><path class="edge-line" d="'+path+'"/>'+(e.tabs?tab(e.tabs.a,a,e.ports.map(function(p){return p.a;}))+tab(e.tabs.b,b,e.ports.map(function(p){return p.b;})):'')+'</g>';}).join('');
    var nodes=map.nodes.map(function(n){var match=q&&(n.name.toLowerCase().includes(q)||(n.model||'').toLowerCase().includes(q)||n.ips.some(function(ip){return ip.includes(q);})),dim=q&&!match,kind=siteDeviceKind(n),small=n.role==='ap',open=n.open>=0;
      var sub=[n.model||(SITE_KIND_LABEL[kind]||SITE_KIND_LABEL.device)[0],n.ips[0]||''].filter(Boolean).join(' · '),r=small?11:13,cx=small?20:24,cy=small?22:26,tx=small?38:44;
      var clusters=small?[]:siteClusters(n),room=Math.floor((n.w-(open?72:16))/40),chips=clusters.slice(0,clusters.length>room?room-1:room),rest=clusters.slice(chips.length).reduce(function(s,c){return s+c.count;},0);
      var badges=chips.map(function(c,i){var lab=SITE_KIND_LABEL[c.kind]||SITE_KIND_LABEL.device;return '<g class="node-cluster kind-'+c.kind+'" data-cluster="'+c.kind+'" transform="translate('+(10+i*40)+' 46)"><title>'+h(c.count+' attached '+(c.count>1?lab[1]:lab[0]).toLowerCase())+'</title><rect width="36" height="17" rx="8.5"/>'+siteIcon(c.kind,5,2.5,12)+'<text x="27" y="12.5" text-anchor="middle">'+c.count+'</text></g>';}).join('')+(rest?'<g class="node-cluster more" transform="translate('+(10+chips.length*40)+' 46)"><title>'+h(rest+' more attached devices')+'</title><rect width="36" height="17" rx="8.5"/><text x="18" y="12.5" text-anchor="middle">+'+rest+'</text></g>':'');
      var tip=[n.name,n.type||roleLabel[n.role],n.model,n.ips.join(', '),n.attached.length?n.attached.length+' attached devices':''].filter(Boolean).join('\n');
      return '<g class="site-node role-'+n.role+' kind-'+kind+(open?' open':'')+(dim?' dim':'')+(match?' match':'')+(state.siteMapSelected===n.key?' selected':'')+'" data-sitemap-node="'+h(n.key)+'" tabindex="0" role="button" aria-label="'+h(n.name+', '+roleLabel[n.role]+(open?', configuration open':'')+(n.attached.length?', '+n.attached.length+' attached devices':''))+'" transform="translate('+n.x+' '+n.y+')"><title>'+h(tip)+'</title><rect class="node-box" width="'+n.w+'" height="'+n.h+'" rx="9"/><rect class="role-bar" width="5" height="'+n.h+'" rx="2"/>'+
        '<g class="node-icon"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"/>'+siteIcon(kind,cx-r*0.62,cy-r*0.62,r*1.24)+'</g>'+
        '<text class="node-name" x="'+tx+'" y="'+(small?18:22)+'">'+h(siteFit(n.name,n.w-tx-8,12.5,true))+'</text><text class="node-sub" x="'+tx+'" y="'+(small?34:38)+'">'+h(siteFit(sub,n.w-tx-8,10.5))+'</text>'+badges+(open?'<g class="open-flag" transform="translate('+(n.w-60)+' '+(small?26:46)+')"><rect width="52" height="16" rx="8"/><text x="26" y="12">Config</text></g>':'')+'</g>';}).join('');
    var roleOrder=['firewall','router','switch','controller','ap','endpoint'],roleNames={firewall:'Firewalls',router:'Routers',switch:'Switches',controller:'Controllers',ap:'Access points',endpoint:'Other devices'};
    var deviceLegend=roleOrder.filter(function(r){return allCounts[r];}).map(function(r){var off=!!hideRoles[r];return '<button type="button" class="legend-item legend-toggle role-'+r+(off?' off':'')+'" data-sitemap-hide-role="'+r+'" aria-pressed="'+!off+'" title="'+(off?'Show ':'Hide ')+h(roleNames[r].toLowerCase())+'"><svg class="legend-icon" viewBox="0 0 16 16" aria-hidden="true">'+siteIcon(r==='endpoint'?'device':r,0,0,16)+'</svg>'+h(roleNames[r])+' <span class="legend-count">'+allCounts[r]+'</span></button>';}).join('');
    var view=SITE_VIEWS[state.siteMapView]?state.siteMapView:'hybrid',viewHide=new Set(SITE_VIEWS[view][2]);
    var linkLegend=SITE_LINK_KINDS.filter(function(k){return kindCounts[k[0]];}).map(function(k){var byView=viewHide.has(k[0]),off=hiddenKinds.has(k[0]);return '<button type="button" class="legend-item legend-toggle link-kind kind-'+k[0]+(off?' off':'')+'" data-sitemap-hide-kind="'+k[0]+'" aria-pressed="'+!off+'"'+(byView?' disabled':'')+' title="'+h(k[2]+(byView?' (hidden in this view)':off?' (hidden: click to show)':' (click to hide)'))+'"><svg class="legend-line" viewBox="0 0 26 10" aria-hidden="true"><path d="M1 5H25"/></svg>'+h(k[1])+' <span class="legend-count">'+kindCounts[k[0]]+'</span></button>';}).join('');
    var legend='<div class="site-map-legend"><span class="legend-group" role="group" aria-label="Devices"><span class="legend-title">Devices</span>'+deviceLegend+'<span class="legend-item open"><i></i>Configuration open</span></span>'+(linkLegend?'<span class="legend-group" role="group" aria-label="Links"><span class="legend-title">Links</span>'+linkLegend+'</span>':'')+'</div>';
    var viewPick='<label class="site-map-view-pick" title="'+h(SITE_VIEWS[view][1])+'"><span class="visually-hidden">Map view</span><select class="select" id="sitemap-view" aria-label="Map view">'+Object.keys(SITE_VIEWS).map(function(k){return '<option value="'+k+'"'+(k===view?' selected':'')+'>'+h(SITE_VIEWS[k][0])+'</option>';}).join('')+'</select></label>';
    var exportPop='<details class="diagram-pop site-map-export"><summary class="icon-button" title="Export the map as it is shown (SVG or PNG)" aria-label="Export the map">'+icon('download')+'</summary><div class="pop-body"><div class="pop-menu" role="menu"><button class="pop-item" role="menuitem" data-sitemap-export="svg"><b>SVG picture</b><span>Lines and text stay sharp; opens in browsers, Visio and Inkscape</span></button><button class="pop-item" role="menuitem" data-sitemap-export="png"><b>PNG picture</b><span>For email, tickets and documents</span></button></div></div></details>';
    var detail=siteMapDetail(map),full=!!state.siteMapFull;
    var linked=map.nodes.filter(function(n){return !n.isolated;}).length;
    return '<div class="site-map-page'+(detail?' with-detail':'')+(full?' full':'')+'"><section class="panel site-map-panel"><div class="panel-head"><h2 class="panel-title">Site map <span class="panel-count">'+linked+' linked devices · '+map.edges.length+' links</span></h2><div class="site-map-tools"><label class="table-search">'+icon('search')+'<input id="sitemap-query" type="search" value="'+h(state.siteMapQuery||'')+'" placeholder="Find a device..." aria-label="Find a device on the site map" autocomplete="off"></label>'+viewPick+'<label class="check-row inline"><input type="checkbox" id="sitemap-access"'+(state.siteMapAccess?' checked':'')+'><span>Show access points</span></label></div></div>'+legend+
      '<p class="live-note">Built from LLDP / CDP neighbors, monitoring exports and the open configurations. Point at a link for its ports and VLANs on both ends; the badges on a device count the devices attached to it. Click a legend entry to hide it. Scroll to zoom and drag to move the map. Click a device for its details; double-click a device marked Config to open its configuration.</p><div class="site-map-viewport"><div class="site-map-zoom" role="group" aria-label="Zoom"><button class="icon-button" data-sitemap-zoom="out" aria-label="Zoom out" title="Zoom out">−</button><span class="zoom-level" aria-live="polite">'+Math.round((state.siteMapZoom||1)*100)+'%</span><button class="icon-button" data-sitemap-zoom="in" aria-label="Zoom in" title="Zoom in">+</button><button class="button small" data-sitemap-zoom="fit" title="Fit the whole map">Fit</button><button class="button small" data-sitemap-zoom="reset" title="Actual size">100%</button>'+exportPop+'<details class="diagram-pop site-map-edit right"><summary class="button small" title="Add or remove links and devices the files do not show">'+icon('link')+'Edit links</summary><div class="pop-body"><div class="pop-menu" role="menu"><button class="pop-item" role="menuitem" data-site-add="link"><b>Add link</b><span>A cable the imported data and configurations do not show</span></button><button class="pop-item" role="menuitem" data-site-add="device"><b>Add device</b><span>A device with no configuration or imported data</span></button><button class="pop-item" role="menuitem" data-site-links><b>Links</b><span>Every link, where it comes from; remove the wrong ones</span></button></div></div></details>'+'<button class="icon-button" data-sitemap-full aria-pressed="'+full+'" aria-label="'+(full?'Leave full screen':'Full screen')+'" title="'+(full?'Leave full screen (Esc)':'Full screen: fill the window with the map')+'">'+icon(full?'minimize':'maximize')+'</button></div><div class="site-map-scroll" title="Scroll to zoom, drag to move"><svg class="site-map" data-w="'+map.width+'" data-h="'+map.height+'" width="'+Math.round(map.width*(state.siteMapZoom||1))+'" height="'+Math.round(map.height*(state.siteMapZoom||1))+'" viewBox="0 0 '+map.width+' '+map.height+'" role="img" aria-label="Site map with '+map.nodes.length+' devices">'+(map.isolatedTop!=null?'<text class="isolated-label" x="24" y="'+(map.isolatedTop-10)+'">Not linked in the imported data</text>':'')+'<g class="edges">'+edges+'</g><g class="nodes">'+nodes+'</g></svg></div><div class="site-hover-card" hidden></div></div></section>'+detail+'</div>';
  }
  // Connection panel: both ends of every link between two devices, with what the
  // imported data says about each port.
  // An index of every imported interface by device and port, rebuilt when the imported
  // files change (looking ports up one by one re-read every interface each time).
  var portIndex={key:'',map:null};
  function evidencePort(device,port){var X=SE(),pk=X.interfaceKey(port);if(!pk)return null;var key=evidenceSets.length+'|'+evidenceSets.map(function(s){return s.name+':'+s.ev.interfaces.length;}).join(',');
    if(portIndex.key!==key||!portIndex.map){var map=new Map();evidenceSets.forEach(function(s){s.ev.interfaces.forEach(function(i){var k=X.deviceKey(i.device)+'|'+X.interfaceKey(i.name);if(!map.has(k))map.set(k,i);});});portIndex={key:key,map:map};}
    return portIndex.map.get(X.deviceKey(device)+'|'+pk)||null;}
  function siteMapEdgeDetail(map,key){
    var pair=key.slice(5).split('~'),a=map.all.find(function(x){return x.key===pair[0];}),b=map.all.find(function(x){return x.key===pair[1];});if(!a||!b)return '';
    var roleLabel={firewall:'Firewall',router:'Router',switch:'Switch',controller:'Controller',ap:'Access point',endpoint:'Device'};
    var links=a.links.filter(function(l){return (l.a===a.key&&l.b===b.key)||(l.a===b.key&&l.b===a.key);}).map(function(l){var fromA=l.a===a.key;return {aPort:fromA?l.aPort:l.bPort,bPort:fromA?l.bPort:l.aPort,source:l.source};});
    function portFacts(device,port){var i=port?evidencePort(device,port):null;if(!i)return '';var link=liveLink(i);return [link?'Link '+link.toLowerCase():'',i.speed,i.description,i.mac,(i.vlans||[]).length?'VLANs '+i.vlans.map(function(v){return v.id;}).join(', '):''].filter(Boolean).join(' · ');}
    function end(n){var open=n.open>=0;return '<div class="device-info-row"><span>'+h(roleLabel[n.role])+'</span><strong><button class="table-link" data-sitemap-node="'+h(n.key)+'">'+h(n.name)+'</button></strong></div>'+[['Model',n.model],['Address',(n.ips||[])[0]]].filter(function(r){return hasDetailValue(r[1]);}).map(function(r){return '<div class="device-info-row"><span>'+h(r[0])+'</span><strong>'+copyValue(r[1],r[0])+'</strong></div>';}).join('')+(open?'<div class="site-map-detail-actions"><button class="button small" data-workspace="'+n.open+'">Open '+h(n.name)+' configuration</button></div>':'');}
    var rows=links.map(function(l){var fa=portFacts(a.name,l.aPort),fb=portFacts(b.name,l.bPort);return '<div class="site-link-row"><div class="site-link-main">'+(l.aPort?copyValue(l.aPort,a.name+' port'):'<span class="data-muted">Port not reported</span>')+'<span class="site-link-arrow" aria-hidden="true">↔</span>'+(l.bPort?copyValue(l.bPort,b.name+' port'):'<span class="data-muted">Port not reported</span>')+'</div><div class="site-link-meta">'+h(a.name)+(fa?': '+h(fa):'')+'</div><div class="site-link-meta">'+h(b.name)+(fb?': '+h(fb):'')+'</div><div class="site-link-meta">Discovered by '+h(l.source||'imported data')+'</div></div>';}).join('');
    return '<section class="panel site-map-detail" aria-label="Connection details"><div class="panel-head"><div class="site-map-detail-title"><h2 class="panel-title">'+h(a.name)+' ↔ '+h(b.name)+'</h2><p class="panel-subtitle">'+links.length+(links.length===1?' link':' links (parallel)')+'</p></div><button class="icon-button" data-sitemap-node="" aria-label="Close connection details">'+icon('close')+'</button></div><div class="side-panel-body">'+
      '<h3 class="detail-label">Links <span class="panel-count">'+links.length+'</span></h3><div class="site-link-list">'+rows+'</div><h3 class="detail-label">Ends</h3>'+end(a)+end(b)+'</div></section>';
  }
  // Device panel beside the site map, in the same row style as Device information: Overview (facts,
  // connections, attached devices), VLANs and Ports tabs, from the open configuration and imported data.
  function siteMapDetail(map){
    var key=state.siteMapSelected;if(!key)return '';if(key.indexOf('edge:')===0)return siteMapEdgeDetail(map,key);var n=map.all.find(function(x){return x.key===key;});if(!n)return '';
    var X=SE(),open=n.open>=0?workspace[n.open]:null,roleLabel={firewall:'Firewall',router:'Router',switch:'Switch',controller:'Controller',ap:'Access point',endpoint:'Device'},info=evidenceDeviceInfo().get(n.key)||{},m=open||modelForDevice(n.name),kind=siteDeviceKind(n);
    var links=n.links.map(function(l){var mine=l.a===n.key,other=map.all.find(function(x){return x.key===(mine?l.b:l.a);});return {local:mine?l.aPort:l.bPort,remote:mine?l.bPort:l.aPort,other:other,source:l.source,kind:l.kind};}).filter(function(x){return x.other;}).sort(function(a,b){return String(a.local).localeCompare(String(b.local),undefined,{numeric:true});});
    var infra=links.filter(function(x){return x.other.shown;}),attached=links.filter(function(x){return !x.other.shown;}),kindName={};SITE_LINK_KINDS.forEach(function(k){kindName[k[0]]=k[1];});
    var clusters=siteClusters(n).map(function(c){var lab=SITE_KIND_LABEL[c.kind]||SITE_KIND_LABEL.device;return c.count+' '+(c.count>1?lab[1]:lab[0]).toLowerCase();}).join(', ');
    var macs=(info.macs||[]).filter(Boolean),nets=(info.networks||[]).filter(Boolean);
    var facts=[['Status',info.status],['Type',n.type||(SITE_KIND_LABEL[kind]||SITE_KIND_LABEL.device)[0]],['Model',n.model],['Addresses',n.ips.slice(0,6).join(', ')+(n.ips.length>6?' (+'+(n.ips.length-6)+' more)':'')],['MAC addresses',macs.slice(0,3).join(', ')+(macs.length>3?' (+'+(macs.length-3)+' more)':'')],['Networks',nets.slice(0,4).join(', ')+(nets.length>4?' (+'+(nets.length-4)+' more)':'')],['Serial number',n.serial],['Software',n.software],['Firmware',info.firmware],['Description',info.description],['Attached',clusters],['Seen in',(info.sources||[]).join(', ')]].filter(function(r){return hasDetailValue(r[1]);});
    function row(x){var other=x.other,meta=[x.remote?'Remote port '+x.remote:'Remote port not reported',other.type||roleLabel[other.role],kindName[x.kind]||x.source].filter(Boolean).join(' · '),v=sitePortVlans(n.name,x.local);
      return '<div class="site-link-row"><div class="site-link-main">'+(x.local?copyValue(x.local,'local port'):'<span class="data-muted">Port not reported</span>')+'<span class="site-link-arrow" aria-hidden="true">↔</span>'+(other.shown?'<button class="table-link" data-sitemap-node="'+h(other.key)+'">'+h(other.name)+'</button>':'<span class="site-link-name">'+h(other.name)+'</span>')+'</div><div class="site-link-meta">'+h(meta+(v?' · '+v:''))+'</div></div>';}
    function list(title,items,limit){if(!items.length)return '';var shown=items.slice(0,limit);return '<h3 class="detail-label">'+h(title)+' <span class="panel-count">'+items.length+'</span></h3><div class="site-link-list">'+shown.map(row).join('')+(items.length>shown.length?'<p class="live-note">'+(items.length-shown.length)+' more on the Supplementary data page.</p>':'')+'</div>';}
    // VLANs: the configuration's VLANs (with their port counts), otherwise the networks the export lists.
    var vlans=[];if(m)(m.categories.vlans||[]).filter(function(r){return !(r.summary&&r.summary.featureRoot)&&r.family==='vlan';}).forEach(function(r){var s=r.summary||{},id=String(s.vlan||r.name||'').trim();if(!/^\d+$/.test(id)||vlans.some(function(v){return v.id===id;}))return;var ports=String(s.ports||'').split(/,\s*/).filter(Boolean).length;vlans.push({id:id,name:String(s.vlanName||'').replace(/not specified/i,'').trim(),meta:[ports?ports+' port'+(ports>1?'s':''):'',String(s.ip||'').replace(/not specified/i,'').trim()].filter(Boolean).join(' · '),source:'configuration'});});
    if(!vlans.length)nets.forEach(function(x){var mm=String(x).match(/VLAN\s*(\d+)\s*(?:\(([^)]*)\))?/i);if(mm&&!vlans.some(function(v){return v.id===mm[1];}))vlans.push({id:mm[1],name:mm[2]||'',meta:'',source:'export'});});
    if(!vlans.length&&m){var seen=new Set();(m.categories.interfaces||[]).forEach(function(r){String(sitePortVlans(n.name,r.name)).replace(/\d+/g,function(v){seen.add(v);return v;});});Array.from(seen).sort(function(a,b){return a-b;}).forEach(function(v){vlans.push({id:v,name:'',meta:'',source:'ports'});});}
    vlans.sort(function(a,b){return Number(a.id)-Number(b.id);});
    // Ports: every physical port of the configuration or the export, with its state, VLANs and far end.
    var far=new Map();links.forEach(function(x){if(x.local)far.set(X.interfaceKey(x.local),x);});
    var ports=[],pseen=new Set();function addPort(name,desc){var k=X.interfaceKey(name);if(!k||pseen.has(k))return;pseen.add(k);ports.push({name:name,desc:desc});}
    if(m)(m.categories.interfaces||[]).forEach(function(r){if(r.summary&&r.summary.featureRoot||r.derived)return;if(window.SWSiteMap&&!window.SWSiteMap.physicalPort(r.name)&&!far.has(X.interfaceKey(r.name)))return;addPort(r.name,String(r.summary&&r.summary.comment||'').replace(/not specified/i,'').trim());});
    evidenceSets.forEach(function(s){s.ev.interfaces.forEach(function(i){if(X.deviceKey(i.device)===n.key&&/\d/.test(i.name||''))addPort(i.name,i.description||'');});});
    links.forEach(function(x){if(x.local)addPort(x.local,'');});
    ports.sort(function(a,b){return String(a.name).localeCompare(String(b.name),undefined,{numeric:true});});
    var tab=['overview','vlans','ports'].indexOf(state.siteMapTab)>=0?state.siteMapTab:'overview';
    var tabs='<div class="segmented site-map-detail-tabs" role="tablist" aria-label="Device details">'+[['overview','Overview',''],['vlans','VLANs',vlans.length],['ports','Ports',ports.length]].map(function(t){return '<button class="button small'+(t[0]===tab?' primary':'')+'" role="tab" aria-selected="'+(t[0]===tab)+'" data-sitemap-tab="'+t[0]+'">'+h(t[1])+(t[2]!==''?' <span class="tab-count">'+t[2]+'</span>':'')+'</button>';}).join('')+'</div>';
    var body;
    if(tab==='vlans')body=vlans.length?'<div class="site-link-list">'+vlans.map(function(v){return '<div class="site-link-row"><div class="site-link-main"><strong>VLAN '+h(v.id)+'</strong>'+(v.name?'<span class="site-link-name">'+h(v.name)+'</span>':'')+'</div>'+(v.meta?'<div class="site-link-meta">'+h(v.meta)+'</div>':'')+'</div>';}).join('')+'</div><p class="live-note">'+(vlans[0].source==='configuration'?'From the open configuration.':vlans[0].source==='export'?'From the networks the imported data lists for this device.':'From the VLANs on its ports.')+'</p>':'<p class="live-note">No VLANs in the open configuration or the imported data.</p>';
    else if(tab==='ports'){var LIMIT=state.siteMapPortsAll?ports.length:60;body=ports.length?'<div class="site-link-list">'+ports.slice(0,LIMIT).map(function(p){var i=evidencePort(n.name,p.name),link=i?liveLink(i):'',f=far.get(X.interfaceKey(p.name)),v=sitePortVlans(n.name,p.name);
        return '<div class="site-link-row"><div class="site-link-main">'+copyValue(p.name,'port')+(link?'<span class="site-port-state '+(link==='Up'?'up':'down')+'">'+h(link)+'</span>':'')+(f?'<span class="site-link-arrow" aria-hidden="true">↔</span>'+(f.other.shown?'<button class="table-link" data-sitemap-node="'+h(f.other.key)+'">'+h(f.other.name)+'</button>':'<span class="site-link-name">'+h(f.other.name)+'</span>'):'')+'</div>'+((p.desc||v||i&&i.speed)?'<div class="site-link-meta">'+h([p.desc,v,i&&i.speed].filter(Boolean).join(' · '))+'</div>':'')+'</div>';}).join('')+'</div>'+(ports.length>LIMIT?'<button class="button small" data-sitemap-ports-all>Show all '+ports.length+' ports</button>':''):'<p class="live-note">No ports in the open configuration or the imported data.</p>';}
    else body=facts.map(function(r){return '<div class="device-info-row"><span>'+h(r[0])+'</span><strong>'+copyValue(r[1],r[0])+'</strong></div>';}).join('')+
      (links.length?list('Connections',infra,100)+list('Attached devices',attached,40):'<p class="live-note">No connections in the imported data.</p>');
    return '<section class="panel site-map-detail" aria-label="'+h(n.name)+' details"><div class="panel-head"><div class="site-map-detail-title"><h2 class="panel-title">'+h(n.name)+'</h2><p class="panel-subtitle">'+h([(SITE_KIND_LABEL[kind]||SITE_KIND_LABEL.device)[0],n.open>=0?'Configuration open':'',info.status?String(info.status):''].filter(Boolean).join(' · '))+'</p></div><button class="icon-button" data-sitemap-node="" aria-label="Close device details">'+icon('close')+'</button></div><div class="side-panel-body">'+
      (open?'<div class="site-map-detail-actions"><button class="button small primary" data-workspace="'+n.open+'">Open configuration</button></div>':'')+tabs+body+'</div></section>';
  }

  function physicalPortUsage(){
    var ports=records('interfaces').filter(function(r){return r.family==='hardware-port'||/^Physical port$/i.test(r.summary.interfaceType||r.summary.portType||'');});
    var used=ports.filter(function(r){var g=interfaceGlanceState(r);return g!=='unconfigured'&&g!=='saved-inactive'&&g!=='disabled'&&!interfaceIsInactive(r);}).length;
    return {total:ports.length,used:used};
  }
  function deviceSummaryCard(dedicated){
    var m=state.model,meta=m.meta,id=deviceIdentity(),inv=window.SWHardware?window.SWHardware.inventory(m):{members:[]},members=inv&&inv.members||[];
    var stack=members.length?(function(){var c=new Map();members.forEach(function(x){var k=String(x.model||'Unknown model').toUpperCase();c.set(k,(c.get(k)||0)+1);});return Array.from(c).map(function(e){return (e[1]>1?e[1]+' × ':'')+e[0];}).join(', ')+(members.length>1?' (stack of '+members.length+')':'');})():'';
    var model=members.length>1?stack:id.model||id.productName||stack;
    var site=window.SWSiteOverview?window.SWSiteOverview.build([m]):{settings:[]};
    function setting(k){var x=site.settings.find(function(s){return s.key===k;});return x&&x.values[0]?x.values[0].value:'';}
    var addressed=records('interfaces').filter(function(r){return interfaceHasIP(r)&&!interfaceIsInactive(r);}),pick=addressed.find(function(r){return /management|oobm|mgmt/i.test((r.summary.interfaceType||'')+' '+r.name);})||addressed.find(function(r){return /VLAN interface|Loopback/i.test(r.summary.interfaceType||'');})||addressed[0];
    function cidr(r){var p=r.summary.mask?C.prefix(r.summary.mask):null;return r.summary.ip+(typeof p==='number'&&p>=0?'/'+p:r.summary.mask?' / '+r.summary.mask:'');}
    var route=records('routes').find(function(r){return /^(?:0\.0\.0\.0(?:\/0)?|::\/0)$/i.test(r.summary.destination||'')&&hasDetailValue(r.summary.gateway);})||records('routes').find(function(r){return r.family==='management-gateway'&&hasDetailValue(r.summary.gateway);});
    var reported=(liveFor(m)||{}).device||{};if(!model&&reported.model)model=reported.model+' (reported)';
    var rows=[['Device',id.name],['Vendor / OS',meta.vendor],['Model',model],['Firmware',id.firmware||(reported.software?reported.software+' (reported)':'')],['Serial number',id.serial||(reported.serial?reported.serial+' (reported)':'')],[addressed.length>1?'Device addresses':'Device address',pick?cidr(pick)+' on '+pick.name+(addressed.length>1?' (+'+(addressed.length-1)+' more)':''):''],['Default gateway',route?route.summary.gateway:''],['DNS servers',setting('dns')],['NTP servers',setting('ntp')],['Syslog servers',setting('syslog')],['Time zone',setting('timezone')],['Domain',setting('domain')]].concat(liveSummaryRows()).filter(function(r){return hasDetailValue(r[1]);});
    var usage=physicalPortUsage(),findings=configurationFindings().filter(function(f){return f.kind!=='Retained setting';}),issues=findings.filter(function(f){return f.kind==='Issue';}).length;
    var tiles=[usage.total?statCard('interfaces','Ports in use',usage.used+' / '+usage.total,'<strong>'+(usage.total-usage.used)+'</strong> free or unconfigured','ports'):count('interfaces')?statCard('interfaces','Interfaces',count('interfaces'),'','ports'):'',count('vlans')?statCard('vlans','VLANs',count('vlans'),'','layers'):'',count('policies')?statCard('policies','Firewall rules',count('policies'),'','shield'):count('routes')?statCard('routes','Routes',count('routes'),'','route'):'',statCard('findings','Review findings',findings.length,findings.length?'<strong>'+issues+'</strong> configuration '+(issues===1?'issue':'issues'):'Nothing flagged','alert')].filter(Boolean).slice(0,4).join('');
    return '<section class="panel device-summary"><div class="panel-head"><h2 class="panel-title">Device summary</h2>'+(dedicated?'':'<button class="quiet-button" data-view="deviceinfo">Device details '+icon('chevron')+'</button>')+'</div><dl class="device-summary-facts">'+rows.map(function(r){return '<div><dt>'+h(r[0])+'</dt><dd>'+copyValue(r[1],r[0])+'</dd></div>';}).join('')+'</dl>'+(dedicated?'':'<div class="stats device-summary-stats">'+tiles+'</div>')+'</section>';
  }
  function overview(){
    var m=state.model,disabled=records('policies').filter(function(r){return r.summary.status==='Disabled';}).length;
    var vlans=count('vlans')||records('interfaces').filter(function(r){return r.summary.vlan&&r.summary.vlan!=='0';}).length;
    var priorities=switchMode()?['interfaces','vlans','routes','switching','dns','dhcp','identities','system','network','other']:['interfaces','policies','addresses','routes','sdwan','vpn','dns','dhcp','network','identities','services','zones','links','security','certificates','system','other'];
    var stats='<div class="stats">'+priorities.filter(function(id){return state.showEmpty||count(id);}).slice(0,4).map(function(id){var c=categoryInfo(id)||{label:id,icon:'settings'},note=id==='interfaces'?'<strong>'+vlans+' VLANs</strong> in configuration':id==='policies'?'<strong>'+disabled+' disabled</strong> in export':'';return statCard(id,c.label,count(id),note,viewIcon(id,c.icon));}).join('')+'</div>';
    // Overview shows what an engineer needs first; the map, totals and parser notes
    // live on their own pages (Interface map, sidebar counts, Source & export).
    var wan=wanSummaryPanel();
    return overviewSection('device',deviceSummaryCard())+overviewSection('findings',findingsPanel())+overviewSection('interfaces',interfacesAtGlance())+overviewSection('policies',policyOverviewPanel())+(wan?'<div class="overview-support">'+overviewSection('wan',wan)+'</div>':'');
  }
  function policyOverviewPanel(){
    var rows=records('policies');if(!rows.length)return '';
    var totals=[['Allow',rows.filter(function(r){return r.summary.action==='Allow';}).length],['Deny / reject / discard',rows.filter(function(r){return /^(Deny|Reject|Discard)$/.test(r.summary.action);}).length],['Other / unspecified',rows.filter(function(r){return !/^(Allow|Deny|Reject|Discard)$/.test(r.summary.action);}).length],['Disabled',rows.filter(function(r){return r.summary.status==='Disabled';}).length]],pairs=new Map();
    rows.forEach(function(r){policySelectors(r,'from').forEach(function(from){policySelectors(r,'to').forEach(function(to){var key=JSON.stringify([from,to]);pairs.set(key,(pairs.get(key)||0)+1);});});});
    return '<section class="panel"><div class="panel-head"><div><h2 class="panel-title">Policy overview</h2><p class="panel-subtitle">Configured rule totals include enabled and disabled entries</p></div><button class="quiet-button" data-view="matrix">Policy matrix '+icon('chevron')+'</button></div><div class="summary-strip">'+totals.map(function(t){return '<span class="summary-pill">'+h(t[0])+'<strong>'+t[1]+'</strong></span>';}).join('')+'</div><div class="side-panel-body"><h3 class="detail-label">Zone pairs with the most rules</h3><div class="detail-actions">'+Array.from(pairs).sort(function(a,b){return b[1]-a[1];}).slice(0,5).map(function(pair){var zones=JSON.parse(pair[0]);return '<button class="button small" data-rules-from="'+h(zones[0])+'" data-rules-to="'+h(zones[1])+'">'+h(zones[0]+' to '+zones[1]+' / '+pair[1]+' rules')+'</button>';}).join('')+'</div></div></section>';
  }
  function configurationFindings(){return state.review?state.review.findings.filter(function(f){return f.recordIds.some(function(id){var r=recordById(id);return r&&inScope(r);});}):[];}
  function filteredFindings(){
    var query=state.findingsQuery.toLowerCase(),kind=state.findingsKind||'attention';
    return configurationFindings().filter(function(f){return (kind==='all'||kind==='attention'&&f.kind!=='Retained setting'||kind==='issues'&&f.kind==='Issue'||kind==='recommendations'&&f.kind==='Recommendation'||kind==='retained'&&f.kind==='Retained setting')&&(state.findingsSeverity==='all'||f.severity===state.findingsSeverity)&&(state.findingsArea==='all'||f.area===state.findingsArea)&&(!query||[f.title,f.check,f.detail,f.impact,f.recommendation,f.scope,f.kind,f.evidence.join(' '),(f.locations||[]).join(' '),(f.references||[]).map(function(v){return v.title;}).join(' '),f.recordIds.map(function(id){return (recordById(id)||{}).name||'';}).join(' ')].join(' ').toLowerCase().includes(query));});
  }
  function reviewCoverage(){var items=configurationFindings();return state.review.checks.map(function(c){var ids=c.recordIds.filter(function(id){var r=recordById(id);return r&&inScope(r);}),count=items.filter(function(f){return f.check===c.id;}).length;return Object.assign({},c,{recordIds:ids,evaluated:ids.length,findingCount:count,status:!ids.length?'Not assessed':count?'Findings identified':'No issue identified in assessed inputs'});});}
  function findingCounts(items){return ['High','Warning','Info'].map(function(level){return '<span class="chip '+(level==='High'?'red':level==='Warning'?'amber':'')+'">'+items.filter(function(f){return f.severity===level;}).length+' '+(level==='Info'?'informational':level.toLowerCase())+'</span>';}).join('');}
  function findingsPanel(){var items=configurationFindings().filter(function(f){return f.kind!=='Retained setting';});return '<section class="panel"><div class="panel-head"><h2 class="panel-title">Configuration review</h2><button class="quiet-button" data-view="findings">View review ('+items.length+') '+icon('chevron')+'</button></div><div class="finding-counts">'+findingCounts(items)+'</div><div class="record-list">'+items.slice(0,5).map(findingCard).join('')+'</div>'+(items.length?'':'<p class="support-note finding-note">No issues or recommendations from the assessed inputs. Check coverage for settings that could not be reviewed.</p>')+'</section>';}
  function findingCard(f){return '<button class="record-link finding-preview" data-finding="'+h(f.id)+'"><strong>'+chip(f.severity,f.severity==='High'?'red':f.severity==='Warning'?'amber':'')+' '+h(f.title)+'</strong><small>'+h(f.detail)+'</small>'+icon('chevron')+'</button>';}
  function findingText(f){return [f.severity+' / '+f.title,'Type: '+f.kind,'Area: '+f.area,'Assessment: '+f.confidence,'Context: '+f.scope,f.detail,'Possible impact: '+f.impact,'Where to change:',(f.locations||[]).join('\n'),'Recommended resolution:',(f.resolution||[f.recommendation]).map(function(v,i){return (i+1)+'. '+v;}).join('\n'),'Verify the resolution:',(f.verification||[]).map(function(v){return '- '+v;}).join('\n'),'Evidence:',f.evidence.join('\n'),'Affected configuration: '+f.recordIds.map(function(id){var r=recordById(id);return r?r.name:id;}).join(', '),'Guidance:',(f.references||[]).map(function(v){return v.title+' - '+v.url;}).join('\n')].join('\n');}
  function reviewReferences(refs){return refs.map(function(r){return '<li><a href="'+h(r.url)+'" target="_blank" rel="noopener noreferrer">'+h(r.title)+'</a><small>'+h(r.type)+'</small></li>';}).join('');}
  function findingDetail(f){
    return '<article class="panel finding-detail" id="'+h(f.id)+'"><div class="panel-head"><div><div class="finding-labels">'+chip(f.severity,f.severity==='High'?'red':f.severity==='Warning'?'amber':'')+chip(f.kind,f.kind==='Issue'?'red':'')+'<span>'+h(f.area)+' / '+h(f.confidence)+'</span>'+(f.scope!=='global'?'<span>'+h(f.scope)+'</span>':'')+'</div><h2 class="panel-title">'+h(f.title)+'</h2></div><button class="button small" data-copy-finding="'+h(f.id)+'">'+icon('copy')+'Copy finding</button></div><div class="finding-body"><p>'+h(f.detail)+'</p><p class="finding-impact"><strong>Possible impact:</strong> '+h(f.impact)+'</p>'+
      '<section class="finding-resolution"><h3>Recommended resolution</h3><ol>'+(f.resolution||[f.recommendation]).map(function(v){return '<li>'+h(v)+'</li>';}).join('')+'</ol></section>'+
      '<div class="finding-targets"><h3>Affected configuration</h3><div class="detail-actions">'+f.recordIds.map(function(id){var r=recordById(id);return r?'<button class="button small" data-record="'+h(id)+'">'+icon('file')+h(r.name)+'</button>':'';}).join('')+'</div><details class="finding-locations"><summary>Where to change</summary><ul>'+(f.locations||[]).map(function(v){return '<li>'+h(v)+'</li>';}).join('')+'</ul></details></div>'+
      '<details class="finding-evidence" open><summary>Configuration evidence</summary><ul>'+f.evidence.map(function(v){return '<li>'+h(v)+'</li>';}).join('')+'</ul>'+(f.sourceEvidence&&f.sourceEvidence.length?'<details class="finding-source-values"><summary>Original settings</summary><dl>'+f.sourceEvidence.map(function(e){return '<div><dt>'+h(e.key)+'</dt><dd>'+h(e.value)+'</dd></div>';}).join('')+'</dl></details>':'')+'</details>'+
      '<details class="finding-evidence"><summary>Verify the resolution</summary><ul>'+(f.verification||[]).map(function(v){return '<li>'+h(v)+'</li>';}).join('')+'</ul></details>'+
      (f.references&&f.references.length?'<details class="finding-evidence"><summary>Guidance and standards</summary><ul class="review-references">'+reviewReferences(f.references)+'</ul></details>':'')+'</div></article>';
  }
  function reviewSummaryPanel(items,checks){
    var reviewed=checks.filter(function(c){return c.evaluated;}).length,issues=items.filter(function(f){return f.kind==='Issue';}).length,recommendations=items.filter(function(f){return f.kind==='Recommendation';}).length,retained=items.filter(function(f){return f.kind==='Retained setting';}).length,identity=deviceIdentity(),review=state.review;
    return '<section class="panel review-summary"><div class="panel-head"><div><h2 class="panel-title">Review of '+h(identity.name||review.device.name||'imported configuration')+'</h2><p class="panel-subtitle">'+h([review.device.vendor,identity.model||review.device.model,identity.firmware||review.device.firmware].filter(Boolean).join(' / '))+'</p></div><button class="button small" data-action="refresh-review">'+icon('search')+'Review again</button></div><div class="review-summary-body"><div class="review-metrics"><div><strong>'+issues+'</strong><span>Configuration issues</span></div><div><strong>'+recommendations+'</strong><span>Recommendations</span></div><div><strong>'+retained+'</strong><span>Retained settings</span></div><div><strong>'+reviewed+' / '+checks.length+'</strong><span>Checks reviewed</span></div></div><p class="support-note">Reviewed '+h(new Date(review.evaluatedAt).toLocaleString())+' / Guidance '+h(review.guidanceVersion)+(review.partial?' / Partial import':'')+'. Omitted or unsupported settings are not treated as passed checks.</p></div></section>';
  }
  function findingsPage(){
    var items=configurationFindings(),shown=filteredFindings(),areas=Array.from(new Set(items.map(function(f){return f.area;}))).sort(),review=state.review,checks=reviewCoverage(),kind=state.findingsKind||'attention';
    function select(id,label,value,options){return '<label class="findings-filter">'+label+'<select class="select" id="'+id+'">'+options.map(function(o){return '<option value="'+h(o[0])+'"'+(o[0]===value?' selected':'')+'>'+h(o[1])+'</option>';}).join('')+'</select></label>';}
    return sectionSourcePanel(contextSourceSpec())+reviewSummaryPanel(items,checks)+'<div class="toolbar findings-toolbar"><label class="table-search">'+icon('search')+'<input id="findings-query" type="search" value="'+h(state.findingsQuery)+'" placeholder="Search findings, settings or guidance" aria-label="Search findings"></label>'+select('findings-kind','Show',kind,[['attention','Issues and recommendations'],['issues','Configuration issues'],['recommendations','Recommendations'],['retained','Inactive or retained settings'],['all','All findings']])+select('findings-severity','Severity',state.findingsSeverity,[['all','All severities'],['High','High'],['Warning','Warning'],['Info','Informational']])+select('findings-area','Area',state.findingsArea,[['all','All areas']].concat(areas.map(function(a){return [a,a];})))+'<button class="button small" data-action="copy-findings">'+icon('copy')+'Copy results</button><button class="button small" data-action="export-review">'+icon('download')+'Export review</button><span class="count-label">'+shown.length+' of '+items.length+' findings</span></div>'+
      '<details class="technical-details findings-coverage"><summary>Check coverage, guidance and limits</summary><div class="technical-body"><p>'+checks.filter(function(c){return !c.evaluated;}).length+' checks have no assessable inputs in this context. A check with no finding is not a full security certification.</p><ul>'+review.limitations.map(function(v){return '<li>'+h(v)+'</li>';}).join('')+'</ul><table><thead><tr><th>Check</th><th>Assessment</th><th>Records</th><th>Findings</th></tr></thead><tbody>'+checks.map(function(c){return '<tr><td>'+h(c.label)+(c.references&&c.references.length?'<details><summary>Guidance</summary><ul class="review-references">'+reviewReferences(c.references)+'</ul></details>':'')+(c.notes&&c.notes.length?'<small>'+h(c.notes.join(' / '))+'</small>':'')+'</td><td>'+h(c.status)+'</td><td>'+c.evaluated+'</td><td>'+c.findingCount+'</td></tr>';}).join('')+'</tbody></table></div></details>'+
      '<div class="findings-list">'+shown.slice(0,state.findingsLimit).map(findingDetail).join('')+(shown.length>state.findingsLimit?'<button class="button" data-action="more-findings">Show more ('+(shown.length-state.findingsLimit)+' remaining)</button>':'')+(!shown.length?'<section class="panel"><p class="finding-note">'+(items.length?'No findings match the current filters. Choose All findings to include inactive and retained settings.':'No issues were identified in the assessed inputs. Inspect check coverage for unsupported or missing information.')+'</p></section>':'')+'</div>';
  }
  function showReviewExport(){openModal(modalHeader('Export configuration review','The export includes the current context and finding filters, resolution steps, evidence and guidance.')+'<div class="modal-body"><div class="review-export-options">'+[['html','Printable report','HTML'],['json','Structured findings','JSON'],['text','Readable findings','TXT']].map(function(t){return '<button class="button" data-review-format="'+t[0]+'">'+icon('download')+h(t[1])+' / '+t[2]+'</button>';}).join('')+'</div><p class="support-note">'+filteredFindings().length+' findings selected. Credentials are omitted from review exports.</p></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>');}
  function exportReview(format){var review=Object.assign({},state.review,{checks:reviewCoverage(),selection:{context:state.scope||'All contexts',kind:state.findingsKind||'attention',severity:state.findingsSeverity,area:state.findingsArea,query:state.findingsQuery}});download(window.SWReview.report(review,state.model.records,format,filteredFindings()),basename()+'_configuration_review.'+({html:'html',json:'json',text:'txt'})[format],({html:'text/html',json:'application/json',text:'text/plain'})[format]+';charset=utf-8');toast('Configuration review exported.');}
  function essentialsPanel(){
    var groups=[['DNS servers',records('dns'),'dns'],['WAN gateways',records('sdwan').filter(function(r){return r.family==='sdwan-member';}),'gateway'],['Default routes',records('routes').filter(function(r){return /^(?:0\.0\.0\.0(?:\/0)?|::\/0|Any)$/i.test(r.summary.destination||'');}),'route']];
    function card(r,type){
      var s=displaySummary(r),fields=[];
      function add(label,value,list){if(!hasDetailValue(value))return;var values=list?String(value).split(/[,;]\s*|\s+(?=[0-9a-f:.]+(?:\s|$))/i).filter(Boolean):[String(value)];fields.push({label:label,values:values});}
      if(type==='dns'){
        add('Server addresses',s.dns||[s.primary,s.secondary,s.tertiary].filter(hasDetailValue).join(', '),true);
        add('IPv6 servers',s.dns6,true);add('Server hostname',s.dnsHostname);
      }else if(type==='gateway'){
        add('Gateway address',s.gateway);add('IPv6 gateway',s.ipv6Gateway);add('Interface',s.interface);add('Interface addressing',s.interfaceAddresses);add('SD-WAN zone',s.zone);
      }else{
        add('Destination',/^(?:0\.0\.0\.0(?:\/0)?|Any)$/i.test(s.destination||'')?'All IPv4 destinations (0.0.0.0/0)':s.destination==='::/0'?'All IPv6 destinations (::/0)':s.destination);
        add('Next hop',s.gateway);add('Primary gateway',s.primaryGateway);add('Backup gateway',s.backupGateway);add('SD-WAN gateways',s.configuredGateways);add('Outgoing interface',s.interface);add('SD-WAN zone',s.sdwanZone);
      }
      if(s.status==='Disabled')add('Configured state',s.status);
      if(r.scope&&r.scope!=='global')add('Context',r.scope);
      if(!fields.length)return '';
      return '<article class="overview-fact-card"><div class="overview-fact-title"><h4>'+h(recName(r))+'</h4><button class="quiet-button" data-record="'+h(r.id)+'" aria-label="Details for '+h(recName(r))+'">Details '+icon('chevron')+'</button></div><dl>'+fields.map(function(f){return '<div class="overview-fact-row"><dt>'+h(f.label)+'</dt><dd>'+f.values.map(function(v){return '<span>'+copyValue(v,f.label)+'</span>';}).join('')+'</dd></div>';}).join('')+'</dl></article>';
    }
    var body=groups.map(function(g){var cards=g[1].map(function(r){return card(r,g[2]);}).filter(Boolean);return cards.length?'<div class="overview-fact-group"><h3>'+h(g[0])+'</h3><div class="overview-fact-grid">'+cards.join('')+'</div></div>':'';}).join('');
    return body?'<section class="panel overview-network-summary"><div class="panel-head"><h2 class="panel-title">DNS and gateways</h2>'+icon('network')+'</div><div class="overview-fact-body">'+body+'</div></section>':'';
  }
  function notesPanel(){
    var m=state.model,notes=[];
    var other=m.entries.filter(function(e){return e.category==='other';}).length;
    if(other)notes.push(['raw',other+' uncategorized field'+(other===1?'':'s'),'Original keys and values are preserved.','file']);
    if(m.warnings.duplicates)notes.push(['raw',m.warnings.duplicates+' repeated field key'+(m.warnings.duplicates===1?'':'s'),'Every occurrence is retained.','copy']);
    if(m.unparsed.length||m.warnings.malformedEncoding)notes.push(['raw','Parsing notes available',m.unparsed.length+' fragments / '+m.warnings.malformedEncoding+' URL decode issues','alert']);
    if(!notes.length)return '';
    return '<section class="panel"><div class="panel-head"><h2 class="panel-title">Review notes</h2>'+chip(notes.length,'amber')+'</div><div class="review-list">'+notes.map(function(n){return '<button class="review-item" data-view="'+n[0]+'">'+icon(n[3])+'<span><strong>'+h(n[1])+'</strong><small>'+h(n[2])+'</small></span></button>';}).join('')+'</div></section>';
  }
  function zoneName(value,scope){var ref=C.resolve(state.model,'zones',value,undefined,scope);return ref?ref.name:String(value||'Not specified');}
  function zoneInterfaces(r){return state.model.categories.interfaces.filter(function(i){if(r.scope&&i.scope!==r.scope&&!(i.scopes||[]).includes(r.scope))return false;if(state.model.meta.vendorId==='paloalto')return (r.members||[]).includes(i.name);return (i.zones||[]).includes(r.name)||(r.members||[]).includes(i.name)||zoneName(i.summary.zone,i.scope)===r.name;});}
  function interfaceValues(ports,networks){return ports.map(function(i){var values=(i.addresses||[]).map(function(a){return networks?a.network||a.ip:a.ip;});if(!values.length)values=[networks?i.summary.network:i.summary.ip].filter(Boolean);return i.name+': '+(Array.from(new Set(values)).join(', ')||(i.summary.mode==='Unassigned'?'Not assigned':/DHCP|PPPoE/i.test(i.summary.mode)?'Address learned dynamically':'No IP specified'));}).join('; ');}
  // DNS importers retain vendor-specific fields. Read their explicit server
  // values once for lists, previews, overview cards and individual detail facts.
  // Interface/source addresses and host-record answers are not resolver targets.
  function dnsServerEntries(r){
    if(r.category!=='network'||networkSection(r)!=='dns')return [];
    var s=r.summary||{},entries=[],seen=new Set();
    function add(label,value,ipv6){
      if(Array.isArray(value)){value.forEach(function(v){add(label,v,ipv6);});return;}
      if(!objectValue(value))return;
      String(value).split(/,\s*/).forEach(function(part){
        var words=part.trim().split(/[\s;]+/).filter(Boolean),values=words.length&&words.every(function(v){return C.ipv4(v)!==null||C.ipv6(v);})?words:[part.trim()];
        values.forEach(function(v){var key=v.toLowerCase();if(!objectValue(v)||seen.has(key))return;seen.add(key);entries.push({label:label||'DNS server '+(entries.length+1),value:v,ipv6:C.ipv6(v)||!!ipv6&&C.ipv4(v)===null});});
      });
    }
    [['primary','Primary DNS server'],['secondary','Secondary DNS server'],['tertiary','Tertiary DNS server']].forEach(function(f){add(f[1],s[f[0]]);});
    ['dns','servers','server','secondaryServer','relayTargets','relayServers','additionalDNS','dns6','primary6','secondary6','tertiary6'].forEach(function(key){add('',s[key],/6$/.test(key));});
    return entries;
  }
  function displaySummary(r){
    var s=r.summary||{};if(r.category==='interfaces')return Object.assign({},s,interfaceVLANs(r));
    if(r.category==='network'&&networkSection(r)==='dns'){var entries=dnsServerEntries(r);return Object.assign({},s,{dns:entries.filter(function(e){return !e.ipv6;}).map(function(e){return e.value;}).join(', '),dns6:entries.filter(function(e){return e.ipv6;}).map(function(e){return e.value;}).join(', ')});}
    if(!state.model||state.model.meta.vendorId!=='paloalto'||r.category!=='vpn')return s;
    s=Object.assign({},s);s.vpnType=s.vpnType||(r.family==='ike-gateway'?'IKE gateway':r.family==='ipsec-tunnel'?'IPsec tunnel':'VPN settings');
    if(s.vpnType==='IKE gateway'){s.remoteGateway=s.remoteGateway||s.peer;if(!s.localAddress){var address=(r.fields||[]).find(function(e){return /\/local-address\[\d+\]\/(?:ip|ipv6)\[\d+\]$/.test(e.key);});if(address)s.localAddress=address.value;}}
    else if(s.vpnType==='IPsec tunnel'){s.ikeGateways=s.ikeGateways||s.peer;s.tunnelInterface=s.tunnelInterface||s.interface;if(!s.remoteGateway){var gateway=resolveIKE(s.ikeGateways,r.scope);s.remoteGateway=gateway?gateway.summary.remoteGateway||gateway.summary.peer:'Remote address unavailable in this snapshot; inspect IKE gateway definitions';}}
    return s;
  }
  function resolveIKE(value,scope){var matches=state.model.categories.vpn.filter(function(r){return r.family==='ike-gateway'&&r.scope===scope&&(r.id===value||r.name===value);});return matches.length===1?matches[0]:null;}
  function policySelectors(r,side){var list=r.matches&&r.matches[side==='from'?'sourceZones':'destinationZones'];return list&&list.length?list.map(function(v){return zoneName(v,r.scope);}):[zoneName(r.summary[side==='from'?'sourceZone':'destinationZone'],r.scope)];}
  function policyZone(r,side){return policySelectors(r,side).join(', ');}
  function selectorMatches(r,side,selected){return !selected||policySelectors(r,side).some(function(v){return v===selected||/^any$/i.test(v);});}
  function zoneOptions(){
    var names=new Set(records('zones').map(function(r){return r.name;}));
    records('interfaces').forEach(function(r){interfaceSelectors(r).forEach(function(v){names.add(zoneName(v,r.scope));});});
    records('policies').forEach(function(r){policySelectors(r,'from').concat(policySelectors(r,'to')).forEach(function(v){names.add(v);});});
    return Array.from(names).sort(function(a,b){return a.localeCompare(b);});
  }
  function ruleMatchesZones(r){return selectorMatches(r,'from',state.ruleFrom)&&selectorMatches(r,'to',state.ruleTo);}
  function zoneRuleButton(zone,side,label,scope){return '<button class="button small" data-rules-'+side+'="'+h(zone)+'"'+(scope?' data-rule-scope="'+h(scope)+'"':'')+'>'+h(label)+'</button>';}
  function openRules(from,to){
    state.ruleFrom=from||'';state.ruleTo=to||'';
    if(el.drawer.open)el.drawer.close();view('policies');
  }
  function ruleZoneControls(){
    var zones=zoneOptions(),rows=records('policies').filter(ruleMatchesZones);
    function select(side,label,value){return '<label class="zone-picker" for="rule-'+side+'"><span>'+label+'</span><select class="select" id="rule-'+side+'"><option value="">All zones</option>'+zones.map(function(z){return '<option value="'+h(z)+'"'+(z===value?' selected':'')+'>'+h(z)+'</option>';}).join('')+'</select></label>';}
    return '<section class="panel rule-zone-panel" aria-label="Choose access rule zones"><div class="rule-zone-controls">'+select('from','From '+selectorLabel(),state.ruleFrom)+'<button class="button small swap-zones" data-action="swap-rule-zones" aria-label="Swap source and destination zones">'+icon('shuffle')+'Swap</button>'+select('to','To '+selectorLabel(),state.ruleTo)+'<button class="button small" data-action="clear-matrix"'+(!state.ruleFrom&&!state.ruleTo?' disabled':'')+'>Clear zone filters</button></div><div class="rule-zone-summary"><strong>'+h((state.ruleFrom||'All zones')+' / '+(state.ruleTo||'All zones'))+'</strong><span>'+rows.length+' configured rules: '+rows.filter(function(r){return r.summary.status==='Enabled';}).length+' enabled, '+rows.filter(function(r){return r.summary.status==='Disabled';}).length+' disabled</span></div></section>';
  }
  // Interface map groups and nested items start collapsed. While a search or zone filter
  // is active, matching groups start open instead so results are visible.
  function mapSearching(){return !!(state.mapQuery&&state.mapQuery.trim()||state.mapZone);}
  function mapClosed(key){state.mapOpen=state.mapOpen||new Set();return mapSearching()?state.mapSearchCollapsed.has(key):!state.mapOpen.has(key);}
  function toggleMapItem(key){var set=mapSearching()?state.mapSearchCollapsed:(state.mapOpen=state.mapOpen||new Set());if(set.has(key))set.delete(key);else set.add(key);}
  function topologyPanel(full){
    var tabs=['topology','matrix'].filter(function(id){return state.showEmpty||hasView(id);});if(!tabs.includes(state.overviewTab))state.overviewTab=tabs[0]||'topology';
    var identity=deviceIdentity(),modelProduct=identity.model||identity.productName;
    var context='<div class="device-context map-device-context"><span class="device-icon">'+icon('ports')+'</span><div><div class="device-name">'+h(identity.name)+'</div>'+(modelProduct?'<div class="device-meta"><span class="map-identity-label">Model / product</span><strong>'+h(modelProduct)+'</strong></div>':'')+(identity.firmware?'<div class="device-meta"><span class="map-identity-label">Firmware</span><strong>'+h(identity.firmware)+'</strong></div>':'')+'</div><button class="quiet-button map-device-details" data-view="deviceinfo">Device details '+icon('chevron')+'</button></div>';
    return '<section class="panel network-map-panel"><div class="panel-head"><div><h2 class="panel-title">Configured network</h2></div>'+(full?'<button class="quiet-button" data-view="interfaces">Interface table '+icon('chevron')+'</button>':'<div class="tabs">'+tabs.map(function(id){return '<button class="tab '+(state.overviewTab===id?'active':'')+'" data-map-tab="'+id+'">'+(id==='topology'?'Network map':'Policy matrix')+'</button>';}).join('')+'</div>')+'</div>'+
      ((!full&&state.overviewTab==='matrix')?context.replace('map-device-context','map-device-context matrix-context')+matrixContent():topologyContent(full,context))+
      '<div class="map-caption"><span>Device, interface and VLAN relationships.'+(liveFor(state.model)?' Link dots, neighbors and connected devices come from imported supplementary data.':'')+'</span>'+(full?'':'<button class="quiet-button" data-view="'+state.overviewTab+'">'+(state.overviewTab==='matrix'?'Full policy matrix':'Full network map')+' '+icon('chevron')+'</button>')+'</div></section>';
  }
  function topologyContent(full,context){
    var nodes=state.interfaceTree.nodes.filter(function(n){return inScope(n.record);}),query=full?state.mapQuery.trim().toLowerCase().split(/\s+/).filter(Boolean):[],zoneFilter=full?state.mapZone:'',active=!!query.length||!!zoneFilter,groups=new Map(),matched=0,hiddenGroups=[];
    function groupName(r){var v=r.summary;return v.zone&&v.zone!=='Not specified'?zoneName(v.zone,r.scope):isWan(r)?'WAN':switchMode()?interfaceKind(r).label:'Other interfaces';}
    nodes.forEach(function(n){var r=n.record,name=groupName(r),key='map:'+(full?'full:':'overview:')+(r.scope||'')+':'+name;if(!groups.has(key))groups.set(key,{key:key,name:name,scope:r.scope,wan:isWan(r),nodes:[]});groups.get(key).nodes.push(n);});
    var collapsed=active?state.mapSearchCollapsed:state.mapCollapsed;
    function panel(g){
      if(zoneFilter&&g.name!==zoneFilter)return '';
      var items=g.nodes.filter(function(n){var text=(searchable(n.record)+' '+liveValue(n.record,'neighbor')).toLowerCase();return query.every(function(q){return text.includes(q);});}),visible=items.filter(function(n){return listedInterface(n.record,g.key);});
      if(!items.length)return '';
      if(!visible.length){hiddenGroups.push('<div class="map-hidden-group"><span>'+h(g.name)+'</span>'+unusedControl(g.key,items.map(function(n){return n.record;}))+'</div>');return '';}
      matched+=visible.length;
      var direct=new Set(visible.map(function(n){return n.record.id;}));visible.slice().forEach(function(n){var parent=n.parent;while(parent&&g.nodes.includes(parent)&&listedInterface(parent.record,g.key)){if(!visible.includes(parent))visible.push(parent);parent=parent.parent;}});
      var ids=new Set(visible.map(function(n){return n.record.id;}));
      function draw(n,depth){
        var r=n.record,v=displaySummary(r),children=visible.filter(function(child){return child.parent&&child.parent.record.id===r.id;}),open=!mapClosed(r.id),addresses=(r.addresses||[]).map(function(a){return a.ip+(a.mask?(a.mask[0]==='/'?'':' / ')+a.mask:'');}).join(', ')||v.ip||(/DHCP|PPPoE/i.test(v.mode||'')?'Assigned dynamically':storedInterfaceAddresses(r).map(function(a){return a.ip+(a.mask?' / '+a.mask:'');}).join(', ')||v.portMode||v.mode||'No IP configured'),facts=[v.network,v.mask?'Mask '+v.mask:'',v.configuredGateways?'Configured gateways '+v.configuredGateways:'',n.parent&&groupName(n.parent.record)!==g.name?'Parent '+n.parent.record.name:'',v.vlan&&v.vlan!=='0'?'VLAN '+v.vlan:'',v.nativeVLAN?'Native VLAN '+v.nativeVLAN:'',v.untaggedVLANs?'Untagged '+v.untaggedVLANs:'',v.taggedVLANs?'Tagged '+v.taggedVLANs:'',v.gateway?'Gateway '+v.gateway:'',v.aggregate?'Group '+v.aggregate:'',v.comment].filter(Boolean),status=interfaceGlanceState(r);
        var primary=(r.addresses||[])[0],ip=primary&&primary.ip||v.ip,mask=primary&&primary.mask||v.mask,prefix=mask&&C.prefix(mask),displayAddress=ip?(ip+(ip.includes('/')?'':ip.includes(':')?(mask&&mask[0]==='/'?mask:''):typeof prefix==='number'&&prefix>=0?'/'+prefix:'')): /DHCP|PPPoE/i.test(v.mode||'')?v.mode: v.portMode||(/layer.?2|switch/i.test(v.mode||'')?'Layer 2':interfaceUnusedInOverview(r)?'Unused':'');
        if((r.addresses||[]).length>1)displayAddress+=' +'+(r.addresses.length-1);
        return '<article class="map-interface compact-map-row'+(!direct.has(r.id)?' map-parent-context':'')+(depth?' map-vlan':'')+'" data-map-interface="'+h(r.id)+'"><button class="map-interface-main" data-record="'+h(r.id)+'" title="'+h([r.name,addresses].concat(facts,[v.status||'State unspecified'],liveDetails(r)).filter(Boolean).join(' / '))+'"><span class="compact-map-name">'+interfaceKindIcon(r)+h(r.name)+(!direct.has(r.id)?'<small class="map-inactive-label" title="Parent context">Parent</small>':'')+(interfaceUnusedInOverview(r)?'<small class="map-inactive-label">'+(v.status==='Disabled'?'Disabled':v.mode==='Unassigned'?'Unassigned':interfaceHasConfiguredDetails(r)?'No assignment':'Unconfigured')+'</small>':'')+'</span><span class="map-ip">'+h(displayAddress)+'</span>'+liveMapLine(r)+'</button>'+(children.length?'<button class="map-vlan-toggle" data-map-toggle="'+h(r.id)+'" aria-expanded="'+open+'">'+icon('chevron')+(open?'Hide':'Show')+' '+children.length+' subinterfaces</button><div class="map-children"'+(open?'':' hidden')+'>'+(open?children.map(function(child){return draw(child,depth+1);}).join(''):'')+'</div>':'')+'</article>';
      }
      var roots=visible.filter(function(n){return !n.parent||!ids.has(n.parent.record.id);});
      var groupClosed=mapClosed('zone:'+g.key);
      return '<section class="map-zone-panel'+(groupClosed?' collapsed':'')+'" data-map-zone-panel="'+h(g.key)+'"><div class="map-zone-heading"><h3><button class="map-group-toggle" data-map-collapse="'+h('zone:'+g.key)+'" aria-expanded="'+!groupClosed+'">'+icon('chevron','map-group-chevron')+'<span>'+h(g.name)+'</span></button></h3><span>'+visible.length+' / '+items.length+'</span></div>'+(groupClosed?'':(state.model.meta.contexts&&state.model.meta.contexts.length>1?'<p class="map-scope">'+h(g.scope)+'</p>':'')+'<div class="interface-map-grid">'+roots.map(function(n){return draw(n,0);}).join('')+'</div><div class="group-unused-controls">'+unusedControl(g.key,items.map(function(n){return n.record;}))+'</div>')+'</section>';
    }
    var left=[],right=[];Array.from(groups.values()).forEach(function(g){var html=panel(g);if(html)(g.wan?left:right).push(html);});
    if(!left.length&&right.length>1){var half=Math.ceil(right.length/2);left=right.splice(0,half);}
    var neighborPanel=active?'':liveNeighborPanel();if(neighborPanel)(left.length<=right.length?left:right).unshift(neighborPanel);
    var zones=Array.from(new Set(Array.from(groups.values()).map(function(g){return g.name;}))).sort(),controls=full?'<div class="toolbar map-toolbar"><label class="table-search">'+icon('search')+'<input id="map-query" type="search" value="'+h(state.mapQuery)+'" placeholder="Find an interface, IP, VLAN, or network..." aria-label="Find an interface, IP, VLAN, or network"></label><select class="select" id="map-zone" aria-label="Filter network map by zone"><option value="">All zones</option>'+zones.map(function(z){return '<option value="'+h(z)+'"'+(z===zoneFilter?' selected':'')+'>'+h(z)+'</option>';}).join('')+'</select><button class="button small" data-action="reset-map-filters"'+(!active?' disabled':'')+'>Clear filters</button><button class="button small" data-map-collapse-all="collapse">Collapse all</button><button class="button small" data-map-collapse-all="expand">Expand all</button><span class="count-label">'+matched+' visible interfaces</span></div>':'';
    return controls+(left.length||right.length?'<div class="network-canvas linked-network central-web zone-web '+(full?'full':'')+'"><svg class="web-connections" aria-hidden="true"></svg><div class="map-zone-column map-zone-left">'+left.join('')+'</div>'+(context||'').replace('map-device-context','map-device-context web-device-node')+'<div class="map-zone-column map-zone-right">'+right.join('')+'</div>'+'</div>':'<div class="map-empty">'+(hiddenGroups.length?'No assigned interfaces to display.':'No matching interfaces.')+'</div>')+(hiddenGroups.length?'<div class="map-hidden-groups">'+hiddenGroups.join('')+'</div>':'');
  }
  function switchMapFacts(r){var s=r.summary;return [['Port mode',s.portMode],['Native / untagged VLANs',s.untaggedVLANs||s.nativeVLAN],['Tagged / allowed VLANs',s.taggedVLANs||s.allowedVLANs],['Voice VLAN',s.voiceVLAN],['Aggregation',s.aggregate],['Parent interface',s.parent],['PoE',s.poe]].filter(function(f){return f[1]!==undefined&&f[1]!=='';}).map(function(f){return '<span class="map-fact"><span>'+h(f[0])+'</span><strong>'+h(summaryValue(f[1]))+'</strong></span>';}).join('');}
  function switchMapRegions(groups,draw,full){
    var physical=[],logical=[],seen=new Set();function gather(g){var r=g.node.record,s=r.summary;if(seen.has(r.id))return;seen.add(r.id);(/physical|ethernet|port/i.test(s.interfaceType||'')&&!/logical|svi|aggregate|aggregation|stack/i.test(s.interfaceType||'')?physical:logical).push({node:g.node,context:g.context,children:[]});g.children.forEach(gather);}groups.forEach(gather);
    function port(g){var r=g.node.record,s=r.summary,native=s.untaggedVLANs||s.nativeVLAN,tagged=s.taggedVLANs||s.allowedVLANs,description=[r.name,s.comment,s.portMode,native?'Native / untagged VLANs '+native:'',tagged?'Tagged / allowed VLANs '+tagged:'',s.ip,s.network,s.voiceVLAN?'Voice VLAN '+s.voiceVLAN:'',s.aggregate?'Aggregation '+s.aggregate:'',s.status].filter(Boolean).join(' / ');return '<button class="switch-port'+(s.status==='Disabled'?' port-disabled':'')+'" data-record="'+h(r.id)+'" title="'+h(description)+'" aria-label="Inspect '+h(description)+'"><span class="switch-port-title">'+interfaceKindIcon(r)+'<strong>'+h(r.name)+'</strong></span><span class="switch-port-mode">'+h(s.portMode||s.interfaceType||'Switch port')+'</span><span><small>Untagged</small> '+h(native===undefined||native===''?'Not specified':short(summaryValue(native),30))+'</span><span><small>Tagged</small> '+h(tagged===undefined||tagged===''?'Not specified':short(summaryValue(tagged),30))+'</span>'+(s.ip?'<span class="switch-port-address">'+h(s.ip)+'</span>':'')+(s.network?'<span class="switch-port-network">'+h(s.network)+'</span>':'')+(s.voiceVLAN?'<span><small>Voice</small> '+h(s.voiceVLAN)+'</span>':'')+(s.poe?'<span><small>PoE</small> '+h(s.poe)+'</span>':'')+(s.status==='Disabled'?'<span class="switch-port-disabled">Administratively disabled</span>':'')+(s.aggregate?'<span><small>Group</small> '+h(s.aggregate)+'</span>':'')+'</button>';}
    var logicalRows=full?logical:logical.slice(0,6),physicalRows=full?physical:physical.slice(0,24);
    return (logical.length?'<section class="map-region switch-map-region"><h3>VLAN interfaces, routing and logical links</h3><div class="interface-map-grid">'+logicalRows.map(function(g){return draw(g,0);}).join('')+'</div>'+(logicalRows.length<logical.length?'<button class="quiet-button" data-view="topology">View all '+logical.length+' logical interfaces</button>':'')+'</section>':'')+(physical.length?'<section class="map-region switch-map-region"><h3>Physical switch ports <span class="port-grid-count">'+physicalRows.length+' of '+physical.length+'</span></h3><div class="switch-ports-grid">'+physicalRows.map(port).join('')+'</div>'+(physicalRows.length<physical.length?'<button class="button small map-more" data-view="topology">View all '+physical.length+' physical ports</button>':'')+'</section>':'');
  }
  function matrixPanel(){return '<section class="panel"><div class="panel-head"><div><h2 class="panel-title">Configured access rules by zone</h2><p class="panel-subtitle">Source zones on rows / destination zones on columns</p></div>'+chip(count('policies')+' rules','purple')+'</div>'+matrixContent()+'</section>';}
  function matrixContent(){
    var rs=records('policies'),zoneSet=new Set();
    rs.forEach(function(r){policySelectors(r,'from').concat(policySelectors(r,'to')).forEach(function(z){zoneSet.add(z);});});
    var zones=Array.from(zoneSet).sort(),matrix=[];
    function totals(rows){return {allow:rows.filter(function(r){return r.summary.action==='Allow';}).length,deny:rows.filter(function(r){return /^(?:Deny|Discard|Reject)$/.test(r.summary.action);}).length,other:rows.filter(function(r){return !/^(?:Allow|Deny|Discard|Reject)$/.test(r.summary.action);}).length};}
    var total=totals(rs);
    if(!rs.length)return '<div class="empty-mini">No access rule records were recognized. Original settings remain available.</div>';
    if(zones.length>35)return '<div class="empty-mini">There are '+zones.length+' zone labels. Use the access rule table to filter this configuration.</div>';
    matrix.push('<div class="matrix-totals" aria-label="Configuration rule totals"><span class="matrix-allow">Allow <strong>'+total.allow+'</strong></span><span class="matrix-deny">Deny <strong>'+total.deny+'</strong></span>'+(total.other?'<span>Other / unspecified <strong>'+total.other+'</strong></span>':'')+'<small>Deny includes discard and reject actions</small></div>');
    matrix.push('<div class="matrix-wrap"><table class="matrix"><thead><tr><th scope="col">SOURCE / DEST.</th>'+zones.map(function(z){return '<th scope="col">'+h(z)+'</th>';}).join('')+'</tr></thead><tbody>');
    zones.forEach(function(src){
      matrix.push('<tr><th scope="row">'+h(src)+'</th>');
      zones.forEach(function(dst){
        var rules=rs.filter(function(r){return selectorMatches(r,'from',src)&&selectorMatches(r,'to',dst);});
        var counts=totals(rules),allow=counts.allow>0,deny=counts.deny>0,label=src+' to '+dst+': '+counts.allow+' allow, '+counts.deny+' deny'+(counts.other?', '+counts.other+' other / unspecified':'')+' / '+rules.length+' configured rules';
        matrix.push('<td><button class="'+(rules.length?'has-rules':'')+(deny?(allow?' mixed':' deny'):'')+'" data-matrix-src="'+h(src)+'" data-matrix-dst="'+h(dst)+'" title="'+h(label)+'" aria-label="'+h(label)+'">'+(rules.length?'<span class="matrix-allow">Allow <strong>'+counts.allow+'</strong></span><span class="matrix-deny">Deny <strong>'+counts.deny+'</strong></span>'+(counts.other?'<span class="matrix-other">Other <strong>'+counts.other+'</strong></span>':''):'<span class="matrix-empty">No rules</span>')+'</button></td>');
      });matrix.push('</tr>');
    });
    matrix.push('</tbody></table><p class="matrix-caption">Counts include enabled and disabled rules. This matrix does not evaluate rule order, implicit rules, schedules, or effective access.</p></div>');return matrix.join('');
  }
  // Long interface lists read as ranges (Gi1/0/1-30) with a count; the full list stays
  // in the tooltip. Other values are left untouched.
  function compactPortList(value){
    var items=String(value||'').split(/\s*,\s*/).filter(Boolean);if(items.length<7)return null;
    var short={gigabitethernet:'Gi',tengigabitethernet:'Te',twentyfivegige:'Twe',fortygigabitethernet:'Fo',hundredgige:'Hu',fastethernet:'Fa','port-channel':'Po',ethernet:'Eth'};
    var groups=new Map(),order=[];
    items.forEach(function(name){var m=String(name).match(/^(.*?)(\d+)$/);if(!m){order.push({text:name});return;}var prefix=m[1].replace(/^([A-Za-z-]+)/,function(word){return short[word.toLowerCase()]||word;});if(!groups.has(prefix)){groups.set(prefix,[]);order.push({prefix:prefix});}groups.get(prefix).push(Number(m[2]));});
    var parts=[];order.forEach(function(o){if(o.text){parts.push(o.text);return;}var nums=groups.get(o.prefix).sort(function(a,b){return a-b;}),start=nums[0],prev=nums[0];for(var i=1;i<=nums.length;i++){var n=nums[i];if(n===prev+1){prev=n;continue;}parts.push(o.prefix+(start===prev?start:start+'-'+prev));start=prev=n;}});
    return {count:items.length,text:parts.join(', ')};
  }
  function col(key,label,options){return Object.assign({key:key,label:label},options||{});}
  var columns={
    interfaces:[col('name','Interface'),col('zone','Zone',{ref:'zones'}),col('ip','IP address',{mono:true}),col('mask','Subnet mask',{mono:true}),col('vlan','VLAN'),col('parent','Parent',{ref:'interfaces'}),col('mode','Mode / type'),col('status','Admin state',{badge:true}),col('comment','Description')],
    zones:[col('name','Zone'),col('type','Exported type'),col('interfaces','Assigned interfaces'),col('gav','Antivirus / profile',{badge:true}),col('ips','IPS / profile',{badge:true}),col('cfs','Filtering / profile',{badge:true})],
    policies:[col('index','Record'),col('name','Rule / comment'),col('ipVersion','IP version'),col('sourceZone','From',{ref:'zones'}),col('destinationZone','To',{ref:'zones'}),col('source','Source',{ref:'addresses'}),col('destination','Destination',{ref:'addresses'}),col('service','Service',{ref:'services'}),col('action','Action',{badge:true}),col('status','Configured state',{badge:true})],
    nat:[col('name','Policy / comment'),col('ipVersion','IP version'),col('source','Original source',{ref:'addresses'}),col('translatedSource','Translated source',{ref:'addresses'}),col('destination','Original destination',{ref:'addresses'}),col('translatedDestination','Translated destination',{ref:'addresses'}),col('service','Original service',{ref:'services'}),col('translatedService','Translated service',{ref:'services'}),col('inbound','Inbound',{ref:'interfaces'}),col('outbound','Outbound',{ref:'interfaces'}),col('status','Configured state',{badge:true})],
    addresses:[col('name','Object name'),col('kind','Type'),col('ipVersion','IP version'),col('value','Address / members',{mono:true}),col('secondary','Mask / prefix / range end',{mono:true}),col('zone','Zone',{ref:'zones'}),col('network','Network',{mono:true})],
    services:[col('name','Object name'),col('kind','Type'),col('protocol','Protocol'),col('ports','Ports / values',{mono:true}),col('members','Members')],
    identities:[col('name','Account'),col('role','Account type'),col('authMethod','Authentication'),col('groups','Groups'),col('email','Email'),col('status','Account state',{badge:true})],
    routes:[col('name','Routing record'),col('source','Source',{ref:'addresses'}),col('destination','Destination',{ref:'addresses',mono:true}),col('gateway','Gateway',{ref:'addresses',mono:true}),col('interface','Interface',{ref:'interfaces'}),col('metric','Metric'),col('nextHopCount','Next hops'),col('status','Configured state',{badge:true})],
    vpn:[col('name','VPN configuration'),col('peer','Gateway / peer',{mono:true}),col('local','Local network',{ref:'addresses'}),col('remote','Remote network',{ref:'addresses'}),col('status','Configured state',{badge:true})],
    raw:[col('key','Original field',{mono:true}),col('value','Value',{mono:true}),col('category','Category'),col('recordName','Record')],
    ips:[col('name','IP value',{mono:true}),col('category','Category'),col('recordName','Record'),col('context','Referenced fields')],
    compare:[col('key','Original field',{mono:true}),col('kind','Change',{badge:true}),col('category','Category'),col('before','Current configuration',{diff:true}),col('after','Comparison file',{diff:true})]
  };
  columns.vlans=[col('vlan','VLAN ID'),col('vlanName','VLAN name'),col('ip','IP address',{mono:true,optional:true}),col('network','Network',{mono:true,optional:true}),col('untaggedPorts','Untagged ports',{wrap:true,optional:true}),col('taggedPorts','Tagged ports',{wrap:true,optional:true}),col('voice','Voice VLAN',{optional:true}),col('status','Configured state',{badge:true,optional:true})];
  var genericColumns=[col('name','Setting'),col('status','Configured state',{badge:true,optional:true}),col('preview','At a glance',{wrap:true})];
  var sdwanColumns={
    members:[col('name','Member link'),col('zone','SD-WAN zone',{ref:'zones'}),col('interface','Interface',{ref:'interfaces'}),col('gateway','Configured gateway',{wrap:true}),col('ipv6Gateway','IPv6 gateway',{wrap:true}),col('interfaceAddresses','Interface addresses / networks',{wrap:true}),col('priority','Priority'),col('cost','Cost'),col('status','Member state',{badge:true})],
    checks:[col('name','Health check'),col('targets','Probe targets',{wrap:true}),col('protocol','Protocol'),col('memberSelection','Member selection',{wrap:true}),col('detectMode','Measurement mode'),col('interval','Interval (ms)'),col('timeout','Timeout (ms)')],
    thresholds:[col('name','SLA target'),col('healthCheck','Health check'),col('latency','Latency limit (ms)'),col('jitter','Jitter limit (ms)'),col('packetLoss','Packet loss limit (%)'),col('mos','MOS limit'),col('metrics','Selected metrics')],
    rules:[col('name','Traffic rule'),col('selectionMode','Selection strategy'),col('source','Source',{ref:'addresses'}),col('destination','Destination',{ref:'addresses'}),col('memberPreference','Preferred members',{ref:'sdwan'}),col('zonePreference','Preferred zones',{ref:'zones'}),col('slaTargets','SLA targets',{ref:'sdwan'}),col('status','Rule state',{badge:true})],
    settings:[col('name','SD-WAN settings'),col('status','Configured state',{badge:true}),col('memberCount','Members'),col('checkCount','Health checks'),col('ruleCount','Traffic rules'),col('algorithm','Load distribution')]
  };
  function entryRow(e){return {id:'entry:'+e.ordinal,recordId:e.recordId,type:'entry',name:e.key,category:e.category,fields:[e],summary:{key:e.key,value:e.value,category:e.category,recordName:recordById(e.recordId)?.name||e.recordId}};}
  function recordById(id){
    if(!state.model)return null;
    if(!state.recordMap)state.recordMap=new Map(state.model.records.map(function(r){return [r.id,r];}));
    return state.recordMap.get(id)||state.ipRecords.find(function(r){return r.id===id;})||null;
  }
  function rowValue(r,column,plainReference){
    var key=column.key,s=displaySummary(r),value;
    if(key.startsWith('live:'))return r.category==='interfaces'?liveValue(r,key.slice(5)):'';
    if(key.startsWith('feature:')){var fact=window.SWFeatures.facts(r).find(function(f){return f.label===key.slice(8);});return fact?C.redactValue(fact.label,featureValue(r,fact),state.hideSensitive):'';}
    if(key==='index')value=s.ruleId|| (r.index==='global'?'Global':'#'+r.index);
    else if(key==='interfaces'&&r.category==='network'&&networkSection(r)==='dns')value=s.interfaces||s.interface;
    else if(key==='servers'&&r.category==='network')value=s.servers||s.relayTargets||s.relayServers||s.server;
    else if(r.category==='interfaces'&&key==='interfaceType'&&interfaceStack(r))value=interfaceStack(r).technology+' stacking port';
    else if(r.category==='interfaces'&&key==='portMode'&&interfaceStack(r))value='Stacking';
    else if(r.category==='interfaces'&&['nativeVLAN','untaggedVLANs','taggedVLANs','voiceVLAN'].includes(key)&&interfaceStack(r))value='';
    else if(key==='nativeVLAN'&&r.category==='interfaces'&&switchMode())value=s.nativeVLAN||s.accessVLAN;
    else if(key==='interfaces'&&r.category==='switching')value=s.interfaces||s.members;
    else if(key==='vlanName')value=s.vlanName||s.label||s.name||r.name;
    else if(key==='scope')value=r.scope||recordById(r.recordId)?.scope||'';
    else if(key==='name')value=r.type==='entry'?r.name:recName(r);
    else if(key==='category'){var ci=categoryInfo(s.category||r.category);value=ci?ci.label:s.category||r.category;}
    else if(key==='recordName')value=s.recordName||recordById(r.recordId)?.name||r.recordId;
    else if(key==='context'&&r.category==='ip')value=r.fields.map(function(e){return e.key;}).join(', ');
    else if(key==='interfaces'&&r.category==='zones')value=zoneInterfaces(r).map(function(i){return i.name;}).join(', ')||'None recognized';
    else if(key==='interfaceAddresses'&&r.category==='zones')value=interfaceValues(zoneInterfaces(r),false);
    else if(key==='networks'&&r.category==='zones')value=s.networks||interfaceValues(zoneInterfaces(r),true);
    else if(key==='routeType')value=s.routeType||(/policy|pbr/i.test(r.family)?'Policy route':/static/i.test(r.family)?'Static route':'Routing settings');
    else if(key==='gateway'&&r.category==='routes'&&s.primaryGateway)value='';
    else if(r.category==='interfaces'&&['ip','mask','network','gateway'].includes(key)&&!s.ip){var saved=storedInterfaceAddresses(r).filter(function(a){return hasDetailValue(a[key]);});value=saved.length?saved.map(function(a){return a[key]+(saved.length>1?' ('+a.label+')':'');}).join('; '):s[key]||'';}
    else if(key==='parent'&&r.category==='interfaces'){var node=state.interfaceNodes.get(r.id);value=node&&node.parent?node.parent.record.name:s.parent==='-1'?'None':s.parent;}
    else if(key==='vlan'&&r.category==='interfaces'){var node=state.interfaceNodes.get(r.id);value=node?node.vlanTag:s.vlan;if(value==='0')value='None';}
    else if(key==='preview'){var useful=keySettings(r);value=useful.length?useful.slice(0,3).map(function(f){return f.label+': '+f.value;}).join('; '):r.fields.slice(0,3).map(function(e){return e.key+' = '+C.redactValue(e.key,e.value,state.hideSensitive);}).join('; ');}
    else if(key==='memberCount')value=s.memberCount!==undefined?s.memberCount:s.dynamicFilter?'Dynamic':groupMembers(r).length;
    else if(key==='memberPreference')value=(r.references&&r.references.sdwanMembers||[]).map(function(id){var ref=C.resolve(state.model,'sdwan',id,'',r.scope);return ref?ref.name:id;}).join(', ')||s.memberPreference;
    else if(key==='members')value=groupMembers(r).join(', ');
    else if(key==='value'&&r.type==='entry')value=C.redactValue(r.fields[0].key,s.value,state.hideSensitive);
    else if(key==='value'&&r.category==='addresses'&&s.kind==='Group')value=s.members||'See original fields';
    else if(key==='secondary'&&r.category==='addresses'&&['Group','Host','FQDN'].includes(s.kind))value='Not applicable';
    else value=s[key]===undefined?'':s[key];
    if(column.ref&&value!==''&&value!==undefined&&value!==null){
      if(r.category==='nat'&&column.ref==='interfaces'&&(value==='-1'||value==='4294967295'))return 'Any';
      var ref=C.resolve(state.model,column.ref,value,r.summary&&r.summary.ipVersion,r.scope);
      if(!ref&&column.key==='ikeGateways')ref=resolveIKE(value,r.scope);
      if(!ref&&r.category==='routes'&&column.ref==='interfaces')ref=C.resolve(state.model,'zones',value,'',r.scope);
      if(ref)return plainReference?ref.name+(['primaryGateway','backupGateway'].includes(key)?' / '+recordPreview(ref):''):ref;
    }
    return value===null||value===undefined?'':String(value);
  }
  function makeCell(r,column){
    var value=rowValue(r,column,false);
    if(column.ref&&vendorMode()&&!['primaryGateway','backupGateway'].includes(column.key)){var key={memberPreference:'sdwanMembers',zonePreference:'zones',slaTargets:'slaThresholds'}[column.key]||column.key,list=r.references&&r.references[key]||(column.key==='sourceZone'?r.matches&&r.matches.sourceZones:column.key==='destinationZone'?r.matches&&r.matches.destinationZones:null);if(list&&list.length)return '<span class="multi-reference">'+list.map(function(v){var ref=C.resolve(state.model,column.ref,v,r.summary.ipVersion,r.scope);return ref?'<button class="table-link" data-record="'+h(ref.id)+'">'+h(ref.name)+'</button>':'<span>'+h(v)+'</span>';}).join('<span>, </span>')+'</span>';}
    if(typeof value==='object')return '<button class="table-link" data-record="'+h(value.id)+'">'+h(short(value.name,45))+'</button>'+(['primaryGateway','backupGateway'].includes(column.key)?'<small class="cell-reference-preview">'+h(recordPreview(value))+'</small>':'');
    if(!value)return '<span class="data-muted">'+(r.category==='interfaces'&&['ip','mask'].includes(column.key)&&r.summary.mode==='Unassigned'?'Not assigned':'Not specified')+'</span>';
    if(column.key==='name'&&r.category==='interfaces')return interfaceKindIcon(r)+h(short(value,95));
    if(column.badge)return statusChip(value);
    if(column.wrap){var compact=compactPortList(value);return compact?'<span class="cell-wrap port-list" title="'+h(value)+'"><strong>'+compact.count+'</strong> '+h(compact.text)+'</span>':'<span class="cell-wrap">'+h(value)+'</span>';}
    if(r.category==='interfaces'&&['ip','mask'].includes(column.key)&&r.summary[column.key==='ip'?'ipSource':'maskSource'])return '<span title="Source: '+h(r.summary[column.key==='ip'?'ipSource':'maskSource'])+'">'+h(value)+'</span>';
    return h(short(value,column.diff?220:95));
  }
  function searchable(r){
    if(r.type==='entry')return r.fields[0].key+' '+C.redactValue(r.fields[0].key,r.fields[0].value,state.hideSensitive)+' '+r.summary.recordName;
    if(state.view==='compare')return r.key+' '+r.kind+' '+r.category+' '+r.before+' '+r.after;
    return (r.name||'')+' '+Object.keys(r.summary||{}).map(function(key){return C.redactValue(key,summaryValue(r.summary[key]),state.hideSensitive);}).join(' ')+' '+(r.fields||[]).map(function(e){return e.key+' '+C.redactValue(e.key,e.value,state.hideSensitive);}).join(' ');
  }
  function configuredIPRows(){
    var result=[],interfaces=records('interfaces'),seen=new Set();
    interfaces.concat(records('vlans')).forEach(function(r){
      var candidates=(r.addresses||[]).concat(String(r.summary.ip||'').split(/[,;\s]+/).filter(Boolean).map(function(ip){return {ip:ip,mask:r.summary.mask,network:r.summary.network};}),r.category==='interfaces'&&(!state.model.meta.vendorId||state.model.meta.vendorId==='sonicwall')?storedInterfaceAddresses(r).filter(function(a){return !/snapshot/i.test(a.label);}):[]);
      candidates.forEach(function(a){var pair=String(a.ip||'').split('/'),ip=pair[0],mask=a.mask||pair[1]||'';if(!ip||ip==='0.0.0.0'||ip==='255.255.255.255'||/^0*(?::0*)+$/.test(ip)||C.ipv4(ip)===null&&!C.ipv6(ip))return;
        var svi=r.category==='vlans'&&interfaces.find(function(p){return p.scope===r.scope&&p.summary.vlan===r.summary.vlan&&((p.addresses||[]).some(function(v){return v.ip.split('/')[0]===ip;})||String(p.summary.ip||'').split(/[,;\s]+/).includes(ip));}),owner=svi||r,key=(owner.scope||'global')+'|'+owner.id+'|'+ip;if(seen.has(key))return;seen.add(key);
        var network=a.network||C.subnet(ip,mask)||'',stateLabel=owner.summary.status==='Disabled'?'Disabled':owner.summary.mode==='Unassigned'?'Unassigned':'Configured';result.push({id:'assigned:'+owner.id+':'+ip,recordId:owner.id,category:'ip',name:ip,fields:owner.fields,scope:owner.scope,summary:{recordName:recName(owner),category:owner.category,usage:a.kind||a.label||(owner.summary.vlan?'VLAN interface address':'Interface address'),mask:mask,network:network,status:stateLabel,context:'',ipVersion:ip.includes(':')?'IPv6':'IPv4'}});
      });
    });return result;
  }
  function ipWorkspaceRows(){return configuredIPRows();}
  function ipWorkspaceControls(){return '';}
  function wanSummaryPanel(){
    var sd=allRecords('sdwan'),failover=records('network').filter(function(r){return r.family==='wan-failover';});if(!sd.length&&!failover.length)return '';
    var settings=sd.filter(function(r){return recordTab(r)==='settings';}),parts=[];
    if(sd.length){parts.push('<div class="summary-strip">'+[{id:'members',label:'Members'},{id:'checks',label:'Health checks'},{id:'thresholds',label:'SLA thresholds'},{id:'rules',label:'Traffic rules'}].filter(function(t){return sd.some(function(r){return recordTab(r)===t.id;});}).map(function(t){var n=sd.filter(function(r){return recordTab(r)===t.id;}).length;return '<button class="summary-pill" data-wan-tab="'+t.id+'">'+h(t.label)+'<strong>'+n+'</strong></button>';}).join('')+'</div>');}
    if(failover.length)parts.push('<div class="record-list">'+failover.map(recordListButton).join('')+'</div>');
    return '<section class="panel wan-summary"><div class="panel-head"><h2 class="panel-title">SD-WAN and WAN failover</h2></div>'+parts.join('')+'</section>';
  }
  function contextSourceSpec(){
    if(state.view==='overview')return {title:'Configuration overview',rows:state.model.records.filter(inScope)};
    if(state.view==='deviceinfo')return {title:'Device information',rows:records('system').filter(function(r){return r.family==='device'||r.summary.model||r.summary.deviceName;})};
    if(state.view==='findings')return {title:'Findings / affected configuration',rows:Array.from(new Set(configurationFindings().flatMap(function(f){return f.recordIds;}))).map(recordById).filter(Boolean)};
    if(state.view==='topology')return {title:'Interface map',rows:records('interfaces').concat(records('zones'),records('links'),records('vlans'))};
    if(state.view==='matrix')return {title:'Policy matrix',rows:records('policies').concat(records('zones'))};
    if(categoryInfo(state.view))return {title:categoryInfo(state.view).label,rows:allRecords(state.view)};
    return tableSpec();
  }
  function tableSpec(){
    var id=state.view,rows,title,cols=columns[id]||genericColumns;
    if(categoryInfo(id)&&/^feature-/.test(activeTab()||'')){
      rows=records(id).filter(function(r){return recordTab(r)===activeTab();});var labels=new Set();rows.forEach(function(r){window.SWFeatures.facts(r).forEach(function(f){labels.add(f.label);});});
      return {rows:rows,columns:[col('name','Configuration')].concat(Array.from(labels,function(label){return col('feature:'+label,label);})),title:(availableTabs(id).find(function(t){return t.id===activeTab();})||{}).label||'Configuration',filter:null};
    }
    if(categoryInfo(id)&&activeTab()==='related'){
      rows=relatedSettingGroups(id).flatMap(function(g){return g.rows;});
      var fields=new Map();rows.forEach(function(r){relatedSettingFields(r).forEach(function(f){if(!fields.has(f.key))fields.set(f.key,f.label);});});
      return {rows:rows,columns:[col('name','Configuration')].concat(Array.from(fields,function(f){return col(f[0],f[1]);})),title:'Related settings',filter:null};
    }
    if(id==='raw'||id==='search'){
      rows=state.model.entries;
      if(id==='search'){
        var terms=state.globalQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
        rows=rows.filter(function(e){var text=(e.key+' '+C.redactValue(e.key,e.value,state.hideSensitive)).toLowerCase();return terms.every(function(term){return text.includes(term);});});
      }
      rows=rows.map(entryRow);title=id==='search'?'Matching fields':'Original configuration fields';cols=columns.raw;
    }else if(id==='ips'){rows=ipWorkspaceRows();title='Device IP addresses';cols=[col('name','IP address',{mono:true}),col('recordName','Configured on / used by'),col('usage','Use'),col('mask','Prefix / mask'),col('network','Local subnet',{mono:true}),col('status','Configured state',{badge:true}),col('context','Source fields',{wrap:true})];cols=cols.filter(function(c){return c.key!=='context';});}
    else if(id==='compare'){
      rows=C.compare(state.model,state.comparison,state.hideSensitive).map(function(r){return Object.assign(r,{id:'diff:'+r.key,summary:r});});title='Field-level changes';
    }else {rows=sectionPrimaryRecords(id).filter(function(r){return !r.summary.featureRoot;});title=id==='routes'?'Routes':categoryInfo(id)?.label||'Configuration records';}
    if(id!=='compare')rows=rows.filter(inScope);
    if(recordTabs[id]&&recordTabs[id].length&&activeTab()){
      rows=rows.filter(function(r){return recordTab(r)===activeTab();});
      title=categoryInfo(id).label+' / '+availableTabs(id).find(function(t){return t.id===activeTab();}).label;
      if(activeTab()==='groups'){cols=[col('name','Group name'),col('memberCount','Members'),col('members','Member names'),col(id==='identities'?'vpnAccess':'comment',id==='identities'?'VPN access':'Description')];if(id==='addresses')cols.splice(3,0,col('dynamicFilter','Dynamic filter'));}
      if(id==='identities'&&activeTab()==='authentication')cols=[col('name','Authentication settings'),col('kind','Type'),col('server','Server'),col('port','Port'),col('status','Configured state',{badge:true}),col('preview','Key settings')];
      if(id==='sdwan')cols=sdwanColumns[activeTab()];
      if(id==='switching')cols=[col('name','Configuration'),col('interfaces','Member interfaces',{wrap:true,optional:true}),col('mode','Mode',{optional:true}),col('priority','Priority',{optional:true}),col('status','Configured state',{badge:true,optional:true}),col('preview','At a glance',{wrap:true})];
      if(id==='switching'&&activeTab()==='stack')cols=[col('name','Stack member / configuration'),col('model','Model'),col('interfaces','Stacking ports',{ref:'interfaces',wrap:true}),col('priority','Priority',{optional:true}),col('status','Configured state',{badge:true,optional:true})];
      if(id==='links')cols=[col('name','Interface group'),col('kind','Type'),col('interfaces','Member interfaces',{ref:'interfaces'}),col('protocol','Protocol'),col('allowedVLANs','Allowed VLAN tags',{wrap:true}),col('networks','Associated networks',{wrap:true}),col('hardwareSwitch','Hardware parent'),col('intraSwitchPolicy','Member traffic policy')];
    }
    if(id==='acls')cols=[col('name','Access control list'),col('aclType','Type'),col('entries','Entries'),col('interfaces','Applied to',{ref:'interfaces'}),col('comment','Description',{optional:true})];
    if(id==='security')cols=[col('name','Profile / rule'),col('profileType','Type',{optional:true}),col('interfaces','Interfaces',{optional:true}),col('comment','Description',{optional:true})];
    if(id==='certificates')cols=[col('name','Certificate / profile'),col('subject','Subject',{optional:true}),col('issuer','Issuer',{optional:true}),col('expiry','Valid until',{optional:true})];
    if(id==='authentication')cols=[col('name','Authentication configuration'),col('authMethod','Method',{optional:true}),col('kind','Type',{optional:true}),col('server','Server',{optional:true}),col('members','Members',{optional:true}),col('preview','Settings',{wrap:true})];
    if(id==='deviceusers'||id==='identities'&&activeTab()!=='groups')cols=[col('name','Username'),col('kind','Account type'),col('role','Role',{optional:true}),col('profile','Access profile',{optional:true}),col('authMethod','Authentication',{optional:true}),col('groups','Groups',{optional:true}),col('status','Account state',{badge:true})];
    if(switchMode()&&id==='interfaces')cols=[col('name','Interface'),col('interfaceType','Type'),col('portMode','VLAN mode',{optional:true}),col('nativeVLAN','Native / PVID',{optional:true}),col('untaggedVLANs','Untagged VLANs',{wrap:true,optional:true}),col('taggedVLANs','Tagged VLANs',{wrap:true,optional:true}),col('voiceVLAN','Voice VLAN',{optional:true}),col('ip','IP address',{mono:true,optional:true}),col('network','Network',{mono:true,optional:true}),col('aggregate','Aggregation',{optional:true}),col('poe','PoE',{optional:true}),col('status','Admin state',{badge:true,optional:true}),col('comment','Description',{wrap:true,optional:true})];
    if(id==='dns')cols=[col('name','DNS configuration'),col('dns','DNS servers',{wrap:true,optional:true}),col('dns6','IPv6 DNS servers',{wrap:true,optional:true}),col('dnsHostname',activeTab()==='hosts'?'Hostname':'Server hostname',{wrap:true,optional:true}),col('ip','Host address',{wrap:true,optional:true}),col('target','Record target',{wrap:true,optional:true}),col('domain','Hostname / domain',{wrap:true,optional:true}),col('searchDomains','Search domains',{wrap:true,optional:true}),col('interfaces','Interfaces',{ref:'interfaces',wrap:true,optional:true}),col('preview','At a glance',{wrap:true})];
    if(id==='dhcp')cols=[col('name','Pool / reservation / relay'),col('interface','Interface',{ref:'interfaces',optional:true}),col('ranges','Address ranges',{wrap:true,optional:true}),col('start','Pool start',{optional:true}),col('end','Pool end',{optional:true}),col('gateway','Gateway',{optional:true}),col('servers','Relay destinations',{wrap:true,optional:true}),col('ip','Reserved IP address',{optional:true}),col('mac','MAC address',{optional:true}),col('dns','DNS servers',{wrap:true,optional:true}),col('status','Configured state',{badge:true,optional:true}),col('preview','At a glance',{wrap:true})];
    if(vendorMode()&&id==='zones')cols=[col('name','Zone'),col('type','Zone type',{optional:true}),col('interfaces','Assigned interfaces',{wrap:true}),col('interfaceAddresses','Interface IP addresses',{wrap:true}),col('networks','Interface networks',{wrap:true}),col('configuredGateways','Configured SD-WAN gateways',{wrap:true,optional:true}),col('intrazone','Intra-zone setting',{optional:true}),col('comment','Description',{optional:true})];
    if(vendorMode()&&id==='policies'){cols=cols.slice();var serviceColumn=cols.findIndex(function(c){return c.key==='service';});cols.splice(serviceColumn+1,0,col('applications','Applications',{wrap:true,optional:true}),col('users','Users / groups',{wrap:true,optional:true}),col('schedule','Schedule',{optional:true}));if(state.model.meta.vendorId==='paloalto')cols.splice(2,0,col('rulebase','Rule section',{optional:true}),col('priority','Export order',{optional:true}));}
    if(id==='routes'){
      if(activeTab()==='settings')cols=[col('name','Protocol instance'),col('protocol','Protocol',{optional:true}),col('routerId','Router ID',{optional:true}),col('neighbors','Neighbors',{optional:true}),col('networks','Advertised networks',{optional:true}),col('interface','Interface',{ref:'interfaces',optional:true}),col('status','Configured state',{badge:true,optional:true}),col('preview','Settings',{wrap:true})];
      else if(activeTab()==='gateways')cols=[col('name','Gateway'),col('gatewayAddress','Gateway IP',{mono:true,optional:true}),col('gateway','Next hop',{ref:'addresses',mono:true,optional:true}),col('interface','Interface',{ref:'interfaces',optional:true}),col('status','Configured state',{badge:true,optional:true})];
      else cols=[col('destination','Destination',{ref:'addresses',mono:true}),col('gateway','Next hop',{ref:'addresses',mono:true,optional:true}),col('interface','Outgoing interface',{ref:'interfaces',optional:true}),col('virtualRouter','Virtual router',{optional:true}),col('mask','Subnet mask',{mono:true,optional:true}),col('metric','Metric',{optional:true}),col('administrativeDistance','Distance',{optional:true}),col('source','Source',{ref:'addresses',optional:true}),col('primaryGateway','Primary gateway',{ref:'routes',optional:true}),col('backupGateway','Backup gateway',{ref:'routes',optional:true}),col('configuredGateways','SD-WAN gateways',{wrap:true,optional:true}),col('routeType','Route type',{optional:true}),col('status','Configured state',{badge:true,optional:true}),col('name','Route name')];
    }
    if(id==='vpn')cols=[col('name','VPN'),col('vpnType','Type',{optional:true}),col('peer','Remote gateway',{mono:true,optional:true}),col('interfaces','Listening interfaces',{ref:'interfaces',optional:true}),col('interface','Interface',{ref:'interfaces',optional:true}),col('addressPools','Client address pools',{ref:'addresses',optional:true}),col('local','Local networks',{ref:'addresses',optional:true}),col('remote','Remote networks',{ref:'addresses',optional:true}),col('status','Configured state',{badge:true,optional:true})];
    if(state.model.meta.vendorId==='paloalto'&&id==='vpn')cols=[col('name','VPN configuration'),col('vpnType','Type'),col('remoteGateway','Remote gateway',{wrap:true}),col('ikeGateways','IKE gateway objects',{ref:'vpn',optional:true}),col('interface','Interface',{ref:'interfaces',optional:true}),col('localAddress','Local gateway address',{optional:true}),col('local','Local networks',{ref:'addresses',optional:true}),col('remote','Remote networks',{ref:'addresses',optional:true}),col('status','Configured state',{badge:true})];
    if(id==='addresses'&&activeTab()==='objects'&&!rows.some(function(r){return r.summary.zone&&r.summary.zone!=='Not specified';}))cols=cols.filter(function(c){return c.key!=='zone';});
    if(id==='services'&&activeTab()==='objects')cols=cols.filter(function(c){return c.key!=='members';});
    if(categoryInfo(id))cols=cols.filter(function(c){return !['preview','fields','family','recognized'].includes(c.key);});
    if(id==='interfaces'&&liveFor(state.model)){cols=cols.slice();cols.splice(1,0,col('live:link','Link (live)',{badge:true,optional:true}),col('live:neighbor','Connected to (live)',{optional:true}));cols=cols.concat([col('live:speed','Speed (live)',{optional:true}),col('live:hosts','Devices seen (live)',{optional:true}),col('live:errors','Errors (live)',{optional:true})]);}
    cols=cols.filter(function(c){return !c.optional&&!categoryInfo(id)||c.key==='name'||rows.some(function(r){return hasDetailValue(rowValue(r,c,true));});});
    // A state column that only ever says "Configured" adds nothing; real states (Disabled, Enabled) keep it.
    cols=cols.filter(function(c){if(c.key!=='status'||rows.length<2)return true;var seen=new Set(rows.map(function(r){return String(rowValue(r,c,true)||'');}));return !(seen.size===1&&/^(?:Configured|)$/i.test(Array.from(seen)[0]));});
    if(vendorMode()){cols=cols.slice();if(new Set(rows.map(function(r){return r.scope||recordById(r.recordId)?.scope||'';}).filter(Boolean)).size>1)cols.splice(1,0,col('scope','Context'));if(id==='interfaces'&&rows.some(function(r){return r.summary.additionalAddresses;}))cols.splice(5,0,col('additionalAddresses','Additional addresses',{wrap:true}));}
    var filter=null;
    if(['raw','search','ips'].includes(id))filter={key:'category',label:'All categories',values:Array.from(new Set(rows.map(function(r){return r.summary.category;}))).sort()};
    else if(id==='compare')filter={key:'kind',label:'All changes',values:['Added','Changed','Removed']};
    else if(id==='interfaces'&&switchMode())filter={key:'portMode',label:'All port modes',values:Array.from(new Set(rows.map(function(r){return r.summary.portMode;}).filter(Boolean))).sort()};
    else if(id==='interfaces'||id==='addresses')filter={key:'zone',label:'All zones',values:Array.from(new Set(rows.map(function(r){return r.summary.zone;}).filter(Boolean))).sort()};
    else if(rows.some(function(r){return r.summary.status&&r.summary.status!=='Not specified';}))filter={key:'status',label:'All states',values:Array.from(new Set(rows.map(function(r){return r.summary.status;}))).sort()};
    return {rows:rows,columns:cols,title:title,filter:filter};
  }
  function filteredRows(spec){
    var query=state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var rows=spec.rows.filter(function(r){
      var owner=interfaceOwner(r);if(owner&&state.view!=='raw'&&!listedInterface(owner,'table:'+state.view))return false;
      if(state.view==='policies'&&!ruleMatchesZones(r))return false;
      if(state.filter!=='all'&&spec.filter&&(r.summary[spec.filter.key]||r[spec.filter.key])!==state.filter)return false;
      if(state.ipVersionFilter!=='all'&&r.summary.ipVersion!==state.ipVersionFilter&&r.summary.ipVersion!=='Dual stack')return false;
      if(query.length){var text=searchable(r).toLowerCase();if(!query.every(function(q){return text.includes(q);}))return false;}
      return true;
    });
    if(state.sortKey){var col=spec.columns.find(function(c){return c.key===state.sortKey;})||spec.columns[0];rows=rows.slice().sort(function(a,b){return String(rowValue(a,col,true)).localeCompare(String(rowValue(b,col,true)),undefined,{numeric:true,sensitivity:'base'})*state.sortDir;});}
    return rows;
  }
  function dataTable(spec){
    if(state.view==='interfaces')return interfaceTable(spec);
    var fieldComparison=state.view==='compare'&&state.compareMode==='fields';
    var rows=filteredRows(spec),pages=Math.max(1,Math.ceil(rows.length/state.pageSize));state.page=Math.min(state.page,pages);
    state.currentTable={spec:spec,rows:rows};
    var start=(state.page-1)*state.pageSize,visible=rows.slice(start,start+state.pageSize);
    var filter=spec.filter?'<select class="select" id="table-filter" aria-label="'+h(spec.filter.label)+'"><option value="all">'+h(spec.filter.label)+'</option>'+spec.filter.values.map(function(v){var ci=categoryInfo(v);return '<option value="'+h(v)+'"'+(v===state.filter?' selected':'')+'>'+h(ci?ci.label:v)+'</option>';}).join('')+'</select>':'';
    if(spec.rows.some(function(r){return r.summary.ipVersion;}))filter+='<select class="select" id="ip-version-filter" aria-label="Filter by IP version"><option value="all">All IP versions</option>'+['IPv4','IPv6'].map(function(v){return '<option value="'+v+'"'+(state.ipVersionFilter===v?' selected':'')+'>'+v+'</option>';}).join('')+'</select>';
    var toolbar='<div class="toolbar">'+(state.view!=='raw'?unusedControl('table:'+state.view,Array.from(new Map(spec.rows.map(function(r){var owner=interfaceOwner(r);return owner?[owner.id,owner]:['',null];})).values()).filter(Boolean)):'')+'<label class="table-search">'+icon('search')+'<input id="table-query" type="search" value="'+h(state.query)+'" placeholder="Filter this table..." aria-label="Filter this table" autocomplete="off"></label>'+filter+'<span class="spacer"></span><span class="count-label">'+rows.length.toLocaleString()+' '+(state.view==='raw'||state.view==='search'?'fields':'records')+'</span><button class="button small" data-action="table-csv">'+icon('download')+'Export CSV</button></div>';
    var headers=spec.columns.map(function(c){return '<th scope="col"'+(state.sortKey===c.key?' aria-sort="'+(state.sortDir===1?'ascending':'descending')+'"':'')+'><button data-sort="'+h(c.key)+'">'+h(c.label)+icon('sort')+'</button></th>';}).join('');
    var body=visible.map(function(r){
      var recordId=r.recordId||r.id,detailAttr=state.view==='compare'?' data-diff-key="'+h(r.key)+'"':' data-record="'+h(recordId)+'"';
      return '<tr tabindex="0"'+(r.type==='entry'?' data-search-entry="'+state.model.entries.indexOf(r.fields[0])+'"':'')+detailAttr+(fieldComparison?' data-field-diff-kind="'+h(r.kind)+'"':'')+' aria-label="Inspect '+h(r.name||r.key||r.id)+'">'+spec.columns.map(function(c){return '<td class="'+(c.key==='name'?'name-cell ':'')+(c.mono?'mono ':'')+(c.diff?'diff-value':'')+'">'+makeCell(r,c)+'</td>';}).join('')+'</tr>';
    }).join('');
    var fieldMap=fieldComparison?'<span id="comparison-field-map-legend" class="comparison-map-description">Original field changes on this page only. Added is green, removed is red, changed is amber. Press anywhere and drag, or use arrows, Page Up/Down and Home/End.</span><div class="comparison-object-minimap comparison-field-minimap" role="slider" tabindex="0" aria-label="Original field change map — current page" aria-describedby="comparison-field-map-legend" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" title="Original fields on this page only: press anywhere and drag to scroll"><div class="comparison-object-map-markers"></div><span class="comparison-object-map-viewport" aria-hidden="true"></span></div>':'';
    return '<section class="panel data-panel"'+(activeTab()?' id="category-panel" role="region" aria-labelledby="page-title"':'')+'><div class="panel-head"><h2 class="panel-title">'+h(spec.title)+'</h2><button class="quiet-button" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Sensitive values hidden':'Sensitive values visible')+'</button></div>'+toolbar+
      (fieldComparison?'<div class="comparison-field-review">':'')+'<div class="data-wrap"'+(fieldComparison?' tabindex="0" role="region" aria-label="Original field differences"':'')+'><table class="data"><thead><tr>'+headers+'</tr></thead><tbody>'+body+'</tbody></table>'+
      (visible.length?'':emptyTable(spec))+'</div>'+fieldMap+(fieldComparison?'</div>':'')+
      '<div class="pagination"><span>'+(rows.length?(start+1)+' - '+Math.min(start+state.pageSize,rows.length):'0')+' of '+rows.length.toLocaleString()+'</span><div class="pagination-controls"><select class="select" id="page-size" aria-label="Rows per page"><option value="40"'+(state.pageSize===40?' selected':'')+'>40 / page</option><option value="100"'+(state.pageSize===100?' selected':'')+'>100 / page</option></select><button data-page="'+(state.page-1)+'" aria-label="Previous page"'+(state.page<=1?' disabled':'')+'>'+icon('left')+'</button><span>'+state.page+' / '+pages+'</span><button data-page="'+(state.page+1)+'" aria-label="Next page"'+(state.page>=pages?' disabled':'')+'>'+icon('chevron')+'</button></div></div></section>';
  }
  function emptyTable(spec){
    if(!spec.rows.length&&state.view==='compare')return '<div class="table-empty">'+icon('check')+'<div>No differences found</div><p>The parsed original fields match in these configurations.</p></div>';
    if(!spec.rows.length&&state.view==='search')return '<div class="table-empty">'+icon('search')+'<div>No matching records</div><p>No original fields match this search.</p><button class="button small" data-view="raw">Browse all original fields</button></div>';
    if(!spec.rows.length)return '<div class="table-empty">'+icon('info')+'<div>No records recognized in '+(state.scope?'this context':'this export')+'</div><p>The export may omit these settings, or they may be available only as original fields.</p><div class="detail-actions"><button class="button small" data-view="raw">All original fields</button><button class="button small" data-action="import-coverage">Import coverage</button></div></div>';
    return '<div class="table-empty">'+icon('search')+'<div>No matching records</div><p>'+(state.view==='policies'?'Try another zone pair or clear the filters.':'Clear the search or filters to see the imported records.')+'</p><button class="button small" data-action="reset-table-filters">Reset filters</button></div>';
  }
  function interfaceTable(spec){
    var matching=filteredRows(spec),ids=new Set(matching.map(function(r){return r.id;}));
    var active=!!state.query.trim()||state.filter!=='all',collapsed=active?state.searchCollapsedInterfaces:state.collapsedInterfaces;
    var comparator=state.sortKey?function(a,b){var column=spec.columns.find(function(c){return c.key===state.sortKey;})||spec.columns[0];return String(rowValue(a.node.record,column,true)).localeCompare(String(rowValue(b.node.record,column,true)),undefined,{numeric:true,sensitivity:'base'})*state.sortDir;}:null;
    function prune(node){
      var children=node.children.map(prune).filter(Boolean);
      if(comparator)children.sort(comparator);
      return ids.has(node.record.id)||children.length?{node:node,children:children,context:!ids.has(node.record.id)}:null;
    }
    var groups=state.interfaceTree.roots.map(prune).filter(Boolean);
    if(comparator)groups.sort(comparator);
    var pages=Math.max(1,Math.ceil(groups.length/state.pageSize));state.page=Math.max(1,Math.min(state.page,pages));
    var start=(state.page-1)*state.pageSize,visible=groups.slice(start,start+state.pageSize),allOrdered=[];
    function collect(g){if(!g.context)allOrdered.push(g.node.record);g.children.forEach(collect);}
    groups.forEach(collect);state.currentTable={spec:spec,rows:allOrdered};
    var filter='<select class="select" id="table-filter"'+(switchMode()&&!spec.filter.values.length?' hidden':'')+' aria-label="'+h(spec.filter.label)+'"><option value="all">'+h(spec.filter.label)+'</option>'+spec.filter.values.map(function(v){return '<option value="'+h(v)+'"'+(v===state.filter?' selected':'')+'>'+h(v)+'</option>';}).join('')+'</select>';
    var toolbar='<div class="toolbar interface-toolbar">'+unusedControl('table:interfaces',spec.rows)+'<label class="table-search">'+icon('search')+'<input id="table-query" type="search" value="'+h(state.query)+'" placeholder="Find interface, VLAN, IP, or description..." aria-label="Find interface, VLAN, IP, or description" autocomplete="off"></label>'+filter+'<button class="button small" data-action="clear-interface-filter"'+(!active?' disabled':'')+'>Clear filters</button><span class="spacer"></span><button class="button small" data-action="expand-interfaces">Expand all</button><button class="button small" data-action="collapse-interfaces">Collapse all</button><button class="button small" data-action="table-csv">'+icon('download')+'Export CSV</button></div>';
    var headers=spec.columns.map(function(c){return '<th scope="col"'+(state.sortKey===c.key?' aria-sort="'+(state.sortDir===1?'ascending':'descending')+'"':'')+'><button data-sort="'+h(c.key)+'">'+h(c.label)+icon('sort')+'</button></th>';}).join('');
    function draw(g,depth){
      var n=g.node,r=n.record,hasChildren=g.children.length>0,open=!mapClosed(r.id);
      if(!listedInterface(r,'table:interfaces'))return g.children.map(function(child){return draw(child,depth);}).join('');
      var label=n.children.length+' subinterface'+(n.children.length===1?'':'s');
      var toggle=hasChildren?'<button id="toggle-'+h(r.id)+'" class="interface-toggle'+(open?' expanded':'')+'" data-toggle-interface="'+h(r.id)+'" aria-expanded="'+open+'" aria-label="'+(open?'Collapse':'Expand')+' subinterfaces under '+h(r.name)+'" title="'+(open?'Collapse':'Expand')+' '+label+'">'+icon('chevron')+'</button>':'<span class="interface-toggle-spacer" aria-hidden="true"></span>';
      var body='<tr tabindex="0" class="interface-row '+(depth?'interface-child':'interface-parent')+(g.context?' context-row':'')+(n.unresolved?' unresolved-parent':'')+'" data-interface-id="'+h(r.id)+'" data-depth="'+depth+'" data-record="'+h(r.id)+'" aria-label="Inspect '+h(r.name)+(g.context?' (parent context)':'')+'">'+spec.columns.map(function(c){
        if(c.key==='name')return '<td class="name-cell"><div class="interface-name" style="--interface-depth:'+depth+'">'+toggle+'<button class="table-link" data-record="'+h(r.id)+'">'+interfaceKindIcon(r)+h(r.name)+'</button>'+(interfaceStack(r)?'<span class="interface-stack-tag">'+h(interfaceStack(r).technology+' '+interfaceStack(r).link)+'</span>':'')+(n.children.length?'<span class="interface-child-count" title="'+h(label)+'">'+n.children.length+'</span>':'')+(g.context?'<span class="context-label">Parent</span>':'')+(n.unresolved?'<span class="context-label unresolved-label" title="Parent: '+h(n.parentLabel)+'">Parent unavailable</span>':'')+'</div></td>';
        return '<td class="'+(c.mono?'mono ':'')+'">'+makeCell(r,c)+'</td>';
      }).join('')+'</tr>';
      if(open)body+=g.children.map(function(child){return draw(child,depth+1);}).join('');
      return body;
    }
    return '<section class="panel interface-panel" id="category-panel" role="region" aria-labelledby="page-title"><div class="panel-head"><div><h2 class="panel-title">Interfaces</h2><p class="panel-subtitle">'+matching.length+' '+(active?'matching':'configured')+' records / '+groups.length+' parent groups</p></div><button class="quiet-button" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Sensitive values hidden':'Sensitive values visible')+'</button></div>'+toolbar+
      '<div class="data-wrap"><table class="data interface-data"><thead><tr>'+headers+'</tr></thead><tbody>'+visible.map(function(g){return draw(g,0);}).join('')+'</tbody></table>'+(visible.length?'':emptyTable(spec))+'</div>'+
      '<div class="pagination"><span>'+matching.length+' '+(active?'matching':'configured')+' records / '+(groups.length?start+1:0)+' - '+Math.min(start+state.pageSize,groups.length)+' of '+groups.length+' parent groups</span><div class="pagination-controls"><select class="select" id="page-size" aria-label="Parent groups per page"><option value="40"'+(state.pageSize===40?' selected':'')+'>40 groups / page</option><option value="100"'+(state.pageSize===100?' selected':'')+'>100 groups / page</option></select><button data-page="'+(state.page-1)+'" aria-label="Previous page"'+(state.page<=1?' disabled':'')+'>'+icon('left')+'</button><span>'+state.page+' / '+pages+'</span><button data-page="'+(state.page+1)+'" aria-label="Next page"'+(state.page>=pages?' disabled':'')+'>'+icon('chevron')+'</button></div></div></section>';
  }
  function sectionSourceKey(){return state.view+':'+activeTab()+':'+state.scope;}
  function sectionSourcePanel(spec){
    if(['raw','search','compare'].includes(state.view)||!spec.rows.length)return '';
    var open=state.sourceSections.has(sectionSourceKey());if(!open)return '';
    return '<section class="panel section-source"><button class="panel-head source-section-toggle" data-action="toggle-section-source" aria-expanded="'+open+'"><span class="panel-title">Source configuration</span><span class="button small">'+(open?'Hide':'Show')+' source configuration</span></button>'+(open?(function(){
      var source=window.SWImporters.sectionConfigurationText(state.model,spec.rows,state.hideSensitive);
      return '<div class="technical-body"><p class="support-note">'+h(spec.title)+' · All '+spec.rows.length+' records, including hidden items. '+h(source.note)+'</p><div class="detail-actions">'+(source.text?'<button class="button small" data-action="copy-section-source">'+icon('copy')+'Copy configuration</button>':'')+'<button class="button small" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Show sensitive values':'Hide sensitive values')+'</button></div>'+(source.text?'<pre class="record-source-text">'+h(source.text)+'</pre>':'')+'</div>';
    })():'')+'</section>';
  }
  function tablePage(){
    var explanation=state.view==='policies'?ruleZoneControls():'';
    if(state.view==='raw')explanation='<div class="summary-strip"><span class="summary-pill">Parsed fields<strong>'+state.model.entries.length.toLocaleString()+'</strong></span><span class="summary-pill">Repeated keys<strong>'+state.model.warnings.duplicates+'</strong></span><span class="summary-pill">Unparsed fragments<strong>'+state.model.unparsed.length+'</strong></span><span class="summary-pill">URL decode issues<strong>'+state.model.warnings.malformedEncoding+'</strong></span></div>';
    var unparsed='';
    if(state.view==='raw'&&state.model.unparsed.length)unparsed='<button class="quiet-button unparsed-button" data-action="unparsed-details">Inspect '+state.model.unparsed.length+' unparsed fragments</button>';
    if(categoryInfo(state.view)&&/^live-/.test(activeTab()||''))return liveTabPanel(activeTab());
    var feature=/^feature-/.test(activeTab()||''),related=categoryInfo(state.view)&&(activeTab()==='related'||feature),spec=tableSpec();
    el.content.classList.toggle('related-subsection-view',!!related);
    if(related){state.currentTable={spec:spec,rows:spec.rows};return sectionSourcePanel(contextSourceSpec())+relatedSettingsPanel(feature?[{label:spec.title,rows:spec.rows}]:relatedSettingGroups(state.view));}
    return sectionSourcePanel(contextSourceSpec())+ipWorkspaceControls()+explanation+dataTable(spec)+unparsed;
  }
  function scopedNativeSections(){
    return state.nativeSections.map(function(section){var fields=section.fields.filter(function(e){return inScope(recordById(e.recordId)||e);});return Object.assign({},section,{fields:fields});}).filter(function(section){return section.fields.length;});
  }
  function selectedNativeSection(){var list=scopedNativeSections();return list.find(function(s){return s.id===state.nativeSection;})||list[0];}
  function nativeSectionSource(section){
    if(!section)return {text:'',note:''};
    // Original line entries are complete and already grouped by native context.
    if(/^(?:aruba-aos|aruba-cx|aruba-instant-on|cisco)$/.test(state.model.meta.vendorId))return {text:section.fields.map(function(e){return state.hideSensitive&&(C.secretKey(e.key)||C.secretKey(e.base)||C.secretKey(e.value))?'[REDACTED]':e.value;}).join('\n'),note:'Native commands in source order.'};
    return window.SWImporters.sectionConfigurationText(state.model,[section],state.hideSensitive);
  }
  function nativeSectionsPage(){
    var list=scopedNativeSections(),terms=state.query.toLowerCase().trim().split(/\s+/).filter(Boolean),shown=list.filter(function(s){var text=s.name+' '+s.scope+' '+s.fields.map(function(e){return e.key+' '+C.redactValue(e.key,e.value,state.hideSensitive);}).join(' ');return terms.every(function(t){return text.toLowerCase().includes(t);});}),selected=shown.find(function(s){return s.id===state.nativeSection;})||shown[0],source=nativeSectionSource(selected);if(selected){if(state.nativeSection!==selected.id)state.nativeSourceOpen=false;state.nativeSection=selected.id;}
    return '<div class="toolbar"><label class="table-search">'+icon('search')+'<input id="table-query" type="search" value="'+h(state.query)+'" placeholder="Find a section or setting" aria-label="Find a section or setting"></label><span class="count-label">'+shown.length+' sections</span></div><div class="native-section-layout"><section class="panel"><div class="record-list native-section-list">'+shown.map(function(s){return '<button class="record-list-item'+(selected&&s.id===selected.id?' active':'')+'" data-native-section="'+h(s.id)+'"><span><strong>'+h(s.name)+'</strong><small>'+s.fields.length+' fields'+(s.scope!=='global'?' / '+h(s.scope):'')+'</small></span></button>';}).join('')+(shown.length?'':'<p class="support-note">No matching sections.</p>')+'</div></section><section class="panel"><div class="panel-head"><h2 class="panel-title">'+h(selected?selected.name:'Configuration sections')+'</h2></div><div class="technical-body"><details id="native-source-details" class="technical-details record-source"'+(state.nativeSourceOpen?' open':'')+'><summary>Source configuration</summary><div class="technical-body"><div class="detail-actions"><button class="button small" data-action="copy-native-source">'+icon('copy')+'Copy configuration</button><button class="button small" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Show sensitive values':'Hide sensitive values')+'</button></div><p class="support-note">'+h(source.note)+'</p><pre class="record-source-text">'+h(source.text)+'</pre></div></details>'+nativeSettings(selected)+(selected?'<h3 class="detail-label">Related records</h3><div class="record-list">'+Array.from(new Set(selected.fields.map(function(e){return e.recordId;}))).map(recordById).filter(Boolean).map(recordListButton).join('')+'</div>':'')+'</div></section></div>';
  }
  function configurationText(){
    var cached=state.rawCache;
    if(cached&&cached.model===state.model&&cached.hidden===state.hideSensitive)return cached;
    var model=state.model,text;
    if(!model.meta.vendorId||model.meta.vendorId==='sonicwall'){
      text=model.entries.map(function(e){return e.key+' = '+C.redactValue(e.key,e.value,state.hideSensitive).replace(/\r/g,'\\r').replace(/\n/g,'\\n');}).join('\n');
      if(model.unparsed.length)text+='\n\n# Unparsed fragments\n'+(state.hideSensitive?'[Unparsed content hidden]':model.unparsed.map(function(p){return p.text;}).join('\n'));
    }else text=window.SWImporters&&window.SWImporters.configurationText?window.SWImporters.configurationText(model,state.hideSensitive):C.readable(model,state.hideSensitive);
    state.rawCache={model:model,hidden:state.hideSensitive,text:text,lines:text.split(/\r?\n/)};return state.rawCache;
  }
  function rawConfigurationPage(){
    var source=configurationText(),terms=state.rawQuery.toLowerCase().trim().split(/\s+/).filter(Boolean),matches=[];
    source.lines.forEach(function(line,index){if(!terms.length||terms.every(function(term){return line.toLowerCase().includes(term);}))matches.push({line:line,number:index+1});});
    var pageSize=500,pages=Math.max(1,Math.ceil(matches.length/pageSize));state.rawPage=Math.max(1,Math.min(state.rawPage,pages));var start=(state.rawPage-1)*pageSize,shown=matches.slice(start,start+pageSize);
    var note='Complete imported configuration, including all contexts. '+(state.hideSensitive?'Sensitive values are masked; formatting may be normalized.':'Sensitive values are visible.');
    if(!state.model.decodedText&&state.model.meta.vendorId!=='sonicwall')note+=' Original source formatting is unavailable in this saved snapshot.';
    return '<section class="panel raw-config-panel"><div class="panel-head"><div><h2 class="panel-title">Configuration text</h2><p class="panel-subtitle">'+h(state.model.meta.filename)+' / '+source.lines.length.toLocaleString()+' lines</p></div><button class="quiet-button" data-view="raw">All original fields '+icon('chevron')+'</button></div>'+
      '<div class="toolbar raw-config-toolbar"><label class="table-search">'+icon('search')+'<input id="raw-query" type="search" value="'+h(state.rawQuery)+'" placeholder="Find text in the configuration..." aria-label="Find text in the configuration"></label><button class="button small" data-action="raw-clear"'+(!terms.length?' disabled':'')+'>Clear search</button><button class="button small" data-action="raw-wrap" aria-pressed="'+state.rawWrap+'">'+(state.rawWrap?'Wrapping on':'Wrapping off')+'</button><button class="button small" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Show sensitive values':'Hide sensitive values')+'</button><button class="button small" data-action="raw-copy">'+icon('copy')+'Copy full config</button><button class="button small" data-action="raw-download">'+icon('download')+'Download text</button></div>'+
      '<p class="raw-config-note" role="note">'+h(note)+'</p><div class="raw-config-lines'+(state.rawWrap?' wrap-lines':'')+'" tabindex="0" role="region" aria-label="Plaintext configuration">'+(shown.length?shown.map(function(row){return '<div class="raw-text-line" data-line="'+row.number+'"><span class="raw-line-number" aria-hidden="true">'+row.number+'</span><span class="raw-line-text">'+h(row.line||' ')+'</span></div>';}).join(''):'<div class="empty-mini">No lines match this search.</div>')+'</div>'+
      '<div class="pagination"><span>'+(terms.length?matches.length.toLocaleString()+' matching lines / ':'')+(shown.length?start+1:0)+' - '+Math.min(start+pageSize,matches.length)+' of '+matches.length.toLocaleString()+' lines</span><div class="pagination-controls"><button data-raw-page="'+(state.rawPage-1)+'" aria-label="Previous configuration page"'+(state.rawPage<=1?' disabled':'')+'>'+icon('left')+'</button><span>'+state.rawPage+' / '+pages+'</span><button data-raw-page="'+(state.rawPage+1)+'" aria-label="Next configuration page"'+(state.rawPage>=pages?' disabled':'')+'>'+icon('chevron')+'</button></div></div></section>';
  }
  function comparisonLeftModel(){return state.compareLeftCleared?null:state.model;}
  function activateComparisonLeft(model){
    var saved={comparison:state.comparison,compareMode:state.compareMode,query:state.query,filter:state.filter,compareCategory:state.compareCategory,page:state.page,sortKey:state.sortKey,sortDir:state.sortDir,scope:state.scope,hideSensitive:state.hideSensitive};
    setModel(model);Object.assign(state,saved);if(state.scope&&!(model.meta.contexts||[]).includes(state.scope))state.scope='';state.compareLeftCleared=false;state.view='compare';
  }
  function mountObjectComparisonScroll(container){
    var results=container.querySelector('.comparison-object-results');if(!results)return;
    results.addEventListener('wheel',function(event){
      if(event.ctrlKey||event.shiftKey||!event.deltaY||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
      var nested=event.target.closest&&event.target.closest('.comparison-scroll');if(!nested||!results.contains(nested))return;
      var delta=event.deltaY*(event.deltaMode===1?24:event.deltaMode===2?results.clientHeight:1);
      // Chromium can clamp a fractional table boundary one pixel short and eat
      // the next gesture. Hand off only at that boundary, never inside the table.
      var edge=delta<0?nested.scrollTop<=2:nested.scrollTop+nested.clientHeight>=nested.scrollHeight-2;
      var room=delta<0?results.scrollTop>0:results.scrollTop+results.clientHeight<results.scrollHeight-1;
      if(edge&&room){results.scrollTop+=delta;event.preventDefault();}
    },{passive:false});
  }
  function comparisonModeControls(){
    return '<div class="compare-mode-toolbar" role="group" aria-label="Comparison mode"><button class="button'+(state.compareMode==='records'?' primary':'')+'" data-compare-mode="records" aria-pressed="'+(state.compareMode==='records')+'" title="Matched objects and their properties side by side">'+icon('layers')+'Config objects</button><button class="button'+(state.compareMode==='text'?' primary':'')+'" data-compare-mode="text" aria-pressed="'+(state.compareMode==='text')+'" title="Line-by-line text differences">'+icon('code')+'Config text / files</button><button class="button'+(state.compareMode==='migration'?' primary':'')+'" data-compare-mode="migration" aria-pressed="'+(state.compareMode==='migration')+'" title="Check that a new device has everything the old one had">'+icon('check')+'Migration validation</button><button class="button small" data-compare-mode="fields" aria-pressed="'+(state.compareMode==='fields')+'" title="All original field changes">Original fields</button><span class="chip">Read-only</span>'+'<button class="button small" data-action="compare-loaders-toggle" aria-expanded="'+(!state.compareLoadersCollapsed)+'">'+(state.compareLoadersCollapsed?'Show inputs':'Hide inputs')+'</button></div>';
  }
  function comparisonImportedModels(){return Array.from(new Set(workspace.concat([state.model,state.comparison]).filter(Boolean)));}
  function comparisonImportedAllowed(model,side){
    var other=side==='left'?state.comparison:comparisonLeftModel();
    return true;
  }
  function comparisonImportedButton(side,compact){
    return '<button type="button" class="button small comparison-use-imported'+(compact?' compact':'')+'" data-action="compare-use-imported" data-comparison-side="'+side+'" aria-label="Use imported configuration on the '+side+'" title="Choose a configuration already imported in this workspace"'+(comparisonImportedModels().length?'':' disabled')+'>Use imported</button>';
  }
  function showImportedComparison(side){
    if(!['left','right'].includes(side)||state.busy)return;
    var models=comparisonImportedModels(),current=side==='left'?comparisonLeftModel():state.comparison;
    if(state.compareMode==='text'&&state.compareText&&state.compareText[side].origin==='direct')current=null;
    state.comparisonImportedChoice={side:side,models:models};
    openModal(modalHeader('Use imported configuration',side==='left'?'Left · Current config':'Right · Comparison config')+'<div class="modal-body"><p>Select an already imported configuration. No file is reopened or reparsed.</p><div class="comparison-imported-list">'+models.map(function(model,index){var allowed=comparisonImportedAllowed(model,side);return '<button type="button" class="button comparison-imported-choice" data-action="compare-select-imported" data-imported-index="'+index+'" aria-pressed="'+(model===current)+'"'+(allowed?'':' disabled')+'><strong>'+h(model.meta.filename||model.meta.name||'Imported configuration')+'</strong><span>'+h([model.meta.vendor||'Configuration',model.meta.name||'',allowed?(model===current?'Currently selected':''):'Different vendor: clear the other side first, or use Config text / files'].filter(Boolean).join(' · '))+'</span></button>';}).join('')+(!models.length?'<p>No imported configurations are available. Open a configuration first.</p>':'')+'</div></div><div class="modal-foot"><button class="button" data-action="close-modal">Cancel</button></div>');
  }
  function selectImportedComparison(index){
    var choice=state.comparisonImportedChoice,number=Number(index),model=choice&&choice.models[number];
    if(state.busy||!choice||!Number.isInteger(number)||number<0||!model||!comparisonImportedModels().includes(model))return;
    var side=choice.side;if(!comparisonImportedAllowed(model,side)){toast('Choose a matching configuration or clear the other side first.');return;}
    if(side==='left')activateComparisonLeft(model);else state.comparison=model;
    if(state.compareMode==='text'){
      if(!state.compareText)state.compareText=window.SWTextComparison.create();
      var selected={};selected[side]=textComparisonSource(model);window.SWTextComparison.setSources(state.compareText,selected,{force:true});
    }
    state.comparisonImportedChoice=null;state.page=1;state.view='compare';el.modal.close();render();
  }
  function comparisonSources(){
    var left=comparisonLeftModel(),swap='<button type="button" class="icon-button comparison-swap" data-action="compare-swap" aria-label="Swap sides" title="Swap sides" data-tooltip="Swap sides"'+(!left&&!state.comparison?' disabled':'')+'><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16l-4-4M20 17H4l4 4"/></svg></button>';
    function name(model){return model?(model.meta.filename||model.meta.name||'Loaded configuration'):'No configuration selected';}
    function side(model,right){return '<div class="compare-file" data-comparison-drop="'+(right?'comparison':'compare-left')+'"><small>'+(right?'Right · Comparison config':'Left · Current config')+'</small><strong title="'+h(name(model))+'">'+h(name(model))+'</strong><p class="support-note">'+h(model?(model.meta.vendor||'Configuration')+' / '+model.records.length.toLocaleString()+' objects':'Choose a configuration file or paste settings.')+'</p><div class="comparison-loader-actions"><button class="button small" data-action="'+(right?'compare-import':'compare-left')+'">'+icon('upload')+(model?'Replace / paste':'Choose file / paste')+'</button>'+comparisonImportedButton(right?'right':'left',false)+(model?'<button class="button small" data-action="compare-clear-'+(right?'right':'left')+'">Clear</button>':'')+'</div></div>';}
    return '<div class="comparison-loaders"><div class="compare-files">'+side(left,false)+swap+side(state.comparison,true)+'</div></div><div class="comparison-loader-summary"><span><span class="comparison-summary-name" title="'+h(name(left))+'"><b>Left · Current config</b> '+h(name(left))+'</span>'+comparisonImportedButton('left',true)+'</span>'+swap+'<span><span class="comparison-summary-name" title="'+h(name(state.comparison))+'"><b>Right · Comparison config</b> '+h(name(state.comparison))+'</span>'+comparisonImportedButton('right',true)+'</span></div>';
  }
  function textComparisonSource(model){
    if(!model)return {name:'',text:'',origin:'model',masked:true,provided:false};
    var cache=state.compareSourceCache||(state.compareSourceCache=new WeakMap()),entry=cache.get(model);
    if(!entry||entry.hidden!==state.hideSensitive){entry={hidden:state.hideSensitive,text:window.SWImporters.configurationText(model,state.hideSensitive)};cache.set(model,entry);}
    return {name:model.meta.filename||'Loaded configuration',text:entry.text,origin:'model',masked:state.hideSensitive,provided:true};
  }
  function comparePage(){
    var controls=comparisonModeControls(),left=comparisonLeftModel();
    if(state.compareMode==='text'){
      if(!state.compareText)state.compareText=window.SWTextComparison.create();
      window.SWTextComparison.setSources(state.compareText,{left:textComparisonSource(left),right:textComparisonSource(state.comparison)},{force:false});
      return controls+window.SWTextComparison.render(state.compareText,{hideSensitive:state.hideSensitive,importedAvailable:comparisonImportedModels().length>0});
    }
    var sources=controls+comparisonSources();
    if(!left||!state.comparison)return sources+'<section class="panel comparison-empty-results"><div class="compare-intro">'+icon('compare')+'<h2>Choose '+(!left?'the left current':'the right comparison')+' configuration</h2><p>Compare configurations across models and vendors by context, category and unique name. Unmatched objects remain visible. Both inputs can be loaded, pasted or replaced independently. Use Config text / files for any plain text.</p>'+(left&&left.meta.demo?'<button class="button" data-action="demo-compare">Try example comparison</button>':'')+'</div></section>';
    if(state.compareMode==='migration')return sources+'<div style="flex:1;min-height:0;overflow:auto">'+migrationPanel()+'</div>';
    if(state.compareMode!=='fields')return sources+recordComparisonPage();
    var changes=C.compare(left,state.comparison,state.hideSensitive),counts=['Added','Changed','Removed'].map(function(kind){return '<span class="summary-pill">'+kind+'<strong>'+changes.filter(function(r){return r.kind===kind;}).length+'</strong></span>';}).join('');
    return sources+'<div class="comparison-field-results"><div class="summary-strip">'+counts+'</div>'+(!changes.length?'<div class="notice neutral">'+icon('check')+'No differences were found in the parsed fields.</div>':'')+dataTable(tableSpec())+'</div>';
  }
  function comparisonCategory(record){return record.category==='network'?networkSection(record):record.category;}
  function comparisonCategoryLabel(category){return category==='dns'?'DNS':category==='dhcp'?'DHCP':(categoryInfo(category)||{label:category}).label;}
  function objectComparisonResult(){
    var cache=state.objectComparisonCache;
    if(!cache||cache.left!==state.model||cache.right!==state.comparison||cache.hidden!==state.hideSensitive){cache={left:state.model,right:state.comparison,hidden:state.hideSensitive,result:C.compareRecords(state.model,state.comparison,state.hideSensitive,{includeUnchanged:true,includeValues:true})};state.objectComparisonCache=cache;}
    return cache.result;
  }
  // Migration validation. The analysis is cached per pair and mapping set; only the
  // current page of items is rendered and each item's details are built when opened.
  var MIGRATION_PAGE=50,MIGRATION_ATTENTION=['Difference','Missing','Needs review','Additional'];
  function migrationResult(){
    var pair=state.migrationPair;if(!pair||pair[0]!==state.model||pair[1]!==state.comparison){state.migrationPair=[state.model,state.comparison];state.migrationMappings={};state.migrationPage=1;state.migrationFilter='attention';}
    var key=JSON.stringify(state.migrationMappings||{}),cache=state.migrationCache;
    if(!cache||cache.left!==state.model||cache.right!==state.comparison||cache.key!==key)cache=state.migrationCache={left:state.model,right:state.comparison,key:key,result:window.SWMigration.analyze(state.model,state.comparison,state.migrationMappings)};
    return cache.result;
  }
  var MIGRATION_LABELS={'Verified match':['green','Same settings'],Difference:['amber','Different settings'],Missing:['red','Missing on new'],'Needs review':['blue','Check manually'],Additional:['purple','Only on new']};
  function migrationValue(v){if(v===undefined)return 'Not set';if(typeof v==='string')return v||'(empty)';if(Array.isArray(v))return v.map(function(x){return typeof x==='string'?x:JSON.stringify(x);}).join(', ');return JSON.stringify(v);}
  function migrationFactLabel(key){var m=key.match(/^references\.(.+)$/);if(m)return 'Linked '+readableKey(m[1]).toLowerCase();return key==='members'?'Members':key==='addresses'?'Addresses':readableKey(key);}
  function migrationItemBody(x){
    var mapping=x.source&&x.status!=='Verified match'?'<label class="migration-map">Match this object to <select class="select" data-migration-map="'+h(x.source.id)+'"><option value="">Automatic match</option>'+x.candidates.map(function(r){return '<option value="'+h(r.id)+'"'+(state.migrationMappings[x.source.id]===r.id?' selected':'')+'>'+h(r.name+(r.scope&&r.scope!=='global'?' / '+r.scope:''))+'</option>';}).join('')+'</select></label>':'';
    var rows=x.rows.length?'<div class="data-wrap"><table class="data"><thead><tr><th>Setting</th><th>Original</th><th>New</th></tr></thead><tbody>'+x.rows.map(function(r){return '<tr'+(r.equal?'':' class="migration-diff"')+'><th scope="row">'+h(migrationFactLabel(r.key))+'</th><td>'+h(migrationValue(r.before))+'</td><td>'+h(migrationValue(r.after))+'</td></tr>';}).join('')+'</tbody></table></div>':'';
    return '<p class="migration-reason">'+h(x.reason)+'</p><p class="support-note">Matched by: '+h(x.basis)+'</p>'+mapping+rows;
  }
  if(typeof document.addEventListener==='function')document.addEventListener('toggle',function(event){var d=event.target;if(!d||!d.matches||!d.matches('[data-migration-item]')||!d.open)return;var body=d.querySelector('.migration-body');if(!body||body.childElementCount)return;var item=migrationResult().items[Number(d.dataset.migrationItem)];if(item)body.innerHTML=migrationItemBody(item);},true);
  function migrationPanel(){
    var result=migrationResult(),counts={};result.items.forEach(function(x){counts[x.status]=(counts[x.status]||0)+1;});
    var filter=state.migrationFilter||'attention',list=result.items.map(function(x,i){return {x:x,i:i};}).filter(function(e){return filter==='all'?true:filter==='attention'?MIGRATION_ATTENTION.indexOf(e.x.status)>=0:e.x.status===filter;});
    var pages=Math.max(1,Math.ceil(list.length/MIGRATION_PAGE)),page=Math.min(Math.max(1,state.migrationPage||1),pages),shown=list.slice((page-1)*MIGRATION_PAGE,page*MIGRATION_PAGE),attention=MIGRATION_ATTENTION.reduce(function(n,k){return n+(counts[k]||0);},0);
    function pill(id,label,n){return '<button class="summary-pill'+(filter===id?' active':'')+'" data-migration-filter="'+h(id)+'" aria-pressed="'+(filter===id)+'">'+h(label)+'<strong>'+n+'</strong></button>';}
    var pills=pill('attention','Needs attention',attention)+Object.keys(MIGRATION_LABELS).filter(function(k){return counts[k];}).map(function(k){return pill(k,MIGRATION_LABELS[k][1],counts[k]);}).join('')+pill('all','All',result.items.length);
    var items=shown.map(function(e){var x=e.x,label=MIGRATION_LABELS[x.status]||['blue',x.status],names=x.source&&x.target?(x.source.name===x.target.name?x.source.name:x.source.name+' → '+x.target.name):x.source?x.source.name:x.target.name;return '<details class="native-value-card migration-item" data-migration-item="'+e.i+'"><summary><span class="chip '+label[0]+'">'+h(label[1])+'</span><strong>'+h(names)+'</strong><small>'+h(comparisonCategoryLabel((x.source||x.target).category))+'</small></summary><div class="migration-body"></div></details>';}).join('');
    var pager=pages>1?'<div class="pagination"><span>'+((page-1)*MIGRATION_PAGE+1)+' - '+Math.min(page*MIGRATION_PAGE,list.length)+' of '+list.length+'</span><div class="pagination-controls"><button data-migration-page="'+(page-1)+'"'+(page<=1?' disabled':'')+' aria-label="Previous page">'+icon('left')+'</button><span>'+page+' / '+pages+'</span><button data-migration-page="'+(page+1)+'"'+(page>=pages?' disabled':'')+' aria-label="Next page">'+icon('chevron')+'</button></div></div>':'';
    return '<section class="panel migration-review"><div class="panel-head"><h2 class="panel-title">Migration validation</h2></div>'+
      '<div class="migration-intro"><p><strong>Use this after moving a configuration to a new device</strong>, for example a switch replacement or a change of vendor. Put the <b>original</b> configuration on the left and the <b>new</b> one on the right.</p><p>Each object from the original is matched to the new configuration, and its addressing, VLANs, routes and services are compared. Objects with the same settings need no action. Anything different, missing, only on the new device, or too complex to compare automatically is listed under <b>Needs attention</b>.</p></div>'+
      '<div class="summary-strip migration-filters" role="group" aria-label="Filter migration results">'+pills+'</div>'+
      (shown.length?'<div class="migration-list">'+items+'</div>':'<p class="empty-mini">'+(filter==='attention'?'Nothing needs attention: every compared object has the same settings on the new configuration.':'No objects in this group.')+'</p>')+pager+'</section>';
  }
  function recordComparisonPage(){
    var result=objectComparisonResult(),all=result.items.filter(function(item){return inScope(item.after||item.before);}),query=state.query.trim().toLowerCase();
    var rows=all.filter(function(item){var r=item.after||item.before;return (state.filter==='all'?item.kind!=='Unchanged':state.filter==='all-items'||state.filter===item.kind)&&(state.compareCategory==='all'||state.compareCategory===comparisonCategory(r))&&(!query||[r.name,r.scope,r.category,r.family,JSON.stringify(item.summaryRows),JSON.stringify(item.fieldRows)].join(' ').toLowerCase().includes(query));});
    rows.sort(function(a,b){return comparisonCategoryLabel(comparisonCategory(a.after||a.before)).localeCompare(comparisonCategoryLabel(comparisonCategory(b.after||b.before)));});
    var pages=Math.max(1,Math.ceil(rows.length/state.pageSize));state.page=Math.max(1,Math.min(state.page,pages));var start=(state.page-1)*state.pageSize;
    var groups=new Map();rows.slice(start,start+state.pageSize).forEach(function(item){var key=comparisonCategory(item.after||item.before);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item);});
    var collapsed=state.compareCollapsedSections||(state.compareCollapsedSections=new Set());
    var grouped=Array.from(groups).map(function(pair){var label=comparisonCategoryLabel(pair[0]);return '<details class="comparison-object-group" data-comparison-collapsible="true" data-comparison-category="'+h(pair[0])+'" data-comparison-label="'+h(label)+'"'+(collapsed.has(pair[0])?'':' open')+'><summary class="comparison-group-heading"><h3>'+h(label)+' <small>'+pair[1].length+' on this page</small></h3></summary>'+pair[1].map(comparisonCard).join('')+'</details>';}).join('');
    var bookmarks='<nav class="comparison-bookmarks" aria-label="Object sections on this page"><h3>Sections</h3><p class="comparison-page-scope">This page · '+state.page+' / '+pages+'</p>'+Array.from(groups).map(function(pair){return '<button class="comparison-bookmark" data-comparison-section="'+h(pair[0])+'" title="'+h(comparisonCategoryLabel(pair[0]))+'">'+h(comparisonCategoryLabel(pair[0]))+' <small>'+pair[1].length+'</small></button>';}).join('')+(!groups.size?'<p class="comparison-page-scope">No visible sections</p>':'')+'<div class="comparison-map-legend" id="comparison-object-map-legend"><span class="object-map-added">+ Added</span><span class="object-map-removed">− Removed</span><span class="object-map-changed">~ Changed</span><span class="object-map-unchanged">· Unchanged</span><small>Map shows this page only. Press anywhere and drag; arrows, Page Up/Down, Home/End navigate.</small></div></nav>';
    var objectMap='<div class="comparison-object-minimap" role="slider" tabindex="0" aria-label="Object change map — current page" aria-describedby="comparison-object-map-legend" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" title="Current page: press anywhere and drag to navigate objects"><div class="comparison-object-map-markers"></div><span class="comparison-object-map-viewport" aria-hidden="true"></span></div>';
    var counts=['Added','Changed','Removed','Unchanged'].map(function(kind){return '<span class="summary-pill">'+kind+'<strong>'+all.filter(function(item){return item.kind===kind;}).length+'</strong></span>';}).join('');
    var categories=Array.from(new Set(all.map(function(item){return comparisonCategory(item.after||item.before);}))).sort();
    return '<section class="panel object-comparison-panel"><div class="panel-head"><h2 class="panel-title" title="Objects match by context, category and unique name across vendors; same-vendor comparisons also match the native type. Vendor syntax differences remain visible; matching names do not establish equivalent behavior. Renames appear as added/removed; ambiguous duplicate names remain separate. Missing settings are not defaults.">Side-by-side config objects</h2><button class="quiet-button" data-action="change-summary">'+icon('file')+'Change summary</button><button class="quiet-button" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye')+(state.hideSensitive?'Sensitive values hidden':'Sensitive values visible')+'</button></div><div class="summary-strip">'+counts+'</div><div class="toolbar"><label class="table-search">'+icon('search')+'<input id="table-query" type="search" value="'+h(state.query)+'" placeholder="Search objects or values" aria-label="Search compared objects"></label><select class="select" id="table-filter" aria-label="Filter changes">'+[['all','All changes'],['all-items','All objects'],['Added','Added'],['Changed','Changed'],['Removed','Removed'],['Unchanged','Unchanged']].map(function(pair){return '<option value="'+pair[0]+'"'+(state.filter===pair[0]?' selected':'')+'>'+pair[1]+'</option>';}).join('')+'</select><select class="select" id="compare-category" aria-label="Object category"><option value="all">All categories</option>'+categories.map(function(category){return '<option value="'+h(category)+'"'+(state.compareCategory===category?' selected':'')+'>'+h(comparisonCategoryLabel(category))+'</option>';}).join('')+'</select></div><div class="comparison-object-review">'+bookmarks+'<div class="comparison-object-results" tabindex="0" role="region" aria-label="Compared config objects"><p class="comparison-matching-note">Objects match by context, category and unique name across vendors; same-vendor comparisons also match the native type. Vendor syntax differences remain visible; matching names do not establish equivalent behavior. Renames and ambiguous identities remain separate (possible renames with identical settings are labeled); partial exports can show omissions as removals.</p>'+(result.ambiguous?'<p class="support-note">'+result.ambiguous+' ambiguous objects remain separate.</p>':'')+(result.renames?'<p class="support-note" data-possible-renames="'+result.renames+'">'+result.renames+' possible rename'+(result.renames===1?' is':'s are')+' labeled; '+(result.renames===1?'it remains a separate removed and added object':'they remain separate removed and added objects')+'.</p>':'')+'<div class="record-comparisons">'+(rows.length?grouped:'<p class="empty-mini">No objects match these filters.</p>')+'</div></div>'+objectMap+'</div><div class="pagination"><span>'+rows.length+' matching objects</span><div class="pagination-controls"><button data-page="'+(state.page-1)+'"'+(state.page<=1?' disabled':'')+' aria-label="Previous changes">'+icon('left')+'</button><span>'+state.page+' / '+pages+'</span><button data-page="'+(state.page+1)+'"'+(state.page>=pages?' disabled':'')+' aria-label="Next changes">'+icon('chevron')+'</button></div></div></section>';
  }
  function comparisonCard(item){
    var r=item.after||item.before,fields=item.fieldRows||[],facts=item.summaryRows||[];
    function table(changes,readable){var limit=200;return '<div class="comparison-scroll" tabindex="0" role="region" aria-label="'+(readable?'Object properties':'Original object settings')+'"><table class="comparison-settings"><thead><tr><th scope="col">Setting</th><th scope="col">Left · current</th><th scope="col">Right · comparison</th></tr></thead><tbody>'+changes.slice(0,limit).map(function(change){return '<tr class="object-diff-'+change.kind.toLowerCase()+'"><th scope="row">'+h(readable?readableKey(change.key):change.key)+' <small class="object-field-state">'+h(change.kind)+'</small></th><td>'+copyValue(change.kind==='Added'?'[Absent]':change.before,'left value')+'</td><td>'+copyValue(change.kind==='Removed'?'[Absent]':change.after,'right value')+'</td></tr>';}).join('')+'</tbody></table></div>'+(changes.length>limit?'<p class="support-note">Showing the first '+limit+' of '+changes.length+' settings for this object. Open item details for all original settings; the original-field table includes all differences.</p>':'');}
    function identity(record,right){return '<div class="object-side"><small>'+(right?'Right · comparison':'Left · current')+'</small><strong>'+h(record?recName(record):'[Not present]')+'</strong>'+(record?'<span>'+h((categoryInfo(record.category)||{label:record.category}).label+' / '+(record.scope||'global'))+'</span><button class="quiet-button" data-comparison-record="'+h(record.id)+'" data-comparison-side="'+(right?'after':'before')+'">View item details '+icon('chevron')+'</button>':'')+'</div>';}
    return '<article class="comparison-card" data-object-kind="'+h(item.kind)+'"><div class="detail-section-heading"><h3 class="detail-label">'+h(recName(r))+'</h3>'+statusChip(item.kind)+'</div><div class="object-pair">'+identity(item.before,false)+identity(item.after,true)+'</div>'+(item.ambiguous?'<p class="support-note">Duplicate identity: no automatic match was assumed.</p>':'')+(item.possibleRename?'<p class="support-note comparison-rename-hint" data-possible-rename="'+h(item.possibleRename.id)+'">'+(item.kind==='Added'?'Possible rename of <strong>'+h(item.possibleRename.from)+'</strong> (removed)':'Possible rename to <strong>'+h(item.possibleRename.to)+'</strong> (added)')+': the settings match apart from the name. Not matched automatically.</p>':'')+(facts.length?table(facts,true):'<p class="support-note">No interpreted properties; original settings are below.</p>')+(fields.length?'<details class="technical-details"><summary>'+fields.length+' original settings · '+(item.kind==='Added'||item.kind==='Removed'?item.kind+' object':item.fieldChanges.length+' changed fields')+'</summary>'+table(fields,false)+'</details>':'')+'</article>';
  }
  function showComparisonRecord(id,side){var model=side==='after'?state.comparison:state.model,r=model.records.find(function(r){return r.id===id;});if(!r)return;openModal(modalHeader(recName(r),side==='after'?'Comparison file':'Current configuration')+'<div class="modal-body"><p>'+h(r.scope||'global')+'</p><pre class="export-preview">'+h(r.fields.map(function(e){return e.key+' = '+(state.hideSensitive&&(C.secretKey(e.key)||C.secretKey(e.base)||e.base==='unrecognized-command'&&C.secretKey(e.value))?'[REDACTED]':e.value);}).join('\n')||JSON.stringify(Object.fromEntries(Object.entries(r.summary).map(function(pair){return [pair[0],C.redactValue(pair[0],summaryValue(pair[1]),state.hideSensitive)];})),null,2))+'</pre></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>');}
  var exportTypes=[
    {id:'text',title:'Readable text',extension:'TXT',icon:'file',description:'Category sections with every original field and its decoded value.'},
    {id:'json',title:'Structured configuration',extension:'JSON',icon:'code',description:'Every parsed field, repeated key, and parsing note. Reopen in this app.'},
    {id:'csv',title:'Configuration inventory',extension:'CSV',icon:'grid',description:'An Excel-friendly field inventory with categories and record names.'},
    {id:'html',title:'Configuration report',extension:'HTML',icon:'file',description:'A standalone, printable report organized by configuration category.'},
    {id:'client',title:'Client report',extension:'HTML',icon:'file',report:true,description:'A printable summary for clients and tickets: devices, port usage, VLANs, IP addresses and review findings for every open configuration. Secrets are never included.'},
    {id:'xlsx',title:'Client workbook',extension:'XLSX',icon:'grid',report:true,binary:true,description:'The client report as an Excel workbook: a summary sheet, then ports, VLANs, IP addresses and findings on their own sheets, ready to sort and filter. Secrets are never included.'}
  ];
  function exportContent(format){
    if(format==='json')return C.exportJSON(state.model,state.redactExport);
    if(format==='csv')return C.inventoryCSV(state.model,state.redactExport);
    if(format==='html')return C.report(state.model,state.redactExport);
    if(format==='client')return clientReport();
    if(format==='xlsx')return clientWorkbook();
    if(format==='payload')return C.payload(state.model,state.redactExport);
    return C.readable(state.model,state.redactExport);
  }
  function previewContent(){
    var type=exportTypes.find(function(t){return t.id===state.exportFormat;});if(type&&type.binary)state.exportFormat='client';
    var content=exportContent(state.exportFormat),lines=content.split(/\r?\n/),limited=lines.slice(0,60).join('\n');
    if(limited.length>16000)limited=limited.slice(0,16000)+'\n[Preview truncated]';
    else if(lines.length>60)limited+='\n[Preview: first 60 lines]';
    return h(limited);
  }
  function exportOptions(){
    return '<label class="check-row"><input type="checkbox" id="redact-export"'+(state.redactExport?' checked':'')+'><span>Redact password, shared-secret, and private-key fields<small>Detection uses field names. Review exported files before sharing.</small></span></label>';
  }
  function exportsPage(){
    return '<div class="export-options">'+icon('lock')+exportOptions()+'</div><div class="export-grid">'+exportTypes.map(function(t){
      return '<section class="export-card"><div class="export-icon">'+icon(t.icon)+'</div><div><h3>'+h(t.title)+'</h3><p>'+h(t.description)+'</p><div class="export-actions"><button class="button small" data-export-format="'+t.id+'">'+icon('download')+'Download '+t.extension+'</button>'+(t.report?'<button class="quiet-button" data-action="report-options">'+icon('filter')+'Report options</button>':'')+'</div></div></section>';
    }).join('')+'</div><section class="panel"><div class="panel-head"><h2 class="panel-title">Export preview</h2><select class="select" id="export-preview-format" aria-label="Export preview format">'+exportTypes.filter(function(t){return !t.binary;}).map(function(t){return '<option value="'+t.id+'"'+(state.exportFormat===t.id?' selected':'')+'>'+h(t.title)+'</option>';}).join('')+'</select></div><pre class="export-preview">'+previewContent()+'</pre></section>'+
      '<p class="section-explainer">'+icon('info')+'Exports provide documentation, original fields and configuration data for inspection and comparison.</p>'+
      '<p class="section-explainer"><button class="quiet-button" data-export-format="payload">'+icon('download')+(vendorMode()?(state.redactExport?'Download redacted original fields':'Download original source / fields'):'Download decoded EXP payload')+'</button></p>';
  }
  function download(content,filename,mime){
    var blob=new Blob([content],{type:mime||'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},3000);
  }
  function basename(){return (state.model.meta.name||'firewall').replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,80)||'firewall';}
  // Site overview: facts compared across every open configuration (SWSiteOverview).
  function sitePlural(n,one,many){return n+' '+(n===1?one:many||one+'s');}
  function sitePage(){
    if(workspace.length<2||!window.SWSiteOverview)return '<section class="panel site-panel"><div class="panel-head"><h2 class="panel-title">Site overview</h2></div><p class="empty-mini">Open two or more configurations from the same site with <b>Add files</b> to compare them here.</p></section>';
    var site=window.SWSiteOverview.build(workspace),names=site.devices.map(function(d){return d.name;});
    function chip(kind,label){return '<span class="chip '+kind+'">'+h(label)+'</span>';}
    function head(cols){return '<thead><tr>'+cols.map(function(c){return '<th scope="col">'+h(c)+'</th>';}).join('')+'</tr></thead>';}
    function tableWrap(cols,rows,label){return '<div class="evidence-wrap site-wrap" role="region" aria-label="'+h(label)+'"><table class="data site-table">'+head(cols)+'<tbody>'+rows.join('')+'</tbody></table></div>';}
    function device(i){return h(names[i]);}
    var differs=site.settings.filter(function(x){return x.status==='differs';}).length,vlanIssues=site.vlans.filter(function(v){return v.status==='name-differs';}).length;
    var summary='<div class="badge-row site-summary">'+chip('purple',sitePlural(site.devices.length,'device'))+chip(differs?'amber':'green',differs?sitePlural(differs,'setting')+' differ'+(differs===1?'s':''):'Common settings match')+chip(site.duplicates.length?'red':'green',site.duplicates.length?sitePlural(site.duplicates.length,'duplicate address','duplicate addresses'):'No duplicate addresses')+chip(vlanIssues?'amber':'green',vlanIssues?(vlanIssues===1?'1 VLAN name differs':vlanIssues+' VLAN names differ'):'VLAN names match')+chip('blue',sitePlural(site.subnets.length,'shared subnet'))+'</div>';
    var statusLabel={same:['green','Same everywhere'],differs:['amber','Differs'],partial:['blue','Missing on some']};
    var settingRows=site.settings.map(function(x){var majority=x.groups[0]&&x.groups[0].value,st=statusLabel[x.status]||['blue',x.status];return '<tr data-site-setting="'+h(x.key)+'" data-site-status="'+h(x.status)+'"><th scope="row">'+h(x.label)+'</th><td>'+chip(st[0],st[1])+'</td>'+x.values.map(function(v){var odd=x.status==='differs'&&v.value&&v.value!==majority;return '<td class="'+(odd?'site-odd':v.value?'':'site-missing')+'">'+(v.value?h(v.value):'Not in export')+'</td>';}).join('')+'</tr>';});
    var vlanRows=site.vlans.map(function(v){var st=v.status==='name-differs'?chip('amber','Names differ'):v.status==='single'?chip('blue','On one device'):chip('green','Consistent');var common=(function(){var c=new Map();v.entries.forEach(function(e){if(e.name)c.set(e.name,(c.get(e.name)||0)+1);});return Array.from(c).sort(function(a,b){return b[1]-a[1];})[0];})();var cells=site.devices.map(function(d){var e=v.entries.find(function(x){return x.device===d.index;});return '<td'+(e&&v.status==='name-differs'&&e.name&&common&&e.name!==common[0]?' class="site-odd"':e?'':' class="site-missing"')+'>'+(e?h((e.name||'(no name)')+(e.ports?' · '+sitePlural(e.ports,'port'):'')+(e.address?' · '+e.address:'')):'—')+'</td>';}).join('');return '<tr data-site-vlan="'+h(v.id)+'" data-site-status="'+h(v.status)+'"><th scope="row">VLAN '+h(v.id)+'</th><td>'+st+'</td>'+cells+'</tr>';});
    function entries(list){return list.map(function(e){return device(e.device)+' / '+h(e.interface)+(e.ip?' ('+h(e.ip)+')':'');}).join('<br>');}
    // Checks across the links between open devices (owner request): both ends of each cable compared.
    var linkCount=0,linkPanel=(function(){if(!window.SWSiteOverview.linkChecks)return '';var map,X=SE();try{map=siteMapModel();}catch(e){return '';}var open=new Map();map.devices.forEach(function(d){if(d.open>=0)open.set(d.key,d.open);});
      var lk=map.links.filter(function(l){return open.has(l.a)&&open.has(l.b)&&l.aPort&&l.bPort;}).map(function(l){return {a:open.get(l.a),b:open.get(l.b),aPort:l.aPort,bPort:l.bPort};});
      var res=window.SWSiteOverview.linkChecks(workspace,lk,{key:function(n){return X.interfaceKey(n);},isSwitch:function(m){return modelRole(m)==='switch';}}),warn=res.findings.filter(function(f){return f.severity==='warning';}).length;linkCount=res.findings.length;
      var rows=res.findings.map(function(f){return '<tr data-site-link-finding="'+h(f.kind)+'"><th scope="row">'+chip(f.severity==='warning'?'amber':'blue',f.title)+'</th><td>'+(f.ends.length?f.ends.map(function(e){return h(e.name)+(e.port?' / '+h(e.port):'');}).join('<br>'):'All switches')+'</td><td>'+h(f.detail)+'</td></tr>';});
      return '<section class="panel site-panel" data-site-links="'+res.checked+'"><div class="panel-head"><h2 class="panel-title">Checks across links</h2><span class="badge-row">'+chip(warn?'amber':'green',warn?sitePlural(warn,'mismatch','mismatches'):'No mismatches')+chip('blue',sitePlural(res.checked,'link')+' checked')+'</span></div><p class="section-explainer">'+icon('info')+'Compares both ends of every link between open configurations: untagged (native) VLAN, tagged VLANs, link aggregation and the spanning-tree root. Links come from imported neighbor data, or from port descriptions that name the other device.</p>'+
        (res.checked||rows.length?(rows.length?tableWrap(['Finding','Where','Details'],rows,'Checks across links'):'<p class="empty-mini">Both ends of every checked link agree.</p>'):'<p class="empty-mini">No link between two open configurations is known yet. Import neighbor data (LLDP / CDP output or a monitoring export), or describe uplink ports with the other device\'s name.</p>')+'</section>';})();
    var panels=[
      '<section class="panel site-panel"><div class="panel-head"><h2 class="panel-title">Settings consistency</h2></div><p class="section-explainer">'+icon('info')+'Compares the same management settings on every device. Highlighted values differ from the most common value. "Not in export" means the setting is absent from that file, not that it is disabled.</p>'+(settingRows.length?tableWrap(['Setting','Status'].concat(names),settingRows,'Settings by device'):'<p class="empty-mini">None of the compared settings are present in these exports.</p>')+'</section>',
      '<section class="panel site-panel"><div class="panel-head"><h2 class="panel-title">VLANs across devices</h2></div>'+(vlanRows.length?tableWrap(['VLAN','Status'].concat(names),vlanRows,'VLANs by device'):'<p class="empty-mini">No VLANs are defined in these exports.</p>')+'</section>',
      '<section class="panel site-panel"><div class="panel-head"><h2 class="panel-title">Duplicate IP addresses</h2></div>'+(site.duplicates.length?'<p class="section-explainer">'+icon('alert')+'The same address is configured on interfaces of different devices. Confirm any intended virtual or redundancy address.</p>'+tableWrap(['Address','Configured on'],site.duplicates.map(function(d){return '<tr data-site-duplicate="'+h(d.address)+'"><th scope="row">'+h(d.address)+'</th><td>'+entries(d.entries)+'</td></tr>';}),'Duplicate addresses'):'<p class="empty-mini">No address is configured on more than one device.</p>')+'</section>',
      '<section class="panel site-panel"><div class="panel-head"><h2 class="panel-title">Shared subnets</h2></div><p class="section-explainer">'+icon('info')+'Interfaces on different devices in the same subnet. This shows addressing, not a confirmed cable.</p>'+(site.subnets.length?tableWrap(['Subnet','Interfaces'],site.subnets.map(function(n){return '<tr data-site-subnet="'+h(n.network)+'"><th scope="row">'+h(n.network)+'</th><td>'+entries(n.entries)+'</td></tr>';}),'Shared subnets'):'<p class="empty-mini">No subnet is shared between devices.</p>')+'</section>',
      '<section class="panel site-panel"><div class="panel-head"><h2 class="panel-title">Descriptions naming another device</h2></div><p class="section-explainer">'+icon('info')+'Running configurations do not include live neighbor (CDP/LLDP) tables. These interface descriptions mention another open device by name.</p>'+(site.mentions.length?tableWrap(['Device / interface','Mentions','Description'],site.mentions.map(function(m){return '<tr data-site-mention="'+m.device+'-'+m.mentions+'"><th scope="row">'+device(m.device)+' / '+h(m.interface)+'</th><td>'+device(m.mentions)+'</td><td>'+h(m.description)+'</td></tr>';}),'Descriptions naming devices'):'<p class="empty-mini">No interface description names another open device.</p>')+'</section>',
      linkPanel
    ];
    // One section at a time behind a tab row, like Supplementary data, so the page
    // scrolls as one with pinned headers instead of several scroll areas.
    var sections=[['settings','Settings',site.settings.length],['vlans','VLANs',site.vlans.length],['duplicates','Duplicate addresses',site.duplicates.length],['subnets','Shared subnets',site.subnets.length],['mentions','Device mentions',site.mentions.length],['links','Link checks',linkCount]];
    var current=sections.findIndex(function(x){return x[0]===state.siteTab;});if(current<0)current=0;
    var tabs='<div class="compare-mode-toolbar evidence-tabs site-tabs" role="group" aria-label="Site overview sections">'+sections.map(function(x,i){return '<button class="button'+(i===current?' primary':'')+'" data-site-tab="'+x[0]+'" aria-pressed="'+(i===current)+'">'+h(x[1])+' <span class="tab-count">'+x[2].toLocaleString()+'</span></button>';}).join('')+'</div>';
    return '<div class="site-page">'+tabs+summary+panels[current]+'</div>';
  }
  // Troubleshoot (owner roadmap): address lookup and path trace across every open
  // configuration (SWTroubleshoot), plus ARP / MAC entries from supplementary data.
  // Your rules: own review rules and lifecycle notes (webview/own_rules.js), kept in this app's local storage.
  function ownRulesStorage(){try{return window.localStorage;}catch(e){return null;}}
  state.ownRules=window.SWOwnRules?window.SWOwnRules.load(ownRulesStorage()):{rules:[],notes:[]};
  function ownRulesCount(){return state.ownRules.rules.length+state.ownRules.notes.length;}
  // The text a rule is matched against is the Source view's text, so a rule reads like the configuration.
  function ownRuleTexts(m){
    if(!m.meta.vendorId||m.meta.vendorId==='sonicwall'){var lines=function(hide){return m.entries.map(function(e){return e.key+' = '+C.redactValue(e.key,String(e.value===undefined||e.value===null?'':e.value),hide).replace(/\r/g,'\\r').replace(/\n/g,'\\n');}).join('\n');};return {sourceText:lines(false),shownText:lines(true),keyValueSource:true};}
    if(window.SWImporters&&window.SWImporters.configurationText)return {sourceText:window.SWImporters.configurationText(m,false),shownText:window.SWImporters.configurationText(m,true)};
    return {sourceText:C.readable(m,false),shownText:C.readable(m,true)};
  }
  function reviewFor(m,options){
    var review=C.analyzeConfiguration(m,options);if(!window.SWOwnRules||!ownRulesCount())return review;
    try{var texts=state.ownRules.rules.length?ownRuleTexts(m):{};return window.SWOwnRules.apply(review,m,state.ownRules,Object.assign({now:options&&options.now,secretKey:C.secretKey,canonical:window.SWHardware&&window.SWHardware.canonical},texts));}catch(e){return review;}
  }
  function ownRulesSave(data,message){
    state.ownRules=window.SWOwnRules.save(ownRulesStorage(),data);
    if(state.model){invalidateGlobalSearch(false);state.review=reviewFor(state.model);}
    renderNav();renderContent();if(message)toast(message);
  }
  function ownRulesReadForm(){
    var box=el.content.querySelector('[data-rules]');if(!box)return;var f=state.rulesForm;
    box.querySelectorAll('[data-rules-field]').forEach(function(i){f[i.getAttribute('data-rules-field')]=i.value;});
  }
  function ownRuleAdd(kind){
    ownRulesReadForm();var O=window.SWOwnRules,f=state.rulesForm,next={rules:state.ownRules.rules.slice(),notes:state.ownRules.notes.slice()},error;
    if(kind==='rule'){var rule={name:f.name,check:f.check,pattern:f.pattern,appliesTo:f.appliesTo,severity:f.severity,advice:f.advice};error=O.ruleError(rule);if(!error){next.rules.push(O.cleanRule(rule));['name','pattern','appliesTo','advice'].forEach(function(k){f[k]='';});}}
    else{var note={target:f.target,match:f.match,endOfSale:f.endOfSale,endOfSupport:f.endOfSupport,replacement:f.replacement,note:f.note};error=O.noteError(note);if(!error){next.notes.push(O.cleanNote(note));['match','endOfSale','endOfSupport','replacement','note'].forEach(function(k){f[k]='';});}}
    if(error){f.error=kind+':'+error;renderContent();return;}
    f.error='';ownRulesSave(next,kind==='rule'?'Rule added.':'Lifecycle note added.');
  }
  async function ownRulesImport(file){
    try{if(file.size>2*1024*1024)throw new Error('The file is too large for a rules file.');var result=window.SWOwnRules.merge(state.ownRules,await file.text());ownRulesSave(result.data,result.added===1?'1 rule or note imported.':result.added+' rules and notes imported.');}
    catch(e){toast(e.message||'The rules file could not be read.');}
  }
  function rulesPage(){
    var O=window.SWOwnRules,d=state.ownRules,f=state.rulesForm,own=state.review?state.review.findings.filter(function(x){return x.ownId;}):[];
    function chip(kind,label){return '<span class="chip '+kind+'">'+h(label)+'</span>';}
    function segment(name,current,list){return '<div class="segmented" role="group">'+list.map(function(x){var on=current===x[0];return '<button type="button" class="button small'+(on?' primary':'')+'" data-rules-set="'+name+':'+x[0]+'" aria-pressed="'+on+'">'+h(x[1])+'</button>';}).join('')+'</div>';}
    function field(name,label,placeholder,type,wide){return '<label class="trouble-field'+(wide?' rules-wide':'')+'"><span>'+h(label)+'</span><input class="select" '+(type?'type="'+type+'" ':'')+'data-rules-field="'+name+'" value="'+h(f[name]||'')+'" placeholder="'+h(placeholder||'')+'" maxlength="300" autocomplete="off" spellcheck="false"></label>';}
    function group(label,control){return '<div class="trouble-field rules-choice"><span>'+h(label)+'</span>'+control+'</div>';}
    function error(kind){return f.error&&f.error.indexOf(kind+':')===0?'<p class="rules-error" role="alert">'+icon('alert')+h(f.error.slice(kind.length+1))+'</p>':'';}
    function hits(id){var n=own.filter(function(x){return x.ownId===id;}).length;return state.model?(n?chip('amber',n===1?'1 finding':n+' findings'):chip('green','No finding')):'';}
    function table(cols,rows,empty,label){return rows.length?'<div class="evidence-wrap site-wrap" role="region" aria-label="'+h(label)+'"><table class="data site-table"><thead><tr>'+cols.map(function(c){return '<th scope="col">'+h(c)+'</th>';}).join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>':'<p class="rules-empty">'+h(empty)+'</p>';}
    function del(attr,id,name){return '<button class="button small" '+attr+'="'+h(id)+'" aria-label="Remove '+h(name)+'" title="Remove">'+icon('trash')+'</button>';}
    var sev={High:'red',Warning:'amber',Info:'blue'};
    var ruleRows=d.rules.map(function(r){return '<tr><th scope="row">'+h(r.name)+(r.advice?'<small class="rules-sub">'+h(r.advice)+'</small>':'')+'</th><td>'+h(r.check==='include'?'Must include':'Must not include')+'</td><td><code>'+h(r.pattern)+'</code></td><td>'+h(r.appliesTo||'Every device')+'</td><td>'+chip(sev[r.severity],r.severity)+'</td><td>'+hits(r.id)+'</td><td>'+del('data-rule-delete',r.id,r.name)+'</td></tr>';});
    var noteRows=d.notes.map(function(n){return '<tr><th scope="row">'+h(n.match)+'<small class="rules-sub">'+h(n.target==='firmware'?'Firmware':'Model')+'</small></th><td>'+h(n.endOfSale||'Not set')+'</td><td>'+h(n.endOfSupport||'Not set')+'</td><td>'+h(n.replacement||'')+'</td><td>'+h(n.note||'')+'</td><td>'+hits(n.id)+'</td><td>'+del('data-note-delete',n.id,n.match)+'</td></tr>';});
    var intro='<section class="panel trouble-panel"><div class="panel-head"><div><h2 class="panel-title">Your review rules</h2><p class="panel-subtitle">Checks of your own, added to the configuration review of every device you open. A rule matches lines as the Source view shows them. Plain text ignores case; write /pattern/ for a regular expression.</p></div></div>'+
      table(['Rule','Check','Text or pattern','Applies to','Severity',state.model?'This device':'',''],ruleRows,'No rules yet. Add one below, for example "Must include: ntp server".','Your review rules')+
      '<h3 class="trouble-sub">Add a rule</h3><div class="trouble-form rules-form" data-rules-form="rule">'+field('name','Name','For example, NTP is configured')+group('Check',segment('check',f.check,O.CHECKS))+field('pattern','Text or /pattern/','For example, ntp server')+field('appliesTo','Applies to (optional)','Vendor, model or name')+group('Severity',segment('severity',f.severity,O.SEVERITIES.map(function(x){return [x,x==='Info'?'Informational':x];})))+field('advice','What to do (optional)','Shown as the recommended fix',null,true)+'</div>'+error('rule')+'<div class="rules-actions"><button class="button primary small" data-action="rule-add">'+icon('check')+'Add rule</button></div></section>';
    var life='<section class="panel trouble-panel"><div class="panel-head"><div><h2 class="panel-title">Lifecycle notes</h2><p class="panel-subtitle">End-of-sale and end-of-support dates you keep for models and firmware versions. A device that matches shows a finding when support has ended or ends within a year. The dates are yours: check them against the vendor\'s notice.</p></div></div>'+
      table(['Model or firmware','End of sale','End of support','Replacement','Note',state.model?'This device':'',''],noteRows,'No lifecycle notes yet.','Lifecycle notes')+
      '<h3 class="trouble-sub">Add a lifecycle note</h3><div class="trouble-form rules-form" data-rules-form="note">'+group('Applies to',segment('target',f.target,O.TARGETS))+field('match',f.target==='firmware'?'Firmware version':'Model',f.target==='firmware'?'For example, 7.0 matches 7.0.x':'For example, FG-100F')+field('endOfSale','End of sale','','date')+field('endOfSupport','End of support','','date')+field('replacement','Replacement (optional)','For example, FG-120G')+field('note','Note (optional)','Shown with the finding',null,true)+'</div>'+error('note')+'<div class="rules-actions"><button class="button primary small" data-action="note-add">'+icon('check')+'Add note</button></div></section>';
    var share='<section class="panel trouble-panel"><div class="panel-head"><div><h2 class="panel-title">Keep and share</h2><p class="panel-subtitle">Rules and notes stay on this computer. Export them to a file to back them up or use them on another computer; importing adds to what is here.</p></div></div><div class="rules-actions"><button class="button small" data-action="rules-export"'+(ownRulesCount()?'':' disabled')+'>'+icon('download')+'Export rules</button><button class="button small" data-action="rules-import">'+icon('upload')+'Import rules</button>'+(state.model?'<button class="button small" data-view="findings">'+icon('alert')+'Open Config review</button>':'')+'<input type="file" id="rules-import-file" accept=".json,application/json" hidden></div></section>';
    return '<div class="trouble-page" data-rules>'+intro+life+share+'</div>';
  }
  // Plan (owner roadmap: planning tools): free subnets, addresses and VLAN IDs, from webview/planning.js.
  function planVlans(){
    var models=workspace.length?workspace:state.model?[state.model]:[],out=[];
    models.forEach(function(m){var device=m.meta.name||m.meta.filename;
      (m.categories.vlans||[]).filter(function(r){return !r.summary.featureRoot;}).forEach(function(r){var id=r.summary.vlan||(/^\d+$/.test(r.name)?r.name:'');if(id)out.push({id:id,name:r.summary.vlanName||'',device:device});});
      (m.categories.interfaces||[]).filter(function(r){return !r.summary.featureRoot&&/^\d+$/.test(String(r.summary.vlan||''));}).forEach(function(r){out.push({id:r.summary.vlan,name:'',device:device});});
    });return out;
  }
  function planRun(){
    var box=el.content.querySelector('[data-plan]');if(!box)return;
    ['range','size','subnet','vlanStart'].forEach(function(k){var i=box.querySelector('#plan-'+k);if(i)state.plan[k]=i.value.trim();});
    renderContent();
  }
  function planPage(){
    var P=window.SWPlanning,t=state.plan,devices=troubleDevices(),models=workspace.length||1;
    function chip(kind,label){return '<span class="chip '+kind+'">'+h(label)+'</span>';}
    function tableWrap(cols,rows,label){return '<div class="evidence-wrap site-wrap" role="region" aria-label="'+h(label)+'"><table class="data site-table"><thead><tr>'+cols.map(function(c){return '<th scope="col">'+h(c)+'</th>';}).join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';}
    function row(cells){return '<tr>'+cells.map(function(c,i){return i?'<td>'+c+'</td>':'<th scope="row">'+c+'</th>';}).join('')+'</tr>';}
    function input(id,label,value,placeholder){return '<label class="trouble-field"><span>'+h(label)+'</span><input class="select" id="plan-'+id+'" value="'+h(value)+'" placeholder="'+h(placeholder)+'" autocomplete="off" spellcheck="false"></label>';}
    function error(msg){return '<p class="trouble-outcome">'+chip('red','Check the entry')+' '+h(msg)+'</p>';}
    function list(items){return '<p class="plan-list">'+items.map(function(x){return '<code>'+h(x)+'</code>';}).join('')+'</p>';}
    var scope='<p class="section-explainer">Uses '+(models>1?'all '+models+' open configurations':'the open configuration')+(evidenceSets.length?', plus ARP tables from supplementary data':'')+'. "Free" means not seen in these files: check DHCP leases, devices that are not open and your IP plan before using an address.</p>';
    var nets='<section class="panel trouble-panel"><div class="panel-head"><h2 class="panel-title">Find free subnets</h2></div><div class="trouble-form" data-plan-form>'+input('range','Inside this range',t.range,'For example, 10.20.0.0/16')+input('size','Size',t.size,'/24, /26 or 50 hosts')+'<button class="button primary small" data-action="plan-run">'+icon('search')+'Find</button></div>';
    if(t.range){var r=P.freeSubnets(t.range,t.size||'/24',devices,16);
      if(r.error)nets+=error(r.error);
      else{nets+='<div class="badge-row trouble-summary" data-plan-subnets="'+r.freeCount+'">'+chip(r.freeCount?'green':'red',r.freeCount+' free /'+r.bits+(r.freeCount===1?'':'s'))+chip('purple',r.hosts+' usable hosts each')+chip('blue',r.used.length+' used inside '+r.range)+'</div>';
        if(r.free.length)nets+='<h3 class="trouble-sub">First free subnets</h3>'+list(r.free)+(r.freeCount>r.free.length?'<p class="plan-more">and '+(r.freeCount-r.free.length)+' more.</p>':'');
        if(r.summaries.length)nets+='<p class="plan-more">'+h('Not counted as used: '+r.summaries.map(function(s){return s.prefix+' ('+s.device+', '+s.source.toLowerCase()+')';}).join('; ')+'. A route that covers the whole range is a summary, not a subnet in use.')+'</p>';
        if(r.used.length)nets+='<h3 class="trouble-sub">Already used in this range</h3>'+tableWrap(['Subnet','Device','Where'],r.used.slice(0,200).map(function(u){return row([h(u.prefix),h(u.device),h(u.source)]);}),'Used subnets');}}
    nets+='</section>';
    var addr='<section class="panel trouble-panel"><div class="panel-head"><h2 class="panel-title">Free addresses in a subnet</h2></div><div class="trouble-form" data-plan-form>'+input('subnet','Subnet',t.subnet,'For example, 10.20.10.0/24')+'<button class="button primary small" data-action="plan-run">'+icon('search')+'Check</button></div>';
    if(t.subnet){var a=P.freeAddresses(t.subnet,devices,troubleLive(),12);
      if(a.error)addr+=error(a.error);
      else{addr+='<div class="badge-row trouble-summary" data-plan-addresses="'+a.freeCount+'">'+chip(a.freeCount?'green':'red',a.freeCount+' of '+a.hosts+' free')+chip('blue',a.used.length+' in use')+'</div>';
        if(a.ranges.length)addr+='<h3 class="trouble-sub">Free ranges</h3>'+list(a.ranges)+(a.moreRanges?'<p class="plan-more">and '+a.moreRanges+' more ranges.</p>':'');
        if(a.used.length)addr+='<h3 class="trouble-sub">In use</h3>'+tableWrap(['Address','Seen as'],a.used.slice(0,300).map(function(u){return row([h(u.address),h(u.seen.join('; '))]);}),'Addresses in use');}}
    addr+='</section>';
    var v=P.vlanPlan(planVlans(),t.vlanStart,10);
    var vl='<section class="panel trouble-panel"><div class="panel-head"><h2 class="panel-title">VLAN IDs</h2></div><div class="trouble-form" data-plan-form>'+input('vlanStart','Next free from',t.vlanStart,'For example, 100')+'<button class="button primary small" data-action="plan-run">'+icon('search')+'Find</button></div>';
    if(v.error)vl+=error(v.error);
    else{vl+='<div class="badge-row trouble-summary" data-plan-vlans="'+v.used.length+'">'+chip('blue',v.used.length+' VLAN ID'+(v.used.length===1?'':'s')+' in use')+(v.conflicts?chip('amber',v.conflicts+' with different names'):'')+'</div><h3 class="trouble-sub">Next free from '+v.start+'</h3>'+list(v.free.map(String))+'<p class="plan-more">1002 to 1005 are skipped: Cisco reserves them.</p>';
      if(v.used.length)vl+='<h3 class="trouble-sub">In use</h3>'+tableWrap(['VLAN','Names','Devices'],v.used.map(function(x){return row([h(x.id),h(x.names.join(', '))+(x.names.length>1?' '+chip('amber','Different names'):''),h(x.devices.join(', '))]);}),'VLANs in use');}
    vl+='</section>';
    return '<div class="trouble-page" data-plan>'+scope+nets+addr+vl+'</div>';
  }
  function troubleDevices(){
    var models=workspace.length?workspace:state.model?[state.model]:[];
    return models.map(function(m){return withModel(m,function(){
      var interfaces=(m.categories.interfaces||[]).filter(function(r){return !r.summary.featureRoot;}).map(function(r){var s=r.summary,list=r.addresses&&r.addresses.length?r.addresses:s.ip?[{ip:s.ip,mask:s.mask,network:s.network}]:[];return {name:r.name,vlan:s.vlan||'',vrf:s.vrf||'',disabled:interfaceIsInactive(r),addresses:list.filter(function(a){return a&&a.ip&&/^\d+\.\d+\.\d+\.\d+$/.test(String(a.ip).trim());})};}).filter(function(x){return x.addresses.length;});
      var routeRecords=(m.categories.routes||[]).filter(function(r){return !r.summary.featureRoot&&r.summary.destination&&r.summary.destination!=='Not specified';});
      function nz(v){return v&&v!=='Not specified'?v:'';}
      // Some firewalls (SonicWall route policies) keep their whole routing table as policies. A policy
      // that matches any source and no inbound interface or service is an ordinary route.
      function anySource(s){return !nz(s.source)||/^(?:any|all|0\.0\.0\.0\/0)$/i.test(s.source);}
      function plain(r){var s=r.summary;return !/policy/i.test(r.family)||anySource(s)&&!nz(s.inbound)&&!nz(s.service);}
      function iface(v){v=nz(v);return /^\d+$/.test(v)?'':v;}
      var routes=routeRecords.filter(plain).map(function(r){var s=r.summary;return {destination:s.destination,mask:s.mask||'',gateway:nz(s.gateway),interface:iface(s.interface),vrf:s.vrf||'',distance:nz(s.administrativeDistance),name:r.name,disabled:/^disabled$/i.test(s.status||'')};});
      var policyRoutes=routeRecords.filter(function(r){return !plain(r)&&!/^disabled$/i.test(r.summary.status||'');}).map(function(r){var s=r.summary;return {name:r.name,source:nz(s.source),destination:nz(s.destination),gateway:nz(s.gateway),interface:iface(s.interface)};});
      var objects=(m.categories.addresses||[]).filter(function(r){return !r.summary.featureRoot&&(r.summary.value||r.summary.members);}).map(function(r){var s=r.summary;return {name:r.name,kind:s.kind,value:s.value,secondary:s.secondary,network:s.network,members:s.members||''};});
      return {name:m.meta.name||m.meta.filename,interfaces:interfaces,routes:routes,policyRoutes:policyRoutes,objects:objects};
    });});
  }
  function troubleLive(){var live={arp:[],mac:[]};evidenceSets.forEach(function(set){var ev=set.ev;(ev.arp||[]).forEach(function(a){live.arp.push(Object.assign({},a,{device:a.device||ev.device}));});(ev.mac||[]).forEach(function(x){live.mac.push(Object.assign({},x,{device:x.device||ev.device}));});});return live;}
  function troubleRun(){
    var box=el.content.querySelector('[data-trouble]');if(!box)return;
    ['address','source','destination'].forEach(function(k){var i=box.querySelector('#trouble-'+k);if(i)state.trouble[k]=i.value.trim();});
    renderContent();
  }
  function troublePage(){
    var T=window.SWTroubleshoot,t=state.trouble,devices=troubleDevices(),models=workspace.length||1;
    function chip(kind,label){return '<span class="chip '+kind+'">'+h(label)+'</span>';}
    function tableWrap(cols,rows,label){return '<div class="evidence-wrap site-wrap" role="region" aria-label="'+h(label)+'"><table class="data site-table"><thead><tr>'+cols.map(function(c){return '<th scope="col">'+h(c)+'</th>';}).join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';}
    function row(cells){return '<tr>'+cells.map(function(c,i){return i?'<td>'+c+'</td>':'<th scope="row">'+c+'</th>';}).join('')+'</tr>';}
    function input(id,label,value,placeholder){return '<label class="trouble-field"><span>'+h(label)+'</span><input class="select" id="trouble-'+id+'" value="'+h(value)+'" placeholder="'+h(placeholder)+'" inputmode="decimal" autocomplete="off" spellcheck="false"></label>';}
    var scope='<p class="section-explainer">'+icon('info')+'Uses the interface addresses, routes and address objects of '+(models===1?'the open configuration':'all '+models+' open configurations')+(evidenceSets.length?', plus ARP and MAC tables from supplementary data':'')+'. Firewall rules and NAT are not checked. Saved configurations, not live device state.</p>';
    var find='<section class="panel trouble-panel"><div class="panel-head"><h2 class="panel-title">Find an address</h2></div><div class="trouble-form" data-trouble-form>'+input('address','IPv4 address',t.address,'For example, 10.0.10.25')+'<button class="button primary small" data-action="trouble-run">'+icon('radar')+'Find</button></div>';
    if(t.address){
      var r=T.lookup(t.address,devices,troubleLive());
      if(!r.ok)find+='<p class="empty-mini">'+h(r.error)+'</p>';
      else{
        var summary=r.configured.length?chip('green','Configured on '+r.configured.map(function(c){return c.device+' '+c.interface;}).join(', ')):r.subnets.length?chip('blue','In '+sitePlural(r.subnets.length,'connected subnet')):chip('amber','Not on any connected subnet');
        if(r.subnets.some(function(x){return x.boundary;}))summary+=chip('red','Network or broadcast address');
        if(r.arp.length)summary+=chip('purple','Seen in ARP: '+r.arp[0].mac);
        find+='<div class="badge-row trouble-summary" data-trouble-lookup="'+h(r.address)+'">'+summary+'</div>';
        if(r.configured.length)find+='<h3 class="trouble-sub">Configured on</h3>'+tableWrap(['Device','Interface','VLAN','Subnet'],r.configured.map(function(c){return row([h(c.device),h(c.interface)+(c.disabled?' '+chip('amber','Shut down'):''),h(c.vlan),h(c.network)]);}),'Configured on');
        if(r.subnets.length)find+='<h3 class="trouble-sub">Connected subnets that contain it</h3>'+tableWrap(['Device','Interface','VLAN','Subnet','Gateway address'],r.subnets.map(function(c){return row([h(c.device),h(c.interface)+(c.disabled?' '+chip('amber','Shut down'):''),h(c.vlan),h(c.network)+(c.vrf?' <small>VRF '+h(c.vrf)+'</small>':''),h(c.gateway)]);}),'Connected subnets');
        find+='<h3 class="trouble-sub">Route to it on each device</h3>'+tableWrap(['Device','Route used'],r.routes.map(function(x){return row([h(x.device),(x.kind==='none'?chip('red','No route')+' ':'')+h(x.kind==='none'?'Dropped: no matching route and no default route':x.route)]);}),'Routes');
        if(r.objects.length)find+='<h3 class="trouble-sub">Address objects that include it</h3>'+tableWrap(['Device','Object','Type','Value'],r.objects.map(function(o){return row([h(o.device),h(o.name),h(o.kind),h(o.value)]);}),'Address objects');
        if(r.arp.length||r.ports.length)find+='<h3 class="trouble-sub">Seen in live data</h3>'+tableWrap(['Device','Table','MAC address','Interface / port','VLAN'],r.arp.map(function(a){return row([h(a.device),'ARP',h(a.mac),h(a.interface),'']);}).concat(r.ports.map(function(p){return row([h(p.device),'MAC',h(p.mac),h(p.port),h(p.vlan)]);})),'Live data');
      }
    }
    find+='</section>';
    var path='<section class="panel trouble-panel"><div class="panel-head"><h2 class="panel-title">Trace a path</h2></div><div class="trouble-form" data-trouble-form>'+input('source','From',t.source,'Source, for example 10.0.10.25')+input('destination','To',t.destination,'Destination, for example 10.20.1.5')+'<button class="button primary small" data-action="trouble-run">'+icon('radar')+'Trace</button></div>';
    if(t.source||t.destination){
      var p=T.trace(t.source,t.destination,devices);
      if(!p.ok)path+='<p class="empty-mini">'+h(p.error)+'</p>';
      else{
        var st={reached:['green','Reaches the destination'],dropped:['red','Dropped'],leaves:['blue','Leaves the open devices'],loop:['red','Routing loop'],unknown:['amber','Start not found']}[p.status]||['blue',p.status];
        path+='<div class="badge-row trouble-summary" data-trouble-trace="'+h(p.status)+'">'+chip(st[0],st[1])+chip('purple',sitePlural(p.hops.length,'device'))+'</div><p class="trouble-outcome">'+h(p.outcome)+'</p>';
        if(p.hops.length)path+='<ol class="trouble-hops">'+p.hops.map(function(x){return '<li class="trouble-hop hop-'+h(x.kind)+'"><strong>'+h(x.device)+'</strong><span>'+h(x.via)+'</span><span class="trouble-decision">'+h(x.decision)+'</span></li>';}).join('')+'</ol>';
        if(p.notes.length)path+='<ul class="trouble-notes">'+p.notes.map(function(n){return '<li>'+icon('alert')+h(n)+'</li>';}).join('')+'</ul>';
      }
    }
    path+='</section>';
    return '<div class="trouble-page" data-trouble>'+scope+find+path+'</div>';
  }
  // Kept current by scripts/version.py, which replaces the release string on each bump.
  var APP_VERSION='5.79.0';
  // Client report: one section per open configuration. Port states use the same
  // classification as Interfaces at a glance, evaluated with each model active.
  function withModel(m,fn){var saved={model:state.model,usage:state.interfaceUsageCache,recordMap:state.recordMap};state.model=m;state.interfaceUsageCache=null;state.recordMap=new Map(m.records.map(function(r){return [r.id,r];}));try{return fn();}finally{state.model=saved.model;state.interfaceUsageCache=saved.usage;state.recordMap=saved.recordMap;}}
  function naturalName(a,b){return String(a.name).localeCompare(String(b.name),undefined,{numeric:true,sensitivity:'base'});}
  function clientReportDevice(m){
    return withModel(m,function(){
      var interfaces=(m.categories.interfaces||[]).filter(function(r){return !r.summary.featureRoot;}),physical=interfaces.filter(function(r){return r.family==='hardware-port'||/^Physical port$/i.test(r.summary.interfaceType||r.summary.portType||'');}).sort(naturalName);
      function vlans(s){return [s.untaggedVLANs?'Untagged '+s.untaggedVLANs:'',s.taggedVLANs?'Tagged '+s.taggedVLANs:''].filter(Boolean).join('; ')||(s.vlan?'VLAN '+s.vlan:'');}
      function stateOf(r){var g=interfaceGlanceState(r);return g==='unconfigured'?'unconfigured':g==='saved-inactive'?(interfaceIsInactive(r)?'disabled':'configured'):g==='disabled'||g==='unassigned'&&interfaceIsInactive(r)?'disabled':'used';}
      function addresses(r){var list=(r.addresses||[]).map(function(a){return a.ip+(a.mask?' / '+a.mask:'');});if(!list.length&&interfaceHasIP(r))list=[r.summary.ip+(r.summary.mask?' / '+r.summary.mask:'')];return list;}
      var ports=physical.map(function(r){var s=r.summary;return {name:r.name,state:stateOf(r),mode:s.portMode||(s.mode&&!/^Switch port$/i.test(s.mode)?s.mode:''),vlans:vlans(s),description:s.comment||'',speed:s.speed||''};});
      var logical=interfaces.filter(function(r){return physical.indexOf(r)<0&&!r.derived&&(interfaceHasIP(r)||r.summary.vlan||r.summary.comment);}).sort(naturalName).map(function(r){return {name:r.name,type:r.summary.interfaceType||r.summary.portType||'',addresses:addresses(r).join(', '),vlan:r.summary.vlan||'',description:r.summary.comment||''};});
      var vlanRows=(m.categories.vlans||[]).filter(function(r){return !r.summary.featureRoot&&r.family==='vlan';}).sort(function(a,b){return Number(a.summary.vlan||a.name)-Number(b.summary.vlan||b.name)||naturalName(a,b);}).map(function(r){var s=r.summary,ports=String(s.ports||'').split(/,\s*/).filter(Boolean);return {id:s.vlan||r.name,name:s.vlanName||s.comment||'',ports:ports.length?ports.length+' ('+(ports.slice(0,8).join(', ')+(ports.length>8?', …':''))+')':'0',address:s.ip||''};});
      var addressRows=[];interfaces.filter(interfaceHasIP).sort(naturalName).forEach(function(r){var list=r.addresses&&r.addresses.length?r.addresses:[{ip:r.summary.ip,mask:r.summary.mask,network:r.summary.network}];list.forEach(function(a){if(!a||!a.ip)return;addressRows.push({interface:r.name,address:a.ip+(a.mask?' / '+a.mask:''),network:a.network||r.summary.network||'',context:[r.summary.vlan?'VLAN '+r.summary.vlan:'',r.summary.vrf||'',r.scope&&r.scope!=='global'?r.scope:''].filter(Boolean).join(' / ')});});});
      var review=m===state.model&&state.review?state.review:null;try{if(!review)review=reviewFor(m,{});}catch(e){review={findings:[]};}
      var findings=(review.findings||[]).filter(function(f){return f.kind!=='Retained setting';}).map(function(f){return {severity:f.severity,kind:f.kind,title:f.title,detail:f.detail,recommendation:f.recommendation,evidence:f.evidence||[]};});
      return {name:m.meta.name,vendor:m.meta.vendor,model:m.meta.model,firmware:m.meta.firmware,serial:m.meta.serial,filename:m.meta.filename,ports:ports,logical:logical,vlans:vlanRows,addresses:addressRows,findings:findings};
    });
  }
  // Report options apply to the client report and the client workbook alike.
  function reportModels(){var models=workspace.length?workspace:state.model?[state.model]:[];return models.filter(function(m){return !state.reportExcluded.has(m);});}
  function reportTitle(models){return state.reportOptions.title.trim()||(models.length>1||!models.length?'Network configuration report':(models[0].meta.name||'Device')+' configuration report');}
  function reportData(){
    var R=window.SWClientReport,models=reportModels(),o=state.reportOptions;
    return {devices:R.prepare(models.map(clientReportDevice),o),options:{title:reportTitle(models),preparedFor:o.preparedFor.trim(),sections:R.normalize(o).sections,ports:o.ports,findings:o.findings,notes:R.notes(o),redacted:true,appVersion:APP_VERSION}};
  }
  function clientReport(){var d=reportData();return window.SWClientReport.build(d.devices,d.options);}
  function clientWorkbook(){var d=reportData();return window.SWXlsxExport.clientWorkbook(d.devices,d.options);}
  function reportOptionsHTML(){
    var o=state.reportOptions,R=window.SWClientReport,n=R.normalize(o),models=workspace.length?workspace:state.model?[state.model]:[];
    function chip(attr,value,label,checked){return '<label class="report-chip"><input type="checkbox" '+attr+'="'+h(value)+'"'+(checked?' checked':'')+'><span>'+h(label)+'</span></label>';}
    function segment(attr,current,list){return '<div class="segmented" role="group">'+list.map(function(x){return '<button type="button" class="button small'+(current===x[0]?' primary':'')+'" '+attr+'="'+x[0]+'" aria-pressed="'+(current===x[0])+'">'+h(x[1])+'</button>';}).join('')+'</div>';}
    return modalHeader('Report options','Choose what the client report and the client workbook include. Secrets are never included.')+
      '<div class="modal-body report-options" data-report-options>'+
      '<div class="report-fields"><div><label class="report-option-title" for="report-title">Title</label><input class="select report-input" id="report-title" maxlength="120" value="'+h(o.title)+'" placeholder="'+h(reportTitle(models.filter(function(m){return !state.reportExcluded.has(m);})))+'"></div>'+
      '<div><label class="report-option-title" for="report-prepared-for">Prepared for</label><input class="select report-input" id="report-prepared-for" maxlength="120" value="'+h(o.preparedFor)+'" placeholder="For example, Example Client"></div></div>'+
      '<h3 class="report-option-title">Devices</h3><div class="report-chips" role="group" aria-label="Devices in the report">'+models.map(function(m,i){return chip('data-report-device',i,m.meta.name||m.meta.filename||'Device '+(i+1),!state.reportExcluded.has(m));}).join('')+'</div>'+
      '<h3 class="report-option-title">Sections</h3><div class="report-chips" role="group" aria-label="Sections in the report">'+R.SECTIONS.map(function(x){return chip('data-report-section',x[0],x[1],n.sections[x[0]]);}).join('')+'</div>'+
      '<div class="report-segments"><div><h3 class="report-option-title">Ports</h3>'+segment('data-report-ports',n.ports,[['all','All physical ports'],['used','In use only']])+'</div>'+
      '<div><h3 class="report-option-title">Findings</h3>'+segment('data-report-findings',n.findings,[['all','All'],['warning','Warning and high'],['high','High only']])+'</div></div>'+
      '<p class="support-note">These choices are kept until the app closes. The Excel workbook has a summary sheet, then one sheet for each section.</p></div>'+
      '<div class="modal-foot"><button class="button" data-action="close-modal">Close</button><button class="button" data-export-format="xlsx">'+icon('download')+'Download Excel</button><button class="button primary" data-export-format="client">'+icon('download')+'Download report</button></div>';
  }
  function showReportOptions(){if(!state.model)return;openModal(reportOptionsHTML());}
  // Reads the options dialog when it is open, so typed text counts even before it loses focus.
  function readReportOptions(){
    var box=el.modal.open&&el.modal.querySelector('[data-report-options]');if(!box)return;
    var o=state.reportOptions,models=workspace.length?workspace:state.model?[state.model]:[];
    o.title=box.querySelector('#report-title').value;o.preparedFor=box.querySelector('#report-prepared-for').value;
    box.querySelectorAll('[data-report-section]').forEach(function(x){o.sections[x.getAttribute('data-report-section')]=x.checked;});
    box.querySelectorAll('[data-report-device]').forEach(function(x){var m=models[Number(x.getAttribute('data-report-device'))];if(!m)return;if(x.checked)state.reportExcluded.delete(m);else state.reportExcluded.add(m);});
  }
  // Change summary: plain-language list of object changes, always with sensitive values masked.
  function changeSummary(){
    if(!state.model||!state.comparison||!window.SWChangeSummary)return null;
    var result=C.compareRecords(state.model,state.comparison,true,{});
    return window.SWChangeSummary.build(result,{left:{name:state.model.meta.name,filename:state.model.meta.filename},right:{name:state.comparison.meta.name,filename:state.comparison.meta.filename},label:readableKey,categoryLabel:comparisonCategoryLabel,appVersion:APP_VERSION,masked:true});
  }
  function showChangeSummary(){
    var summary=changeSummary();if(!summary){toast('Load both configurations to summarize their changes.');return;}
    state.changeSummaryText=summary.text;
    openModal(modalHeader('Change summary','A plain-language list of object changes for tickets and change records. Sensitive values are masked.')+'<div class="modal-body"><pre class="change-summary" tabindex="0">'+h(summary.text)+'</pre></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button><button class="button" data-action="download-change-summary">'+icon('download')+'Download TXT</button><button class="button primary" data-action="copy-change-summary">'+icon('copy')+'Copy</button></div>');
  }
  function doExport(format){
    if(!state.model)return;
    var extensions={text:'txt',json:'json',csv:'csv',html:'html',client:'html',payload:'txt'},mime={text:'text/plain',json:'application/json',csv:'text/csv',html:'text/html',client:'text/html',payload:'text/plain'};
    if(format==='client'||format==='xlsx'){
      readReportOptions();var models=reportModels();if(!models.length){toast('Choose at least one device for the report.');return;}
      if(el.modal.open&&el.modal.querySelector('[data-report-options]'))el.modal.close();
      var name=(models.length>1?'Config_Inspector':(models[0].meta.name||'firewall').replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,80)||'firewall')+(models.some(function(m){return m.meta.demo;})?'_EXAMPLE':'')+'_client_report';
      if(format==='xlsx'){download(clientWorkbook(),name+'.xlsx',window.SWXlsxExport.MIME);toast(window.SWDesktop?'Choose where to save the workbook.':'Client workbook downloaded. Open it in Excel.');return;}
      download(exportContent(format),name+'.html','text/html;charset=utf-8');toast(window.SWDesktop?'Choose where to save the report.':'Client report downloaded. Open it and choose Print to save a PDF.');return;
    }
    download(exportContent(format),basename()+(state.model.meta.demo?'_EXAMPLE':'')+(state.redactExport?'_redacted':'')+(format==='payload'?'_payload':'_configuration')+'.'+extensions[format],mime[format]+';charset=utf-8');
    toast(window.SWDesktop?'Choose where to save the export.':'Export downloaded'+(state.redactExport?' with sensitive fields redacted.':'.'));
  }
  function exportTable(){
    var table=state.currentTable;if(!table)return;
    var exportColumns=table.spec.columns.slice();if((state.model.meta.contexts||[]).length>1&&!exportColumns.some(function(c){return c.key==='scope';}))exportColumns.splice(1,0,col('scope','Context'));
    var rows=[exportColumns.map(function(c){return c.label;})];
    table.rows.forEach(function(r){rows.push(exportColumns.map(function(c){return rowValue(r,c,true);}));});
    download(C.csv(rows),basename()+'_'+state.view+(activeTab()?'_'+activeTab():'')+(state.hideSensitive?'_redacted':'')+'.csv','text/csv;charset=utf-8');
    toast(window.SWDesktop?'Choose where to save the CSV.':'Exported '+table.rows.length.toLocaleString()+' matching rows.');
  }
  function toast(message){
    // Shown in the top layer, so a message stays readable over an open dialog.
    var box=document.getElementById('toast');box.textContent=message;if(box.showPopover){try{if(box.matches(':popover-open'))box.hidePopover();box.showPopover();}catch(e){}}box.classList.add('visible');clearTimeout(state.toastTimer);
    state.toastTimer=setTimeout(function(){box.classList.remove('visible');state.toastTimer=setTimeout(function(){if(box.hidePopover){try{box.hidePopover();}catch(e){}}},250);},3600);
  }
  function openModal(html){
    if(el.modal.open)el.modal.close();
    el.modal.classList.remove('wide-modal','visio-modal');el.modal.innerHTML=html;el.modal.showModal();
  }
  function modalHeader(title,subtitle){
    return '<div class="modal-head"><div><h2 id="modal-title">'+h(title)+'</h2>'+(subtitle?'<p>'+h(subtitle)+'</p>':'')+'</div><button class="icon-button" data-action="close-modal" aria-label="Close dialog">'+icon('close')+'</button></div>';
  }
  var hardwareIdentificationTarget=null;
  function showHardwareIdentification(button){
    var module=button.closest('.hardware-module'),frame=button.closest('.hardware-chassis'),HW=window.SWHardware;hardwareIdentificationTarget={scope:module.dataset.hardwareScope||'global',member:frame.dataset.hardwareMember||'',slot:module.dataset.hardwareSlot||''};
    var annotation=HW.identification(state.model,hardwareIdentificationTarget.scope,hardwareIdentificationTarget.member,hardwareIdentificationTarget.slot),options=HW.profiles.filter(function(p){return !!p.module===!!hardwareIdentificationTarget.slot;}).flatMap(function(p){return p.models.map(function(n){return '<option value="'+h(n)+'">'+h(p.title)+'</option>';});}).sort().join('');
    openModal(modalHeader('Identify hardware',hardwareIdentificationTarget.slot?'Module '+hardwareIdentificationTarget.slot:hardwareIdentificationTarget.member?'Member '+hardwareIdentificationTarget.member:'Device model')+'<div class="modal-body"><label class="form-label" for="hardware-model-input">Exact model or product SKU</label><input class="input" id="hardware-model-input" list="hardware-model-options" maxlength="80" value="'+h(annotation?annotation.model:module.dataset.hardwareModel||'')+'" placeholder="For example, JL727A"><datalist id="hardware-model-options">'+options+'</datalist><p class="support-note">Use the model printed on the device or module. This identifies hardware for the view and JSON snapshot. The original configuration stays unchanged. Physical positions are shown when a verified profile is available.</p></div><div class="modal-foot"><button class="button" data-action="close-modal">Cancel</button>'+(annotation?'<button class="button" data-action="reset-hardware-model">Use configuration model</button>':'')+'<button class="button primary" data-action="save-hardware-model">Apply model</button></div>');
  }
  function applyHardwareIdentification(reset){
    if(!hardwareIdentificationTarget)return;var value=reset?'':document.getElementById('hardware-model-input').value.trim();if(!reset&&!value)return;window.SWHardware.identify(state.model,hardwareIdentificationTarget,value);state.recordMap=new Map(state.model.records.map(function(r){return [r.id,r];}));state.interfaceTree=C.interfaceHierarchy(state.model.categories.interfaces);state.interfaceNodes=new Map(state.interfaceTree.nodes.map(function(n){return [n.record.id,n];}));state.interfaceUsageCache=null;
    el.modal.close();if(window.SWDeviceSpecs)window.SWDeviceSpecs.manager.retarget(state.model);renderContent();toast(value?'Hardware model applied.':'Configuration hardware model restored.');
  }
  var appSettingsState={info:null,busy:false,message:'',error:false};
  function appStorageManager(){return window.SWAppStorage&&window.SWAppStorage.manager;}
  function updateManager(){return window.SWUpdates&&window.SWUpdates.manager;}
  // Release notes as a short list (headings and bullets from the release file), escaped first so
  // notes cannot inject markup.
  function updateNotesHTML(text,limit){var out=[],list=[],n=0,flush=function(){if(list.length){out.push('<ul>'+list.join('')+'</ul>');list=[];}};
    String(text||'').split(/\r?\n/).forEach(function(raw){var line=raw.trim();if(!line||/^#\s/.test(line))return;if(limit&&n>=limit)return;var t=h(line.replace(/^[-*]\s+/,'').replace(/^#{2,}\s*/,'')).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
     if(/^#{2,}\s/.test(line)){flush();if(!limit)out.push('<h4>'+t+'</h4>');return;}if(/^[-*]\s/.test(line)){list.push('<li>'+t+'</li>');n++;return;}flush();out.push('<p>'+t+'</p>');n++;});flush();return out.join('');}
  function updateVersions(v){return v.version&&v.version!==v.current?'<span class="update-versions" aria-label="Version '+h(v.current||'')+' to '+h(v.version)+'"><span class="update-pill">'+h(v.current||'')+'</span><span class="update-arrow" aria-hidden="true">→</span><span class="update-pill new">'+h(v.version)+'</span></span>':'';}
  function updateWhatsNew(v,full){if(!v.notes)return '';var short=updateNotesHTML(v.notes,4),all=updateNotesHTML(v.notes,0);
    return '<div class="update-whatsnew"><div class="update-whatsnew-head"><strong>What’s new</strong>'+updateVersions(v)+'</div><div class="update-whatsnew-body'+(full?' app-update-notes':'')+'">'+(full?all:short)+'</div>'+(full?'':'<details class="app-update-details" data-update-detail="notes"><summary>All release notes</summary><div class="app-update-notes">'+all+'</div></details>')+'</div>';}
  function updateTransfer(p){var done=p.percent>=100;return '<div class="app-update-transfer'+(done?' verifying':'')+'"><div class="app-update-transfer-label"><span>'+h(done?'Verifying download':p.progressLabel)+'</span><strong>'+p.percent+'%</strong></div><div class="update-bar"><progress class="app-update-progress" max="'+(p.size||1)+'"'+(p.size?' value="'+p.bytes+'"':'')+' aria-label="Update download progress"></progress></div><small class="update-transfer-note">'+icon('check')+'Checked against the release’s SHA-256 digest before it can be installed.</small></div>';}
  function updateCardBody(v,notice){
    var p=window.SWUpdates.presentation(v),disabled=p.busy?' disabled':'',button=v.available||v.ready?'<button class="button primary small" data-action="'+p.action+'"'+disabled+'>'+(v.ready?icon('refresh'):icon('download'))+h(p.actionLabel)+'</button>':'';
    var meta=(v.available&&v.version?updateVersions(v):'<span>Installed '+h(v.current||'')+'</span>')+(p.sizeLabel&&v.available?'<span class="update-size">'+h(p.sizeLabel)+'</span>':'');
    return '<div class="app-update-head"><span class="app-update-symbol">'+icon(p.icon)+'</span><div class="app-update-copy"><span class="app-update-kicker">Config Inspector</span><strong class="app-update-title" role="status">'+h(p.title)+'</strong><div class="app-update-version">'+meta+'</div></div></div><p class="app-update-description">'+h(p.description)+'</p>'+(v.state==='downloading'?updateTransfer(p):'')+(notice?'<div class="app-update-actions">'+button+'<button class="quiet-button" data-action="update-details">Details</button><button class="quiet-button" data-action="update-later"'+disabled+'>Later</button></div>':'<div class="app-update-actions">'+button+'<a class="button small" href="'+window.SWUpdates.repository+'/releases" target="_blank" rel="noopener">Release history</a></div>');
  }
  function updatesHTML(){
    var u=updateManager(),v=u&&u.state();if(!u)return '';
    if(!u.native)return '<section class="app-settings-section"><h3>App updates</h3><p>Built-in update checks and installation are available in the Windows desktop edition.</p><a class="button small" href="'+window.SWUpdates.repository+'/releases/latest" target="_blank" rel="noopener">Download desktop edition</a></section>';
    var p=window.SWUpdates.presentation(v),disabled=p.busy?' disabled':'',date=function(n){return n?new Date(n*1000).toLocaleString():'Not checked yet';};
    return '<section class="app-settings-section" data-update-settings><div class="app-update-check-row"><h3>App updates</h3><button class="button small" data-action="update-check"'+disabled+'>'+icon('refresh')+'Check for updates</button></div><div class="app-update-card" data-update-phase="'+p.phase+'">'+updateCardBody(v,false)+(v.notes&&v.available?updateWhatsNew(v,false):'')+'</div><div class="app-update-preferences"><label class="check-row"><input id="app-settings-auto-updates" type="checkbox"'+(v.automatic?' checked':'')+disabled+'>Check for updates automatically</label><p>Checks immediately after startup and every six hours. Download and restart when you choose.</p></div>'+''+'<details class="app-update-details" data-update-detail="information"><summary>Update information</summary><p>Last successful check: '+h(date(v.lastCheck))+'</p>'+(v.nextCheck?'<p>Next automatic check: '+h(date(v.nextCheck))+'</p>':'')+'<p>Downloads are checked against GitHub SHA-256 digests. Updates preserve preferences and open configurations. The previous executable is retained for recovery.</p></details></section>';
  }
  function renderUpdateNotice(){
    var u=updateManager();if(!u||!u.native)return;var v=u.state(),p=window.SWUpdates.presentation(v),box=document.getElementById('app-update-notice');if(!box){box=document.createElement('aside');box.id='app-update-notice';box.className='app-update-notice app-update-card';box.setAttribute('aria-label','App update');document.body.appendChild(box);}box.hidden=!v.available||v.snoozed||v.state==='installing';
    if(box.hidden)return;var focus=box.contains(document.activeElement)&&document.activeElement.getAttribute('data-action');box.dataset.updatePhase=p.phase;box.innerHTML=updateCardBody(v,true);var next=focus&&box.querySelector('[data-action="'+focus+'"]');if(next&&!next.disabled)next.focus({preventScroll:true});
  }
  function updateAction(action){try{updateManager().request(action);}catch(e){toast(e.message);}}
  function reviewUpdate(){
    var u=updateManager(),v=u&&u.state();if(!v||!v.ready)return;if(state.busy||state.compareText&&state.compareText.editor||document.getElementById('paste-config')?.value.trim()){toast('Finish the current import or pasted configuration before reviewing an update.');return;}
    openModal(modalHeader('Install Config Inspector '+v.version+'?','Review the update before restarting')+'<div class="modal-body update-review">'+(v.notes?updateWhatsNew(v,true):'<div class="update-whatsnew"><div class="update-whatsnew-head"><strong>Ready to install</strong>'+updateVersions(v)+'</div></div>')+'<ul class="update-assurances"><li>'+icon('check')+'The app closes, installs the verified update and reopens.</li><li>'+icon('check')+'Open configurations and comparisons are kept for the restart and restored.</li><li>'+icon('check')+'Preferences and the selected data folder are kept; the previous version is kept for recovery.</li></ul><p class="update-review-note">Finish any import, export or pasted configuration first, and close other copies of Config Inspector.</p><p id="update-install-error" role="alert" class="app-storage-error"></p></div><div class="modal-foot"><button class="button" data-action="app-settings">Cancel</button><button class="button primary" data-action="update-install">'+icon('refresh')+'Install and restart</button></div>');
  }
  function installUpdate(){
    try{if(state.busy||appSettingsState.busy||state.compareText&&state.compareText.editor)throw new Error('Wait for the current operation to finish before updating.');if(document.getElementById('paste-config')?.value.trim())throw new Error('Import or close the pasted configuration before updating.');var payload=window.SWUpdates.snapshot(C,workspace,state);updateManager().install(payload);document.querySelectorAll('[data-action="update-install"]').forEach(function(b){b.disabled=true;});}
    catch(e){var box=document.getElementById('update-install-error');if(box)box.textContent=e.message;else toast(e.message);}
  }
  // Workspace file (owner roadmap): everything open in one .ciworkspace file (webview/workspace_file.js).
  function workspaceFileName(){var site=siteTitle();return site&&site!=='Site'?site:state.model?(state.model.meta.name||state.model.meta.filename||''):'';}
  function showSaveWorkspace(){
    var leave=state.redactExport!==false,n=workspace.length,e=evidenceSets.filter(function(s){return s.raw;}).length;
    openModal(modalHeader('Save workspace','One file with everything open, to pick up later or hand to a colleague.')+'<div class="modal-body report-options" data-workspace-save>'+
      '<div class="report-fields"><div><label class="report-option-title" for="workspace-name">File name</label><input class="select report-input" id="workspace-name" maxlength="80" value="'+h(workspaceFileName())+'" placeholder="For example, Example Branch"></div></div>'+
      '<h3 class="report-option-title">Contents</h3><p class="support-note">'+h(sitePlural(n,'configuration')+(e?', '+sitePlural(e,'supplementary data file'):'')+', site map edits, report options, the open comparison and the current page.')+'</p>'+
      '<div class="report-chips"><label class="report-chip"><input type="checkbox" id="workspace-leave-secrets"'+(leave?' checked':'')+'><span>Leave out passwords and keys</span></label></div>'+
      '<p class="support-note">With passwords and keys left out, exports made after opening the file will not contain them either. Without it the file holds the full configurations: keep it as safe as the original files. Supplementary data is saved as imported.</p></div>'+
      '<div class="modal-foot"><button class="button" data-action="close-modal">Cancel</button><button class="button primary" data-action="workspace-save-confirm">'+icon('download')+'Save workspace</button></div>');
  }
  function saveWorkspaceFile(){
    var W=window.SWWorkspaceFile,box=document.querySelector('[data-workspace-save]');if(!W||!box)return;
    var name=(box.querySelector('#workspace-name').value||'').trim()||workspaceFileName(),leave=box.querySelector('#workspace-leave-secrets').checked;
    try{
      var snapshot=window.SWUpdates.snapshot(C,workspace,state,{redact:leave,text:function(m){return m.meta.vendorId&&m.meta.vendorId!=='sonicwall'&&window.SWImporters&&window.SWImporters.configurationText?window.SWImporters.configurationText(m,true):'';}});
      var content=W.build({snapshot:snapshot,name:name,appVersion:window.SWUpdates.manager.state().current,secretsLeftOut:leave,evidence:evidenceSets.filter(function(x){return x.raw&&x.raw.bytes;}).map(function(x){return {name:x.raw.name,bytes:x.raw.bytes,assigned:x.assigned?workspace.indexOf(x.assigned):-1};}),siteEdits:siteEdits(),reportOptions:state.reportOptions});
      download(content,W.filename(name),'application/json;charset=utf-8');el.modal.close();toast('Workspace saved.');
    }catch(err){toast(err.message||'The workspace could not be saved.');}
  }
  async function openWorkspaceFile(content){
    var W=window.SWWorkspaceFile,file;
    try{file=W.read(content);}catch(err){importError(err.message);return;}
    try{
      clearWorkspace();await restoreUpdateWorkspace(file.workspace);
      for(var item of file.evidence){try{var ev=window.SWEvidence?await window.SWEvidence.load(item.bytes,item.name):null;if(ev){addEvidence(ev,{name:item.name,bytes:item.bytes});var set=evidenceSets[evidenceSets.length-1];set.assigned=item.assigned>=0?workspace[item.assigned]||null:set.assigned;}}catch(e){}}
      liveCache=new Map();
      if(file.siteEdits){siteEdits();state.siteEditsAll[siteEditKey()]=file.siteEdits;try{localStorage.setItem('config-inspector-site-edits',JSON.stringify(state.siteEditsAll));}catch(e){}}
      if(file.reportOptions)state.reportOptions=Object.assign({},state.reportOptions,file.reportOptions);
      if(el.modal.open)el.modal.close();render();
      toast('Opened '+(file.name||'workspace')+': '+sitePlural(workspace.length,'configuration')+(file.secretsLeftOut?' (passwords and keys were left out)':'')+'.');
    }catch(err){importError(err.message||'The workspace file could not be opened.');}
  }
  async function restoreUpdateWorkspace(data){
    state.busy=true;
    try{var restored=await window.SWUpdates.decodeWorkspace(data,parseAsync);workspace.splice(0,workspace.length);workspace.push.apply(workspace,restored.models);if(restored.model)setModel(restored.model);state.comparison=restored.comparison;state.compareText=restored.compareText;state.compareMode=restored.compareMode;state.categoryTabs=restored.categoryTabs;state.scope=restored.scope;state.showUnassigned=restored.showUnassigned;state.showEmpty=restored.showEmpty;state.view=restored.view;ensureRelevantView();render();await new Promise(function(resolve){requestAnimationFrame(function(){requestAnimationFrame(resolve);});});}
    finally{state.busy=false;}
  }
  function appSettingsHTML(){
    var storage=appStorageManager(),native=storage&&storage.native,s=appSettingsState,info=s.info||{},catalog=window.SWDeviceSpecs&&window.SWDeviceSpecs.manager,disabled=s.busy?' disabled':'',theme=document.documentElement.getAttribute('data-theme')||'light';
    return modalHeader('App settings','Preferences and stored data for Config Inspector')+'<div class="modal-body app-settings" data-app-settings><section class="app-settings-section"><h3>Appearance and downloads</h3><label class="app-setting-control" for="app-settings-theme"><span>Color theme</span><select id="app-settings-theme"'+disabled+'><option value="light"'+(theme==='light'?' selected':'')+'>Light</option><option value="dark"'+(theme==='dark'?' selected':'')+'>Dark</option></select></label>'+(catalog?'<label class="check-row"><input id="app-settings-auto-specs" type="checkbox"'+(catalog.enabled()?' checked':'')+disabled+'>Download matching device specifications automatically</label><p>Public model specifications are cached for offline use. Configuration contents are not sent.</p>':'')+'</section>'+
      
      updatesHTML()+'<section class="app-settings-section"><h3>App data location</h3>'+(native?'<p>Settings and cached data are stored outside the executable folder.</p><div class="app-storage-path"><span>Current folder</span><code>'+h(info.currentPath||'Reading location...')+'</code></div>'+(info.pendingPath?'<div class="app-storage-path"><span>Folder for next launch</span><code>'+h(info.pendingPath)+'</code></div>':'')+'<div class="detail-actions"><button class="button small" data-action="storage-choose"'+disabled+'>Choose folder</button><button class="button small" data-action="storage-default"'+disabled+'>Use default location</button></div><p>Folder changes take effect next time the app opens. Settings are copied when the destination has no app profile. The old folder is retained.</p>':'<p>This HTML edition uses browser-managed storage. To choose a data folder, use the desktop edition.</p>')+'</section>'+
      '<section class="app-settings-section"><h3>Stored data</h3><div class="app-setting-row"><div><strong>Downloaded specifications</strong><p>Delete cached model data and cancel pending downloads.</p></div><button class="button small" data-action="storage-clear-cache"'+disabled+'>Clear specifications</button></div><div class="app-setting-row"><div><strong>All stored app data</strong><p>Reset appearance and download preferences'+(native?', window placement, and the app browser profile':', and clear cached specifications')+'. '+(native?'The chosen storage location is retained.':'Other browser data is unaffected.')+'</p></div><button class="button small app-data-delete" data-action="storage-confirm-delete"'+disabled+'>Delete stored data</button></div><p class="app-storage-note">Configuration files and exports are never deleted. Open configurations stay in the workspace.</p></section>'+
      '<p id="app-storage-status" role="status" class="app-storage-status'+(s.error?' app-storage-error':'')+'">'+h(s.busy?'Working...':s.message||info.message||'')+'</p></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>';
  }
  function renderAppSettings(){if(!el.modal.open||!el.modal.querySelector('[data-app-settings]'))return;var body=el.modal.querySelector('.modal-body'),scroll=body&&body.scrollTop,focus=document.activeElement,action=focus&&focus.getAttribute('data-action'),id=focus&&focus.id,expanded=Array.from(el.modal.querySelectorAll('details[open][data-update-detail]')).map(function(d){return d.dataset.updateDetail;});el.modal.innerHTML=appSettingsHTML();el.modal.querySelectorAll('[data-update-detail]').forEach(function(d){d.open=expanded.includes(d.dataset.updateDetail);});body=el.modal.querySelector('.modal-body');if(body)body.scrollTop=scroll;var next=id&&document.getElementById(id)||action&&el.modal.querySelector('[data-action="'+action+'"]');if(next&&!next.disabled)next.focus({preventScroll:true});}
  async function runStorageAction(action){
    var manager=appStorageManager();if(!manager||appSettingsState.busy)return;appSettingsState.busy=true;appSettingsState.message='';appSettingsState.error=false;renderAppSettings();
    try{var info=await manager.request(action);appSettingsState.info=info;if(!info.canceled){appSettingsState.message=info.message||'';appSettingsState.error=!info.ok;}}catch(e){appSettingsState.message=e.message;appSettingsState.error=true;}finally{appSettingsState.busy=false;renderAppSettings();}
  }
  function showUpdateSettings(check){
    showAppSettings();
    var section=el.modal.querySelector('[data-update-settings]');if(section)section.scrollIntoView({block:'start'});
    var button=section&&section.querySelector('[data-action="update-check"]');if(button&&!button.disabled)button.focus({preventScroll:true});
    var u=updateManager(),v=u&&u.state();if(check!==false&&u&&u.native&&!v.busy&&v.state!=='installing')updateAction('update-check');
  }
  function showAppSettings(){openModal(appSettingsHTML());if(updateManager()&&updateManager().native)updateAction('update-status');if(appStorageManager()&&appStorageManager().native)runStorageAction('storage-info');}
  function clearSpecificationCache(reset){return !window.SWDeviceSpecs||window.SWDeviceSpecs.manager.clear({resetPreferences:!!reset});}
  function confirmStoredDataDeletion(){openModal(modalHeader('Delete stored app data?','Reset preferences and remove cached app data')+'<div class="modal-body"><p>This resets the theme and automatic download preferences and removes downloaded specifications.'+(appStorageManager().native?' Window placement and the app browser profile are also cleared. The selected storage location is retained.':'')+'</p><p>Configuration files and exports are never deleted. Open configurations stay in the workspace.</p></div><div class="modal-foot"><button class="button" data-action="app-settings">Cancel</button><button class="button primary" data-action="storage-delete-all">Delete stored data</button></div>');}
  async function deleteStoredAppData(){
    clearSpecificationCache(true);var manager=appStorageManager(),ok=manager.clearLocal();try{if(window.indexedDB)indexedDB.deleteDatabase('config-inspector-stencils');}catch(e){}if(recentFiles){recentList=[];recentFiles.destroy().catch(function(){});}applyTheme('light',false);appSettingsState.message=ok?'Stored preferences and downloaded specifications were deleted.':'Some preferences could not be removed. Check your browser storage permissions.';appSettingsState.error=!ok;
    openModal(appSettingsHTML());if(manager.native)await runStorageAction('storage-delete-all');if(state.model)renderContent();
  }
  function showExportModal(){
    if(!state.model)return;
    openModal(modalHeader('Convert & export','Choose a file format for the current configuration.')+
      '<div class="modal-body"><div class="export-grid" style="gap:12px;margin-bottom:20px">'+exportTypes.map(function(t){return '<button class="export-card" style="display:block;text-align:left;padding:17px" data-export-format="'+t.id+'"><span class="chip purple">'+t.extension+'</span><h3 style="margin:10px 0 5px">'+h(t.title)+'</h3><p style="font-size:10px;margin:0;min-height:0">'+h(t.description)+'</p></button>';}).join('')+'</div>'+exportOptions()+'</div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button><button class="button primary" data-action="export-center">Open export workspace</button></div>');
  }
  function showImport(target){
    if(state.busy)return;
    state.importTarget=target||'primary';
    openModal(modalHeader(target==='comparison'?'Choose right comparison configuration':target==='compare-left'?'Choose left configuration':'Import device configuration','Firewall and switch configurations. Vendor and format detection are automatic.')+
      '<div class="modal-body"><button class="dropzone" data-action="choose-file">'+icon('upload')+'<strong>Drop a configuration file here</strong><p>Firewall exports, Aruba / Cisco text, Junos text / XML, Meraki JSON, or Config Studio JSON / 25 MB</p><p class="dropzone-extra">Also accepted: Auvik site and device reports (.xlsx or .csv) and show command output (routes, interfaces, LLDP / CDP, MAC and ARP tables)</p><span class="button small primary">Browse files</span></button>'+
      '<details class="advanced-import"><summary>Which file should I export?</summary>'+formatInstructions()+'</details>'+
      '<label class="paste-label" for="paste-config">Or paste configuration text</label><textarea id="paste-config" class="textarea" placeholder="Paste firewall or switch configuration text, XML or JSON, or show command output..." spellcheck="false"></textarea>'+
      '<details class="advanced-import"><summary>Advanced decoding options</summary><label class="check-row"><input type="checkbox" id="plus-as-space"><span>Treat literal + characters as spaces<small>Optional for form-encoded text. Leave off to preserve literal + values.</small></span></label></details>'+
      '<div id="import-error" class="error-box" hidden role="alert"></div><div id="import-status" class="import-status" role="status"></div>'+
      '<p class="support-note">'+icon('lock')+' The app processes file contents in browser memory. Imported files are cleared when the page closes or reloads.</p></div>'+
      '<div class="modal-foot"><button class="button" data-action="close-modal">Cancel</button><button class="button primary" id="paste-submit" data-action="import-paste">'+icon('code')+'Open pasted settings</button></div>');
  }
  function importError(message){
    var box=document.getElementById('import-error');
    if(box){box.textContent=message;box.hidden=false;}else toast(message);
  }
  function parseAsync(text,options){
    return new Promise(function(resolve,reject){
      if(typeof Worker==='undefined'||!window.SWCoreFactory){setTimeout(function(){try{resolve(C.parse(text,options));}catch(e){reject(e);}},20);return;}
      var worker,url,timer,settled=false;
      function cleanup(){clearTimeout(timer);if(worker)worker.terminate();if(url)URL.revokeObjectURL(url);}
      function fail(err){if(settled)return;settled=true;cleanup();reject(err);}
      try{
        var workerSource='var C=('+window.SWCoreFactory+')();'+(window.SWImporterFactory?'self.SWImporters=('+window.SWImporterFactory+')(C);':'')+(window.SWMikroTikFactory?'self.SWCore=C;('+window.SWMikroTikFactory+')(self);':'')+(window.SWFeatureFactory?'self.SWCore=C;('+window.SWFeatureFactory+')(self);':'')+(window.SWSecurityFactory?'self.SWCore=C;('+window.SWSecurityFactory+')(self);':'')+(window.SWFilterCategoryFactory?'self.SWCore=C;('+window.SWFilterCategoryFactory+')(self);':'')+(window.SWNetworkFactory?'self.SWCore=C;('+window.SWNetworkFactory+')(self);':'')+(window.SWHardwareFactory?'self.SWCore=C;('+window.SWHardwareFactory+')(self);':'')+'self.onmessage=function(e){try{self.postMessage({ok:true,model:C.parse(e.data.text,e.data.options)});}catch(err){self.postMessage({ok:false,error:err.message});}};';
        url=URL.createObjectURL(new Blob([workerSource],{type:'application/javascript'}));worker=new Worker(url);
        timer=setTimeout(function(){fail(new Error('Parsing took too long. Try a smaller decoded file.'));},45000);
        worker.onmessage=function(event){if(settled)return;settled=true;cleanup();if(event.data.ok)resolve(event.data.model);else reject(new Error(event.data.error||'Unable to parse this file.'));};
        worker.onerror=function(){fail(new Error('The browser could not start the file decoder. Try the offline HTML app or another browser.'));};
        worker.postMessage({text:text,options:options});
      }catch(e){
        cleanup();setTimeout(function(){try{resolve(C.parse(text,options));}catch(err){reject(err);}},20);
      }
    });
  }
  async function importText(text,filename){
    if(state.busy)return;
    if(!el.modal.open||!document.getElementById('paste-config'))showImport(state.importTarget);
    var target=state.importTarget,plus=!!document.getElementById('plus-as-space')?.checked;
    state.busy=true;var error=document.getElementById('import-error');if(error)error.hidden=true;
    var status=document.getElementById('import-status');if(status)status.innerHTML='<span class="spinner"></span>Decoding and grouping configuration...';
    el.modal.querySelectorAll('button').forEach(function(b){b.disabled=true;});
    try{
      if(target==='primary'&&window.SWEvidence){var supplementary=window.SWEvidence.fromText(text,filename||'Pasted output');if(supplementary){state.busy=false;addEvidence(supplementary,{name:(filename||'Pasted output')+(/\.[a-z]{2,6}$/i.test(filename||'')?'':'.txt'),bytes:text});return;}}
      var model=await parseAsync(text,{filename:filename,plusAsSpace:plus});
      if(target==='comparison'){
        var left=comparisonLeftModel();
        state.comparison=model;state.page=1;state.view='compare';render();
      }else if(target==='compare-left'){
        
        activateComparisonLeft(model);state.page=1;render();
      }else {state.compareLeftCleared=false;setModel(model);}
      el.modal.close();toast('Opened '+model.entries.length.toLocaleString()+' configuration fields.');
    }catch(err){importError(err.message||'The configuration could not be opened.');}
    finally{state.busy=false;if(status)status.innerHTML='';el.modal.querySelectorAll('button').forEach(function(b){b.disabled=false;});}
  }
  async function importFile(file,target){
    if(!file||state.busy)return;
    if(target)state.importTarget=target;
    if(!el.modal.open||!document.getElementById('paste-config'))showImport(state.importTarget);
    if(file.size>25*1024*1024&&!(window.SWWorkspaceFile&&window.SWWorkspaceFile.isWorkspaceFile(file.name)&&file.size<=160*1024*1024)){importError('This file exceeds the 25 MB limit. Choose a smaller EXP or decoded text file.');return;}
    try{if(window.SWImporters&&file.arrayBuffer){var bytes=new Uint8Array(await file.arrayBuffer());
      if(window.SWWorkspaceFile&&window.SWWorkspaceFile.isWorkspaceFile(file.name)){if(state.importTarget&&state.importTarget!=='primary'){importError('A workspace file opens in the main workspace, not in Compare configs.');return;}await openWorkspaceFile(new TextDecoder().decode(bytes));return;}
      if(state.importTarget==='primary'||!state.importTarget){state.busy=true;var handled=false;try{handled=await importEvidenceBytes(bytes,file.name);}finally{state.busy=false;}if(handled)return;}
      else if(/\.(?:xlsx|csv)$/i.test(file.name)){importError('Supplementary data such as monitoring exports opens in the main workspace, not in Compare configs.');return;}
      var unpacked=window.SWImporters.unpack(bytes,file.name);await importText(unpacked.text,unpacked.filename);}else await importText(await file.text(),file.name);}catch(err){importError(err.message||'The file could not be read. Try selecting it again.');}
  }
  function formatInstructions(){return '<div class="format-guide"><p><strong>Aruba / HPE AOS-Switch:</strong> Open a saved running or startup configuration in text format, including VLAN and port sections.</p><p><strong>Aruba Instant On 1960:</strong> Open the exported text configuration, including VLAN membership and TRK aggregation settings.</p><p><strong>Aruba AOS-CX:</strong> Open running or startup configuration text. Include interface, VLAN, routing and switching sections.</p><p><strong>Cisco IOS / IOS-XE / NX-OS:</strong> Open running or startup configuration text. Include interface and VLAN sections. IOS and NX-OS use platform-specific switching commands.</p><p><strong>Arista EOS:</strong> Open show running-config text, including the "! device:" header when available. Interface, VLAN, routing and management sections are interpreted.</p><p><strong>Huawei VRP:</strong> Open display current-configuration output or a saved .cfg file. Interface, VLAN, Eth-Trunk, route-static and system views are interpreted; other commands stay in original source.</p><p><strong>Juniper Junos:</strong> Open hierarchical configuration text, display set output, or configuration XML. Inheritance groups and apply-groups are preserved; inherited effective settings require an expanded export.</p><p><strong>Meraki:</strong> Import a structured Dashboard API JSON export containing device and switch configuration, such as ports, VLANs, routing, link aggregations and switching settings. Meraki does not use an IOS running configuration file. Partial exports show only the included endpoints.</p><p><strong>MikroTik RouterOS:</strong> Open an unencrypted binary .backup or a .rsc text export. Recognized networking settings are grouped and linked. Unknown binary fields remain in original fields. Encrypted backups require an unencrypted backup or text export.</p><p><strong>SonicWall:</strong> Export settings as EXP, or open decoded key=value text.</p><p><strong>FortiGate:</strong> Use Backup configuration, FortiOS format, without whole-file encryption. Embedded ENC secret values are supported and stay masked. YAML is not supported.</p><p><strong>Palo Alto:</strong> Device, Setup, Operations, Export named configuration snapshot. Open the XML file. Panorama-pushed settings may require a separate export.</p><p><strong>Supplementary data:</strong> Auvik site and device reports (.xlsx, or single tables as .csv), CSV neighbor tables, and show command output such as show ip route, show interfaces status, show lldp / cdp neighbors, show mac address-table and show ip arp. These add a site map and live link, neighbor and port data to matching configurations; they are not configurations themselves.</p><p><strong>Sophos Firewall XG/XGS:</strong> Backup &amp; firmware, Import export, Export full configuration. Open the TAR or its Entities.xml. Include dependent entities for selective exports. Regular encrypted backups and legacy UTM backups use different formats.</p></div>';}
  function showCoverage(){
    var m=state.model;if(!m)return;var coverage=m.coverage,notes=m.meta.importNotes||['SonicWall field families are mapped by known aliases. Firmware layouts can vary. Original fields remain available.'];
    openModal(modalHeader('Import coverage',m.meta.vendor+' / '+m.meta.format)+'<div class="modal-body"><div class="detail-summary"><div class="detail-cell"><span>Original fields</span>'+m.entries.length+'</div><div class="detail-cell"><span>Interpreted records</span>'+(coverage?coverage.mappedRecords:m.records.length-m.categories.other.length)+'</div><div class="detail-cell"><span>Records with original fields only</span>'+m.categories.other.length+'</div></div><div class="record-notes">'+notes.map(function(n){return '<p>'+icon('info')+h(n)+'</p>';}).join('')+'</div><p class="support-note">Sections and tabs follow recognized records in the selected context. Hidden or empty sections do not establish whether a feature is disabled or unsupported. Unfamiliar settings remain available in original fields. </p></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button><button class="button primary" data-action="coverage-originals">View original fields</button></div>');
  }
  function recordFields(r){
    return r.fields.filter(function(e){if(!state.drawerQuery)return true;return (e.key+' '+C.redactValue(e.key,e.value,state.hideSensitive)).toLowerCase().includes(state.drawerQuery.toLowerCase());});
  }
  function showRecord(id,back){
    var rec=recordById(id);if(!rec)return;
    if(!el.drawer.open)state.drawerHistory=[];
    else if(!back&&state.activeRecord&&state.activeRecord.id!==id)state.drawerHistory.push(state.activeRecord.id);
    state.activeRecord=rec;state.drawerQuery='';state.drawerLimit=200;state.technicalOpen=false;state.sourceOpen=false;renderDrawer();
    if(!el.drawer.open)el.drawer.showModal();
  }
  function groupMembers(r){
    if(Array.isArray(r.members))return r.members;
    return r.fields.filter(function(e){return r.category==='addresses'?(e.base==='addro_atomToGrp'||(/member|addrObjGroup|addrGrp|addrObjGrp/i.test(e.base)&&!/id|name|type|zone|comment/i.test(e.base))):(e.base==='so_atomToGrp'||(/member|svcObjGroup|svcGrp|svcObjGrp/i.test(e.base)&&!/id|name|type|comment/i.test(e.base)));}).map(function(e){return e.value;}).filter(Boolean);
  }
  function recordPreview(r){
    var s=displaySummary(r);
    if(s.featureRoot)return window.SWFeatures.facts(r).filter(function(f){return f.critical;}).slice(0,3).map(function(f){return f.label+': '+featureValue(r,f);}).join(' / ')||s.securityKind||s.featureLabel;
    if(r.category==='other')return r.fields.slice(0,3).map(function(e){return readableKey(e.base)+': '+short(C.redactValue(e.key,e.value,state.hideSensitive),100);}).join(' / ')+(r.fields.length>3?' / '+(r.fields.length-3)+' more fields':'');
    if(r.category==='interfaces')return [s.ip,s.network,s.portMode,s.nativeVLAN?'Native / PVID '+s.nativeVLAN:'',s.untaggedVLANs?'Untagged VLAN '+s.untaggedVLANs:'',s.taggedVLANs?'Tagged VLANs '+s.taggedVLANs:'',s.aggregate?'Group '+s.aggregate:''].filter(Boolean).join(' / ')||(switchMode()?'Layer 2 interface':s.mode==='Unassigned'?'No IP assigned':'IP not specified');
    if(r.category==='vlans')return [s.vlanName||s.label||s.name,s.network,s.untaggedPorts?'Untagged '+s.untaggedPorts:'',s.taggedPorts?'Tagged '+s.taggedPorts:''].filter(Boolean).join(' / ');
    if(r.category==='switching')return keySettings(r).slice(0,3).map(function(f){return f.label+': '+f.value;}).join(' / ');
    if(r.category==='addresses'){
      if(s.kind==='Group')return s.dynamicFilter?'Dynamic membership':groupMembers(r).length+' members';
      if(s.kind==='Range')return s.value+' to '+s.secondary;
      return s.network||s.value||'Address not specified';
    }
    if(r.category==='services')return s.kind==='Group'?groupMembers(r).length+' members':[s.protocol,s.ports].filter(Boolean).join(' / ');
    if(r.category==='sdwan')return r.family==='sdwan-member'?[s.gateway,s.interfaceAddresses].filter(Boolean).join(' / '):r.family==='sdwan-health-check'?[s.targets,s.protocol].filter(Boolean).join(' / '):r.family==='sdwan-sla'?[s.latency?'Latency '+s.latency+' ms':'',s.jitter?'Jitter '+s.jitter+' ms':'',s.packetLoss?'Loss '+s.packetLoss+'%':''].filter(Boolean).join(' / '):s.selectionMode||s.status||'';
    if(r.category==='links')return [s.interfaces,s.allowedVLANs?'VLANs '+s.allowedVLANs:'',s.networks].filter(Boolean).join(' / ');
    if(r.category==='identities')return s.kind==='Group'?groupMembers(r).length+' members':[s.groups,s.server,s.role].filter(Boolean).join(' / ');
    if(r.category==='policies')return policyZone(r,'from')+' to '+policyZone(r,'to')+' / '+s.action+' / '+s.status;
    if(r.category==='network'&&networkSection(r)==='dns')return [s.dns||[s.primary,s.secondary,s.tertiary].filter(Boolean).join(', ')||(s.dnsMode?'Servers supplied by '+s.dnsMode:''),s.dns6,s.dnsHostname].filter(Boolean).join(' / ')||'DNS settings available';
    if(r.category==='routes')return s.routingSetting==='Yes'?s.explanation||s.topic:[s.destination,s.gatewayAddress||s.gateway,s.interface&&s.interface!=='Not specified'?s.interface:'',s.configuredGateways].filter(Boolean).join(' / ');
    if(r.category==='vpn')return [s.vpnType,s.remoteGateway||s.peer,s.local,s.remote].filter(Boolean).join(' / ');
    return s.model?[s.model,s.firmware,s.serial].filter(Boolean).join(' / '):s.explanation||s.comment||'';
  }
  // Keep export bookkeeping and unset relationship sentinels out of readable facts.
  // Do not globally discard zero: route metrics, priorities and /0 are meaningful.
  function usefulDetailFact(r,label,value){
    if(!hasDetailValue(value))return false;
    var text=String(value).trim(),key=String(label).replace(/[^a-z0-9]/gi,'').toLowerCase();
    if(r.category==='interfaces'&&/^(?:allowedvlans|nativetagged)$/.test(key))return false;
    if(/^(?:ifnum|interfaceindex|recordindex|internalid|uuid|guid|checksum|fieldcount|fields|recognized|settingnames|parentid|relatedrecordid|ipsource|masksource)$/.test(key))return false;
    if(/(?:methodcode|typecode|modecode|bitmask|portmask)$/.test(key))return false;
    if(/^(?:Value|Type|Mode|Profile) [-+]?\d+$/i.test(text))return false;
    if(/^(?:parent|parentinterface|aggregate|hardwareSwitch|interface|interfacereference|memberinterfaces|memberports|zone|vlan|vlanid)$/i.test(key)&&/^(?:-1|4294967295|65535|null|none|unset)$/i.test(text))return false;
    if(/^(?:parent|parentinterface|vlan|vlanid)$/.test(key)&&text==='0'&&state.model.meta.vendorId==='sonicwall')return false;
    return true;
  }
  function keySettings(r){
    var s=displaySummary(r),facts=[];
    function put(label,value){if(usefulDetailFact(r,label,value))facts.push({label:label,value:C.redactValue(label,summaryValue(value),state.hideSensitive)});}
    function summary(label,key){put(label,s[key]);}
    function raw(label,names,asBoolean){
      var keys=names.map(function(v){return v.toLowerCase().replace(/[^a-z0-9]/g,'');}),values=[];
      (r.fields||[]).forEach(function(e){if(!keys.includes(e.base.toLowerCase().replace(/[^a-z0-9]/g,''))||C.secretKey(e.key)||!e.value.trim())return;var value=asBoolean?C.bool(e.value):e.value;if(!values.includes(value))values.push(value);});
      if(values.length)put(label,values.join(', '));
    }
    [['Server','server'],['Secondary server','secondaryServer'],['Port','port'],['Domain','domain'],['Directory search base','directory'],['Transport security','security'],['Display name','displayName'],['Account type','role'],['Administrator profile','profile'],['Email','email'],['Authentication method','authMethod'],['Multi-factor setting','mfa'],['VPN access','vpnAccess'],['Group type','groupType'],['Schedule','schedule'],['Time zone','timezone'],['Time servers','ntpServers'],['Certificate subject','subject'],['Certificate issuer','issuer'],['Certificate expiry','expiry'],['Selected certificate','certificate'],['Minimum TLS version','minimumTLS'],['Maximum TLS version','maximumTLS'],['Member interfaces','memberInterfaces'],['URL categories','urlCategories'],['Rule type','ruleType'],['Source translation method','sourceTranslationMethod'],['Linked access rule','linkedRule']].forEach(function(f){summary(f[0],f[1]);});
    if(r.category==='interfaces'){
      if(!s.mtu)raw('MTU',['mtu','iface_mtu','ifaceMtu']);if(!s.speed)raw('Configured speed',['speed','iface_speed','ifaceSpeed']);if(!s.duplex)raw('Duplex',['duplex','iface_duplex','ifaceDuplex']);raw('MTU override',['mtu-override'],true);raw('Management services',['allowaccess','managementAccess']);
    }
    if(r.category==='identities'){
      raw('Server',['ldapSrvrHostName','ldapServer','radiusServer','radiusServerAddress','ssoTsaHost','ServerAddress','ServerIP','ServerName']);raw('Port',['ldapSrvrPort','ldapPort','radiusPort','ssoTsaPort','Port']);
      raw('Directory search base',['ldapSrvrBindTree','ldapBaseDn','BaseDN']);raw('Domain',['ldapSrvrUsrDomain','ldapDomain','DomainName']);raw('LDAP TLS',['ldapSrvrUseTls'],true);raw('LDAP StartTLS',['ldapSrvrNegTls'],true);
      raw('One-time password required',['userObjOtpReq','userGroupOtpReq'],true);raw('VPN access',['userObjVpnDestNet','userGroupObjVpnDestNet','SSLVPNPolicy']);raw('Email',['userObjOtpEmail','userEmail','usrEmail','EmailID']);
      raw('Idle timeout',['userInactivity']);raw('Maximum session time',['userMaxTime']);raw('Default user group',['radiusDfltUserGroup']);
    }
    if(r.category==='network'){
      if(networkSection(r)==='dns'){put('DNS servers',s.dns||[s.primary,s.secondary,s.tertiary].filter(Boolean).join(', '));summary('DNS server source','dnsMode');summary('IPv6 DNS servers','dns6');summary('IPv6 DNS server source','dns6Mode');summary('Static DNS override','useStatic');}
      summary('Address ranges','ranges');summary('Pool start','start');summary('Pool end','end');summary('Router / gateway','gateway');summary('Subnet mask','mask');summary('DNS servers','dns');summary('Lease in minutes','leaseMinutes');if(/relay|helper|bootp/i.test(r.family))put('Relay destinations',s.servers||s.relayTargets||s.relayServers||s.server);summary('Saved relay destinations','savedServers');summary(networkSection(r)==='dns'?'IP address':'Reserved IP address','ip');summary('MAC address','mac');summary('Domain / search suffix','domain');summary('Saved DNS server addresses','savedDNSServers');
      raw('Interface',['dhcpInterface','dhcpIface','Interface']);raw('Domain',['dhcpDomain','DomainName']);raw('DNS proxy',['dnsProxy_enable'],true);raw('DNS cache',['dnsCache_enable'],true);
      if(/reservation|static|lease/i.test(r.family)){raw('IP address',['dhcpStaticIp','dhcpStaticIPAddr','dhcpLeaseIp','prefs_dhstatip','prefs_dhfixip','IPAddress']);raw('MAC address',['dhcpStaticMac','dhcpLeaseMac','prefs_dhstatmac','prefs_dhfixmac','MACAddress']);raw('Host name',['dhcpStaticName','dhcpLeaseName','HostName']);}
      if(/relay|helper/i.test(r.family))raw('Relay destination',['ipHelperAddress','ipHelperServer','relayServer','DHCPServerIP','ServerIP']);
    }
    if(r.category==='system'){
      raw('Time servers',['ntpServer','ntpServerAddress','ntpSrvAddr','ntp_server','ntp-server-address']);raw('Network time synchronization',['ntp_useNtp','ntpEnabled'],true);raw('Time zone',['timezone','timeZoneName']);
      raw('Syslog servers',['syslogServer','syslogServerName','logPrefs_syslogAddress','syslogStandbyServerName']);raw('Syslog port',['syslogServerPort']);raw('Management HTTPS port',['httpsPort','httpsMgmtPort','webui-port']);raw('Management SSH port',['sshPort']);raw('Administrator idle timeout',['adminLoginTimeout']);
      raw('Mail server',['smtpSrvAddr','smtpServerName']);raw('Mail server port',['logSmtpPort','smtpPort']);raw('SNMP',['snmpEnabled','snmpEnable'],true);
    }
    if(r.category==='certificates'){
      raw('Certificate subject',['certSubject','certificateSubject','Subject','SubjectName']);raw('Certificate issuer',['certIssuer','certificateIssuer','Issuer']);raw('Certificate expiry',['certExpiry','certificateExpiry','ExpiryDate','ValidTo','not-valid-after']);raw('Valid from',['ValidFrom','not-valid-before']);raw('Certificate serial',['certSerial','SerialNumber']);
    }
    if(r.category==='security'){
      [['Antivirus scanning',['gavEnableScanning']],['Content filtering',['cfsEnabled']],['Client TLS inspection',['sslSpyEnabled']],['Server TLS inspection',['sslSpyServerEnabled']],['Botnet blocking',['botnetBlock']],['High priority intrusion prevention',['idpPreventHighPriority']],['Medium priority intrusion prevention',['idpPreventMediumPriority']],['Low priority intrusion prevention',['idpPreventLowPriority']]].forEach(function(f){raw(f[0],f[1],true);});
      raw('Profile',['cfsPolicyProfileObj','cfsProfileObjId']);raw('Action profile',['cfsPolicyActionObj','cfsActionObjId']);raw('Policy',['cfsPolicyName']);raw('From zone',['cfsPolicySrcZone']);raw('To zone',['cfsPolicyDstZone']);raw('Source addresses',['cfsPolicyInclusionAO']);raw('Excluded addresses',['cfsPolicyExclusionAO']);raw('Schedule',['cfsPolicySchedObj']);
    }
    Object.keys(s).forEach(function(key){if(r.family==='access-list'&&['rules','interfaces','entries','aclType','kind'].includes(key))return;if(['name','comment','section','ipSource','maskSource','fields','family','topic','explanation','recognized','settingNames','routingSetting','hardwareOnly','hardwareMember','portCapacity','portIdentification','breakoutGroup'].includes(key))return;var value=s[key];if(value===undefined||value===null||value===''||value==='Not specified')return;var text=C.redactValue(key,summaryValue(value),state.hideSensitive);if(!facts.some(function(f){return f.value===text;})){var before=facts.length;put(readableKey(key),text);if(facts.length>before)facts[facts.length-1].fallback=true;}});
    return facts;
  }
  function networkRelations(r,facts){
    var sections=[['nat','nat','Virtual IPs and NAT'],['services','services','Associated services'],['schedules','schedules','Schedules'],['backendServers','nat','Backend servers'],['healthMonitors','healthMonitors','Health monitors'],['policyRoutes','policyRoutes','Policy routes'],['security','security','Security profiles'],['certificates','certificates','Certificates'],['dhcpPools','network','DHCP pools and provisioning'],['policies','policies','Related access rules'],['sdwanMembers','sdwan','SD-WAN members and gateways'],['healthChecks','sdwan','Health checks'],['slaThresholds','sdwan','SLA thresholds'],['trafficRules','sdwan','Traffic selection rules'],['zones','zones','Related zones'],['linkInterface','interfaces','Logical interface'],['ikeGateways','vpn','IKE gateway definitions'],['vlans','vlans','Related VLANs']];
    if(r.summary.featureRoot||['sdwan','links','vpn','vlans','switching','network','nat'].includes(r.category))sections.push(['interfaces','interfaces','Interfaces and networks']);
    var displayed=new Set((facts||[]).filter(function(f){return f.ref;}).map(function(f){return f.ref.id;}));
    return sections.map(function(section){var refs=(r.references&&r.references[section[0]]||[]).filter(function(value){return usefulDetailFact(r,section[1]==='interfaces'?'Interface':'Reference',value);});if(!refs.length)return '';var seen=new Set(),items=refs.map(function(value){var ref=C.resolve(state.model,section[1],value,'',r.scope),key=ref?ref.id:value;if(key===r.id||seen.has(key)||displayed.has(key))return '';seen.add(key);return ref?recordListButton(ref):'<div class="unresolved-member"><strong>'+copyValue(value,'referenced value')+'</strong><small>Referenced record is absent or ambiguous in this export</small></div>';}).filter(Boolean);return items.length?'<h3 class="detail-label">'+h(section[2])+'</h3><div class="record-list">'+items.join('')+'</div>':'';}).join('');
  }
  function storedInterfaceAddresses(r){
    function value(names){return C.field(r,names,'');}
    var groups=[['Static IPv4',['iface_static_ip'],['iface_static_mask'],['iface_static_gateway']],['LAN IPv4',['iface_lan_ip'],['iface_lan_mask'],['iface_lan_default_gw']],['Management IPv4',['iface_mgmt_ip'],['iface_mgmt_netmask'],['iface_mgmt_default_gw']],['DHCP IPv4 snapshot',['iface_dhcp_ip'],['iface_dhcp_mask'],['iface_dhcp_gateway']],['PPPoE IPv4',['iface_pppoe_loc_ip'],[],[]],['L2TP IPv4',['iface_l2tp_ip'],['iface_l2tp_mask'],['iface_l2tp_gateway']],['PPTP IPv4',['iface_pptpc_ip'],['iface_pptpc_mask'],['iface_pptpc_gateway']],['Static IPv6',['iface_static6_ip'],['iface_static6_prefix','iface_static6_prefix_len'],['iface_static6_gateway']],['Management IPv6',['iface_mgmt6_ip'],['iface_mgmt6_prefix'],['iface_mgmt6_gateway']],['Exported address',['ifaceIp','interfaceIp','iface_ipv4_address','ip','IPAddress'],['ifaceMask','interfaceMask','subnetMask','netmask'],['ifaceGateway','interfaceGateway','gateway']]];
    return groups.map(function(g){var parts=value(g[1]).trim().split(/\s+/),ip=parts[0],mask=value(g[2])||parts[1]||'',gateway=value(g[3]);return {label:g[0],ip:ip,mask:mask,gateway:gateway,network:C.subnet(ip,mask)};}).filter(function(a){var ip=a.ip.split('/')[0];return ip&&ip!=='0.0.0.0'&&!/^0*(?::0*)+$/.test(ip)&&(C.ipv4(ip)!==null||C.ipv6(ip));});
  }
  function savedInterfaceSettings(r,facts){
    if(r.category!=='interfaces')return '';
    function kind(label){return /gateway|default.?gw/i.test(label)?'gateway':/mask|prefix/i.test(label)?'mask':/network|subnet$/i.test(label)?'network':'ip';}
    function key(label,value){return kind(label)+'|'+String(value).trim();}
    var shown=new Set();(facts||[]).forEach(function(f){if(!/ip|address|mask|prefix|network|gateway/i.test(f.label))return;shown.add(key(f.label,f.value));var parts=String(f.value).split(/\s+\/\s+/);if(parts.length>1){shown.add(key('IP address',parts[0]));if(parts[1])shown.add(key('mask',parts[1]));if(parts[2])shown.add(key('network',parts[2]));}});
    var groups=storedInterfaceAddresses(r),rows=[];
    groups.forEach(function(g){var values=[['IP address',g.ip],['Subnet mask / prefix',g.mask],['Gateway',g.gateway],['Network',g.network]].filter(function(v){return v[1]&&!shown.has(key(v[0],v[1]));});if(!values.length)return;values.forEach(function(v){shown.add(key(v[0],v[1]));});rows.push('<div class="additional-settings-group"><h4>'+h(g.label)+'</h4><div class="detail-summary">'+values.map(function(v){return '<div class="detail-cell"><span>'+h(v[0])+'</span>'+copyValue(v[1],v[0])+'</div>';}).join('')+'</div></div>');});
    var additional=r.fields.filter(function(e){if(C.secretKey(e.key)||!e.value||shown.has(key(e.base||e.key,e.value)))return false;var tokens=String(e.value).trim().split(/\s+/);if(tokens.every(function(v,index){return shown.has(key(index?'mask':e.base||e.key,v));}))return false;return /ip|address|gateway|mask|prefix|dns/i.test(e.base||e.key)&&tokens.some(function(v){var ip=v.split('/')[0];return ip!=='0.0.0.0'&&!/^0*(?::0*)+$/.test(ip)&&(C.ipv4(ip)!==null||C.ipv6(ip));});});
    var extra=[];additional.forEach(function(e){if(shown.has(key(e.base||e.key,e.value)))return;shown.add(key(e.base||e.key,e.value));extra.push('<div class="detail-cell"><span>'+h(readableKey(e.base||e.key))+'</span>'+copyValue(C.redactValue(e.key,e.value,state.hideSensitive),e.key)+'</div>');});if(extra.length)rows.push('<div class="detail-summary">'+extra.join('')+'</div>');
    return rows.length?'<section class="additional-settings"><h3 class="detail-label">Additional configured values</h3>'+rows.join('')+'</section>':'';
  }
  function hasDetailValue(value){
    if(value===undefined||value===null)return false;
    if(Array.isArray(value))return value.some(hasDetailValue);
    if(typeof value==='object')return Object.values(value).some(hasDetailValue);
    return String(value).trim()!==''&&!/^(?:not specified|not available|unavailable|unknown|n\/a|not applicable|unassigned|not assigned|not configured|not set|not provided(?: in export)?|no (?:IP|IPv4|IPv6|address|IP address|gateway|DNS servers?|interface|zone|network|members?)(?: (?:assigned|configured|specified|selected))?|parent unavailable|not selected \(unassigned mode\))$/i.test(String(value).trim());
  }
  function filterCategoryPanel(r){
    var api=window.SWFilterCategories,items=api&&api.rules(r);if(!items||!items.length)return '';
    var ordered=r.summary.filterCategoryOrder==='ordered',main=ordered?items:items.filter(function(v){return v.action!=='Allow'||v.state==='Disabled';}),allowed=ordered?[]:items.filter(function(v){return v.action==='Allow'&&v.state!=='Disabled';});
    function group(rows,collapsed){if(!rows.length)return '';var conditions=rows.some(function(v){return v.protocol||v.schedule||v.conditions||v.users||ordered&&v.rule;}),table='<table class="filter-category-table"><thead><tr><th scope="col">Category</th><th scope="col">Action</th>'+(conditions?'<th scope="col">Applies to</th>':'')+'</tr></thead><tbody>'+rows.map(function(v){var search=[v.name,v.id,v.action,v.rule,v.protocol,v.schedule,v.conditions,v.users,v.state].filter(Boolean).join(' ').toLowerCase(),details=[ordered&&v.rule?'Rule '+v.rule:'',v.protocol,v.schedule?'Schedule: '+v.schedule:'',v.conditions,v.users?'Users: '+v.users:''].filter(Boolean);return '<tr data-filter-category-row="'+h(search)+'"><td>'+(v.ref?'<button class="table-link" data-record="'+h(v.ref)+'">'+h(v.name)+'</button>':h(v.name))+(v.id?'<small class="filter-category-id">ID '+h(v.id)+'</small>':'')+'</td><td><span class="filter-category-action '+(/^(?:Block|Warn|Confirm|Passphrase)$/.test(v.action)?'restricted':v.action==='Allow'?'permitted':'')+'">'+h(v.action)+'</span>'+(v.state?'<small class="filter-category-id">'+h(v.state)+'</small>':'')+'</td>'+(conditions?'<td>'+details.map(function(v){return '<div>'+h(v)+'</div>';}).join('')+'</td>':'')+'</tr>';}).join('')+'</tbody></table>';return collapsed?'<details class="technical-details filter-category-allowed" data-filter-category-group><summary>Allowed categories ('+rows.length+')</summary><div class="technical-body">'+table+'</div></details>':'<div data-filter-category-group>'+table+'</div>';}
    return '<section class="filter-category-panel"><h3 class="detail-label">Category actions</h3><div class="filter-category-counts">'+api.counts(r).map(function(c){return '<span>'+h(c.action)+' <strong>'+c.count+'</strong></span>';}).join('')+'</div><label class="filter-category-search"><span>Find a category or action</span><input type="search" data-filter-category-query autocomplete="off" placeholder="Search categories, actions or rules"></label>'+group(main,false)+group(allowed,true)+'<p class="support-note" data-filter-category-empty hidden>No matching categories.</p></section>';
  }
  function filterCategoryRows(input){var panel=input.closest('.filter-category-panel'),query=input.value.trim().toLowerCase(),visible=0;panel.querySelectorAll('[data-filter-category-group]').forEach(function(group){var count=0;group.querySelectorAll('[data-filter-category-row]').forEach(function(row){row.hidden=!!query&&!row.dataset.filterCategoryRow.includes(query);if(!row.hidden)count++;});group.hidden=count===0;if(group.tagName==='DETAILS')group.open=!!query&&count>0;visible+=count;});panel.querySelector('[data-filter-category-empty]').hidden=visible>0;}
  function filterCategoryText(r){return window.SWFilterCategories?window.SWFilterCategories.rules(r).map(function(v){return 'Category: '+v.name+(v.id?' (ID '+v.id+')':'')+' / Action: '+v.action+([v.rule?'Rule '+v.rule:'',v.protocol,v.schedule?'Schedule: '+v.schedule:'',v.state,v.conditions,v.users?'Users: '+v.users:''].filter(Boolean).length?' / '+[v.rule?'Rule '+v.rule:'',v.protocol,v.schedule?'Schedule: '+v.schedule:'',v.state,v.conditions,v.users?'Users: '+v.users:''].filter(Boolean).join(' / '):'');}):[];}
  function friendlyDetails(r){
    var s=displaySummary(r),facts=[],lead='',extra='',node=state.interfaceNodes.get(r.id);
    if(s.featureRoot){var features=window.SWFeatures.facts(r).filter(function(f){return f.label!=='Category actions'||!window.SWFilterCategories||!window.SWFilterCategories.rules(r).length;}).map(function(f){var ref=f.ref?C.resolve(state.model,f.ref,f.value,'',r.scope):null;return {label:f.label,value:C.redactValue(f.label,featureValue(r,f),state.hideSensitive),ref:ref,origin:f.via?recordById(f.via):null,featureCritical:f.critical};});return {lead:s.featureLabel+' configuration.',comment:'',facts:features,extra:filterCategoryPanel(r)+networkRelations(r,features),notes:r.notes||[]};}
    function add(label,value,type){
      if(!usefulDetailFact(r,label,value))return;
      if(facts.some(function(f){return f.label===label;}))return;
      if(type&&r.references){var key={ 'From zone':'sourceZone','To zone':'destinationZone','Source addresses':'source','Destination addresses':'destination','Service':'service','Original source':'source','Source becomes':'translatedSource','Original destination':'destination','Destination becomes':'translatedDestination','Original service':'service','Service becomes':'translatedService','IKE gateways':'ikeGateways'}[label],items=key&&r.references[key];if(items&&(items.length>1||label==='IKE gateways'&&items.length)){items.forEach(function(item,index){var ref=C.resolve(state.model,type,item,s.ipVersion,r.scope);facts.push({label:label+(items.length>1?' '+(index+1):''),value:ref?recName(ref):item,ref:ref,preview:ref?recordPreview(ref):''});});return;}}
      var ref=type?C.resolve(state.model,type,value,s.ipVersion,r.scope):null;
      if(!ref&&label==='IKE gateways')ref=resolveIKE(value,r.scope);
      if(!ref&&r.category==='routes'&&type==='interfaces')ref=C.resolve(state.model,'zones',value,'',r.scope);
      facts.push({label:label,value:ref?recName(ref):C.redactValue(label,value===undefined||value===null||value===''?'Not specified':summaryValue(value),state.hideSensitive),ref:ref,preview:ref?recordPreview(ref):''});
    }
    function optional(label,value,type){if(value!==''&&value!==undefined&&value!==null)add(label,value,type);}
    function memberList(){
      var members=groupMembers(r).filter(hasDetailValue),type=r.category;if(!members.length)return '';
      return '<h3 class="detail-label">Group members</h3>'+(members.length?'<div class="record-list">'+members.map(function(value){var ref=C.resolve(state.model,type,value,s.ipVersion,r.scope);return ref?recordListButton(ref):'<div class="unresolved-member"><strong>'+copyValue(value,'referenced value')+'</strong><small>Referenced item is absent, dynamic, built-in, or ambiguous in this export</small></div>';}).join('')+'</div>':'<p class="support-note">No static members were recognized. Inspect the dynamic filter or original settings in Advanced details.</p>');
    }
    if(r.family==='wan-failover'){
      lead='Configured WAN failover and load balancing.';
      optional('Primary WAN interface',s.primaryWAN,'interfaces');optional('Secondary WAN interface',s.secondaryWAN,'interfaces');optional('Load balancing method code',s.balanceMethod);optional('Preempt / return to primary',s.preempt);optional('Probe interval (seconds)',s.probeInterval);optional('Missed probes before failover',s.failureThreshold);optional('Successful probes before recovery',s.recoveryThreshold);optional('Primary probe target',s.primaryProbe);optional('Secondary probe target',s.secondaryProbe);
    }else if(r.category==='vlans'){
      lead='A VLAN separates a Layer 2 network. Its member ports and any configured routed address are shown below.';
      add('VLAN ID',s.vlan||r.name);optional('VLAN name',s.vlanName||s.label||s.name);optional('IP address',s.ip);optional('Subnet mask',s.mask);optional('Network',s.network);optional('Untagged ports',s.untaggedPorts);optional('Tagged ports',s.taggedPorts);optional('Member ports',s.ports);optional('Voice VLAN',s.voice);optional('Configured state',s.status);
    }else if(r.category==='switching'){
      var purposes={aggregation:'This group combines physical links. Its configured membership, mode and VLAN settings determine how the links are used.','spanning-tree':'Spanning tree settings help prevent Layer 2 loops. ',stack:'These settings describe switch stacking or a shared switching control plane.',poe:'These settings control power supplied to connected devices. ',lldp:'Discovery settings control how devices advertise or learn neighboring device information.',mirroring:'Port mirroring copies selected traffic to a monitoring destination.',settings:'Additional switching behavior saved in this configuration.'};
      lead=purposes[recordTab(r)];add('Setting / group',recName(r));optional('Member interfaces',s.interfaces);optional('Mode',s.mode);optional('Priority',s.priority);optional('Configured state',s.status);
    }else if(r.category==='sdwan'){
      if(r.family==='sdwan-member'){
        lead='This member connects an interface to SD-WAN. Its configured gateway is shown below.';
        add('Configured gateway',s.gateway);optional('Configured IPv6 gateway',s.ipv6Gateway);add('Member interface',s.interface,'interfaces');add('SD-WAN zone',s.zone,'zones');optional('Interface addresses and networks',s.interfaceAddresses);add('Member ID',s.memberId);add('Member configured state',s.status);optional('SD-WAN configured state',s.sdwanState);optional('Priority',s.priority);optional('Cost',s.cost);optional('Weight',s.weight);
      }else if(r.family==='sdwan-health-check'){
        lead='This check defines how link quality is measured.';
        add('Probe targets',s.targets);add('Probe protocol',s.protocol);add('Member selection',s.memberSelection);optional('Measurement mode',s.detectMode);optional('Interval in milliseconds',s.interval);optional('Timeout in milliseconds',s.timeout);optional('Failures before down',s.failures);optional('Successful checks before recovery',s.recovery);
      }else if(r.family==='sdwan-sla'){
        lead='Link quality thresholds.';
        add('Health check',s.healthCheck);add('SLA ID',s.slaId);optional('Latency limit in milliseconds',s.latency);optional('Jitter limit in milliseconds',s.jitter);optional('Packet loss limit in percent',s.packetLoss);optional('MOS threshold',s.mos);optional('Selected metrics',s.metrics);
      }else if(r.family==='sdwan-rule'){
        lead='This traffic rule describes preferred SD-WAN links and quality conditions. ';
        add('Selection strategy',s.selectionMode);add('Source addresses',s.source,'addresses');add('Destination addresses',s.destination,'addresses');add('Preferred members',rowValue(r,{key:'memberPreference'},true));optional('Preferred zones',s.zonePreference);optional('SLA targets',s.slaTargets);add('Rule configured state',s.status);add('Export order',s.priority);optional('Load balancing',s.loadBalance);
      }else {lead='Global SD-WAN settings and its configured links, health checks and traffic rules.';add('Configured state',s.status);add('Member links',s.memberCount);add('Health checks',s.checkCount);add('Traffic rules',s.ruleCount);optional('Load distribution',s.algorithm);}
    }else if(r.category==='links'){
      lead=r.family==='interface-list'?'This interface list groups interfaces used by configuration rules.':r.family==='bridge-group'?'This bridge connects its configured member interfaces at Layer 2.':r.family==='virtual-wire-pair'?'This virtual wire pair connects two interfaces at Layer 2. Matching firewall policies control permitted traffic.':'This group combines physical interfaces. Its addressing belongs to the related logical interface.';
      add('Connection type',s.kind);add('Member interfaces',s.interfaces);optional('Protocol',s.protocol);optional('Associated networks',s.networks);optional('Allowed VLAN tags',s.allowedVLANs);optional('Wildcard VLAN handling',s.wildcardVLAN);optional('Configured VLAN filter',s.vlanFilter);optional('Hardware switch parent',s.hardwareSwitch);optional('Traffic between switch members',s.intraSwitchPolicy);
      if(r.family==='virtual-wire-pair'&&(r.members||[]).length===2)extra+='<div class="detail-actions">'+[r.members,r.members.slice().reverse()].map(function(pair){return '<button class="button small" data-rules-from="'+h(pair[0])+'" data-rules-to="'+h(pair[1])+'" data-rule-scope="'+h(r.scope)+'">'+h(pair[0]+' to '+pair[1]+' rules')+'</button>';}).join('')+'</div>';
    }else if(r.category==='interfaces'){
      var media=interfaceMedia(r);if(media){optional('Connector',media.form);optional('Rated capacity',media.rate?media.rate+'bit/s':'');optional('Configured speed',media.configuredRate?media.configuredRate+'bit/s':'');optional('Port medium',media.media);optional('Hardware identification',media.basis);if(media.catalog){optional('PoE capability',media.catalog.poe);optional('Hardware specification source',media.catalog.source);optional('Specification retrieved',new Date(media.catalog.at).toISOString().slice(0,10));}}
      optional('Interface type',s.interfaceType&&s.interfaceType!=='Not specified'?s.interfaceType:interfaceKind(r).label);
      var stored=!s.ip?storedInterfaceAddresses(r):[],zone=s.zone?zoneName(s.zone,r.scope):'No zone assigned',vlan=node&&node.vlanTag&&node.vlanTag!=='0'?node.vlanTag:'';
      if(stored.length===1)s=Object.assign({},s,stored[0]);
      if(stored.length)add('Address configuration',stored.length===1?stored[0].label+' / saved in export':stored.length+' saved address methods');
      if(stored.length>1)stored.forEach(function(a){add(a.label+' IP address',a.ip);optional(a.label+' subnet mask / prefix',a.mask);optional(a.label+' gateway',a.gateway);optional(a.label+' network',a.network);});
      if(switchMode()){
        lead=/physical|ethernet|port/i.test(s.interfaceType||'')?'This switch port connects devices or carries VLANs to another network device. VLAN membership and port settings are shown below.':'This logical interface provides addressing or groups links for the listed VLAN or network.';
        [['Interface type','interfaceType'],['Port VLAN mode','portMode'],['Native / PVID','nativeVLAN'],['Untagged VLANs','untaggedVLANs'],['Tagged VLANs','taggedVLANs'],['Voice VLAN','voiceVLAN'],['Administrative state','status'],['Aggregation group','aggregate'],['Power over Ethernet','poe'],['IP address','ip'],['Network','network'],['Subnet mask','mask'],['Configured speed','speed'],['Duplex','duplex'],['MTU','mtu'],['Routing context','vrf']].forEach(function(f){optional(f[0],s[f[1]]);});optional('Gateway',s.gateway);optional('Address method',s.mode);if(s.zone)optional('Zone',zone,'zones');
      }else{
        lead=s.mode==='Unassigned'?'This interface is marked unassigned. Saved settings may remain in the export and are shown below.':vlan?'VLAN '+vlan+' is a separate network on '+(node.parent?node.parent.record.name:'an unavailable parent interface')+'.':s.zone?'This interface belongs to the '+zone+' zone.':'This interface provides the configured network connection shown below.';
        if(stored.length<2){add('IP address',s.ip||(s.mode==='Unassigned'?'Not selected (unassigned mode)':/DHCP|PPPoE/i.test(s.mode)?'Assigned dynamically':'Not specified'));
        add('Network',s.network||(s.mode==='Unassigned'?'Not selected (unassigned mode)':'Not specified'));add('Subnet mask',s.mask||(s.mode==='Unassigned'?'Not selected (unassigned mode)':'Not specified'));
        optional('Gateway',s.gateway);}add('Zone',zone,'zones');add('Address method',s.mode);add('Administrative state',s.status);
      }
      optional('Interface role',s.role);(r.addresses||[]).slice(1).forEach(function(a){add(a.kind||'Additional address',a.ip+(a.mask?' / '+a.mask:'')+(a.network?' / '+a.network:''));});
      if(vlan){add('VLAN ID',vlan);if(node.parent||!switchMode())add('Parent interface',node.parent?node.parent.record.name:'Parent unavailable','interfaces');}
      if(node&&node.children.length)extra+='<h3 class="detail-label">VLANs and subinterfaces</h3><div class="record-list">'+node.children.map(function(n){return recordListButton(n.record);}).join('')+'</div>';
      if(!vlan&&node&&node.parent)add('Parent interface',node.parent.record.name,'interfaces');
      if(count('policies')&&interfaceRuleTargets(r).length)extra+='<div class="detail-actions">'+interfaceRuleTargets(r).map(function(target){return zoneRuleButton(target.zone,'from','Outgoing access rules'+(interfaceRuleTargets(r).length>1?' / '+target.zone:''),target.scope)+zoneRuleButton(target.zone,'to','Incoming access rules'+(interfaceRuleTargets(r).length>1?' / '+target.zone:''),target.scope);}).join('')+'</div>';
    }else if(r.category==='zones'){
      var interfaces=zoneInterfaces(r);
      var outgoing=state.model.categories.policies.filter(function(p){return (!r.scope||p.scope===r.scope)&&selectorMatches(p,'from',r.name);}),incoming=state.model.categories.policies.filter(function(p){return (!r.scope||p.scope===r.scope)&&selectorMatches(p,'to',r.name);});
      lead='Zones group interfaces so access rules can control traffic between networks.';
      optional('Zone type',s.type);optional('Configured SD-WAN gateways',s.configuredGateways);optional('Interface IP addresses',interfaceValues(interfaces,false));optional('Interface networks',s.networks||interfaceValues(interfaces,true));optional('Traffic within zone',s.intrazone);add('Assigned interfaces',interfaces.length);add('Outgoing rules',outgoing.length+' configured');add('Incoming rules',incoming.length+' configured');
      [['Antivirus setting',s.gav],['Intrusion prevention setting',s.ips],['Content filtering setting',s.cfs]].forEach(function(f){if(f[1]&&f[1]!=='Not specified')add(f[0],f[1]);});
      extra=(interfaces.length?'<h3 class="detail-label">Interfaces and networks</h3>'+ '<div class="record-list">'+interfaces.map(recordListButton).join('')+'</div>':'')+'<div class="detail-actions">'+zoneRuleButton(r.name,'from','Outgoing access rules',r.scope)+zoneRuleButton(r.name,'to','Incoming access rules',r.scope)+'</div>';
      if(/^Profile /.test(s.gav)||/^Profile /.test(s.ips)||/^Profile /.test(s.cfs))extra+='<p class="support-note">Profile numbers identify exported settings. They do not confirm protection is enabled.</p>';
    }else if(r.category==='policies'){
      var action={Allow:'allow',Deny:'deny',Discard:'discard',Reject:'reject'}[s.action];
      lead=(s.status==='Disabled'?'This rule is disabled. ':'')+(action?'Configured to '+action+' '+(s.service==='Any'?'any service':s.service)+' traffic from '+policyZone(r,'from')+' to '+policyZone(r,'to')+'.':'This rule controls matching traffic between the selected zones.');
      add('Configured state',s.status);add('Action',s.action);add('From zone',s.sourceZone,'zones');add('To zone',s.destinationZone,'zones');add('Source addresses',s.source,'addresses');add('Destination addresses',s.destination,'addresses');add('Service',s.service,'services');add('IP version',s.ipVersion);add(vendorMode()?'Export order':'Rule priority',s.priority);optional('Rule ID',s.ruleId);optional('Placement setting',s.position);
      optional('Applications',s.applications);optional('Users or groups',s.users);optional('Schedule',s.schedule);optional('Logging',s.logging);optional('Rule section',s.rulebase);optional('Internet Service matches',s.internetServices);
      var pairs=[];policySelectors(r,'from').forEach(function(from){policySelectors(r,'to').forEach(function(to){if(pairs.length<16)pairs.push('<button class="button small" data-rules-from="'+h(from)+'" data-rules-to="'+h(to)+'"'+(r.scope?' data-rule-scope="'+h(r.scope)+'"':'')+'>'+h(policySelectors(r,'from').length*policySelectors(r,'to').length===1?'View this zone pair':from+' / '+to)+'</button>');});});
      extra='<p class="support-note">Other rules, their order, schedules, and firewall state can affect access. This summary describes the exported rule.</p><div class="detail-actions">'+pairs.join('')+'</div>';
    }else if(r.category==='nat'){
      lead=r.family==='virtual-ip'?'This virtual IP defines address or port translation. An access rule determines whether matching traffic is allowed.':'This policy rewrites addresses or services for matching traffic. Original means the value is kept.';
      add('Configured state',s.status);add('IP version',s.ipVersion);
      [['Original source','source','addresses'],['Source becomes','translatedSource','addresses'],['Original destination','destination','addresses'],['Destination becomes','translatedDestination','addresses'],['Original service','service','services'],[state.model.meta.vendorId==='paloalto'?'Translated port':'Service becomes','translatedService',state.model.meta.vendorId==='paloalto'?'':'services']].forEach(function(f){add(f[0],s[f[1]],f[2]);});
      add(state.model.meta.vendorId==='paloalto'?'Incoming zone':'Incoming interface / selector',['-1','4294967295'].includes(s.inbound)?'Any':s.inbound,state.model.meta.vendorId==='paloalto'?'zones':'interfaces');add(state.model.meta.vendorId==='paloalto'?'Outgoing zone / interface':'Outgoing interface / selector',['-1','4294967295'].includes(s.outbound)?'Any':s.outbound,'interfaces');
    }else if(r.category==='addresses'){
      lead=s.kind==='Group'?'This group collects addresses or other groups that rules can reference.':s.kind==='Network'?'This object represents a network that rules can reference.':s.kind==='Range'?'This object represents every address between the range start and end.':s.kind==='FQDN'?'This object refers to a domain name.':'This object identifies an address that rules can reference.';
      add('Address type',s.kind);optional('IP version',s.ipVersion);add('Zone',s.zone,'zones');
      if(s.kind==='Group'){add('Members',s.dynamicFilter?'Dynamic membership':groupMembers(r).length);extra=memberList();}
      else {add(s.kind==='FQDN'?'Domain name':s.kind==='Range'?'Range start':'IP address',s.value);if(s.kind==='Range')add('Range end',s.secondary);if(s.kind==='Network'){add('Network',s.network);add('Subnet mask or prefix',s.secondary);}}
    }else if(r.category==='services'){
      lead=s.kind==='Group'?'This group collects services that rules can match.':'This service defines the protocol and ports or values that a rule matches.';
      if(s.kind==='Group'){add('Members',groupMembers(r).length);extra=memberList();}else{add('Protocol',s.protocol);add(/^(TCP|UDP)$/.test(s.protocol)?'Port or port range':'Protocol values',s.ports);}
    }else if(r.category==='routes'&&(s.routingSetting==='Yes'||r.family==='routing-protocol')){
      lead=s.explanation||'Configured routing protocol and feature settings.';add('Routing feature',s.routeType||s.topic);optional('Router ID',s.routerId);optional('Neighbors',s.neighbors);optional('Advertised networks',s.networks);optional('Autonomous system',s.autonomousSystem);optional('Area',s.area);optional('Interface reference',s.interface);optional('Configured state',s.status);
    }else if(r.category==='routes'){
      lead=s.routeType==='Gateway definition'?'This gateway definition identifies a next-hop IP address and its interface. Routes and SD-WAN policies can reference it.':s.routeType==='SD-WAN policy route'?'This policy selects gateways for matching traffic. ':s.gateway==='Discard traffic'?'This route discards traffic matching its destination network.':'This routing record specifies where matching traffic should be sent.';
      if(s.routeType==='Gateway definition'){add('Gateway IP address',s.gatewayAddress||s.gateway);add('Interface',s.interface,'interfaces');}
      else{add('Destination network',s.destination,'addresses');if(s.primaryGateway){add('Primary gateway',s.primaryGateway,'routes');optional('Backup gateway',s.backupGateway,'routes');}else add('Gateway',s.gateway,'addresses');optional('Configured SD-WAN gateways',s.configuredGateways);optional('SD-WAN zone',s.sdwanZone,'zones');optional('Outgoing interface',s.interface,'interfaces');if(s.source&&s.source!=='Not specified')add('Source addresses',s.source,'addresses');optional('Service',s.service,'services');optional('SD-WAN selection',s.linkSelection);optional('SD-WAN profile',s.sdwanProfile);optional('Virtual router',s.virtualRouter);optional('Administrative distance',s.administrativeDistance);optional('Route metric',s.metric);optional('Subnet mask',s.mask);if(s.nextHopCount&&s.nextHopCount!=='Not specified')add('Configured next hops',s.nextHopCount);if(!s.backupGateway)optional('Additional next hops',s.additionalNextHops);}
      optional('Route type',s.routeType);add('Configured state',s.status);
    }else if(r.category==='vpn'){
      if(r.family==='remote-access'||s.kind==='Remote access VPN'){lead='Remote-access VPN settings, including listener interfaces and client address pools.';add('Listening interfaces',s.interfaces);optional('Listening port',s.port);optional('Client address pools',s.addressPools);optional('Default portal',s.defaultPortal);optional('Selected certificate',s.certificate);add('Configured state',s.status);}
      else if(s.vpnType==='IKE gateway'){lead='This gateway defines the remote peer and local interface used to negotiate a VPN.';add('Remote gateway',s.remoteGateway);add('Local interface',s.interface,'interfaces');optional('Local gateway address',s.localAddress);add('VPN type',s.vpnType);add('Configured state',s.status);}
      else if(s.vpnType==='IPsec tunnel'){lead='This tunnel uses the linked IKE gateway definitions and carries the configured networks.';add('Remote gateway',s.remoteGateway);optional('IKE gateways',s.ikeGateways,'vpn');optional('Tunnel interface',s.tunnelInterface,'interfaces');optional('Local networks',s.local,'addresses');optional('Remote networks',s.remote,'addresses');add('VPN type',s.vpnType);add('Configured state',s.status);}
      else{lead='This VPN configuration describes the remote gateway and networks.';add('Remote gateway',s.peer);add('Local network',s.local,'addresses');add('Remote network',s.remote,'addresses');add('Configured state',s.status);}
    }else if(r.category==='network'&&r.family==='dns-host'){
      lead='This DNS record maps a hostname to an address or another name.';optional('Hostname',s.domain);optional('IP address',s.ip);optional('Record target',s.target);optional('Record type',s.recordType);optional('Configured state',s.status);
    }else if(r.category==='network'&&networkSection(r)==='dns'){
      lead='DNS servers translate names into IP addresses. These are the DNS settings saved in this configuration.';
      add('DNS servers',s.dns||[s.primary,s.secondary,s.tertiary].filter(Boolean).join(', ')||(s.dnsMode&&s.dnsMode!=='Static'?'Supplied by '+s.dnsMode+'; addresses unavailable in this export':'Not specified'));
      optional('DNS server source',s.dnsMode);optional('IPv6 DNS servers',s.dns6||(s.dns6Mode&&s.dns6Mode!=='Static'?'Supplied by '+s.dns6Mode+'; addresses unavailable in this export':''));optional('IPv6 DNS server source',s.dns6Mode);optional('Static DNS override',s.useStatic);optional('DNS proxy',s.proxy);optional('DNS cache',s.cache);
    }else if(r.category==='network'&&networkSection(r)==='dhcp'&&/relay|helper|bootp/i.test(r.family+' '+(s.kind||''))){
      lead='DHCP relay forwards client address requests to the configured DHCP servers.';optional('Interface',s.interface,'interfaces');optional('Relay destinations',s.servers||s.relayTargets||s.relayServers||s.server);optional('Saved relay destinations',s.savedServers);optional('Configured state',s.status);
    }else if(r.category==='network'&&networkSection(r)==='dhcp'&&/reservation|static|lease|binding/i.test(r.family+' '+(s.kind||''))){
      lead='This reservation associates a device with a configured IP address or DHCP assignment setting.';optional('Reserved IP address',s.ip);optional('MAC address',s.mac);optional('Reservation action',s.action);optional('Interface',s.interface,'interfaces');optional('Configured state',s.status);
    }else if(r.category==='network'&&networkSection(r)==='dhcp'&&!/relay|helper|reservation|static|lease/i.test(r.family)){
      lead='This address pool supplies network settings to devices that request an IP address.';
      if(s.ranges)add('Address ranges',s.ranges);else{add('Pool start',s.start||C.field(r,['dhcpStart']));add('Pool end',s.end||C.field(r,['dhcpEnd']));}optional('Interface',s.interface,'interfaces');add('Router / gateway',s.gateway||C.field(r,['dhcpGateway']));optional('Subnet mask',s.mask);add('DNS servers',s.dns||[C.field(r,['dhcpDns1']),C.field(r,['dhcpDns2'])].filter(Boolean).join(', '));optional('Lease in minutes',s.leaseMinutes);add('Configured state',s.status);
    }else if(r.category==='identities'){
      var kind=recordTab(r),groups=r.references&&r.references.groups||r.groups||[];
      if(kind==='groups'){lead='This group collects accounts or directory references that can be used by access policies.';add('Group name',recName(r));add('Members',groupMembers(r).length);extra=memberList();}
      else if(kind==='users'){lead='This account can be referenced by authentication and access policies.';add('Username',recName(r));optional('Account state',s.status);groups.forEach(function(name,index){add(groups.length===1?'Group':'Group '+(index+1),name,'identities');});}
      else {lead='These settings control how the device authenticates accounts.';add('Setting',recName(r));if(s.status&&s.status!=='Not specified')add('Configured state',s.status);}
    }else if(r.family==='access-list'&&r.aclEntries){
      lead='An ordered access control list. Interface attachment and direction determine where it applies; a definition alone does not establish that traffic is filtered.';add('ACL type',s.aclType);add('Configured entries',r.aclEntries.length);add('Allow entries',r.aclEntries.filter(function(e){return e.action==='Allow';}).length);add('Deny entries',r.aclEntries.filter(function(e){return e.action==='Deny';}).length);
      extra=((r.aclBindings||[]).length?'<h3 class="detail-label">Interface attachments</h3>'+ '<div class="record-list">'+r.aclBindings.map(function(binding){var ref=C.resolve(state.model,'interfaces',binding.interface,'',r.scope);return '<div class="record-list-entry">'+(ref?'<button class="record-link" data-record="'+h(ref.id)+'"><strong>'+h(binding.interface)+'</strong><small>'+h(binding.direction)+' traffic</small></button>':copyValue(binding.interface+' / '+binding.direction,'ACL attachment'))+'</div>';}).join('')+'</div>':'')+(r.aclEntries.length?'<h3 class="detail-label">Ordered ACL entries</h3><div class="record-list">'+r.aclEntries.map(function(entry){return '<div class="comparison-card"><strong>'+h(entry.sequence?'Sequence '+entry.sequence:'Export order '+entry.order)+'</strong> '+statusChip(entry.action)+'<div>'+copyValue(entry.match,'ACL match expression')+'</div></div>';}).join('')+'</div><p class="support-note">Match expressions retain vendor syntax, including address masks, ports and additional conditions. Implicit actions are not included in these explicit entry totals.</p>':'');
    }else if(r.category==='certificates'){
      lead='Certificate identity, validity, and service settings from this configuration.';add('Certificate',recName(r));
    }else if(r.category==='system'){
      if(['ha','time'].includes(r.family)){lead=r.family==='ha'?'High-availability settings saved on this device. ':'Configured time synchronization settings.';add('Setting',recName(r));if(s.status&&s.status!=='Not specified')add('Configured state',s.status);}else{lead='Device information from the imported configuration.';var identity=deviceIdentity(r.family==='device'?r:undefined);add('Device name',identity.name);optional('Model / product',s.model||identity.model);optional('Product name',s.productName||identity.productName);optional('Firmware',s.firmware||identity.firmware);optional('Serial number',s.serial||identity.serial);}
    }else if(r.category==='other'){
      lead=s.explanation||'These settings have no recognized feature mapping. Saved names and values remain available.';add('Setting',recName(r));r.fields.slice(0,8).forEach(function(e){optional(C.friendlyFieldName?C.friendlyFieldName(e.base):readableKey(e.base),C.redactValue(e.key,e.value,state.hideSensitive));});if(r.fields.length>8)optional('Additional original fields',String(r.fields.length-8));
    }else if(r.category==='ip'){
      lead='This value appears in the configuration. Open the related record to understand how it is used.';add('IP value',r.name);
    }else{
      var purposes={network:'Network services and device connectivity settings.',security:'Protection settings saved in this configuration.',identities:'Account or authentication settings saved in this configuration.',certificates:'Certificate information saved in this configuration.',other:'Additional settings from the imported configuration.'};
      lead=purposes[r.category]||'Settings saved in the imported configuration.';
      add('Setting',recName(r));if(s.status&&s.status!=='Not specified')add('Configured state',s.status);
      [['Server',['dnsPrimaryServer','ldapServer','radiusServer']],['Secondary DNS server',['dnsSecondaryServer']],['Account group',['userGroup','usrGroup']],['Certificate subject',['certSubject','certificateSubject']],['Certificate expiry',['certExpiry','certificateExpiry']]].forEach(function(f){optional(f[0],C.field(r,f[1]));});
    }
    if(s.explanation)lead=s.explanation;
    keySettings(r).forEach(function(f){if(!f.fallback||!facts.some(function(existing){return existing.value===f.value;}))optional(f.label,f.value);});
    optional('Configured SD-WAN gateways',s.configuredGateways);optional('SD-WAN zones',s.sdwanZones);optional('DNS transport',s.dnsTransport);optional('DNS server hostname',s.dnsHostname);optional('Time source',s.timeSource);optional('Time server mode',s.serverMode);optional('HA mode',s.haMode);optional('HA group',s.haGroup);optional('HA priority',s.haPriority);optional('Heartbeat interfaces and weights',s.heartbeatInterfaces);optional('HA override',s.override);
    if(['sdwan','links','zones','routes','interfaces','vpn','vlans','switching','network','policies','security','certificates'].includes(r.category))extra+=networkRelations(r,facts);
    if(r.scope&&(state.model.meta.contexts||[]).length>1)optional('Configuration context',r.scope);
    optional('Administrative distance',s.administrativeDistance);optional('Route priority',s.routePriority);optional('Virtual router',s.virtualRouter);optional('Dynamic group filter',s.dynamicFilter);optional('Excluded members',s.exclusions);optional('Source Internet Services',s.sourceInternetServices);optional('Original source ports',s.sourcePorts);optional('Original destination ports',s.destinationPorts);optional('Translated source ports',s.translatedSourcePorts);optional('Incoming selectors',s.inbound);optional('SD-WAN selection',s.linkSelection);optional('SD-WAN profile',s.sdwanProfile);optional('Original local network',s.originalLocalNetwork);optional('Physical VPN interface',s.physicalInterface);if(r.family==='default-security-rule')optional('Default rule action',s.action);
    extra=savedInterfaceSettings(r,facts)+extra;
    if(r.relatedRecordId){var related=recordById(r.relatedRecordId);if(related)extra+='<h3 class="detail-label">Source record</h3><div class="record-list">'+recordListButton(related)+'</div>';}
    if(r.category==='interfaces'&&window.SWHardware){var hardware=window.SWHardware.port(state.model,r),position=window.SWHardware.coordinates(state.model,r);if(hardware){if(hardware.member&&window.SWHardware.inventory(state.model).members.some(function(m){return m.id===hardware.member;}))add('Stack member',hardware.member);if(hardware.slot&&/^[A-Z]$/.test(hardware.slot))add('Hardware module','Slot '+hardware.slot+(position.model?' / '+position.model:''));if(hardware.side==='rear')add('Physical location','Rear panel');}if(position.stack){facts=facts.filter(function(f){return !/^(?:Native \/ PVID|Untagged VLANs|Tagged VLANs|Port VLAN mode|Interface type)$/.test(f.label);});add('Interface role',position.stack.technology+' stacking port');add('Stacking link',position.stack.technology+' / member '+position.stack.member+' / link '+position.stack.link);}}

    var seenFacts=new Set();facts=facts.filter(function(f){if(!usefulDetailFact(r,f.label,f.value))return false;if(/^(?:Members|Assigned interfaces|Outgoing rules|Incoming rules|Member links|Health checks|Traffic rules|Configured entries|Allow entries|Deny entries)$/i.test(f.label)&&/^0(?: configured)?$/.test(String(f.value)))return false;var key=f.label.toLowerCase()+'|'+f.value;if(seenFacts.has(key))return false;seenFacts.add(key);if(f.value===s.comment&&/description|comment/i.test(f.label))return false;return !(String(f.value)===recName(r)&&/^(?:name|setting|group name|device name|account name)$/i.test(f.label));});
    if(s.status&&s.status!=='Not specified'&&!facts.some(function(f){return /state|status/i.test(f.label)&&f.value===s.status;}))facts.push({label:r.category==='interfaces'?'Administrative state':'Configured state',value:s.status});
    if(r.category==='network'&&networkSection(r)==='dns'){
      var entries=dnsServerEntries(r),seenDNS=new Set(entries.map(function(e){return e.value;}));
      if(entries.length)facts=facts.filter(function(f){return !/^(?:DNS servers|IPv6 DNS servers|Primary|Secondary|Tertiary|Primary DNS server|Secondary DNS server|Tertiary DNS server|Servers?|Secondary server|Relay targets|Relay servers|Additional DNS|Primary6|Secondary6|Tertiary6)$/i.test(f.label)&&!(seenDNS.has(String(f.value))&&/dns|server|primary|secondary|tertiary/i.test(f.label));});
      facts=entries.map(function(e){return {label:e.label,value:e.value};}).concat(facts);
    }
    var sections=detailSections(r);facts.sort(function(a,b){return detailSectionIndex(a,sections)-detailSectionIndex(b,sections);});
    return {lead:lead,comment:s.comment||'',facts:facts,extra:filterCategoryPanel(r)+extra,notes:Array.from(new Set(r.notes||[])).filter(hasDetailValue)};
  }
  function recordListButton(r){return '<div class="record-list-entry"><button class="record-link" data-record="'+h(r.id)+'"><strong>'+h(recName(r))+'</strong><small>'+h(recordPreview(r))+'</small>'+icon('chevron')+'</button>'+copyValue([recName(r),recordPreview(r)].filter(Boolean).join('\n'),'record details',true)+'</div>';}
  function copyValue(value,label,compact){
    var text=String(value===undefined||value===null?'':value);
    return '<button class="copy-value'+(compact?' copy-value-icon':'')+'" data-copy-value="'+h(text)+'" title="Copy '+h(label||'value')+'" aria-label="Copy '+h(label||'value')+'">'+(compact?'':'<span class="copy-value-text">'+h(text||'[empty]')+'</span>')+icon('copy')+'</button>';
  }
  function relationshipRoles(other,target){
    if(other.id===target.id)return [];
    var roles=[],candidates=new Set([target.id,target.name].concat(target.aliases||[]));
    if(target.index!=='global')candidates.add(String(target.index));if(target.summary.ifnum!==undefined)candidates.add(String(target.summary.ifnum));
    target.fields.forEach(function(e){if(/uuid|guid|instanceId/i.test(e.base))candidates.add(e.value);});
    function matches(value){if(!candidates.has(String(value)))return false;var ref=C.resolve(state.model,target.category,String(value),other.summary.ipVersion,other.scope);return ref&&ref.id===target.id;}
    if(target.category==='services'&&other.summary.featureRoot)return Array.from(new Set(window.SWFeatures.facts(other).filter(function(f){return f.ref==='services'&&matches(f.value);}).map(function(f){return f.label.replace(/ \d+$/,'');})));
    function type(key){if(/^(?:primary|backup)Gateway$/i.test(key))return 'routes';if(/sourceZone|destinationZone|zones|^zone$/i.test(key))return 'zones';if(/interfaces|linkInterface|^interface$|inbound|outbound|^parent$/i.test(key))return 'interfaces';if(/service/i.test(key))return 'services';if(/source|destination|translated|address|pool/i.test(key))return 'addresses';if(/^members?$/i.test(key))return ['zones','links','switching'].includes(other.category)?'interfaces':other.category;if(/vlans/i.test(key))return 'vlans';if(/ikeGateways/i.test(key))return 'vpn';if(/sdwan|healthChecks|slaThresholds|trafficRules/i.test(key))return 'sdwan';return key;}
    function role(key){
      if(/sourceZone|srcZone/i.test(key))return 'Source zone';if(/destinationZone|dstZone/i.test(key))return 'Destination zone';
      if(/translatedSource/i.test(key))return 'Translated source address';if(/translatedDestination/i.test(key))return 'Translated destination address';if(/translatedService/i.test(key))return 'Translated service';
      if(/^primaryGateway$/i.test(key))return 'Primary gateway';if(/^backupGateway$/i.test(key))return 'Backup gateway';if(/gateway/i.test(key))return 'Next-hop gateway';
      if(/^inbound$/i.test(key))return 'Incoming interface';if(/^outbound$/i.test(key)||key==='interface'&&other.category==='routes')return 'Outgoing interface';
      if(/service|svc/i.test(key))return other.category==='nat'?'Original service':'Service';
      if(/source|src/i.test(key))return target.category==='addresses'?(other.category==='nat'?'Original source address':'Source address'):'Source interface';
      if(/destination|dst/i.test(key))return target.category==='addresses'?(other.category==='nat'?'Original destination address':'Destination address'):'Destination interface';
      if(/member|atomToGrp/i.test(key))return 'Group member';if(/parent/i.test(key))return 'Parent interface';if(/zone/i.test(key))return 'Assigned zone';return target.category==='interfaces'?'Interface':(categoryInfo(target.category)||{label:'Configuration'}).label+' reference';
    }
    Object.keys(other.references||{}).forEach(function(key){if(type(key)!==target.category)return;(other.references[key]||[]).forEach(function(value){if(matches(value))roles.push(role(key));});});
    var keys={interfaces:['interface','inbound','outbound','physicalInterface'],zones:['zone','sourceZone','destinationZone'],addresses:['source','destination','translatedSource','translatedDestination','local','remote','gateway'],services:['service','translatedService'],identities:['groups'],vlans:['vlan'],routes:['primaryGateway','backupGateway']};
    (keys[target.category]||[]).forEach(function(key){if(key==='translatedService'&&other.category==='nat'&&state.model.meta.vendorId==='paloalto')return;var value=other.summary[key];if(value&&matches(value))roles.push(role(key));});
    var node=state.interfaceNodes&&state.interfaceNodes.get(other.id);if(target.category==='interfaces'&&node&&node.parent&&node.parent.record.id===target.id)roles.push('Parent interface');
    if(other.parentId===target.id)roles.push('Parent interface');if(other.relatedRecordId===target.id)roles.push('Source configuration record');
    if(['addresses','services','identities'].includes(other.category)&&other.category===target.category&&groupMembers(other).some(matches))roles.push('Group member');
    if(target.category==='interfaces'&&['zones','links','switching'].includes(other.category)&&(other.members||[]).some(matches))roles.push('Member interface');
    return Array.from(new Set(roles));
  }
  function relationshipValue(r,category,value){
    if(value===undefined||value===null||value===''||value==='Not specified')return '';
    var ref=C.resolve(state.model,category,String(value),r.summary.ipVersion,r.scope);
    if(ref){var name=recName(ref),preview=recordPreview(ref);return name+(preview&&preview!==name&&!name.includes(preview)?' ('+preview+')':'');}
    if(category==='interfaces'&&/^\d+$/.test(String(value)))return 'interface '+value+' (name not present in the export)';
    return String(value);
  }
  function relationshipTitle(r){
    var s=displaySummary(r),name=recName(r);
    if(r.category==='routes'&&s.destination&&s.destination!=='Not specified')return 'Route to '+relationshipValue(r,'addresses',s.destination);
    if(r.category==='policies'&&!/^(?:access )?rule(?:\b|\d)/i.test(name))return 'Rule'+(r.index!=='global'?' #'+r.index:'')+': '+name;
    if(r.category==='nat'&&!/^NAT\b/i.test(name))return 'NAT policy: '+name;
    return name;
  }
  function relationshipUse(roles){
    if(roles.length===1&&roles[0]==='Group member')return 'Included as a member of this group.';
    if(roles.length===1&&roles[0]==='Source configuration record')return 'This record is derived from the selected configuration.';
    return 'Used as '+roles.map(function(role){return role.toLowerCase();}).join(' and ')+'.';
  }
  function relationshipPreview(r){
    var s=displaySummary(r);
    function describe(category,value){return relationshipValue(r,category,value);}
    function endpoint(value,which){return /^(?:any|all)$/i.test(String(value||''))?'any '+which:describe('addresses',value)||'an unspecified '+which;}
    function service(value){return /^(?:any|all)$/i.test(String(value||''))?'any service':describe('services',value)||'an unspecified service';}
    function configuredState(){return s.status==='Disabled'?' Disabled in the configuration.':s.status==='Enabled'?' Enabled in the configuration.':'';}
    function comment(){return s.comment?' ('+s.comment+')':'';}
    if(r.category==='policies'){
      var from=policyZone(r,'from'),to=policyZone(r,'to');
      return (s.action||'Access')+' rule for traffic from '+endpoint(s.source,'source')+(from&&from!=='Not specified'?' in '+from:'')+' to '+endpoint(s.destination,'destination')+(to&&to!=='Not specified'?' in '+to:'')+' using '+service(s.service)+'.'+configuredState()+comment();
    }
    if(r.category==='nat'){
      var text='Matches traffic from '+endpoint(s.source,'source')+' to '+endpoint(s.destination,'destination')+' using '+service(s.service)+'.',changes=[];
      [['source address',s.translatedSource,s.source],['destination address',s.translatedDestination,s.destination],[state.model.meta.vendorId==='paloalto'?'destination port':'service',s.translatedService,s.service]].forEach(function(change){if(change[1]&&change[1]!=='Not specified'&&!/^(?:original|unchanged)$/i.test(change[1])&&change[1]!==change[2])changes.push('the '+change[0]+' to '+(change[0]==='destination port'?String(change[1]):describe(change[0]==='service'?'services':'addresses',change[1])));});
      if(changes.length)text+=' Translates '+changes.join(' and ')+'.';return text+configuredState()+comment();
    }
    if(r.category==='routes'){
      var gateway=s.primaryGateway?describe('routes',s.primaryGateway):describe('addresses',s.gateway),port=describe('interfaces',s.interface),text='';
      if(gateway&&gateway!=='0.0.0.0'&&gateway!=='::')text='Via '+gateway+(port?' on '+port:'');else text=(port?'On '+port+'. ':'')+'Gateway not specified';
      if(s.backupGateway)text+='. Backup gateway: '+describe('routes',s.backupGateway);
      else if(s.additionalNextHops)text+='. Additional next hops: '+s.additionalNextHops.split(/;\s*/).map(function(hop){var parts=hop.split(/\s+\/\s+/);return describe('addresses',parts[0])+(parts[1]?' on '+describe('interfaces',parts[1]):'');}).join('; ');
      return text+comment()+'.'+configuredState();
    }
    if(r.category==='interfaces')return [s.ip?'Configured with IP '+s.ip:storedInterfaceAddresses(r).map(function(a){return 'Saved IP '+a.ip;}).join('; '),s.network?'on network '+s.network:'',s.mode?'in '+s.mode.toLowerCase()+' mode':''].filter(Boolean).join(' ')+'.'+configuredState()+comment();
    return (recordPreview(r)||s.comment||'Open this record to inspect its configuration.')+configuredState();
  }
  function usageSections(r,excluded){
    var groups=new Map();state.model.records.forEach(function(other){if(excluded&&excluded.has(other.id))return;var roles=relationshipRoles(other,r);if(!roles.length)return;var key=primaryRecord(other)?other.category:'supporting';if(!groups.has(key))groups.set(key,[]);groups.get(key).push({record:other,roles:roles});});
    var labels={policies:'Used by access rules',nat:'Used by NAT policies',routes:'Used by routes',interfaces:'Used by interfaces',zones:'Assigned to zones',addresses:'Member of address groups',services:'Member of service groups',identities:'Used by accounts and groups',vpn:'Used by VPN configurations',vlans:'Used by VLANs',switching:'Used by switching configurations',sdwan:'Used by SD-WAN configurations',links:'Used by interface groups',network:'Used by network settings'};
    return Array.from(groups).map(function(group){var cards=group[1].map(function(item){var other=item.record,preview=relationshipPreview(other),title=relationshipTitle(other),use=relationshipUse(item.roles);return '<div class="record-list-entry"><button class="record-link" data-record="'+h(other.id)+'"><strong>'+h(title)+'</strong><span class="relationship-role">'+h(use)+'</span><small>'+h(preview)+'</small>'+icon('chevron')+'</button>'+copyValue(title+'\n'+preview+'\n'+use,'relationship details',true)+'</div>';});if(group[0]==='supporting')return '<details class="technical-details secondary-settings"><summary>Related supporting configuration</summary><div class="technical-body record-list">'+cards.join('')+'</div></details>';return '<section class="usage-section"><div class="usage-heading"><h3>'+h(labels[group[0]]||'Used by '+(categoryInfo(group[0])||{label:group[0]}).label.toLowerCase())+'</h3><span>'+group[1].length+'</span></div><div class="record-list usage-records">'+cards.slice(0,5).join('')+(cards.length>5?'<details class="usage-more"><summary>Show '+(cards.length-5)+' more ('+cards.length+' total)</summary><div class="record-list">'+cards.slice(5).join('')+'</div></details>':'')+'</div></section>';}).join('');
  }
  function detailSections(r){
    var connections=/member|interface|parent|ports|VLAN|PVID|aggregate|aggregation|tagged|^zone$|zones|^group(?: \d+)?$|attachment|connection|heartbeat|stacking link/i,
        addresses=/address|subnet|network|gateway|^IP value|DNS|prefix|mask|domain|range|next hop|server|peer/i,
        sections;
    if(r.category==='network'&&networkSection(r)==='dhcp')sections=[['Pool information',/pool|range|lease|exclu|start|end/i],['Address information',/address|subnet|network|gateway|router|DNS|prefix|mask|domain|relay destination/i],['Membership and connections',connections]];
    else if(r.category==='network'&&networkSection(r)==='dns')sections=[['DNS server entries',/^(?:(?:Primary|Secondary|Tertiary) DNS server|DNS server \d+)$/i],['Hostnames and addresses',/hostname|domain|search suffix|^IP address$|record target/i]];
    else if(r.category==='policies')sections=[['Traffic match',/^(From zone|To zone|Source|Destination|Service|Application|User|Internet Service)/i],['Decision and controls',/action|schedule|logging/i]];
    else if(r.category==='nat')sections=[['Original traffic',/^(Original|Inbound|Outbound|Incoming|Outgoing)/i],['Translation',/becomes|translat/i]];
    else if(r.category==='routes')sections=[['Destination and next hops',/destination|gateway|next hop|interface|source address|subnet|service|zone/i],['Routing settings',/router ID|area|routing feature|distance|metric|priority|selection|profile/i]];
    else if(r.category==='vpn')sections=[['Endpoints and networks',/gateway|interface|network|peer|pool|listening port/i],['Authentication and security',/authentication|certificate|proposal|encryption|integrity|portal/i]];
    else if(r.category==='system'&&r.family==='device')sections=[['Device identity',/device name|hostname|model|product|manufacturer|firmware|serial|hardware/i]];
    else if(r.category==='certificates')sections=[['Certificate identity',/certificate|subject|issuer|expiry|valid/i]];
    else if(r.category==='services')sections=[['Service definition',/member|protocol|port/i]];
    else if(r.category==='addresses')sections=[['Addresses and members',/member|filter|IP address|network|subnet|range|domain/i],['Membership and connections',connections]];
    else if(r.category==='identities')sections=[['Accounts and membership',/member|group|username|account name|filter/i],['Authentication and permissions',/role|profile|authentication|permission|server|access|trust/i]];
    else sections=[['Membership and connections',connections],['Addressing and destinations',addresses]];
    if(!(r.category==='network'&&['dns','dhcp'].includes(networkSection(r))))sections.unshift(['Addressing',/address|subnet|network|gateway|hostname|domain|prefix|mask|range|next hop|^IP value$|^IP$|^DNS servers?$|^Remote peer$|^(?:Original (?:source|destination)|(?:Source|Destination) becomes)$/i]);
    if(r.category==='switching'&&r.family==='stack-member')sections.push(['Stack hardware',/^(?:Model|Technology|Member|Links)$/i]);
    if(r.category==='interfaces')sections.push(['Port hardware',/^(Connector|Rated capacity|Configured medium|Port medium|Hardware identification|Hardware module|Physical location|PoE capability)$/i]);
    return sections.map(function(g){return {label:g[0],match:g[1],primary:true};}).concat([{label:'Configured state',match:/state|status/i,primary:true},{label:'Additional settings',match:/.*/,primary:false},{label:'Configuration details',match:/.*/,primary:false}]);
  }
  function detailSectionIndex(f,sections){
    var label=f.label;
    if(/^(?:administrative|configured|account|member configured|rule configured|SD-WAN configured) state$|^status$/i.test(label))return sections.length-3;
    if(/transport|cache|proxy|override|timeout|interval|retry|retries|lease|logging|log level|speed|duplex|MTU|priority|metric|distance|weight|cost|threshold|preempt|measurement|latency|jitter|packet loss|MOS|probe protocol|encryption|proposal|integrity|lifetime|heartbeat|DNS server source|IPv6 DNS server source/i.test(label))return sections.length-2;
    if(/context|^IP version$|^(?:connection|interface|address|zone|route|VPN|ACL) type$|^(?:setting(?: \/ group)?|name|group name|export order|rule ID|member ID|SLA ID)$/i.test(label))return sections.length-1;
    return sections.findIndex(function(g){return g.match.test(label);});
  }
  function detailFactGroups(r,facts,tier){
    if(r.summary.featureRoot){var selected=facts.filter(function(f){return tier===undefined||!!f.featureCritical===tier;});if(!selected.length)return '';var body='<div class="detail-summary friendly-summary">'+selected.map(function(f){return '<div class="detail-cell"><span>'+h(f.label)+'</span><div class="detail-value">'+(f.ref?'<button class="table-link" data-record="'+h(f.ref.id)+'">'+h(f.value)+'</button>':copyValue(f.value,f.label))+'</div>'+(f.origin?'<small class="detail-fact-origin">From <button class="table-link" data-record="'+h(f.origin.id)+'">'+h(recName(f.origin))+'</button></small>':'')+'</div>';}).join('')+'</div>';return tier===false?'<details class="technical-details"><summary>Additional settings</summary><div class="technical-body">'+body+'</div></details>':body;}
    if(tier===undefined)return detailFactGroups(r,facts,true)+detailFactGroups(r,facts,false);
    function cell(f){return '<div class="detail-cell"><span>'+h(f.label)+'</span><div class="detail-value">'+(f.ref?'<button class="table-link" data-record="'+h(f.ref.id)+'">'+h(f.value)+'</button>'+copyValue(f.value,f.label,true):copyValue(f.value,f.label))+'</div>'+(hasDetailValue(f.preview)?'<small>'+copyValue(f.preview,f.label+' details')+'</small>':'')+'</div>';}
    var groups=detailSections(r).map(function(g){return Object.assign({},g,{facts:[]});});
    facts.forEach(function(f){groups[detailSectionIndex(f,groups)].facts.push(f);});
    var content=groups.filter(function(g){return g.facts.length&&g.primary===tier;}).map(function(g){return '<section class="detail-fact-group"><h4>'+h(g.label)+'</h4><div class="detail-summary friendly-summary">'+g.facts.map(cell).join('')+'</div></section>';}).join('');
    return tier||!content?content:'<details class="technical-details secondary-settings"><summary>Additional settings</summary><div class="technical-body">'+content+'</div></details>';
  }
  function originalConfigurationPanel(r){
    var source=window.SWImporters.recordConfigurationText(state.model,r,state.hideSensitive);
    if(!source.text||!source.text.trim())return '';
    return '<details id="record-source-details" class="technical-details record-source"'+(state.sourceOpen?' open':'')+'><summary>Source configuration</summary><div class="technical-body"><p class="support-note">'+h(source.note)+'</p><div class="detail-actions">'+(source.text?'<button class="button small" data-action="copy-record-source">'+icon('copy')+'Copy configuration</button>':'')+'<button class="button small" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Show sensitive values':'Hide sensitive values')+'</button></div>'+(source.text?'<pre class="record-source-text">'+h(source.text)+'</pre>':'')+'</div></details>';
  }
  function renderDrawer(){
    if(state.search&&state.search.target&&typeof queueMicrotask==='function')queueMicrotask(mountGlobalSearchTarget);
    var r=state.activeRecord;if(!r)return;
    var ci=categoryInfo(r.summary.featureRoot||(r.category==='network'?networkSection(r):r.category)),summary=r.summary||{},all=recordFields(r),shown=all.slice(0,state.drawerLimit),friendly=friendlyDetails(r);
    if(r.category==='ip'){var owner=recordById(r.recordId);if(owner)friendly.extra+='<h3 class="detail-label">Configuration containing this address</h3><div class="record-list">'+recordListButton(owner)+'</div>';}
    var displayedRecords=new Set(friendly.facts.filter(function(f){return f.ref;}).map(function(f){return f.ref.id;}));Array.from(friendly.extra.matchAll(/data-record="([^"]+)"/g)).forEach(function(match){displayedRecords.add(match[1]);});
    el.drawer.innerHTML='<div class="drawer-top"><button class="icon-button" data-action="close-drawer" aria-label="Close details">'+icon('close')+'</button>'+(state.drawerHistory.length?'<button class="quiet-button drawer-back" data-action="drawer-back">'+icon('left')+'Back</button>':'')+'<div class="eyebrow">'+h(ci?ci.label:'IP address reference')+'</div><h2 id="drawer-title">'+(r.category==='interfaces'?interfaceKindIcon(r):'')+copyValue(recName(r),'record name')+'</h2>'+'</div>'+
      '<div class="drawer-body">'+liveInterfacePanel(r)+originalConfigurationPanel(r)+'<div class="detail-actions"><button class="button small" data-action="copy-readable-details">'+icon('copy')+'Copy readable details</button><button class="button small" data-action="record-source">'+icon('code')+'Find in raw configuration</button></div><p class="detail-intro">'+h(friendly.lead)+'</p>'+(friendly.comment?'<p class="detail-description">'+copyValue(friendly.comment,'description')+'</p>':'')+(friendly.facts.some(function(f){return !r.summary.featureRoot||f.featureCritical;})?'<div class="detail-section-heading"><h3 class="detail-label">At a glance</h3><button class="quiet-button" data-action="copy-summary">'+icon('copy')+'Copy summary</button></div>':'')+detailFactGroups(r,friendly.facts,true)+friendly.extra+detailFactGroups(r,friendly.facts,false)+(friendly.notes.length?'<div class="record-notes">'+friendly.notes.filter(Boolean).map(function(n){return '<p>'+icon('info')+h(n)+'</p>';}).join('')+'</div>':'')+
      usageSections(r,displayedRecords)+supportingConfiguration(r,displayedRecords)+
      (r.fields.length?'<details id="technical-details" class="technical-details"'+(state.technicalOpen?' open':'')+'><summary>All original fields <span>'+r.fields.length+' fields</span></summary><div class="technical-body">'+
      '<label class="table-search" style="max-width:none">'+icon('search')+'<input id="field-query" type="search" value="'+h(state.drawerQuery)+'" placeholder="Find an original field..." aria-label="Find an original field"></label>'+
      '<div class="detail-actions"><button class="button small" data-action="toggle-sensitive">'+icon(state.hideSensitive?'eyeOff':'eye',state.hideSensitive?'sensitive-masked':'sensitive-visible')+(state.hideSensitive?'Show sensitive values':'Hide sensitive values')+'</button><button class="button small" data-action="copy-record">'+icon('copy')+'Copy original fields</button></div>'+
      '<dl class="field-list">'+shown.map(function(e){var sensitive=state.hideSensitive&&C.secretKey(e.key)&&e.value!=='';return '<div class="field-pair"><dt>'+copyValue(e.key,'field name')+'</dt><dd class="'+(sensitive?'masked':'')+'">'+copyValue(C.redactValue(e.key,e.value,state.hideSensitive),e.key)+'</dd></div>';}).join('')+'</dl>'+
      (!shown.length?'<div class="empty-mini">No fields match this search.</div>':'')+
      (all.length>shown.length?'<button class="button" style="margin-top:16px" data-action="more-fields">Show more fields ('+(all.length-shown.length)+' remaining)</button>':'')+'</div></details>':'')+'</div>';
  }
  function showDiff(key){
    var diff=C.compare(state.model,state.comparison,state.hideSensitive).find(function(r){return r.key===key;});
    if(!diff)return;
    openModal(modalHeader('Configuration change',key)+'<div class="modal-body">'+statusChip(diff.kind)+'<h3 class="detail-label" style="margin-top:20px">Current configuration</h3><pre class="export-preview">'+copyValue(diff.kind==='Added'?'[Field absent]':diff.before,'current configuration')+'</pre><h3 class="detail-label" style="margin-top:20px">Comparison file</h3><pre class="export-preview">'+copyValue(diff.kind==='Removed'?'[Field absent]':diff.after,'comparison configuration')+'</pre></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>');
  }
  async function copyText(text){
    try{await navigator.clipboard.writeText(text);toast('Copied to clipboard.');}
    catch(e){
      var input=document.createElement('textarea');input.value=text;input.style.cssText='position:fixed;opacity:0;left:0;top:0';document.body.appendChild(input);input.select();
      var ok=false;try{ok=document.execCommand('copy');}catch(err){}input.remove();toast(ok?'Copied to clipboard.':'Clipboard access is unavailable. Use Export CSV or the export workspace.');
    }
  }
  function showHelp(){
    openModal(modalHeader('About Config Inspector','Firewall and switch configuration explorer / version 5.79.0')+
      '<div class="modal-body"><div class="help-section"><h3>Open and explore</h3><p>Import SonicWall EXP, FortiGate FortiOS text, Palo Alto configuration XML, Sophos Firewall XML or export TAR, Aruba AOS or AOS-CX text, Cisco IOS or NX-OS text, Juniper Junos text or XML, Meraki API JSON, or a JSON snapshot exported by this application. The device type is detected automatically. You can also drop a file anywhere in the window. Select an interface or record for a plain-language explanation and key facts. Related objects show their IP addresses or service ports. Advanced details contains all original fields. Use Copy summary for readable facts and Back to return from a related item.</p></div>'+
      '<div class="help-section"><h3>Configuration sections</h3><p>Choose a root section in the sidebar, then select one of its indented subsections. Each subsection opens its own page. Routes, objects, members and other primary definitions appear before related settings. Security pages are grouped by function, including web, applications, files, intrusion prevention and SSL/TLS inspection. Certificate objects remain under Certificates. Empty subsections are hidden by default. Use View options to show empty sections, or Configuration sections and All original fields to inspect untranslated settings. Configuration context, search and table filters apply to the selected view.</p></div>'+
      '<div class="help-section"><h3>Choose access rule zones</h3><p>In Access Rules, choose From zone and To zone independently. All zones leaves that side unrestricted. Swap reverses the direction. Clear zone filters removes the pair while keeping the table filters. Search, configured state, and IP version filters combine with the pair, and CSV includes all matching rules. A matrix cell selects its zone pair. Interface and zone details offer outgoing and incoming rules.</p></div>'+
      '<div class="help-section"><h3>Explore the network map</h3><p>Interface cards show their IP address, network, subnet mask, and available gateway. WAN interfaces show their configured addresses. Switch ports show their VLAN membership even when they have no IP address. Logical VLAN interfaces are shown separately from physical ports. VLANs remain beneath their parent with a show/hide control. Search by name, IP, network, VLAN, or description, or filter by zone. Matching children appear with their parent for context. Unassigned ports have a show/hide control, and matching unassigned ports appear in searches.</p></div>'+
      '<div class="help-section"><h3>Raw configuration</h3><p>Open Raw configuration under Tools to read configuration text with line numbers. Search, wrap, copy or download the text. Sensitive values are masked by default, including in copied and downloaded text. Large files are paged; copy and download include the full configuration. All original fields remains available as a searchable table.</p></div>'+
      '<div class="help-section"><h3>Interface organization</h3><p>VLAN subinterfaces appear directly beneath their parent. Expand or collapse one parent with its arrow, or use Expand all and Collapse all. Search by interface name, VLAN, IP address, zone, or description. Matching VLANs appear with their parent for context. Sorting keeps children with their parent, and pagination keeps each parent group together. CSV exports include all matching interfaces, including collapsed children. Missing or unrecognized parents are labeled Parent unavailable.</p></div>'+
      '<div class="help-section"><h3>Keyboard shortcuts</h3><p>Ctrl+O opens a configuration file. Ctrl+K or / focuses search. Enter opens a focused record, and Escape closes dialogs. The desktop View menu provides zoom and full-screen controls.</p></div>'+
      '<div class="help-section"><h3>Configuration coverage</h3><p>The app groups common interface, zone, access rule, NAT, address object, service object, routing, VPN, DHCP, DNS, security, identity, certificate, and system field families. Visual categories and friendly labels are inferred from field names. Firmware layouts can vary. Unrecognized fields remain in Other settings or the original record.</p><p>Blank match fields in recognized access and NAT policies are displayed as Any. Missing values and empty sections are omitted from detail panels. Unknown enum values keep their original numeric code. Record groups can contain global settings as well as individual configured items.</p></div>'+
      '<div class="help-section"><h3>Data and sensitive fields</h3><p>File contents are processed in browser memory. The app does not send imported file data to a server and does not persist it between visits. Downloaded reports and exports can contain sensitive configuration details. Sensitive-field hiding and redaction use field names, so review any file before sharing.</p></div>'+
      '<div class="help-section"><h3>Exports and comparison</h3><p>Export readable text, a field inventory CSV, reimportable JSON, or a printable HTML report. Comparison checks every original field key and retains repeated values. It excludes unparsed fragments. Configuration editing and cross-vendor migration are not supported.</p></div>'+
      '<div class="help-section"><h3>Supported exports</h3>'+formatInstructions()+'<p>Config Studio JSON snapshots can also be reopened. The file limit is 25 MB with up to 250,000 original fields. Unknown settings remain available. Import coverage explains the detected vendor and interpretation limits.</p></div>'+
      '</div><div class="modal-foot"><button class="button primary" data-action="close-modal">Done</button></div>');
  }
  function loadDemo(){setModel(C.parse(btoa(window.SWDemo.sample())+'&&',{demo:true,filename:'Example_Branch.exp'}));}
  function toggleSensitive(){
    var search=state.search,searchActive=search&&(state.view==='search'||!!search.target);
    if(searchActive&&search.target){restoreSearchSnapshot(search);if(el.drawer.open)el.drawer.close();state.view='search';}
    state.hideSensitive=!state.hideSensitive;
    if(search){invalidateGlobalSearch(false);search.hidden=state.hideSensitive;if(searchActive){startGlobalSearch(search.query);return;}}
    preserveInput(renderContent);
    if(el.drawer.open)preserveInput(renderDrawer);
  }
  function clearWorkspace(keepEvidence){
    invalidateGlobalSearch(true);
    workspace=[];if(keepEvidence!==true){evidenceSets=[];evidenceSeq++;state.siteMapSelected='';state.siteMapQuery='';}liveCache=new Map();
    clearTimeout(globalTimer);
    state.model=null;state.comparison=null;state.compareText=null;state.compareSourceCache=null;state.objectComparisonCache=null;state.compareCategory='all';state.review=null;state.recordMap=null;state.currentTable=null;state.ipRecords=[];state.activeRecord=null;
    state.rawCache=null;state.rawQuery='';state.rawPage=1;
    state.interfaceTree=null;state.interfaceNodes=new Map();state.collapsedInterfaces=new Set();state.searchCollapsedInterfaces=new Set();
    state.ruleFrom='';state.ruleTo='';state.mapQuery='';state.mapZone='';state.mapCollapsed=new Set();state.mapSearchCollapsed=new Set();state.mapOpen=new Set();state.showUnassigned=false;state.drawerHistory=[];state.technicalOpen=false;
    if(window.SWDesktop)window.SWDesktop.setLoaded(false);
    state.view='overview';state.globalQuery='';el.global.value='';state.scope='';state.showEmpty=false;state.categoryTabs={};
    if(el.drawer.open)el.drawer.close();if(el.modal.open)el.modal.close();render();toast('Workspace cleared.');
  }
  document.addEventListener('click',function(event){
    var t=event.target.closest('button,a,tr[data-record],tr[data-diff-key],.related-setting[data-record],[data-overview-header]');
    if(!t||t.disabled)return;
    if(t.hasAttribute('data-gs-exit')){exitGlobalSearch();return;}
    if(t.hasAttribute('data-gs-return')){returnGlobalSearch();return;}
    if(t.hasAttribute('data-gs-open')){globalSearchDestination(Number(t.dataset.gsOpen),Number(t.dataset.gsDestination));return;}
    if(t.hasAttribute('data-gs-page')){state.search.page=Number(t.dataset.gsPage);state.search.scroll=0;renderContent();el.content.querySelector('.gs-results')?.focus();return;}
    if(t.hasAttribute('data-gs-occurrence')){var s=state.search,r=s.results[Number(t.dataset.gsOccurrence)],box=el.content.querySelector('.gs-results'),scroll=box.scrollTop;s.occurrences[r.id]=Math.max(0,Math.min(r.matches.length-1,(s.occurrences[r.id]||0)+Number(t.dataset.gsStep)));renderContent();el.content.querySelector('.gs-results').scrollTop=scroll;return;}
    if(t.hasAttribute('data-gs-target-step')){var s=state.search,index=s.target.index,r=s.results[index],n=(s.occurrences[r.id]||0)+Number(t.dataset.gsTargetStep);if(n<0){index--;if(index<0)return;r=s.results[index];n=r.matches.length-1;}else if(n>=r.matches.length){index++;if(index>=s.results.length)return;r=s.results[index];n=0;}s.occurrences[r.id]=n;globalSearchDestination(index,index===s.target.index?s.target.destination:0);return;}

    if(t.hasAttribute('data-overview-toggle')||t.hasAttribute('data-overview-header')){var key=t.getAttribute('data-overview-toggle')||t.getAttribute('data-overview-header');if(state.overviewCollapsed.has(key))state.overviewCollapsed.delete(key);else state.overviewCollapsed.add(key);var scroll=el.content.scrollTop;renderContent();el.content.scrollTop=scroll;document.getElementById('overview-toggle-'+key)?.focus({preventScroll:true});return;}
    if(t.hasAttribute('data-finding')){var id=t.getAttribute('data-finding');state.findingsQuery='';state.findingsSeverity='all';state.findingsArea='all';state.findingsKind='all';state.findingsLimit=Math.max(40,configurationFindings().findIndex(function(f){return f.id===id;})+1);view('findings');document.getElementById(id)?.scrollIntoView?.({block:'start'});return;}
    if(t.hasAttribute('data-review-format')){exportReview(t.getAttribute('data-review-format'));return;}
    if(t.hasAttribute('data-copy-finding')){var f=configurationFindings().find(function(f){return f.id===t.getAttribute('data-copy-finding');});if(f)copyText(findingText(f));return;}
    if(t.hasAttribute('data-copy-value')){copyText(t.getAttribute('data-copy-value'));return;}
    if(t.hasAttribute('data-compare-mode')){state.compareModeState[state.compareMode]={query:state.query,filter:state.filter,compareCategory:state.compareCategory,page:state.page};state.compareMode=t.getAttribute('data-compare-mode');Object.assign(state,state.compareModeState[state.compareMode]||{query:'',filter:'all',compareCategory:'all',page:1});renderContent();return;}
    if(t.hasAttribute('data-comparison-record')){showComparisonRecord(t.getAttribute('data-comparison-record'),t.getAttribute('data-comparison-side'));return;}
    if(t.hasAttribute('data-section-parent')){view(t.getAttribute('data-section-parent'),{subsection:t.getAttribute('data-section-child')});return;}
    if(t.hasAttribute('data-related-more')){var key=relatedSettingsKey(),settings=(state.relatedSettings||(state.relatedSettings={}))[key]||{};settings.open=true;settings.limits=settings.limits||{};var group=t.getAttribute('data-related-more');settings.limits[group]=(settings.limits[group]||20)+20;state.relatedSettings[key]=settings;var scroll=el.content.scrollTop;renderContent();el.content.scrollTop=scroll;return;}
    if(t.hasAttribute('data-map-toggle')){toggleMapItem(t.getAttribute('data-map-toggle'));renderContent();document.getElementById('map-toggle-'+id)?.focus({preventScroll:true});return;}
    if(t.hasAttribute('data-rules-from')||t.hasAttribute('data-rules-to')){if(t.hasAttribute('data-rule-scope'))state.scope=t.getAttribute('data-rule-scope');openRules(t.getAttribute('data-rules-from'),t.getAttribute('data-rules-to'));return;}
    if(t.hasAttribute('data-toggle-interface')){var id=t.getAttribute('data-toggle-interface'),collapsed=state.query.trim()||state.filter!=='all'?state.searchCollapsedInterfaces:state.collapsedInterfaces;if(collapsed.has(id))collapsed.delete(id);else collapsed.add(id);renderContent();document.getElementById('toggle-'+id)?.focus({preventScroll:true});return;}
    if(t.hasAttribute('data-record')){showRecord(t.getAttribute('data-record'));return;}
    if(t.hasAttribute('data-diff-key')){showDiff(t.getAttribute('data-diff-key'));return;}
    if(t.hasAttribute('data-native-section')){state.nativeSection=t.getAttribute('data-native-section');state.nativeSourceOpen=false;renderContent();return;}
    if(t.hasAttribute('data-wan-tab')){var tab=t.getAttribute('data-wan-tab');view('sdwan',{subsection:['checks','thresholds','settings'].includes(tab)?'related':tab});return;}
    if(t.hasAttribute('data-view')){view(t.getAttribute('data-view'));return;}
    if(t.hasAttribute('data-zone')){view('interfaces');state.filter=t.getAttribute('data-zone');renderContent();return;}
    if(t.hasAttribute('data-map-tab')){state.overviewTab=t.getAttribute('data-map-tab');renderContent();return;}
    if(t.hasAttribute('data-matrix-src')){view('policies',{matrix:{source:t.getAttribute('data-matrix-src'),destination:t.getAttribute('data-matrix-dst')}});return;}
    if(t.hasAttribute('data-sort')){var key=t.getAttribute('data-sort');state.sortDir=state.sortKey===key?-state.sortDir:1;state.sortKey=key;state.page=1;renderContent();return;}
    if(t.hasAttribute('data-page')){state.page=Number(t.getAttribute('data-page'));renderContent();return;}
    if(t.hasAttribute('data-raw-page')){state.rawPage=Number(t.getAttribute('data-raw-page'));renderContent();return;}
    if(t.hasAttribute('data-export-format')){doExport(t.getAttribute('data-export-format'));return;}
    if(t.hasAttribute('data-unused-section')){var section=t.getAttribute('data-unused-section'),sections=isGlanceSection(section)?state.hiddenGlanceSections:state.unusedSections;if(sections.has(section))sections.delete(section);else sections.add(section);state.page=1;renderContent();return;}
    if(t.hasAttribute('data-report-ports')||t.hasAttribute('data-report-findings')){var key=t.hasAttribute('data-report-ports')?'ports':'findings';state.reportOptions[key]=t.getAttribute('data-report-'+key);t.parentNode.querySelectorAll('button').forEach(function(b){var on=b===t;b.classList.toggle('primary',on);b.setAttribute('aria-pressed',String(on));});return;}
    if(t.hasAttribute('data-rules-set')){var pair=t.getAttribute('data-rules-set').split(':');ownRulesReadForm();state.rulesForm[pair[0]]=pair[1];renderContent();return;}
    if(t.hasAttribute('data-rule-delete')||t.hasAttribute('data-note-delete')){var kind=t.hasAttribute('data-rule-delete')?'rules':'notes',id=t.getAttribute(kind==='rules'?'data-rule-delete':'data-note-delete'),next=Object.assign({},state.ownRules);next[kind]=next[kind].filter(function(x){return x.id!==id;});ownRulesSave(next,kind==='rules'?'Rule removed.':'Lifecycle note removed.');return;}
    var action=t.getAttribute('data-action');
    if(action==='app-settings')showAppSettings();
    else if(action==='report-options')showReportOptions();
    else if(action==='trouble-run')troubleRun();
    else if(action==='plan-run')planRun();
    else if(action==='rule-add')ownRuleAdd('rule');
    else if(action==='note-add')ownRuleAdd('note');
    else if(action==='rules-export'){download(window.SWOwnRules.serialize(state.ownRules),'Config_Inspector_rules.json','application/json;charset=utf-8');toast('Rules exported.');}
    else if(action==='rules-import'){var picker=document.getElementById('rules-import-file');if(picker){picker.value='';picker.click();}}
    else if(action==='update-settings')showUpdateSettings();
    else if(action==='update-details')showUpdateSettings(false);
    else if(['update-check','update-download','update-later'].includes(action))updateAction(action);
    else if(action==='update-review')reviewUpdate();
    else if(action==='update-install')installUpdate();
    else if(action==='storage-choose'||action==='storage-default')runStorageAction(action);
    else if(action==='storage-clear-cache'){var cleared=clearSpecificationCache(false);appSettingsState.message=cleared?'Downloaded specifications were cleared. Use Refresh or import a configuration to download them again.':'Specifications were removed from memory, but stored data could not be deleted. Check your storage permissions.';appSettingsState.error=!cleared;renderAppSettings();}
    else if(action==='toggle-hardware-scale'){var chassis=t.closest('.hardware-chassis'),expanded=chassis.classList.toggle('is-enlarged');t.setAttribute('aria-pressed',String(expanded));t.textContent=expanded?'Fit width':'Enlarge';}
    else if(action==='identify-hardware')showHardwareIdentification(t);
    else if(action==='save-hardware-model'||action==='reset-hardware-model')applyHardwareIdentification(action==='reset-hardware-model');
    else if(action==='storage-confirm-delete')confirmStoredDataDeletion();
    else if(action==='storage-delete-all')deleteStoredAppData();
    else if(action==='import')showImport('primary');
    else if(action==='paste-settings'){showImport('primary');document.getElementById('paste-config')?.focus();}
    else if(action==='auto-specs'&&window.SWDeviceSpecs){var specs=window.SWDeviceSpecs.manager;specs.setEnabled(!specs.enabled());if(specs.enabled())specs.refresh(state.model,false);renderContent();}
    else if(action==='refresh-specs'&&window.SWDeviceSpecs)window.SWDeviceSpecs.manager.refresh(state.model,true);
    else if(action==='open-file')chooseImportFiles();
    else if(action==='recent-open')openRecent(t.getAttribute('data-recent-id'));
    else if(action==='recent-remove'){if(recentFiles)recentFiles.remove(t.getAttribute('data-recent-id')).then(refreshRecent,refreshRecent);}
    else if(action==='recent-clear'){if(recentFiles)recentFiles.clear().then(refreshRecent,refreshRecent);}
    else if(action==='compare-loaders-toggle'){state.compareLoadersCollapsed=!state.compareLoadersCollapsed;el.content.classList.toggle('compare-loaders-collapsed',state.compareLoadersCollapsed);t.setAttribute('aria-expanded',String(!state.compareLoadersCollapsed));t.textContent=state.compareLoadersCollapsed?'Show inputs':'Hide inputs';}
    else if(action==='compare-clear-left'){state.compareLeftCleared=true;renderContent();}
    else if(action==='compare-clear-right'){state.comparison=null;renderContent();}
    else if(action==='compare-swap'){var previous=comparisonLeftModel(),next=state.comparison;if(next)activateComparisonLeft(next);else state.compareLeftCleared=true;state.comparison=previous;state.page=1;render();}
    else if(action==='compare-use-imported')showImportedComparison(t.getAttribute('data-comparison-side'));
    else if(action==='compare-select-imported')selectImportedComparison(t.getAttribute('data-imported-index'));
    else if(action==='compare-import')showImport('comparison');
    else if(action==='compare-left')showImport('compare-left');
    else if(action==='choose-file')document.getElementById(state.importTarget==='comparison'?'compare-file':state.importTarget==='compare-left'?'compare-left-file':'import-file').click();
    else if(action==='import-paste'){var text=document.getElementById('paste-config').value;if(new Blob([text]).size>25*1024*1024)importError('Pasted content exceeds the 25 MB limit.');else importText(text,'Pasted configuration');}
    else if(action==='close-modal'){if(!state.busy)el.modal.close();}
    else if(action==='close-drawer'){if(state.search&&state.search.target&&state.search.target.kind==='object')returnGlobalSearch();else el.drawer.close();}
    else if(action==='drawer-back'&&state.drawerHistory.length)showRecord(state.drawerHistory.pop(),true);
    else if(action==='export')showExportModal();
    else if(action==='export-center'){el.modal.close();view('exports');}
    else if(action==='copy-findings')copyText(filteredFindings().map(findingText).join('\n\n'));
    else if(action==='export-review')showReviewExport();
    else if(action==='refresh-review'){invalidateGlobalSearch(false);state.review=reviewFor(state.model);renderNav();renderContent();toast('Configuration review updated.');}
    else if(action==='more-findings'){state.findingsLimit+=40;renderContent();}
    else if(action==='toggle-section-source'){var key=sectionSourceKey();if(state.sourceSections.has(key))state.sourceSections.delete(key);else state.sourceSections.add(key);renderHeading();renderContent();var src=el.content.querySelector('.section-source');if(src)src.scrollIntoView({block:'start'});}
    else if(action==='copy-section-source')copyText(window.SWImporters.sectionConfigurationText(state.model,contextSourceSpec().rows,state.hideSensitive).text);
    else if(action==='copy-native-source')copyText(nativeSectionSource(selectedNativeSection()).text);
    else if(action==='table-csv'||action==='related-csv')exportTable();
    else if(action==='raw-clear'){state.rawQuery='';state.rawPage=1;renderContent();}
    else if(action==='raw-wrap'){state.rawWrap=!state.rawWrap;preserveInput(renderContent);}
    else if(action==='raw-copy')copyText(configurationText().text);
    else if(action==='raw-download')download(configurationText().text,basename()+'_configuration'+(state.hideSensitive?'_redacted':'')+'.txt','text/plain;charset=utf-8');
    else if(action==='toggle-sensitive')toggleSensitive();
    else if(action==='change-summary')showChangeSummary();
    else if(action==='copy-change-summary'){if(state.changeSummaryText)copyText(state.changeSummaryText);}
    else if(action==='download-change-summary'){if(state.changeSummaryText)download(state.changeSummaryText,'change_summary_'+basename()+'.txt','text/plain;charset=utf-8');}
    else if(action==='more-fields'){state.drawerLimit+=200;renderDrawer();}
    else if(action==='copy-record-source'&&state.activeRecord)copyText(window.SWImporters.recordConfigurationText(state.model,state.activeRecord,state.hideSensitive).text);
    else if(action==='record-source'&&state.activeRecord){state.rawQuery=state.activeRecord.name;state.rawPage=1;el.drawer.close();view('plaintext');}
    else if(action==='copy-readable-details'&&state.activeRecord){var r=state.activeRecord,d=friendlyDetails(r),lines=[recName(r),d.lead,d.comment].concat(r.aclEntries?r.aclEntries.map(function(e){return (e.sequence?'Sequence '+e.sequence:'Entry '+e.order)+': '+e.action+' / '+e.match;}):[],r.aclBindings?r.aclBindings.map(function(b){return 'Attached to '+b.interface+' / '+b.direction;}):[],d.notes,d.facts.map(function(f){return f.label+': '+f.value+(f.preview?' / '+f.preview:'');}),filterCategoryText(r));state.model.records.forEach(function(other){var roles=relationshipRoles(other,r);if(roles.length)lines.push(relationshipTitle(other)+'\n'+relationshipUse(roles)+'\n'+relationshipPreview(other));});copyText(lines.filter(Boolean).join('\n'));}
    else if(action==='copy-record'&&state.activeRecord)copyText(state.activeRecord.fields.map(function(e){return e.key+'='+C.redactValue(e.key,e.value,state.hideSensitive);}).join('\n'));
    else if(action==='copy-summary'&&state.activeRecord){var r=state.activeRecord,d=friendlyDetails(r);copyText(recName(r)+'\n'+d.lead+(d.comment?'\n'+d.comment:'')+(d.notes.length?'\n'+d.notes.join('\n'):'')+'\n\n'+d.facts.map(function(f){return f.label+': '+f.value+(f.preview?' ('+f.preview+')':'');}).join('\n'));}
    else if(action==='help')showHelp();
    else if(action==='import-coverage')showCoverage();
    else if(action==='coverage-originals'){el.modal.close();view('raw');}
    else if(action==='unparsed-details')openModal(modalHeader('Unparsed fragments','Original content follows the sensitive-values setting.')+'<div class="modal-body"><pre class="original-fragments">'+h(state.hideSensitive?'Content is hidden. Use the sensitive-values control to inspect it.':state.model.unparsed.map(function(p){return p.position+': '+p.text;}).join('\n'))+'</pre></div><div class="modal-foot"><button class="button" data-action="close-modal">Close</button></div>');
    else if(action==='demo')loadDemo();
    else if(action==='clear')clearWorkspace();
    else if(action==='workspace-save')showSaveWorkspace();
    else if(action==='workspace-save-confirm')saveWorkspaceFile();
    else if(action==='visio-check-download')visioCheckDownload();
    else if(action==='menu')el.sidebar.classList.toggle('open');
    else if(action==='clear-matrix'){state.ruleFrom='';state.ruleTo='';state.page=1;renderContent();}
    else if(action==='swap-rule-zones'){var from=state.ruleFrom;state.ruleFrom=state.ruleTo;state.ruleTo=from;state.page=1;renderContent();}
    else if(action==='reset-table-filters'){state.query='';state.filter='all';state.ipVersionFilter='all';state.ruleFrom='';state.ruleTo='';state.page=1;renderContent();}
    else if(action==='reset-map-filters'){state.mapQuery='';state.mapZone='';state.mapSearchCollapsed=new Set();renderContent();}
    else if(action==='toggle-unassigned'){state.showUnassigned=!state.showUnassigned;renderContent();}
    else if(action==='expand-interfaces'||action==='collapse-interfaces'){
      var collapsed=state.query.trim()||state.filter!=='all'?state.searchCollapsedInterfaces:state.collapsedInterfaces;
      if(action==='expand-interfaces')collapsed.clear();else state.interfaceTree.nodes.forEach(function(n){if(n.children.length)collapsed.add(n.record.id);});renderContent();
    }
    else if(action==='clear-interface-filter'){state.query='';state.filter='all';state.page=1;state.searchCollapsedInterfaces=new Set();renderContent();}
    else if(action==='demo-compare'){
      var text=window.SWDemo.sample().replace('policyEnabled_10=0','policyEnabled_10=1').replace('routePolicyMetric_3=30','routePolicyMetric_3=40');
      text=text.split('&').filter(function(s){return !s.startsWith('exampleUnmappedFeature=');}).join('&')+'&dnsTertiaryServer=9.9.9.9';
      state.comparison=C.parse(btoa(text)+'&&',{demo:true,filename:'Example_Branch_Revised.exp'});renderContent();
    }
  });

function configTree(it){
 const node=n=>({n,fields:[],children:[]}),root=node(it.n),add=(p,k,v)=>p.fields.push([k,v]);
 const object=(value,n)=>{const p=node(n);if(value!==null&&typeof value==='object'){const entries=Object.entries(value);if(!entries.length)add(p,'Value',Array.isArray(value)?'(empty list)':'(empty object)');for(const [k,v] of entries){const label=Array.isArray(value)?'Item '+(Number(k)+1):k;if(v!==null&&typeof v==='object'){if(Array.isArray(v)&&v.every(x=>x===null||typeof x!=='object'))add(p,label,v.length?v:'(empty list)');else p.children.push(object(v,label))}else add(p,label,v)}}else add(p,'Value',value);return p};
 if(Object.prototype.hasOwnProperty.call(it,'value'))return object(it.value,it.n);
 if(it.element){const xml=el=>{const p=node(el.tagName+(el.getAttribute('name')?' ['+el.getAttribute('name')+']':''));for(const a of el.attributes)add(p,'@'+a.name,a.value);for(const c of el.childNodes){if(c.nodeType===1){if(!c.children.length&&!c.attributes.length)add(p,c.tagName,c.textContent);else p.children.push(xml(c))}else if((c.nodeType===3||c.nodeType===4)&&c.textContent.trim())add(p,'Text',c.textContent.trim())}if(!p.fields.length&&!p.children.length)add(p,'Value','(empty element)');return p};return xml(it.element)}
 if(it.kv?.length){root.fields.push(...it.kv);return root}
 const text=(it.ln||[]).join('\n'),lines=text.split(/\r?\n/),stack=[root];
 const words=s=>(s.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\S+/g)||[]).map(w=>/^(["']).*\1$/.test(w)?w.slice(1,-1):w);
 const field=(p,s)=>{const eq=s.match(/^([^=]+?)\s*=\s*(.*)$/);if(eq){const w=words(eq[2]);add(p,eq[1].trim(),w.length?w:['']);return}const w=words(s),op=w.shift();if(!op)return;if(op==='unset'){add(p,w.join(' '),'Explicitly unset');return}if(op==='set'){const k=w.shift();add(p,k||'Set',w.length?w:'Configured');return}if(op==='no'){add(p,w.join(' '),'Negated (no)');return}if(op==='ip'&&['address','helper-address','route','default-gateway'].includes(w[0])){add(p,'ip '+w.shift(),w.length?w:'Configured');return}add(p,op,w.length?w:'Configured')};
 if(lines.some(l=>/^\s*config\s+/.test(l))){for(const raw of lines){const s=raw.trim();if(!s||/^[#!]/.test(s))continue;const p=stack.at(-1);if(/^(config|edit)\s/.test(s)){const child=node(s.replace(/^(config|edit)\s+/,''));child.kind=s.split(' ')[0];p.children.push(child);stack.push(child)}else if(s==='next'){while(stack.length>1&&stack.at(-1).kind!=='edit')stack.pop();if(stack.length>1)stack.pop()}else if(s==='end'){while(stack.length>1&&stack.at(-1).kind==='edit')stack.pop();if(stack.length>1)stack.pop()}else field(p,s)}}
 else if(lines.some(l=>/^\s*(set|delete|activate|deactivate)\s+/.test(l))){for(const raw of lines){const s=raw.trim();if(!s||/^[#!]/.test(s))continue;const w=words(s),op=w.shift();if(op==='set'){if(w.length>1)add(root,w.slice(0,-1).join(' '),w.at(-1));else add(root,w.join(' '),'Configured')}else if(['delete','activate','deactivate'].includes(op))add(root,w.join(' '),op==='delete'?'Deleted':op==='activate'?'Activated':'Deactivated');else field(root,s)}}
 else if(/\{/.test(text)&&/\}/.test(text)){
 // Split structural delimiters only outside quoted strings and comments.
 let buffer='',quote='',escape=false,comment=false;const flush=()=>{const v=buffer.trim();buffer='';if(v)field(stack.at(-1),v)};
 for(const c of text){if(comment){if(c==='\n')comment=false;else continue}if(quote){buffer+=c;if(escape)escape=false;else if(c==='\\')escape=true;else if(c===quote)quote='';continue}if(c==='"'||c==="'"){quote=c;buffer+=c}else if(c==='#'){comment=true}else if(c==='{'){const child=node(buffer.trim()||'Group');buffer='';stack.at(-1).children.push(child);stack.push(child)}else if(c==='}'){flush();if(stack.length>1)stack.pop()}else if(c===';'||c==='\n')flush();else buffer+=c}flush();
 }else{for(const raw of lines){const s=raw.trim();if(!s||/^[!;#]/.test(s))continue;if(/^\[[^\]]+\]$/.test(s)){const child=node(s.slice(1,-1));root.children.push(child);stack.splice(1,stack.length,child);continue}if(/^(exit|end|next)$/.test(s)){stack.splice(1);continue}if(!/^\s/.test(raw)&&/^(vlan|interface)\s+/.test(s)){const child=node(s);root.children.push(child);stack.splice(1,stack.length,child);continue}field(stack.at(-1),s)}}
 let result=root;while(!result.fields.length&&result.children.length===1)result=result.children[0];return result;
}

  function inspectorTreeFields(node){
    return (node.fields.length?'<dl>'+node.fields.map(function(pair){return '<dt>'+h(readableKey(pair[0]))+'</dt><dd>'+copyValue(Array.isArray(pair[1])?pair[1].join(' '):String(pair[1]),'setting')+'</dd>';}).join('')+'</dl>':'')+node.children.map(function(child){return '<section class="inspector-setting-group"><h4>'+h(child.n)+'</h4>'+inspectorTreeFields(child)+'</section>';}).join('');
  }
  function overviewRoutes(){
    return records('routes').filter(function(r){return recordTab(r)==='routes'&&hasDetailValue(r.summary.destination);});
  }
  function routeCards(){
    var rows=overviewRoutes();if(!rows.length)return '';
    function value(r,key,type){var v=r.summary[key];if(!usefulDetailFact(r,key,v))return '';var ref=type?C.resolve(state.model,type,v,r.summary.ipVersion,r.scope):null;return ref?recName(ref):String(v);}
    function cell(label,v){return hasDetailValue(v)?'<span><small>'+h(label)+'</small><strong>'+h(v)+'</strong></span>':'';}
    return overviewSection('routecards','<section class="panel"><div class="panel-head"><h2 class="panel-title">Configured routes</h2><button class="quiet-button" data-overview-routes>View all ('+rows.length+')</button></div><div class="route-cards">'+rows.slice(0,12).map(function(r){var s=r.summary;return '<button class="route-card" data-record="'+h(r.id)+'">'+cell('Destination',value(r,'destination','addresses'))+cell('Next hop',value(r,'gateway','addresses')||value(r,'primaryGateway','routes')||value(r,'configuredGateways'))+cell('Interface',value(r,'interface','interfaces'))+(s.status==='Disabled'?cell('State','Disabled'):'')+(r.scope&&r.scope!=='global'?'<small>'+h(r.scope)+'</small>':'')+'</button>';}).join('')+'</div></section>');
  }
  document.addEventListener('click',function(event){if(event.target.closest('[data-overview-routes]')){state.categoryTabs.routes='routes';view('routes');}});
  // Site map and supplementary data controls.
  // Zoom around a point (wheel, buttons) by resizing the SVG and keeping that point fixed.
  // Clickable devices and addresses. A device name or address shown in a table, side
  // panel or details row links to what the app knows about it: an open configuration
  // (at the named interface when there is one), otherwise the imported device details.
  // Applied to each rendered page, drawer and dialog.
  var entityCache={key:''};
  function entityIndex(){
    var key=workspace.length+'|'+evidenceSets.length+'|'+workspace.map(function(m){return m.meta.name;}).join(',');if(entityCache.key===key)return entityCache;
    var X=SE(),devices=new Map(),ips=new Map(),aliases=new Map();
    function alias(name,k){name=String(name||'').trim();if(name.length>=3&&!/^\d+$/.test(name)&&!aliases.has(name.toLowerCase()))aliases.set(name.toLowerCase(),k);}
    workspace.forEach(function(m){var n=String(m.meta.name||''),k=X.deviceKey(n);if(!k)return;devices.set(k,{name:n,model:m});alias(n,k);
      (m.categories.interfaces||[]).forEach(function(r){(r.addresses||[]).forEach(function(a){var ip=String(a&&a.ip||'').split('/')[0];if(!/^\d+\.\d+\.\d+\.\d+$/.test(ip))return;var had=ips.get(ip);if(!had)ips.set(ip,{key:k,iface:r.name});else if(had.key!==k)had.ambiguous=true;});});});
    evidenceDeviceInfo().forEach(function(d,k){if(!devices.has(k)){if(d.generic||!(d.ips&&d.ips.length||d.model||d.type))return;devices.set(k,{name:d.name});}alias(d.name,k);(d.ips||[]).forEach(function(ip){if(!ips.has(ip))ips.set(ip,{key:k});});});
    var names=Array.from(aliases.keys()).sort(function(a,b){return b.length-a.length;}).map(function(n){return n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');});
    entityCache={key:key,devices:devices,ips:ips,aliases:aliases,re:new RegExp((names.length?'(?<![A-Za-z0-9_.-])('+names.join('|')+')(?![A-Za-z0-9_-])|':'')+'(?<![\\d.])(\\d{1,3}(?:\\.\\d{1,3}){3})(?![\\d.]*\\d)','gi')};
    return entityCache;
  }
  var ENTITY_CELLS='td,th[scope="row"],.device-info-row > :last-child,.detail-cell,.site-link-row,.live-panel li,dd',ENTITY_SKIP='button,a,input,select,textarea,code,pre,svg,label,summary,.entity-link,[data-copy-value],.workspace-tabs,.notice,.stc-root,.raw-source,.source-block';
  function linkifyEntities(root){
    if(!root||!root.querySelectorAll||['compare','plaintext','raw'].indexOf(state.view)>=0&&root===el.content)return;var idx=entityIndex();if(!idx.devices.size)return;
    var X=SE(),self=state.model?X.deviceKey(state.model.meta.name):'',cells=root.querySelectorAll(ENTITY_CELLS),budget=4000;
    for(var c=0;c<cells.length&&budget>0;c++){var walker=document.createTreeWalker(cells[c],NodeFilter.SHOW_TEXT,null),nodes=[],n;while((n=walker.nextNode())&&budget-->0)if(n.nodeValue.trim().length>=3&&!(n.parentElement&&n.parentElement.closest(ENTITY_SKIP)))nodes.push(n);
      nodes.forEach(function(node){var text=node.nodeValue,re=idx.re,m,last=0,frag=null;re.lastIndex=0;
        while((m=re.exec(text))){var kind=m[1]?'device':'ip',value=m[1]||m[2],target,iface='',end=m.index+m[0].length;
          if(kind==='device'){var k=idx.aliases.get(value.toLowerCase());target=idx.devices.get(k);var tail=text.slice(end).match(/^\s+\/\s+([^(),\n]+?)(?=\s*\(|\s*,|\s*$)/);if(tail)iface=tail[1].trim();if(!target||k===self&&!iface)continue;}
          else{target=idx.ips.get(value);if(!target||target.ambiguous||target.key===self&&['site','evidence','sitemap','search','netdiagram'].indexOf(state.view)<0)continue;}
          frag=frag||document.createDocumentFragment();frag.appendChild(document.createTextNode(text.slice(last,m.index)));
          var b=document.createElement('button');b.type='button';b.className='entity-link';b.setAttribute('data-entity',kind);b.setAttribute('data-entity-value',value);if(iface)b.setAttribute('data-entity-interface',iface);
          var own=idx.devices.get(kind==='ip'?target.key:idx.aliases.get(value.toLowerCase()));b.title=own&&own.model?'Open '+own.name+(iface?' at '+iface:kind==='ip'&&target.iface?' at '+target.iface:''):'Show '+(own?own.name:value)+' details';b.textContent=value;frag.appendChild(b);last=end;}
        if(frag){frag.appendChild(document.createTextNode(text.slice(last)));node.parentNode.replaceChild(frag,node);}});}
  }
  function findInterfaceRecord(model,name){var want=String(name||'').toLowerCase().replace(/[\s_-]+/g,'');return (model.categories.interfaces||[]).find(function(r){return String(r.name||'').toLowerCase().replace(/[\s_-]+/g,'')===want;})||null;}
  function openEntity(t){
    var idx=entityIndex(),kind=t.getAttribute('data-entity'),value=t.getAttribute('data-entity-value'),key=kind==='ip'?(idx.ips.get(value)||{}).key:idx.aliases.get(String(value).toLowerCase()),dev=idx.devices.get(key);if(!dev)return;
    var iface=t.getAttribute('data-entity-interface')||(kind==='ip'?(idx.ips.get(value)||{}).iface:'')||'';
    if(el.modal&&el.modal.open)el.modal.close();
    if(!dev.model){showNeighbor(dev.name);return;}
    if(dev.model!==state.model)setModel(dev.model);
    var rec=iface&&findInterfaceRecord(dev.model,iface);
    if(rec){view('interfaces');showRecord(rec.id);}else if(state.view!=='overview')view('overview');
  }
  document.addEventListener('click',function(event){var t=event.target.closest&&event.target.closest('.entity-link');if(!t)return;event.preventDefault();event.stopPropagation();openEntity(t);},true);
  var entityTimer=null;
  function watchEntities(){if(typeof MutationObserver!=='function')return;var obs=new MutationObserver(function(){clearTimeout(entityTimer);entityTimer=setTimeout(function(){obs.disconnect();try{[el.content,el.drawer,el.modal].forEach(linkifyEntities);}finally{[el.content,el.drawer,el.modal].forEach(function(x){if(x)obs.observe(x,{childList:true,subtree:true});});}},60);});[el.content,el.drawer,el.modal].forEach(function(x){if(x)obs.observe(x,{childList:true,subtree:true});});}
  watchEntities();
  document.addEventListener('click',function(event){if(state.view!=='netdiagram')return;var t=event.target.closest('[data-nds-page],[data-nds-save]');if(!t)return;event.preventDefault();
    if(t.hasAttribute('data-nds-save')){ndsSave(t.getAttribute('data-nds-save'));return;}
    nds.page=Number(t.getAttribute('data-nds-page'))||0;state.ndsFit=true;renderContent();var tab=el.content.querySelector('.nds-tab.active');if(tab&&tab.scrollIntoView)tab.scrollIntoView({block:'nearest',inline:'nearest'});});
  document.addEventListener('change',function(event){var t=event.target;if(t.id!=='nds-aps'&&t.id!=='nds-others')return;if(t.id==='nds-aps')nds.aps=t.checked;else nds.others=t.checked;renderContent();});
  function siteMapBox(){return el.content.querySelector('.site-map-scroll');}
  // Zoom for the site map and the network diagram (each keeps its own level).
  function zoomKey(box){return box&&box.classList.contains('nds-scroll')?'ndsZoom':'siteMapZoom';}
  function applySiteZoom(z,cx,cy,box){box=box||siteMapBox();var svg=box&&box.querySelector('svg[data-w]');if(!svg)return;var key=zoomKey(box);z=Math.max(key==='siteMapZoom'?0.2:0.05,Math.min(key==='ndsZoom'?6:2.5,z));var old=state[key]||1;if(cx==null)cx=box.clientWidth/2;if(cy==null)cy=box.clientHeight/2;var px=(box.scrollLeft+cx)/old,py=(box.scrollTop+cy)/old;state[key]=z;svg.setAttribute('width',Math.round(Number(svg.dataset.w)*z));svg.setAttribute('height',Math.round(Number(svg.dataset.h)*z));box.scrollLeft=px*z-cx;box.scrollTop=py*z-cy;var label=box.parentElement&&box.parentElement.querySelector('.zoom-level');if(label)label.textContent=Math.round(z*100)+'%';}
  function fitSiteZoom(box){box=box||siteMapBox();var svg=box&&box.querySelector('svg[data-w]');if(!svg)return;applySiteZoom(Math.min(box.clientWidth/Number(svg.dataset.w),box.clientHeight/Number(svg.dataset.h))*0.98,null,null,box);box.scrollLeft=0;box.scrollTop=0;}
  document.addEventListener('click',function(event){var t=event.target.closest('[data-sitemap-zoom]');if(!t)return;var view=t.closest('.site-map-viewport'),box=view&&view.querySelector('.site-map-scroll'),z=state[zoomKey(box)]||1,a=t.getAttribute('data-sitemap-zoom');if(a==='in')applySiteZoom(z*1.2,null,null,box);else if(a==='out')applySiteZoom(z/1.2,null,null,box);else if(a==='fit')fitSiteZoom(box);else applySiteZoom(1,null,null,box);});
  document.addEventListener('wheel',function(event){var box=event.target.closest&&event.target.closest('.site-map-scroll');if(!box)return;event.preventDefault();var r=box.getBoundingClientRect();applySiteZoom((state[zoomKey(box)]||1)*Math.exp(-event.deltaY*0.0015),event.clientX-r.left,event.clientY-r.top,box);},{passive:false});
  var siteDrag=null;
  document.addEventListener('pointerdown',function(event){var box=event.target.closest&&event.target.closest('.site-map-scroll');if(!box||event.button!==0&&event.button!==1)return;if(event.button===1)event.preventDefault();siteDrag={box:box,x:event.clientX,y:event.clientY,left:box.scrollLeft,top:box.scrollTop,moved:false};});
  document.addEventListener('pointermove',function(event){if(!siteDrag)return;var dx=event.clientX-siteDrag.x,dy=event.clientY-siteDrag.y;if(!siteDrag.moved&&Math.abs(dx)+Math.abs(dy)<5)return;siteDrag.moved=true;siteDrag.box.classList.add('dragging');siteDrag.box.scrollLeft=siteDrag.left-dx;siteDrag.box.scrollTop=siteDrag.top-dy;event.preventDefault();});
  document.addEventListener('pointerup',function(){if(!siteDrag)return;siteDrag.box.classList.remove('dragging');var moved=siteDrag.moved;siteDrag=null;if(moved){var swallow=function(e){e.stopPropagation();e.preventDefault();document.removeEventListener('click',swallow,true);};document.addEventListener('click',swallow,true);setTimeout(function(){document.removeEventListener('click',swallow,true);},0);}});
  document.addEventListener('click',function(event){
    var t=event.target.closest('[data-neighbor-device],[data-neighbor-sitemap],[data-neighbor-open],[data-neighbor-record],[data-evidence-open]');if(!t)return;event.preventDefault();event.stopPropagation();
    if(t.hasAttribute('data-neighbor-device'))showNeighbor(t.getAttribute('data-neighbor-device'),t.getAttribute('data-neighbor-local'));
    else if(t.hasAttribute('data-neighbor-sitemap')){el.modal.close();state.siteMapSelected=t.getAttribute('data-neighbor-sitemap');view('sitemap');}
    else if(t.hasAttribute('data-neighbor-open')){el.modal.close();setModel(workspace[Number(t.getAttribute('data-neighbor-open'))]);}
    else if(t.hasAttribute('data-neighbor-record')){el.modal.close();showRecord(t.getAttribute('data-neighbor-record'));}
    else if(t.hasAttribute('data-evidence-open')){state.evidenceTab=t.getAttribute('data-evidence-open');state.evidenceQuery='';view('evidence');}
  },true);
  // Site map legend filters, map view, device panel tabs, full screen and export; the link card while pointing.
  function siteMapRerender(){var scroll=el.content.querySelector('.site-map-scroll'),left=scroll?scroll.scrollLeft:0,top=scroll?scroll.scrollTop:0,page=el.content.scrollTop;renderContent();var next=el.content.querySelector('.site-map-scroll');if(next){next.scrollLeft=left;next.scrollTop=top;}el.content.scrollTop=page;}
  document.addEventListener('click',function(event){if(state.view!=='sitemap')return;var t=event.target.closest('[data-sitemap-hide-role],[data-sitemap-hide-kind],[data-sitemap-tab],[data-sitemap-ports-all],[data-sitemap-full],[data-sitemap-export]');if(!t)return;event.preventDefault();
    if(t.hasAttribute('data-sitemap-export')){var pop=t.closest('details');if(pop)pop.open=false;exportSiteMap(t.getAttribute('data-sitemap-export'));return;}
    if(t.hasAttribute('data-sitemap-hide-role')){var r=t.getAttribute('data-sitemap-hide-role');state.siteMapHideRoles=Object.assign({},state.siteMapHideRoles);state.siteMapHideRoles[r]=!state.siteMapHideRoles[r];}
    else if(t.hasAttribute('data-sitemap-hide-kind')){var k=t.getAttribute('data-sitemap-hide-kind');state.siteMapHideKinds=Object.assign({},state.siteMapHideKinds);state.siteMapHideKinds[k]=!state.siteMapHideKinds[k];}
    else if(t.hasAttribute('data-sitemap-tab')){state.siteMapTab=t.getAttribute('data-sitemap-tab');state.siteMapPortsAll=false;}
    else if(t.hasAttribute('data-sitemap-ports-all'))state.siteMapPortsAll=true;
    else if(t.hasAttribute('data-sitemap-full')){state.siteMapFull=!state.siteMapFull;renderContent();var b=el.content.querySelector('[data-sitemap-full]');if(b)b.focus();return;}
    siteMapRerender();var again=el.content.querySelector(t.hasAttribute('data-sitemap-hide-role')?'[data-sitemap-hide-role="'+t.getAttribute('data-sitemap-hide-role')+'"]':t.hasAttribute('data-sitemap-hide-kind')?'[data-sitemap-hide-kind="'+t.getAttribute('data-sitemap-hide-kind')+'"]':t.hasAttribute('data-sitemap-tab')?'[data-sitemap-tab="'+t.getAttribute('data-sitemap-tab')+'"]':'');if(again)again.focus();});
  document.addEventListener('keydown',function(event){if(event.key==='Enter'&&event.target.closest&&event.target.closest('[data-trouble-form]')){event.preventDefault();troubleRun();}});
  document.addEventListener('keydown',function(event){if(event.key==='Enter'&&event.target.closest&&event.target.closest('[data-plan-form]')){event.preventDefault();planRun();}});
  document.addEventListener('keydown',function(event){var form=event.key==='Enter'&&event.target.closest&&event.target.closest('[data-rules-form]');if(form){event.preventDefault();ownRuleAdd(form.getAttribute('data-rules-form'));}});
  document.addEventListener('change',function(event){if(event.target.matches&&event.target.matches('[data-visio-step]'))visioStepTick(event.target);});
  document.addEventListener('change',function(event){if(event.target.id==='rules-import-file'&&event.target.files&&event.target.files[0])ownRulesImport(event.target.files[0]);});
  document.addEventListener('keydown',function(event){if(event.key!=='Escape'||state.view!=='sitemap'||!state.siteMapFull||el.modal&&el.modal.open)return;var pop=el.content.querySelector('.site-map-export[open]');if(pop){pop.open=false;event.preventDefault();return;}state.siteMapFull=false;renderContent();event.preventDefault();});
  function siteCardAt(card,view,x,y){var r=view.getBoundingClientRect(),w=card.offsetWidth,hh=card.offsetHeight,left=x-r.left+16,top=y-r.top+16;if(left+w>r.width-8)left=Math.max(8,x-r.left-w-16);if(top+hh>r.height-8)top=Math.max(8,y-r.top-hh-16);card.style.left=left+'px';card.style.top=top+'px';}
  document.addEventListener('pointerover',function(event){if(state.view!=='sitemap'||!event.target.closest)return;var e=event.target.closest('.site-map .site-edge[data-sitemap-edge]'),view=e&&e.closest('.site-map-viewport'),card=view&&view.querySelector('.site-hover-card');if(!card)return;if(view.querySelector('.site-map-scroll.dragging')){card.hidden=true;return;}var key=e.getAttribute('data-sitemap-edge');if(card.getAttribute('data-for')!==key){var html=siteHoverCard(key);if(!html){card.hidden=true;return;}card.innerHTML=html;card.setAttribute('data-for',key);}card.hidden=false;siteCardAt(card,view,event.clientX,event.clientY);});
  document.addEventListener('pointermove',function(event){if(state.view!=='sitemap')return;var card=el.content.querySelector('.site-hover-card:not([hidden])');if(!card)return;var e=event.target.closest&&event.target.closest('.site-map .site-edge[data-sitemap-edge]');if(!e||event.buttons){card.hidden=true;card.removeAttribute('data-for');return;}siteCardAt(card,card.parentNode,event.clientX,event.clientY);});
  document.addEventListener('pointerout',function(event){if(state.view!=='sitemap'||!event.target.closest)return;var e=event.target.closest('.site-map .site-edge');if(!e||event.relatedTarget&&e.contains(event.relatedTarget))return;var card=el.content.querySelector('.site-hover-card');if(card){card.hidden=true;card.removeAttribute('data-for');}});
  function selectSiteNode(key){var scroll=el.content.querySelector('.site-map-scroll'),left=scroll?scroll.scrollLeft:0,top=scroll?scroll.scrollTop:0,page=el.content.scrollTop;state.siteMapSelected=state.siteMapSelected===key?'':key;renderContent();var next=el.content.querySelector('.site-map-scroll');if(next){next.scrollLeft=left;next.scrollTop=top;}el.content.scrollTop=page;if(key&&state.siteMapSelected){var node=el.content.querySelector('.site-node[data-sitemap-node="'+(window.CSS&&CSS.escape?CSS.escape(key):key)+'"]');if(node&&node.focus)node.focus({preventScroll:true});}}
  document.addEventListener('click',function(event){var e=event.target.closest('[data-sitemap-edge]');if(!e||state.view!=='sitemap'||event.target.closest('[data-sitemap-node]'))return;event.preventDefault();selectSiteNode(e.getAttribute('data-sitemap-edge'));});
  document.addEventListener('click',function(event){var t=event.target.closest('[data-sitemap-node]');if(!t||state.view!=='sitemap')return;event.preventDefault();selectSiteNode(t.getAttribute('data-sitemap-node'));});
  document.addEventListener('dblclick',function(event){var t=event.target.closest('.site-node[data-sitemap-node]');if(!t)return;var n=siteMapModel().devices.find(function(d){return d.key===t.getAttribute('data-sitemap-node');});if(n&&n.open>=0)setModel(workspace[n.open]);});
  document.addEventListener('keydown',function(event){var t=event.target.closest&&event.target.closest('.site-node[data-sitemap-node],[data-sitemap-edge]');if(!t||(event.key!=='Enter'&&event.key!==' '))return;event.preventDefault();selectSiteNode(t.getAttribute('data-sitemap-node')||t.getAttribute('data-sitemap-edge'));});
  // A menu opens toward the side with room, so it never runs under the sidebar or off screen.
  function placePop(d){var b=d&&d.querySelector('.pop-body');if(!b)return;b.style.left='';b.style.right='';var r=b.getBoundingClientRect(),c=el.content.getBoundingClientRect(),s=d.getBoundingClientRect();
    if(r.left<c.left+8){b.style.left=Math.min(0,c.left+8-s.left)+'px';b.style.right='auto';}else if(r.right>c.right-8){b.style.left='auto';b.style.right=Math.min(0,s.right-c.right+8)+'px';}}
  // Popovers close on a click elsewhere, after a download is chosen, and with Escape.
  document.addEventListener('click',function(event){var t=event.target;if(!t.closest)return;var inside=t.closest('.diagram-pop');
    el.content.querySelectorAll('.diagram-pop[open]').forEach(function(o){if(o!==inside||t.closest('.pop-item'))o.open=false;});});
  document.addEventListener('keydown',function(event){if(event.key!=='Escape'||el.modal&&el.modal.open)return;var open=el.content.querySelector('.diagram-pop[open]');if(open){open.open=false;open.querySelector('summary').focus();event.preventDefault();}});
  document.addEventListener('input',function(event){if(event.target.id!=='live-tab-query')return;state.liveQuery=event.target.value;state.evidenceLimit=100;var pos=event.target.selectionStart;renderContent();var input=document.getElementById('live-tab-query');if(input){input.focus();try{input.setSelectionRange(pos,pos);}catch(e){}}});
  document.addEventListener('input',function(event){if(event.target.id!=='evidence-query')return;state.evidenceQuery=event.target.value;state.evidenceLimit=100;var pos=event.target.selectionStart,top=el.content.scrollTop;renderContent();el.content.scrollTop=top;var input=document.getElementById('evidence-query');if(input){input.focus();try{input.setSelectionRange(pos,pos);}catch(e){}}});
  document.addEventListener('input',function(event){if(event.target.id!=='sitemap-query')return;state.siteMapQuery=event.target.value;var pos=event.target.selectionStart;renderContent();var input=document.getElementById('sitemap-query');if(input){input.focus();try{input.setSelectionRange(pos,pos);}catch(e){}}var match=el.content.querySelector('.site-node.match');if(match&&match.scrollIntoView)match.scrollIntoView({block:'nearest',inline:'center'});});
  document.addEventListener('change',function(event){
    if(event.target.id==='sitemap-access'){state.siteMapAccess=event.target.checked;renderContent();return;}
    if(event.target.id==='sitemap-view'){state.siteMapView=event.target.value;siteMapRerender();return;}
    var assign=event.target.getAttribute&&event.target.getAttribute('data-evidence-assign');if(assign){var set=evidenceSets.find(function(s){return String(s.id)===assign;});if(set){set.assigned=event.target.value===''?null:workspace[Number(event.target.value)]||null;liveCache=new Map();render();}}
  });
  function sectionNavigation(){
    if(!state.model)return '';
    return '<details class="inspector-nav-sections"><summary>Configuration sections <span>'+state.nativeSections.length+'</span></summary><input id="section-nav-query" type="search" placeholder="Find a section" aria-label="Find a configuration section">'+state.nativeSections.map(function(sec){return '<button class="nav-item" data-inspector-section="'+h(sec.id)+'">'+h(sec.name)+'<small>'+sec.fields.length+'</small></button>';}).join('')+'</details>';
  }
  document.addEventListener('input',function(e){if(e.target.id==='section-nav-query'){var q=e.target.value.toLowerCase();document.querySelectorAll('[data-inspector-section]').forEach(function(b){b.hidden=!b.textContent.toLowerCase().includes(q);});}});
  document.addEventListener('click',function(e){var t=e.target.closest('[data-inspector-section]');if(t){state.nativeSection=t.dataset.inspectorSection;state.nativeSourceOpen=false;view('sections');}});

  function renderWorkspace(){
    document.getElementById('workspace-tabs').innerHTML=workspace.length?'<div class="workspace-files" aria-label="Open configurations">'+workspace.map(function(m,i){return '<div class="workspace-file'+(m===state.model?' selected':'')+'"><button data-workspace="'+i+'" aria-pressed="'+(m===state.model)+'" title="'+h(m.meta.filename||m.meta.name)+'"><strong>'+h(m.meta.name||m.meta.filename)+'</strong><small>'+h(m.meta.vendor)+' / '+h(m.meta.filename||'Pasted configuration')+'</small></button><button data-remove-workspace="'+i+'" aria-label="Close '+h(m.meta.filename||m.meta.name)+'">'+icon('close')+'</button></div>';}).join('')+'<div class="workspace-add"><button class="button" data-action="open-file">'+icon('upload')+'Add files</button><button class="button" data-action="paste-settings">'+icon('code')+'Paste</button></div></div>':'';
  }
  async function importMany(files,target){
    if(state.busy)return;
    for(var file of (target==='comparison'||target==='compare-left'?files.slice(0,1):files)){
      await importFile(file,target);
      var error=document.getElementById('import-error');
      if(error&&!error.hidden)break;
    }
  }
  function nativeSettings(section){
    if(!section)return '';
    if(/^(aruba-aos|aruba-cx|aruba-instant-on|cisco)$/.test(state.model.meta.vendorId)){var tree=configTree({n:section.name,ln:nativeSectionSource(section).text.split('\n')});return '<h3 class="detail-label">Configured values</h3><div class="native-values native-value-card">'+inspectorTreeFields(tree)+'</div>';}
    var groups=new Map();
    section.fields.filter(function(e){return !/^@(config|edit)$/.test(e.base||'');}).forEach(function(e){var id=e.recordId||'ungrouped';if(!groups.has(id))groups.set(id,[]);groups.get(id).push(e);});
    return '<h3 class="detail-label">Configured values</h3><div class="native-values">'+Array.from(groups).map(function(pair){
      var r=recordById(pair[0]);return '<details class="native-value-card" open><summary>'+h(r?recName(r):section.name)+' <span>'+pair[1].length+' settings</span></summary><dl>'+pair[1].map(function(e){var secret=C.secretKey(e.key)||C.secretKey(e.base)||(/command|line/i.test(e.base||'')&&C.secretKey(e.value));var value=state.hideSensitive&&secret?'[REDACTED]':String(e.value??'');return '<dt title="'+h(e.key)+'">'+h(readableKey(e.base||e.key))+'</dt><dd>'+copyValue(value||'(empty value)','setting value')+'</dd>';}).join('')+'</dl></details>';
    }).join('')+'</div>';
  }
  function mapModes(){return '<div class="map-modes"><button class="button" data-map-mode="detail" aria-pressed="'+!state.compactMap+'">Detailed map</button><button class="button" data-map-mode="compact" aria-pressed="'+!!state.compactMap+'">Compact map</button></div>';}
  // ConfigLens-inspired zone grouping uses the shared, scoped Studio record model.
  function compactNetworkMap(){
    var groups=new Map();records('interfaces').forEach(function(r){var name=r.summary.zone&&r.summary.zone!=='Not specified'?zoneName(r.summary.zone,r.scope):(r.summary.ip?'Routed interfaces':'Other interfaces');var key=(r.scope||'global')+' / '+name;if(!groups.has(key))groups.set(key,{name:name,scope:r.scope,rows:[]});groups.get(key).rows.push(r);});
    var cols=[[],[]];Array.from(groups.values()).forEach(function(g){var side=/wan|untrust|outside|internet/i.test(g.name)?0:1;cols[side].push(g);});
    if(!cols[0].length&&cols[1].length>1){var all=cols[1];cols=[all.filter(function(_,i){return i%2===0;}),all.filter(function(_,i){return i%2===1;})];}
    function col(items){return '<div class="compact-groups">'+items.map(function(g){var key='compact:'+(g.scope||'global')+' / '+g.name,groupClosed=mapClosed(key);return '<section class="compact-zone'+(groupClosed?' collapsed':'')+'"><h3><button class="map-group-toggle" data-map-collapse="'+h(key)+'" aria-expanded="'+!groupClosed+'">'+icon('chevron','map-group-chevron')+'<span>'+h(g.name)+'</span><small>'+h(g.scope&&g.scope!=='global'?g.scope:'')+'</small><span class="map-group-count">'+g.rows.length+'</span></button></h3>'+(groupClosed?'':g.rows.map(function(r){var a=(r.addresses||[]).map(function(a){return a.ip+(a.mask?' / '+a.mask:'');}).join(', ')||r.summary.ip||'No static IP';return '<button data-record="'+h(r.id)+'" class="compact-interface'+(r.summary.status==='Disabled'?' disabled-port':'')+'">'+interfaceKindIcon(r)+'<span class="compact-label"><strong>'+h(r.name)+'</strong><small>'+h(a)+'</small>'+liveMapLine(r)+'</span>'+(r.summary.vlan?'<span class="chip">VLAN '+h(r.summary.vlan)+'</span>':'')+'</button>';}).join(''))+'</section>';}).join('')+'</div>';}
    return '<section class="panel"><div class="panel-head"><h2 class="panel-title">Interface and zone relationships</h2><div class="map-collapse-all"><button class="quiet-button" data-map-collapse-all="collapse">Collapse all</button><button class="quiet-button" data-map-collapse-all="expand">Expand all</button><span class="count-label">'+records('interfaces').length+' interfaces</span></div></div><div class="compact-network">'+col(cols[0])+'<div class="compact-device">'+icon('network')+'<strong>'+h(deviceIdentity().name)+'</strong><span>'+h(state.model.meta.vendor)+'</span></div>'+col(cols[1])+'</div>'+(liveFor(state.model)?'<div class="compact-live">'+liveNeighborPanel('compact:live-neighbors')+'</div>':'')+'<p class="support-note"></p></section>';
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest('button');if(!t)return;
    if(t.hasAttribute('data-workspace')){setModel(workspace[Number(t.dataset.workspace)]);}
    else if(t.hasAttribute('data-remove-workspace')){var i=Number(t.dataset.removeWorkspace);var removed=workspace.splice(i,1)[0];evidenceSets.forEach(function(s){if(s.assigned===removed)s.assigned=null;});liveCache=new Map();if(!workspace.length)clearWorkspace(true);else if(removed===state.model)setModel(workspace[Math.min(i,workspace.length-1)]);else {if(state.comparison===removed)state.comparison=null;render();}}
    else if(t.hasAttribute('data-remove-evidence')){removeEvidence(Number(t.dataset.removeEvidence));}
    else if(t.hasAttribute('data-gs-type')&&state.search){var type=t.dataset.gsType;state.search.supOnly=type==='supplementary';state.search.source=type==='supplementary'||type==='all'?'all':type;state.search.page=1;filterGlobalResults();renderContent();}
    else if(t.hasAttribute('data-sup-interface')){var m=workspace[Number(t.dataset.supInterface)],rid=t.dataset.supRecord;if(m){if(m!==state.model)setModel(m);showRecord(rid);}}
    else if(t.hasAttribute('data-site-tab')){state.siteTab=t.dataset.siteTab;renderContent();el.content.scrollTop=0;}
    else if(t.hasAttribute('data-evidence-tab')){state.evidenceTab=t.dataset.evidenceTab;state.evidenceQuery='';state.evidenceLimit=100;renderContent();el.content.scrollTop=0;}
    else if(t.hasAttribute('data-evidence-more')){var top=el.content.scrollTop;state.evidenceLimit=t.dataset.evidenceMore==='all'?1e9:(state.evidenceLimit||100)+100;renderContent();el.content.scrollTop=top;}
    else if(t.hasAttribute('data-map-mode')){state.compactMap=t.dataset.mapMode==='compact';renderContent();}
    else if(t.hasAttribute('data-migration-filter')){state.migrationFilter=t.dataset.migrationFilter;state.migrationPage=1;renderContent();}
    else if(t.hasAttribute('data-migration-page')){state.migrationPage=Number(t.dataset.migrationPage)||1;renderContent();var top=el.content.querySelector('.migration-review');if(top)top.scrollIntoView({block:'start'});}
    else if(t.hasAttribute('data-nav-toggle')){var key=t.dataset.navToggle;if(navCollapsed.has(key))navCollapsed.delete(key);else navCollapsed.add(key);saveNavCollapsed();renderNav();var again=el.sidebar.querySelector('[data-nav-toggle="'+key+'"]');if(again)again.focus();}
    else if(t.hasAttribute('data-map-collapse')){var group=t.dataset.mapCollapse;toggleMapItem(group);renderContent();var back=el.content.querySelector('[data-map-collapse="'+CSS.escape(group)+'"]');if(back)back.focus();}
    else if(t.hasAttribute('data-map-collapse-all')){var keys=Array.from(el.content.querySelectorAll('[data-map-collapse]')).map(function(b){return b.dataset.mapCollapse;}).concat((state.interfaceTree&&state.interfaceTree.nodes||[]).map(function(n){return n.record.id;})),collapseAll=t.dataset.mapCollapseAll==='collapse';if(mapSearching())state.mapSearchCollapsed=collapseAll?new Set(keys):new Set();else state.mapOpen=collapseAll?new Set():new Set(keys);renderContent();}
  });

  // Global search owns its query, results and navigation state; local tables are snapshots, not its filters.
  function searchSnapshot(){var keys=['view','query','filter','page','pageSize','sortKey','sortDir','scope','ipVersionFilter','nativeSection','nativeSourceOpen','rawQuery','rawPage','rawWrap','findingsQuery','findingsSeverity','findingsArea','findingsKind','findingsLimit','categoryTabs','collapsedInterfaces','searchCollapsedInterfaces','unusedSections','hiddenGlanceSections','showUnassigned','ruleFrom','ruleTo','technicalOpen','sourceOpen'],saved={};keys.forEach(function(k){var v=state[k];saved[k]=v instanceof Set?new Set(v):k==='categoryTabs'?Object.assign({},v):v;});saved.contentScroll=el.content.scrollTop;saved.windowScroll=window.scrollY;saved.panelScroll=Array.from(el.content.querySelectorAll('.comparison-object-results,.comparison-field-results .data-wrap,[data-stc-pane]')).map(function(e){return {top:e.scrollTop,left:e.scrollLeft};});return saved;}
  function restoreSearchSnapshot(s){if(!s||!s.savedView)return;Object.keys(s.savedView).forEach(function(k){if(!['contentScroll','windowScroll','panelScroll'].includes(k))state[k]=s.savedView[k];});}
  function invalidateGlobalSearch(clear){var s=state.search;if(!s)return;if(s.abort)s.abort.abort();s.generation++;s.documents=[];s.allResults=[];s.results=[];s.indexReady=false;s.target=null;if(clear)state.search=null;}
  function ensureSearchStyles(){if(window.SWSearchUI&&!document.getElementById('global-search-styles')){var style=document.createElement('style');style.id='global-search-styles';style.textContent=window.SWSearchUI.css;document.head.appendChild(style);}}
  function globalSearchSession(){var s=state.search;if(!s||s.model!==state.model){s=state.search={model:state.model,hidden:state.hideSensitive,filename:state.model&&state.model.meta.filename||'Configuration',query:'',mode:'all',caseSensitive:false,wholeWord:false,category:'all',source:'all',context:'all',advanced:false,status:'idle',error:'',documents:[],allResults:[],results:[],page:1,occurrences:{},generation:0,indexReady:false,notes:[],savedView:searchSnapshot(),scroll:0};}return s;}
  function filterGlobalResults(){var s=state.search;if(!s)return;var groups=new Map();s.allResults.forEach(function(r){if((s.category==='all'||r.category===s.category)&&(s.source==='all'||r.sourceKind===s.source)&&(s.context==='all'||(r.context||'global')===s.context)){var category=groups.get(r.category);if(!category){category=new Map();groups.set(r.category,category);}var key=r.objectKey||r.objectId||r.sourceKind,list=category.get(key);if(!list){list=[];category.set(key,list);}list.push(r);}});s.results=Array.from(groups.values()).flatMap(function(g){return Array.from(g.values()).flat();});s.page=Math.max(1,Math.min(s.page,Math.ceil(s.results.length/40)||1));}
  function renderGlobalSearch(){if(state.view==='search')preserveInput(render);}
  async function startGlobalSearch(query){
    if(!state.model)return;var s=globalSearchSession();if(s.target){restoreSearchSnapshot(s);s.target=null;if(el.drawer.open)el.drawer.close();}s.query=query;state.globalQuery=query;state.view='search';s.page=1;s.scroll=0;s.error='';s.selected='';s.occurrences={};if(s.abort)s.abort.abort();s.abort=new AbortController();var signal=s.abort.signal,generation=++s.generation;s.results=[];s.allResults=[];
    var parsed=window.SWGlobalSearch.parseQuery(query,s);if(!parsed.ok){s.status='error';s.error=parsed.error;renderGlobalSearch();return;}if(!query.trim()){s.status='idle';renderGlobalSearch();return;}
    s.status=s.indexReady?'searching':'indexing';renderGlobalSearch();
    try{
      if(!s.indexReady){await new Promise(function(resolve){setTimeout(resolve,0);});if(signal.aborted)return;
        var safeSource=configurationText().text,indexed=await window.SWSearchDocuments.build(s.model,{core:C,importers:window.SWImporters,hidden:s.hidden,sourceText:safeSource,sourceLinePreserved:typeof s.model.decodedText==='string'&&safeSource===s.model.decodedText,sections:state.nativeSections,findings:state.review&&state.review.findings||[],recordLabel:function(r){return recName(r);},categoryLabel:function(id){return (categoryInfo(id)||{}).label||id||'Other';},recordFacts:function(r){return friendlyDetails(r).facts||[];},signal:signal});
        if(signal.aborted||state.search!==s||generation!==s.generation||state.model!==s.model)return;s.documents=indexed.documents;s.documents.forEach(function(d){d.category=d.category||(d.sourceKind==='source'?'source':d.sourceKind==='section'?'sections':'other');d.categoryLabel=d.categoryLabel||d.category;var object=(d.destinations||[]).find(function(v){return v.kind==='object';});d.objectKey=object&&Number.isInteger(object.recordIndex)?'record:'+object.recordIndex:d.objectId||'';if(d.sourceKind==='source'){d.context='All contexts (displayed source)';d.categoryLabel='Configuration text';}if(d.sourceKind==='section')d.categoryLabel='Configuration sections';});s.notes=indexed.notes||[];s.coverage=indexed.coverage;s.indexReady=true;
      }
      s.status='searching';renderGlobalSearch();var found=await window.SWGlobalSearch.search(s.documents,parsed,s,{signal:signal});
      if(signal.aborted||state.search!==s||generation!==s.generation||state.model!==s.model)return;s.allResults=found.results||[];s.error=found.error||'';s.status=s.error?'error':'ready';filterGlobalResults();renderGlobalSearch();
    }catch(error){if(error.name==='AbortError'||signal.aborted)return;if(state.search===s&&generation===s.generation){s.error='Search could not complete: '+error.message;s.status='error';renderGlobalSearch();}}
  }
  function exitGlobalSearch(){var s=state.search;if(!s||!s.savedView)return;if(s.abort)s.abort.abort();s.generation++;s.target=null;if(el.drawer.open)el.drawer.close();restoreSearchSnapshot(s);state.globalQuery='';el.global.value='';render();el.content.scrollTop=s.savedView.contentScroll||0;window.scrollTo(0,s.savedView.windowScroll||0);Array.from(el.content.querySelectorAll('.comparison-object-results,.comparison-field-results .data-wrap,[data-stc-pane]')).forEach(function(e,i){var p=s.savedView.panelScroll[i];if(p){e.scrollTop=p.top;e.scrollLeft=p.left;}});s.savedView=null;}
  function returnGlobalSearch(){var s=state.search;if(!s||s.model!==state.model)return;if(el.drawer.open)el.drawer.close();restoreSearchSnapshot(s);s.target=null;state.view='search';state.globalQuery=s.query;el.global.value=s.query;render();var box=el.content.querySelector('.gs-results');if(box)box.scrollTop=s.scroll||0;var selected=Array.from(el.content.querySelectorAll('[data-gs-id]')).find(function(e){return e.dataset.gsId===s.selected;});if(selected)selected.querySelector('[data-gs-open]')?.focus({preventScroll:true});}
  function globalSearchDestination(index,destination){
    var s=state.search,r=s&&s.results[index];if(!s||s.model!==state.model||s.hidden!==state.hideSensitive||el.global.value!==s.query||!r||s.status!=='ready')return;
    var d=r.destinations[destination||0];if(!d)return;var box=el.content.querySelector('.gs-results');if(box)s.scroll=box.scrollTop;s.selected=r.id;s.target={result:r,index:index,destination:destination||0,kind:d.kind};if(el.drawer.open)el.drawer.close();restoreSearchSnapshot(s);state.scope='';state.query='';state.filter='all';state.ipVersionFilter='all';state.page=1;state.sortKey='';state.sortDir=1;state.showUnassigned=true;state.ruleFrom='';state.ruleTo='';
    var record=Number.isInteger(d.recordIndex)?state.model.records[d.recordIndex]:recordById(d.recordId||r.objectId),entry=Number.isInteger(d.entryIndex)?state.model.entries[d.entryIndex]:null;
    if(d.kind==='object'&&record){var id=record.summary.featureRoot||(record.category==='network'?networkSection(record):record.category);if(record.category==='security'&&(record.family==='access-list'||Array.isArray(record.aclEntries)))id='acls';if(record.category==='identities'){id=isDeviceAccount(record)?'deviceusers':isIndividualAccount(record)||isUserGroup(record)?'identities':'authentication';}state.view=categoryInfo(id)?id:'sections';state.categoryTabs=Object.assign({},state.categoryTabs);state.categoryTabs[id]=recordTab(record);state.unusedSections=new Set(state.unusedSections);state.unusedSections.add('table:'+id);state.collapsedInterfaces=new Set();state.searchCollapsedInterfaces=new Set();render();showRecord(record.id);}
    else if(d.kind==='field'&&entry){state.view='raw';state.page=Math.floor(d.entryIndex/state.pageSize)+1;render();}
    else if(d.kind==='source'&&Number.isInteger(d.lineStart)){state.view='plaintext';state.rawQuery='';state.rawPage=Math.floor((d.lineStart-1)/500)+1;render();}
    else if(d.kind==='section'){var sec=Number.isInteger(d.sectionIndex)?state.nativeSections[d.sectionIndex]:state.nativeSections.find(function(x){return x.id===d.sectionId;});if(!sec){returnGlobalSearch();return;}state.view='sections';state.nativeSection=sec.id;state.nativeSourceOpen=true;render();}
    else if(d.kind==='finding'){var f=Number.isInteger(d.findingIndex)?(state.review.findings||[])[d.findingIndex]:(state.review.findings||[]).find(function(x){return x.id===d.findingId;});if(!f){returnGlobalSearch();return;}s.target.findingId=f.id;state.view='findings';state.findingsQuery='';state.findingsSeverity='all';state.findingsArea='all';state.findingsKind='all';state.findingsLimit=Math.max(40,state.review.findings.indexOf(f)+1);render();}
    else {returnGlobalSearch();return;}
    mountGlobalSearchTarget();
  }
  function globalSearchTargetBar(s){var r=s.target.result,n=s.occurrences[r.id]||0;return '<div class="gs-target-bar"><button class="button small" data-gs-return>Back to search results</button><span>'+h(r.path||r.objectName||'Match')+' · '+(n+1)+' / '+r.matches.length+'</span><button class="button small" data-gs-target-step="-1"'+(s.target.index===0&&n===0?' disabled':'')+'>Previous occurrence</button><button class="button small" data-gs-target-step="1"'+(s.target.index===s.results.length-1&&n===r.matches.length-1?' disabled':'')+'>Next occurrence</button></div>';}
  function mountGlobalSearchTarget(){var s=state.search;if(!s||!s.target||s.model!==state.model||s.hidden!==state.hideSensitive)return;var t=s.target,r=t.result,d=r.destinations[t.destination],root=el.drawer.open?el.drawer:el.content;root.querySelectorAll('.gs-target-bar,.gs-target-context').forEach(function(e){e.remove();});root.querySelectorAll('.gs-target').forEach(function(e){e.classList.remove('gs-target');});var target;
    if(d.kind==='object'){var expected=Number.isInteger(d.recordIndex)?state.model.records[d.recordIndex]:recordById(d.recordId);if(el.drawer.open&&expected&&state.activeRecord===expected)target=root.querySelector('.drawer-body');}
    else if(d.kind==='field')target=root.querySelector('[data-search-entry="'+d.entryIndex+'"]');
    else if(d.kind==='source')target=root.querySelector('[data-line="'+d.lineStart+'"]');
    else if(d.kind==='finding')target=document.getElementById(t.findingId);
    else if(d.kind==='section')target=root.querySelector('.native-section-layout>.panel:last-child');
    var bar=document.createElement('div');bar.innerHTML=globalSearchTargetBar(s);var insert=root.querySelector('.drawer-top')||root;insert.prepend(bar.firstChild);
    if(target){target.classList.add('gs-target');var context=document.createElement('div');context.className='gs-target-context';context.innerHTML='<small>'+h(r.path||r.objectName||'Matched property')+'</small><pre>'+window.SWSearchUI.excerpt(r,s.occurrences[r.id]||0)+'</pre>';if(d.kind==='source')target.insertAdjacentElement('beforebegin',context);else if(d.kind==='field'){var row=document.createElement('tr'),cell=document.createElement('td');row.className='gs-target-context';cell.colSpan=target.cells.length;cell.innerHTML=context.innerHTML;row.appendChild(cell);target.insertAdjacentElement('beforebegin',row);context=row;}else target.prepend(context);target.querySelectorAll('details').forEach(function(e){if(d.kind!=='object')e.open=true;});if(d.kind==='object')target.scrollTop=0;else target.scrollIntoView({block:'center'});context.tabIndex=-1;context.focus({preventScroll:true});}
  }

  var globalTimer;
  document.addEventListener('input',function(event){
    if(event.target.hasAttribute('data-filter-category-query')){filterCategoryRows(event.target);return;}
    if(event.target.id==='global-search'&&!state.model){state.globalQuery=el.global.value;clearTimeout(globalTimer);globalTimer=setTimeout(function(){if(el.global.value.trim()){state.view='search';renderNav();renderHeading();renderContent();}else {state.view=siteMapAvailable()?'sitemap':'evidence';render();}},160);return;}
    if(event.target.id==='global-search'){
      if(state.search&&el.global.value!==state.search.query){if(state.search.abort)state.search.abort.abort();state.search.generation++;state.search.status='searching';state.search.error='';state.search.results=[];state.search.allResults=[];renderGlobalSearch();}
      clearTimeout(globalTimer);globalTimer=setTimeout(function(){
        if(el.global.value.trim()){var session=globalSearchSession();if(!session.savedView)session.savedView=searchSnapshot();startGlobalSearch(el.global.value);}else if(state.search)exitGlobalSearch();
      },160);
    }else if(event.target.id==='findings-query'){state.findingsQuery=event.target.value;state.findingsLimit=40;preserveInput(renderContent);}
    else if(event.target.id==='related-settings-query'){var key=relatedSettingsKey(),settings=(state.relatedSettings||(state.relatedSettings={}))[key]||{};settings.open=true;settings.query=event.target.value;settings.limits={};state.relatedSettings[key]=settings;var scroll=el.content.scrollTop;preserveInput(renderContent);el.content.scrollTop=scroll;}
    else if(event.target.id==='table-query'){state.query=event.target.value;state.page=1;state.searchCollapsedInterfaces=new Set();preserveInput(renderContent);}
    else if(event.target.id==='raw-query'){state.rawQuery=event.target.value;state.rawPage=1;preserveInput(renderContent);}
    else if(event.target.id==='map-query'){state.mapQuery=event.target.value;state.mapSearchCollapsed=new Set();preserveInput(renderContent);}
    else if(event.target.id==='field-query'){state.drawerQuery=event.target.value;state.drawerLimit=200;preserveInput(renderDrawer);}
  });
  document.addEventListener('change',function(event){
    if(event.target.id==='ip-view-mode'){state.ipMode=event.target.value;state.query='';state.filter='all';state.page=1;state.sortKey='';renderContent();return;}
    if(event.target.hasAttribute('data-migration-map')){state.migrationMappings=state.migrationMappings||{};var key=event.target.getAttribute('data-migration-map');if(event.target.value)state.migrationMappings[key]=event.target.value;else delete state.migrationMappings[key];var openItem=event.target.closest('[data-migration-item]');renderContent();if(openItem){var again=el.content.querySelector('[data-migration-map="'+CSS.escape(key)+'"]');if(!again){var item=migrationResult().items.findIndex(function(x){return x.source&&x.source.id===key;});var d=el.content.querySelector('[data-migration-item="'+item+'"]');if(d)d.open=true;}}return;}
    var id=event.target.id;
    if(/^gs-/.test(id)&&state.search){var s=state.search,key={'gs-mode':'mode','gs-case':'caseSensitive','gs-word':'wholeWord','gs-category':'category','gs-source':'source','gs-context':'context'}[id];if(key){s[key]=event.target.type==='checkbox'?event.target.checked:event.target.value;s.page=1;if(['category','source','context'].includes(key)){filterGlobalResults();preserveInput(renderContent);}else startGlobalSearch(s.query);}return;}
    if(id==='findings-kind'||id==='findings-severity'||id==='findings-area'){state[id==='findings-kind'?'findingsKind':id==='findings-severity'?'findingsSeverity':'findingsArea']=event.target.value;state.findingsLimit=40;preserveInput(renderContent);}
    else if(id==='app-settings-theme'){applyTheme(event.target.value,true);}
    else if(id==='app-settings-auto-updates'){updateAction(event.target.checked?'update-auto-on':'update-auto-off');}
    else if(id==='app-settings-auto-specs'&&window.SWDeviceSpecs){var catalog=window.SWDeviceSpecs.manager;catalog.setEnabled(event.target.checked);if(event.target.checked&&state.model)catalog.refresh(state.model,false);}
    else if(id==='theme-choice'){applyTheme(event.target.value,true);}
    else if(id==='compare-category'){state.compareCategory=event.target.value;state.page=1;renderContent();}
    else if(id==='table-filter'){state.filter=event.target.value;state.page=1;state.searchCollapsedInterfaces=new Set();renderContent();}
    else if(id==='workspace-scope'){clearTimeout(globalTimer);state.scope=event.target.value;state.ruleFrom='';state.ruleTo='';state.mapQuery='';state.mapZone='';state.query='';state.globalQuery='';el.global.value='';state.filter='all';state.ipVersionFilter='all';state.sortKey='';state.sortDir=1;state.page=1;state.mapCollapsed=new Set();state.collapsedInterfaces=new Set();state.mapSearchCollapsed=new Set();state.searchCollapsedInterfaces=new Set();state.activeRecord=null;state.drawerHistory=[];state.technicalOpen=false;if(el.drawer.open)el.drawer.close();ensureRelevantView();preserveInput(render);}
    else if(id==='show-empty-sections'){state.showEmpty=event.target.checked;state.query='';state.filter='all';state.ipVersionFilter='all';state.sortKey='';state.page=1;ensureRelevantView();preserveInput(render);}
    else if(id==='rule-from'||id==='rule-to'){state[id==='rule-from'?'ruleFrom':'ruleTo']=event.target.value;state.page=1;preserveInput(renderContent);}
    else if(id==='map-zone'){state.mapZone=event.target.value;state.mapSearchCollapsed=new Set();preserveInput(renderContent);}
    else if(id==='ip-version-filter'){state.ipVersionFilter=event.target.value;state.page=1;renderContent();}
    else if(id==='page-size'){state.pageSize=Number(event.target.value);state.page=1;renderContent();}
    else if(event.target.closest&&event.target.closest('[data-report-options]'))readReportOptions();
    else if(id==='redact-export'){state.redactExport=event.target.checked;if(state.view==='exports')renderContent();}
    else if(id==='export-preview-format'){state.exportFormat=event.target.value;renderContent();}
    else if(id==='import-file'||id==='compare-file'||id==='compare-left-file'){var files=Array.from(event.target.files);importMany(files,id==='compare-file'?'comparison':id==='compare-left-file'?'compare-left':'primary');event.target.value='';}
  });
  document.addEventListener('toggle',function(event){if(event.target.hasAttribute('data-gs-advanced')&&state.search){if(event.target.isConnected&&event.target===el.content.querySelector('[data-gs-advanced]'))state.search.advanced=event.target.open;return;}if(event.target.id==='technical-details')state.technicalOpen=event.target.open;if(event.target.id==='native-source-details')state.nativeSourceOpen=event.target.open;if(event.target.id==='record-source-details')state.sourceOpen=event.target.open;},true);
  document.addEventListener('keydown',function(event){
    var tag=document.activeElement?.tagName;
    if(state.view==='search'&&(event.key==='ArrowDown'||event.key==='ArrowUp')&&(event.target.closest('.gs-results')||event.target===el.global)){var buttons=Array.from(el.content.querySelectorAll('.gs-result [data-gs-open][data-gs-destination="0"]')),at=buttons.indexOf(document.activeElement),next=event.key==='ArrowDown'?Math.min(at+1,buttons.length-1):Math.max(0,at-1);if(buttons[next]){event.preventDefault();buttons[next].focus();}return;}
    if(event.key==='Enter'&&event.target===el.global&&state.model){event.preventDefault();clearTimeout(globalTimer);if(!el.global.value.trim()){exitGlobalSearch();return;}var current=globalSearchSession();if(state.view!=='search'||current.query!==el.global.value){if(!current.savedView)current.savedView=searchSnapshot();startGlobalSearch(el.global.value);}else {var first=el.content.querySelector('[data-gs-open]');if(first)first.click();}return;}

    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='o'){event.preventDefault();chooseImportFiles();return;}
    if((event.key==='/'&&!['INPUT','TEXTAREA'].includes(tag))||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k')){
      event.preventDefault();el.global.focus();
    }
    if(event.key==='Escape'&&document.activeElement===el.global){clearTimeout(globalTimer);el.global.value='';if(state.search)exitGlobalSearch();else view('overview');}
    if((event.key==='Enter'||event.key===' ')&&event.target.matches('tr[data-record],tr[data-diff-key]')){event.preventDefault();event.target.click();}
  });
  el.drawer.addEventListener('close',function(){if(state.search&&state.search.target&&state.search.target.kind==='object'&&!el.drawer.open)returnGlobalSearch();});
  el.modal.addEventListener('cancel',function(event){if(state.busy)event.preventDefault();});
  [el.modal,el.drawer].forEach(function(dialog){dialog.addEventListener('click',function(event){if(event.target===dialog&&!state.busy){var box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}});});
  var dragDepth=0,overlay=document.getElementById('drag-overlay');
  document.addEventListener('dragenter',function(event){if(event.dataTransfer?.types.includes('Files')){event.preventDefault();dragDepth++;if(!state.busy&&state.view!=='compare')overlay.hidden=false;}});
  document.addEventListener('dragover',function(event){if(event.dataTransfer?.types.includes('Files'))event.preventDefault();});
  document.addEventListener('dragleave',function(event){event.preventDefault();dragDepth=Math.max(0,dragDepth-1);if(!dragDepth)overlay.hidden=true;});
  document.addEventListener('drop',function(event){
    event.preventDefault();dragDepth=0;overlay.hidden=true;var files=event.dataTransfer?.files;
    // File handles must be requested during the drop event; they are only used for Recent files.
    var handles=recentFiles&&recentFiles.supported()&&event.dataTransfer.items?Array.from(event.dataTransfer.items).map(function(item){return item.kind==='file'&&typeof item.getAsFileSystemHandle==='function'?item.getAsFileSystemHandle().catch(function(){return null;}):Promise.resolve(null);}):null;
    if(files&&files.length){var side=event.target.closest&&event.target.closest('[data-comparison-drop]'),target=el.modal.open&&document.getElementById('paste-config')?state.importTarget:side?side.getAttribute('data-comparison-drop'):state.view==='compare'?null:'primary';
      if(target==='primary'&&handles&&handles.length===files.length){var list=Array.from(files);Promise.all(handles).then(function(hs){return importRemembering(list.map(function(file,i){return {file:file,handle:hs[i]&&hs[i].kind==='file'?hs[i]:null};}));});}
      else if(target)importMany(Array.from(files),target);}
  });
  window.addEventListener('pageshow',function(){applyTheme(document.documentElement.getAttribute('data-theme'),false);});
  document.getElementById('theme-choice').addEventListener('click',function(){applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark',true);});
  initializeTheme();
  document.getElementById('search-icon').innerHTML=icon('search');document.getElementById('offline-icon').innerHTML=icon('download');
  document.getElementById('help-icon').innerHTML=icon('help');document.getElementById('mobile-menu').innerHTML=icon('menu');
  document.getElementById('drag-content').innerHTML=icon('upload')+'<strong>Drop your firewall or switch configuration</strong><p>Firewall exports, Aruba / Cisco text, Junos text or XML, Meraki JSON, or Config Studio JSON</p>';
  if(window.SW_OFFLINE){var offline=document.querySelector('.offline-link');offline.removeAttribute('href');offline.removeAttribute('download');offline.innerHTML=icon('lock')+' Local analysis';}
  if(window.SWDesktop){
    var offline=document.querySelector('.offline-link');offline.removeAttribute('href');offline.removeAttribute('download');offline.innerHTML=icon('ports')+' Desktop edition';
    window.SWDesktop.onOpen(function(data){if(state.busy)return;state.importTarget=data.target==='comparison'?'comparison':'primary';try{var decoded=data.bytes&&window.SWImporters?window.SWImporters.unpack(new Uint8Array(data.bytes),data.filename):data;importText(decoded.text,decoded.filename);}catch(e){showImport(state.importTarget);importError(e.message);}});
    window.SWDesktop.onAction(function(action){if(action==='export')showExportModal();else if(action==='help')showHelp();});
    window.SWDesktop.onDownload(function(data){toast(data.state==='completed'?'Saved '+data.filename+'.':data.state==='cancelled'?'Save cancelled.':'The file could not be saved. Try exporting again.');});
  }
  render();refreshRecent();
  if(updateManager())updateManager().start({open:showUpdateSettings,change:function(v){renderAppSettings();renderUpdateNotice();var box=document.getElementById('update-install-error');if(box&&v.error){box.textContent=v.message;var button=document.querySelector('[data-action="update-install"]');if(button)button.disabled=false;}},restore:restoreUpdateWorkspace,error:function(message){toast(message);}});
})();

