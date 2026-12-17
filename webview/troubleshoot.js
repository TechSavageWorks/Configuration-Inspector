(function(root,factory){
 'use strict';
 var api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SWTroubleshoot=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 // Troubleshooting tools (owner roadmap): answer "where is this address?" and "which way
 // does traffic from A to B go?" from saved configurations and imported live data.
 // Works on plain device descriptions built by the caller, so it never reads secrets.
 // IPv4 only. Firewall rules and NAT are not evaluated; the results say so.
 function text(v){return v===undefined||v===null?'':String(v).trim();}
 function ip(s){var m=text(s).match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!m)return null;var n=0;for(var i=1;i<5;i++){var b=Number(m[i]);if(b>255)return null;n=n*256+b;}return n;}
 function ipText(n){return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join('.');}
 function maskOf(bits){return bits===0?0:(0xffffffff<<(32-bits))>>>0;}
 function bitsOf(mask){
  var s=text(mask).replace(/^\//,'');if(/^\d{1,2}$/.test(s)){var b=Number(s);return b<=32?b:null;}
  var n=ip(s);if(n===null)return null;
  // Wildcard masks (0.0.0.255) are inverted subnet masks.
  if(n!==0&&(n&1)===1&&((~n>>>0)&0x80000000))n=(~n)>>>0;
  var bits=0;while(bits<32&&(n&(0x80000000>>>bits)))bits++;return maskOf(bits)===n?bits:null;
 }
 // "192.0.2.0/24", "192.0.2.0 255.255.255.0", "192.0.2.0/255.255.255.0", "192.0.2.7" (host),
 // "default" or "0.0.0.0/0". Returns {n, bits} with the host bits cleared, or null.
 function prefix(s,maskText){
  var t=text(s).toLowerCase();if(!t)return null;
  if(t==='default'||t==='any'||t==='all'||t==='0/0')return {n:0,bits:0};
  var m=t.match(/^(\d{1,3}(?:\.\d{1,3}){3})(?:\s*\/\s*(\S+)|\s+(\d{1,3}(?:\.\d{1,3}){3}))?$/);if(!m)return null;
  var n=ip(m[1]);if(n===null)return null;var mask=m[2]||m[3]||text(maskText),bits=mask?bitsOf(mask):32;if(bits===null)return null;
  return {n:(n&maskOf(bits))>>>0,bits:bits};
 }
 function prefixText(p){return ipText(p.n)+'/'+p.bits;}
 function contains(p,n){return p&&((n&maskOf(p.bits))>>>0)===p.n;}
 // Address objects: hosts, networks and ranges. Groups are matched through their members.
 function index(objects){var m=new Map();(objects||[]).forEach(function(o){var k=text(o.name).toLowerCase();if(k&&!m.has(k))m.set(k,o);});return m;}
 function members(o){return text(o.members).split(/\s*,\s*/).filter(Boolean);}
 function isGroup(o){return /group/i.test(text(o.kind))||!!text(o.members)&&!text(o.network);}
 // Prefixes an address object stands for: its network, or every member of a group. Ranges are left out.
 function objectPrefixes(o,idx,depth){
  depth=depth||0;if(!o||depth>8)return [];
  if(isGroup(o))return members(o).reduce(function(out,name){return out.concat(objectPrefixes(idx.get(name.toLowerCase()),idx,depth+1));},[]);
  if(/range/i.test(text(o.kind)))return [];
  var p=prefix(o.network)||prefix(o.value,o.secondary);return p?[p]:[];
 }
 // A route or policy destination: a prefix, or the name of an address object or group.
 function resolve(value,mask,idx){var p=prefix(value,mask);if(p)return [p];var o=idx&&idx.get(text(value).toLowerCase());return o?objectPrefixes(o,idx):[];}
 function objectMatch(o,n,idx,depth){
  depth=depth||0;if(!o||depth>8)return false;
  if(isGroup(o))return members(o).some(function(name){return objectMatch(idx&&idx.get(name.toLowerCase()),n,idx,depth+1);});
  var kind=text(o.kind).toLowerCase(),v=text(o.value),s=text(o.secondary);
  if(/range/.test(kind)){var a=ip(v),b=ip(s);return a!==null&&b!==null&&n>=Math.min(a,b)&&n<=Math.max(a,b);}
  var p=prefix(o.network)||prefix(v,s);if(p&&p.bits===0&&!/any|all/i.test(text(o.name)))return false;
  return !!p&&contains(p,n);
 }
 function normalizeDevice(d,i){
  var interfaces=(d.interfaces||[]).map(function(x){
   var addrs=(x.addresses||[]).map(function(a){var n=ip(a.ip),p=prefix(a.network)||(n!==null?prefix(a.ip,a.mask||'32'):null);return n===null||!p?null:{ip:n,net:p,text:a.ip};}).filter(Boolean);
   return {name:text(x.name),vlan:text(x.vlan),vrf:text(x.vrf),disabled:!!x.disabled,description:text(x.description),addresses:addrs};
  });
  var idx=index(d.objects),routes=[];
  (d.routes||[]).forEach(function(r){var named=!prefix(r.destination,r.mask),gw=ip(r.gateway);resolve(r.destination,r.mask,idx).forEach(function(p){routes.push({dest:p,gateway:gw,gatewayText:gw===null?'':text(r.gateway),interface:text(r.interface),vrf:text(r.vrf),distance:Number(r.distance)>=0&&text(r.distance)!==''?Number(r.distance):1,name:text(r.name)+(named&&text(r.name)!==text(r.destination)?' to '+text(r.destination):''),disabled:!!r.disabled});});});
  var policyRoutes=(d.policyRoutes||[]).map(function(p){var any=function(v){return !text(v)||/^(any|all)$/i.test(text(v));};return {name:text(p.name),gateway:text(p.gateway),interface:text(p.interface),source:any(p.source)?null:resolve(p.source,'',idx),destination:any(p.destination)?null:resolve(p.destination,'',idx)};});
  return {index:i,name:text(d.name)||'Device '+(i+1),interfaces:interfaces,routes:routes,policyRoutes:policyRoutes,objects:d.objects||[],idx:idx};
 }
 // Best route on one device: connected subnets and configured routes, longest prefix first,
 // then connected before static, then the lowest administrative distance.
 function bestRoute(dev,n,vrf){
  var best=null;vrf=text(vrf);
  dev.interfaces.forEach(function(x){if((x.vrf||'')!==vrf)return;x.addresses.forEach(function(a){if(contains(a.net,n)&&(!best||a.net.bits>best.dest.bits||a.net.bits===best.dest.bits&&best.kind!=='connected'))best={kind:'connected',dest:a.net,interface:x,address:a};});});
  dev.routes.forEach(function(r){if(r.disabled||(r.vrf||'')!==vrf||!contains(r.dest,n))return;if(!best||r.dest.bits>best.dest.bits||r.dest.bits===best.dest.bits&&best.kind!=='connected'&&r.distance<best.route.distance)best={kind:'route',dest:r.dest,route:r};});
  return best;
 }
 function describeRoute(b){
  if(!b)return '';
  if(b.kind==='connected')return 'Connected '+prefixText(b.dest)+' on '+b.interface.name;
  var r=b.route;return (b.dest.bits===0?'Default route':'Route to '+prefixText(b.dest))+(r.gatewayText?' via '+r.gatewayText:'')+(r.interface?' out '+r.interface:'')+(r.name&&!/^Route to /.test(r.name)?' ('+r.name+')':'');
 }
 function owners(devices,n){var out=[];devices.forEach(function(d){d.interfaces.forEach(function(x){x.addresses.forEach(function(a){if(a.ip===n)out.push({device:d,interface:x});});});});return out;}
 // Where an address lives: interfaces it is configured on, subnets that contain it, each
 // device's route to it, address objects that include it, and ARP / MAC entries from
 // imported live data. live: {arp:[{device, ip, mac, iface}], mac:[{device, mac, iface, vlan}]}
 function lookup(address,devices,live){
  var n=ip(address);if(n===null)return {ok:false,error:'Enter an IPv4 address, for example 10.0.10.25.'};
  devices=(devices||[]).map(normalizeDevice);live=live||{};
  var configured=[],subnets=[],routes=[],objects=[];
  devices.forEach(function(d){
   d.interfaces.forEach(function(x){x.addresses.forEach(function(a){
    if(a.ip===n)configured.push({device:d.name,interface:x.name,vlan:x.vlan,network:prefixText(a.net),disabled:x.disabled});
    else if(contains(a.net,n)&&a.net.bits<32)subnets.push({device:d.name,interface:x.name,vlan:x.vlan,network:prefixText(a.net),gateway:a.text,vrf:x.vrf,disabled:x.disabled,boundary:a.net.bits<31&&(n===a.net.n||n===(a.net.n|(~maskOf(a.net.bits)>>>0))>>>0)});
   });});
   var b=bestRoute(d,n,'');routes.push({device:d.name,kind:b?b.kind:'none',route:b?describeRoute(b):'No route: traffic to this address is dropped',prefix:b?prefixText(b.dest):''});
   d.objects.forEach(function(o){if(objectMatch(o,n,d.idx))objects.push({device:d.name,name:text(o.name),kind:text(o.kind),value:[text(o.value),text(o.secondary)].filter(Boolean).join(' ')});});
  });
  var arp=(live.arp||[]).filter(function(a){return ip(a.ip)===n;}).map(function(a){return {device:text(a.device),mac:text(a.mac),interface:text(a.iface)};});
  var macs=new Set(arp.map(function(a){return a.mac.toLowerCase();}).filter(Boolean));
  var ports=(live.mac||[]).filter(function(m){return macs.has(text(m.mac).toLowerCase());}).map(function(m){return {device:text(m.device),mac:text(m.mac),port:text(m.iface),vlan:text(m.vlan)};});
  return {ok:true,address:ipText(n),configured:configured,subnets:subnets,routes:routes,objects:objects,arp:arp,ports:ports};
 }
 // Hop by hop from a source address to a destination through the open devices, using
 // connected subnets and configured routes. Stops when the destination is on a connected
 // subnet, when a next hop is not an open device, when there is no route, or on a loop.
 function trace(source,destination,devices){
  var s=ip(source),t=ip(destination);
  if(s===null||t===null)return {ok:false,error:'Enter IPv4 addresses for both the source and the destination.'};
  devices=(devices||[]).map(normalizeDevice);
  var hops=[],notes=[],outcome='',status='',seen=new Set();
  // First hop: the device the source is configured on, else the one with its subnet (its gateway).
  var start=null,own=owners(devices,s);
  if(own.length)start={device:own[0].device,vrf:own[0].interface.vrf,via:'Source address is configured on '+own[0].interface.name};
  else{
   // Several devices can have an address in the source subnet (a switch's management
   // interface, say). Assume the one routing the most subnets is the gateway, and say so.
   var cands=[];devices.forEach(function(d){d.interfaces.forEach(function(x){x.addresses.forEach(function(a){if(contains(a.net,s)&&a.net.bits<32)cands.push({d:d,x:x,a:a,weight:d.interfaces.reduce(function(n,y){return n+y.addresses.length;},0)*4+d.routes.length});});});});
   cands.sort(function(a,b){return b.weight-a.weight;});
   if(cands.length){var c=cands[0];start={device:c.d,vrf:c.x.vrf,via:'Source is in '+prefixText(c.a.net)+' on '+c.x.name+(c.x.vlan?' (VLAN '+c.x.vlan+')':'')+'; its gateway is '+c.a.text,ingress:c.x};
    var others=cands.slice(1).filter(function(o){return o.d!==c.d;}).map(function(o){return o.d.name+' ('+o.a.text+')';});
    if(others.length)notes.push('The source subnet is also on '+others.join(', ')+'. The trace assumes '+c.d.name+' ('+c.a.text+') is the gateway.');}
  }
  if(!start)return {ok:true,source:ipText(s),destination:ipText(t),hops:[],status:'unknown',outcome:'No open configuration has '+ipText(s)+' or a subnet that contains it. Open the configuration of the source\'s gateway.',notes:[]};
  if(start.ingress&&start.ingress.disabled)notes.push(start.ingress.name+' on '+start.device.name+' is shut down, so the source cannot reach its gateway.');
  var dev=start.device,vrf=start.vrf||'',via=start.via;
  for(var step=0;step<16;step++){
   var key=dev.index+'|'+vrf;if(seen.has(key)){status='loop';outcome='Routing loop: traffic comes back to '+dev.name+'.';hops.push({device:dev.name,via:via,decision:'Already visited',kind:'loop'});break;}seen.add(key);
   var self=owners([dev],t);
   if(self.length){hops.push({device:dev.name,via:via,decision:'Destination is this device ('+self[0].interface.name+')',kind:'local'});status='reached';outcome=ipText(t)+' is an address of '+dev.name+'.';break;}
   var b=bestRoute(dev,t,vrf);
   (dev.policyRoutes||[]).forEach(function(p){var inList=function(list,n){return !list||list.some(function(x){return contains(x,n);});};if((p.source||p.destination)&&inList(p.source,s)&&inList(p.destination,t))notes.push('Policy route "'+text(p.name)+'" on '+dev.name+' may send this traffic'+(p.gateway?' to '+text(p.gateway):'')+(p.interface?' out '+text(p.interface):'')+' instead of the routing table.');});
   if(!b){hops.push({device:dev.name,via:via,decision:'No route to '+ipText(t)+(vrf?' in VRF '+vrf:''),kind:'drop'});status='dropped';outcome='Dropped on '+dev.name+': no route to '+ipText(t)+(vrf?' in VRF '+vrf:'')+' and no default route.';break;}
   if(b.kind==='connected'){hops.push({device:dev.name,via:via,decision:describeRoute(b)+(b.interface.vlan?' (VLAN '+b.interface.vlan+')':''),kind:'deliver'});if(b.interface.disabled)notes.push(b.interface.name+' on '+dev.name+' is shut down.');status='reached';outcome=ipText(t)+' is on a subnet connected to '+dev.name+' ('+b.interface.name+(b.interface.vlan?', VLAN '+b.interface.vlan:'')+').';
    var owner=owners(devices,t).filter(function(o){return o.device!==dev;})[0];
    if(owner){hops.push({device:owner.device.name,via:'From '+dev.name+' to '+owner.interface.name+' ('+ipText(t)+')',decision:'Destination is this device ('+owner.interface.name+')',kind:'local'});outcome=ipText(t)+' is an address of '+owner.device.name+', on a subnet connected to '+dev.name+'.';}
    break;}
   var r=b.route;hops.push({device:dev.name,via:via,decision:describeRoute(b),kind:'route'});
   if(r.gateway===null){status='leaves';outcome='Leaves '+dev.name+(r.interface?' out '+r.interface:'')+'. The next device is not known from the open configurations.';break;}
   var onLink=dev.interfaces.some(function(x){return (x.vrf||'')===vrf&&x.addresses.some(function(a){return contains(a.net,r.gateway);});});
   if(!onLink)notes.push('Next hop '+r.gatewayText+' on '+dev.name+' is not on a connected subnet (a recursive route, or a missing interface address).');
   var next=owners(devices,r.gateway).filter(function(o){return o.device!==dev;})[0];
   if(!next){status='leaves';outcome='Leaves the open devices: '+dev.name+' sends it to '+r.gatewayText+', which is not an address in any open configuration.';break;}
   if(next.interface.disabled)notes.push(next.interface.name+' on '+next.device.name+' (next hop '+r.gatewayText+') is shut down.');
   via='From '+dev.name+' to '+next.interface.name+' ('+r.gatewayText+')';dev=next.device;vrf=next.interface.vrf||'';
   if(step===15){status='unknown';outcome='Stopped after 16 hops.';}
  }
  return {ok:true,source:ipText(s),destination:ipText(t),hops:hops,status:status,outcome:outcome,notes:Array.from(new Set(notes))};
 }
 return {lookup:lookup,trace:trace,prefix:prefix,ip:ip,ipText:ipText,bitsOf:bitsOf};
});
