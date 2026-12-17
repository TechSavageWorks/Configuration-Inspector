(function(root,factory){
 'use strict';
 var api=factory(root&&root.SWTroubleshoot||(typeof require==='function'?require('./troubleshoot.js'):null));
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SWPlanning=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(T){
 'use strict';
 // Planning tools (owner roadmap): before adding a network, find a subnet, addresses and a VLAN ID
 // that nothing in the open configurations uses yet. Works on the same plain device descriptions as
 // the Troubleshoot page (interfaces with addresses, routes, address objects) plus VLAN lists and
 // ARP rows. IPv4 only. "Free" means not seen in the open files; devices that are not open, DHCP
 // leases and addresses only in other systems are unknown, and the results say so.
 var SIZE=4294967296;
 function text(v){return v===undefined||v===null?'':String(v).trim();}
 function blockOf(bits){return Math.pow(2,32-bits);}
 function span(p){var size=blockOf(p.bits);return {start:p.n,end:p.n+size-1};}
 function pText(n,bits){return T.ipText(n)+'/'+bits;}
 function overlaps(a,b){return a.start<=b.end&&b.start<=a.end;}
 // "/26", "26", "255.255.255.192", "50 hosts", "hosts 50" -> prefix length, or null.
 function sizeBits(value){
  var s=text(value).toLowerCase(),m=s.match(/^(\d+)\s*(?:hosts?|addresses|users|devices)$/)||s.match(/^(?:hosts?|addresses)\s*(\d+)$/);
  if(m){var hosts=Number(m[1]);if(!hosts||hosts>16777214)return null;if(hosts===1)return 32;var bits=30;while(bits>0&&blockOf(bits)-2<hosts)bits--;return bits;}
  if(/^\/?\d{1,2}$/.test(s)){var b=Number(s.replace('/',''));return b>=1&&b<=32?b:null;}
  var b2=T.bitsOf(s);return b2===null||b2<1?null:b2;
 }
 function hostsIn(bits){return bits>=31?blockOf(bits):blockOf(bits)-2;}
 // Every subnet the open devices use: interface subnets (and single addresses) and route destinations.
 function usedPrefixes(devices){
  var out=[];(devices||[]).forEach(function(d){
   (d.interfaces||[]).forEach(function(i){(i.addresses||[]).forEach(function(a){var p=T.prefix(a.ip,a.mask||'');if(!p)return;out.push({n:p.n,bits:p.bits,device:d.name,source:'Interface '+i.name+(i.vlan?' (VLAN '+i.vlan+')':'')+(i.disabled?', shut down':''),kind:'interface'});});});
   (d.routes||[]).forEach(function(r){var p=T.prefix(r.destination,r.mask);if(!p||p.bits===0)return;out.push({n:p.n,bits:p.bits,device:d.name,source:'Route'+(r.gateway?' via '+r.gateway:r.interface?' on '+r.interface:''),kind:'route'});});
  });return out;
 }
 // Free blocks of one size inside a range. A route that covers the whole range (a summary
 // route) does not make it used; it is listed in summaries instead.
 function freeSubnets(rangeText,sizeText,devices,limit){
  limit=limit||16;var range=T.prefix(rangeText);if(!range||text(rangeText).indexOf('/')<0&&!/\s/.test(text(rangeText)))return {error:'Enter the range as a network, for example 10.20.0.0/16.'};
  var bits=sizeBits(sizeText);if(bits===null)return {error:'Enter the size as a prefix (/24) or a number of hosts (50 hosts).'};
  if(bits<range.bits)return {error:'A /'+bits+' is larger than the range '+pText(range.n,range.bits)+'.'};
  var r=span(range),used=[],summaries=[];
  usedPrefixes(devices).forEach(function(p){var s=span(p);if(!overlaps(s,r))return;if(p.kind==='route'&&p.bits<=range.bits){summaries.push({prefix:pText(p.n,p.bits),device:p.device,source:p.source});return;}used.push({prefix:pText(p.n,p.bits),start:Math.max(s.start,r.start),end:Math.min(s.end,r.end),device:p.device,source:p.source,kind:p.kind,n:p.n,bits:p.bits});});
  used.sort(function(a,b){return a.n-b.n||a.bits-b.bits||a.device.localeCompare(b.device);});
  var merged=[];used.slice().sort(function(a,b){return a.start-b.start;}).forEach(function(u){var last=merged[merged.length-1];if(last&&u.start<=last.end+1)last.end=Math.max(last.end,u.end);else merged.push({start:u.start,end:u.end});});
  var size=blockOf(bits),free=[],count=0,cursor=r.start;
  function gap(a,b){if(b<a)return;var first=Math.ceil(a/size)*size,n=Math.floor((b+1-first)/size);if(n<=0)return;count+=n;for(var i=0;i<n&&free.length<limit;i++)free.push(pText(first+i*size,bits));}
  merged.forEach(function(m){gap(cursor,m.start-1);cursor=m.end+1;});gap(cursor,r.end);
  var freePercent=Math.round((r.end-r.start+1-merged.reduce(function(t,m){return t+m.end-m.start+1;},0))/(r.end-r.start+1)*1000)/10;
  return {range:pText(range.n,range.bits),bits:bits,hosts:hostsIn(bits),free:free,freeCount:count,totalBlocks:(r.end-r.start+1)/size,freePercent:freePercent,used:used.map(function(u){return {prefix:u.prefix,device:u.device,source:u.source,kind:u.kind};}),summaries:summaries};
 }
 // Which addresses in a subnet the open files already use, and which are free.
 function freeAddresses(subnetText,devices,live,limit){
  limit=limit||12;var p=T.prefix(subnetText);if(!p||p.bits===32&&text(subnetText).indexOf('/')<0)return {error:'Enter a subnet, for example 10.20.10.0/24.'};
  if(p.bits<16)return {error:'Choose a subnet of /16 or smaller.'};
  var s=span(p),first=p.bits>=31?s.start:s.start+1,last=p.bits>=31?s.end:s.end-1,map=new Map();
  function add(ipText,device,source){var n=T.ip(ipText);if(n===null||n<first||n>last)return;if(!map.has(n))map.set(n,{address:T.ipText(n),n:n,seen:[]});var e=map.get(n),line=device+': '+source;if(e.seen.indexOf(line)<0)e.seen.push(line);}
  (devices||[]).forEach(function(d){
   (d.interfaces||[]).forEach(function(i){(i.addresses||[]).forEach(function(a){add(text(a.ip),d.name,'Interface '+i.name+(i.disabled?' (shut down)':''));});});
   (d.routes||[]).forEach(function(r){if(r.gateway)add(r.gateway,d.name,'Next hop of a route');});
   (d.objects||[]).forEach(function(o){var v=text(o.value),q=T.prefix(v,o.secondary||'');if(q&&q.bits===32)add(T.ipText(q.n),d.name,'Address object '+o.name);});
  });
  ((live&&live.arp)||[]).forEach(function(a){add(text(a.ip||a.address),a.device||'Live data','ARP entry'+(a.mac?' '+a.mac:''));});
  var used=Array.from(map.values()).sort(function(a,b){return a.n-b.n;}),total=last-first+1,freeList=[],ranges=[],start=null,i=first,u=0;
  var usedSet=new Set(used.map(function(x){return x.n;}));
  for(i=first;i<=last;i++){var taken=usedSet.has(i);if(!taken){if(freeList.length<limit)freeList.push(T.ipText(i));if(start===null)start=i;}if((taken||i===last)&&start!==null){var end=taken?i-1:i;if(ranges.length<30)ranges.push(start===end?T.ipText(start):T.ipText(start)+' to '+T.ipText(end));u++;start=null;}}
  return {subnet:pText(p.n,p.bits),hosts:total,used:used.map(function(x){return {address:x.address,seen:x.seen};}),freeCount:total-used.length,free:freeList,ranges:ranges,moreRanges:Math.max(0,u-ranges.length)};
 }
 // VLAN IDs in use across the open devices, and the next free ones.
 function vlanPlan(vlans,startText,count){
  count=count||10;var start=text(startText)?Number(text(startText)):2;if(!Number.isInteger(start)||start<1||start>4094)return {error:'Start at a VLAN ID from 1 to 4094.'};
  var map=new Map();(vlans||[]).forEach(function(v){var id=Number(text(v.id));if(!Number.isInteger(id)||id<1||id>4094)return;if(!map.has(id))map.set(id,{id:id,names:[],devices:[]});var e=map.get(id),name=text(v.name);if(name&&e.names.indexOf(name)<0)e.names.push(name);if(v.device&&e.devices.indexOf(v.device)<0)e.devices.push(v.device);});
  var used=Array.from(map.values()).sort(function(a,b){return a.id-b.id;}),free=[];
  for(var id=start;id<=4094&&free.length<count;id++)if(!map.has(id)&&!(id>=1002&&id<=1005))free.push(id);
  return {used:used,free:free,start:start,conflicts:used.filter(function(v){return v.names.length>1;}).length};
 }
 return {sizeBits:sizeBits,hostsIn:hostsIn,usedPrefixes:usedPrefixes,freeSubnets:freeSubnets,freeAddresses:freeAddresses,vlanPlan:vlanPlan};
});
