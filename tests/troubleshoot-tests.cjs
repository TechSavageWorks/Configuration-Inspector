// Troubleshooting tools (webview/troubleshoot.js): address lookup and path trace.
const assert=require('node:assert/strict'),T=require('../webview/troubleshoot.js');
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}function eq(a,b,m){checks++;assert.deepEqual(a,b,m);}

// Prefix parsing in the forms vendors use.
eq(T.prefix('192.0.2.0/24'),{n:T.ip('192.0.2.0'),bits:24},'CIDR');
eq(T.prefix('192.0.2.9 255.255.255.0'),{n:T.ip('192.0.2.0'),bits:24},'address and mask, host bits cleared');
eq(T.prefix('192.0.2.0/255.255.255.128'),{n:T.ip('192.0.2.0'),bits:25},'slash and dotted mask');
eq(T.prefix('10.0.0.0 0.0.255.255'),{n:T.ip('10.0.0.0'),bits:16},'wildcard mask');
eq(T.prefix('default'),{n:0,bits:0},'default');
eq(T.prefix('198.51.100.7'),{n:T.ip('198.51.100.7'),bits:32},'host');
eq([T.prefix('300.1.1.1/24'),T.prefix('10.0.0.0/33'),T.prefix('2001:db8::/32'),T.prefix('10.0.0.0 255.0.255.0')],[null,null,null,null],'invalid prefixes are refused');

// A fictional site: firewall -> core -> access, a branch beyond the firewall.
const fw={name:'EXAMPLE-FW',interfaces:[
  {name:'outside',addresses:[{ip:'203.0.113.2',mask:'255.255.255.0'}]},
  {name:'inside',addresses:[{ip:'10.0.99.1',mask:'255.255.255.0',network:'10.0.99.0/24'}]}],
 routes:[{destination:'0.0.0.0/0',gateway:'203.0.113.1'},{destination:'10.0.0.0 255.255.0.0',gateway:'10.0.99.2',name:'CAMPUS'},{destination:'10.50.0.0/16',gateway:'10.0.99.9',disabled:true}],
 policyRoutes:[{name:'Guest to ISP2',source:'10.0.30.0 255.255.255.0',destination:'',gateway:'198.51.100.1'}],
 objects:[{name:'Users',kind:'Network',value:'10.0.10.0',secondary:'255.255.255.0'},{name:'Printer',kind:'Host',value:'10.0.10.50',secondary:'255.255.255.255'},{name:'Pool',kind:'Range',value:'10.0.10.20',secondary:'10.0.10.30'},{name:'Other',kind:'Network',value:'10.9.0.0',secondary:'255.255.0.0'}]};
const core={name:'EXAMPLE-CORE',interfaces:[
  {name:'Vlan99',vlan:'99',addresses:[{ip:'10.0.99.2',mask:'255.255.255.0'}]},
  {name:'Vlan10',vlan:'10',addresses:[{ip:'10.0.10.1',mask:'255.255.255.0'}]},
  {name:'Vlan30',vlan:'30',disabled:true,addresses:[{ip:'10.0.30.1',mask:'255.255.255.0'}]},
  {name:'Mgmt',vrf:'MGMT',addresses:[{ip:'172.16.0.2',mask:'255.255.255.0'}]}],
 routes:[{destination:'0.0.0.0 0.0.0.0',gateway:'10.0.99.1'},{destination:'10.0.20.0/24',gateway:'10.0.99.20'},{destination:'10.0.40.0/24',gateway:'10.0.99.1'}]};
const access={name:'EXAMPLE-ACCESS',interfaces:[{name:'Vlan10',vlan:'10',addresses:[{ip:'10.0.10.2',mask:'255.255.255.0'}]}],routes:[{destination:'0.0.0.0/0',gateway:'10.0.10.1'}]};
const site=[fw,core,access];

// Lookup
let r=T.lookup('10.0.10.25',site,{arp:[{device:'EXAMPLE-CORE',ip:'10.0.10.25',mac:'00:00:5e:00:53:25',iface:'Vlan10'}],mac:[{device:'EXAMPLE-ACCESS',mac:'00:00:5E:00:53:25',iface:'Gi1/0/7',vlan:'10'}]});
ok(r.ok&&r.address==='10.0.10.25','lookup ok');
eq(r.configured,[],'not configured on any interface');
eq(r.subnets.map(s=>s.device+' '+s.interface+' '+s.network),['EXAMPLE-CORE Vlan10 10.0.10.0/24','EXAMPLE-ACCESS Vlan10 10.0.10.0/24'],'connected subnets');
eq(r.routes.map(x=>x.device+': '+x.route),['EXAMPLE-FW: Route to 10.0.0.0/16 via 10.0.99.2 (CAMPUS)','EXAMPLE-CORE: Connected 10.0.10.0/24 on Vlan10','EXAMPLE-ACCESS: Connected 10.0.10.0/24 on Vlan10'],'route on each device');
eq(r.objects.map(o=>o.name),['Users','Pool'],'address objects, hosts and ranges included, others not');
eq(r.arp,[{device:'EXAMPLE-CORE',mac:'00:00:5e:00:53:25',interface:'Vlan10'}],'ARP entry');
eq(r.ports,[{device:'EXAMPLE-ACCESS',mac:'00:00:5E:00:53:25',port:'Gi1/0/7',vlan:'10'}],'MAC table port, MAC case ignored');
r=T.lookup('10.0.99.2',site);eq(r.configured.map(c=>c.device+' '+c.interface),['EXAMPLE-CORE Vlan99'],'configured address');
r=T.lookup('10.0.10.255',site);ok(r.subnets.every(s=>s.boundary),'broadcast address is flagged');
r=T.lookup('10.50.1.1',site);eq(r.routes[0].route,'Default route via 203.0.113.1','disabled routes are ignored');
r=T.lookup('192.168.1.1',[access,{name:'ISOLATED',interfaces:[],routes:[]}]);eq(r.routes.map(x=>x.kind),['route','none'],'no route is reported');
ok(!T.lookup('10.0.10',site).ok&&!T.lookup('',site).ok,'bad input is refused');

// Trace
let p=T.trace('10.0.10.25','10.0.99.1',site);
eq(p.status,'reached','reaches the firewall');
eq(p.hops.map(h=>h.device),['EXAMPLE-CORE','EXAMPLE-FW'],'starts at the first device with the source subnet');
ok(/Source is in 10\.0\.10\.0\/24 on Vlan10 \(VLAN 10\); its gateway is 10\.0\.10\.1/.test(p.hops[0].via),'first hop explains the gateway: '+p.hops[0].via);
p=T.trace('10.0.10.25','8.8.8.8',site);
eq(p.status,'leaves','internet traffic leaves the open devices');
eq(p.hops.map(h=>h.decision),['Default route via 10.0.99.1','Default route via 203.0.113.1'],'default routes');
ok(/203\.0\.113\.1, which is not an address in any open configuration/.test(p.outcome),'outcome names the next hop');
p=T.trace('10.0.99.1','10.0.10.25',site);
eq(p.hops.map(h=>h.device+': '+h.decision),['EXAMPLE-FW: Route to 10.0.0.0/16 via 10.0.99.2 (CAMPUS)','EXAMPLE-CORE: Connected 10.0.10.0/24 on Vlan10 (VLAN 10)'],'routed then delivered');
ok(p.hops[1].via==='From EXAMPLE-FW to Vlan99 (10.0.99.2)','hop names the interface it arrives on');
p=T.trace('10.0.10.25','10.0.40.9',site);
eq(p.status,'loop','routing loop between core and firewall is found');
p=T.trace('10.0.10.25','10.0.20.5',site);
eq(p.status,'leaves','next hop that is not an open device');
p=T.trace('172.16.0.9','10.0.10.25',site);
eq(p.status,'dropped','VRF without routes drops');ok(/in VRF MGMT/.test(p.outcome),'VRF is named');
p=T.trace('10.0.30.9','8.8.8.8',site);
ok(p.notes.some(n=>/Vlan30 on EXAMPLE-CORE is shut down/.test(n)),'shut-down gateway interface is noted');
ok(p.notes.some(n=>/Policy route "Guest to ISP2" on EXAMPLE-FW/.test(n)),'matching policy route is noted');
p=T.trace('192.168.5.5','10.0.10.25',site);eq(p.status,'unknown','unknown source');eq(p.hops,[],'no hops');
p=T.trace('10.0.10.25','10.0.10.2',site);eq(p.hops.map(h=>h.device+' '+h.kind),['EXAMPLE-CORE deliver','EXAMPLE-ACCESS local'],'same subnet: delivered on the subnet to the device that owns the address');
ok(p.notes.some(n=>/also on EXAMPLE-ACCESS \(10\.0\.10\.2\)\. The trace assumes EXAMPLE-CORE \(10\.0\.10\.1\)/.test(n)),'gateway choice is explained: '+p.notes);
ok(!T.trace('10.0.10.25','x',site).ok,'bad destination is refused');
// Firewalls whose routes name address objects and groups (SonicWall route policies).
const sw={name:'EXAMPLE-SW',interfaces:[{name:'X0',addresses:[{ip:'10.20.10.1',mask:'255.255.255.0'}]},{name:'X1',addresses:[{ip:'203.0.113.10',mask:'255.255.255.248'}]}],
 routes:[{destination:'0.0.0.0/0',gateway:'203.0.113.9',name:'Default route'},{destination:'HQ Network',gateway:'10.20.10.254',name:'HQ route'},{destination:'Remote Sites',gateway:'10.20.10.253',name:'Sites'},{destination:'Unknown Object',gateway:'10.20.10.252',name:'Broken'}],
 policyRoutes:[{name:'Guests out ISP2',source:'Guest Subnet',destination:'Any',gateway:'198.51.100.1'}],
 objects:[{name:'HQ Network',kind:'Network',value:'10.10.0.0',secondary:'255.255.0.0',network:'10.10.0.0/16'},{name:'Site A',kind:'Network',value:'10.31.0.0',secondary:'255.255.0.0'},{name:'Site B',kind:'Host',value:'10.32.0.5',secondary:'255.255.255.255'},
  {name:'Remote Sites',kind:'Group',value:'0.0.0.0',secondary:'0.0.0.0',members:'Site A, Site B'},{name:'Guest Subnet',kind:'Network',value:'10.20.40.0',secondary:'255.255.255.0'},{name:'Loop',kind:'Group',value:'0.0.0.0',secondary:'0.0.0.0',members:'Loop'}]};
p=T.trace('10.20.10.50','10.10.5.5',[sw]);
eq(p.hops.map(h=>h.decision),['Route to 10.10.0.0/16 via 10.20.10.254 (HQ route to HQ Network)'],'named destination resolves through the address object');
p=T.trace('10.20.10.50','10.32.0.5',[sw]);ok(/Route to 10\.32\.0\.5\/32 via 10\.20\.10\.253/.test(p.hops[0].decision),'group members become routes: '+p.hops[0].decision);
p=T.trace('10.20.10.50','10.31.9.9',[sw]);ok(/10\.31\.0\.0\/16 via 10\.20\.10\.253/.test(p.hops[0].decision),'every group member is used');
p=T.trace('10.20.10.50','10.99.0.1',[sw]);ok(/Default route/.test(p.hops[0].decision),'unknown object names are ignored, not treated as any');
r=T.lookup('10.32.0.5',[sw]);eq(r.objects.map(o=>o.name),['Site B','Remote Sites'],'groups match through their members, a group that contains itself does not hang');
r=T.lookup('10.20.40.9',[sw]);ok(!r.objects.some(o=>o.name==='Remote Sites'||o.name==='Loop'),'a group is not "any" because of its 0.0.0.0 placeholder');
p=T.trace('10.20.10.50','8.8.8.8',[{...sw,policyRoutes:[{name:'Guests out ISP2',source:'Guest Subnet',destination:'Any',gateway:'198.51.100.1'},{name:'LAN out ISP2',source:'10.20.10.0/24',destination:'Any',gateway:'198.51.100.1'}]}]);
ok(p.notes.some(n=>/LAN out ISP2/.test(n))&&!p.notes.some(n=>/Guests out ISP2/.test(n)),'policy routes with named sources match only their own source: '+p.notes);
console.log(checks+' troubleshooting checks passed');
