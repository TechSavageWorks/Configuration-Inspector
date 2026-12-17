// Planning tools (webview/planning.js): free subnets, free addresses and free VLAN IDs.
const assert=require('node:assert/strict'),P=require('../webview/planning.js');
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}function eq(a,b,m){checks++;assert.deepEqual(a,b,m);}
// Fictional site: a core switch and a firewall. Documentation and private addresses only.
const devices=[
 {name:'EXAMPLE-CORE',interfaces:[{name:'Vlan10',vlan:'10',addresses:[{ip:'10.20.0.1',mask:'255.255.255.0'}]},{name:'Vlan20',vlan:'20',addresses:[{ip:'10.20.1.1/24'}]},{name:'Vlan30',vlan:'30',disabled:true,addresses:[{ip:'10.20.3.1',mask:'255.255.255.128'}]},{name:'Loopback0',addresses:[{ip:'10.20.255.1',mask:''}]}],
  routes:[{destination:'0.0.0.0',mask:'0.0.0.0',gateway:'10.20.99.2'},{destination:'10.20.0.0',mask:'255.255.0.0',gateway:'10.20.99.2'},{destination:'10.20.8.0/22',gateway:'10.20.0.5'}],objects:[{name:'printer',kind:'Host',value:'10.20.0.50/32'}]},
 {name:'EXAMPLE-FW',interfaces:[{name:'X0',addresses:[{ip:'10.20.99.2',mask:'255.255.255.0'}]},{name:'X1',addresses:[{ip:'203.0.113.10',mask:'255.255.255.248'}]}],routes:[],objects:[]}];
// Sizes.
eq(P.sizeBits('/26'),26,'prefix length');eq(P.sizeBits('26'),26,'bare number is a prefix length');eq(P.sizeBits('255.255.255.192'),26,'dotted mask');
eq(P.sizeBits('50 hosts'),26,'50 hosts fit a /26');eq(P.sizeBits('62 hosts'),26,'62 hosts fit a /26');eq(P.sizeBits('63 hosts'),25,'63 hosts need a /25');eq(P.sizeBits('2 hosts'),30,'2 hosts fit a /30');eq(P.sizeBits('1 host'),32,'one host is a /32');
eq(P.sizeBits('big'),null,'nonsense refused');eq(P.hostsIn(24),254,'usable hosts in a /24');eq(P.hostsIn(31),2,'/31 has two');
// Free subnets.
let r=P.freeSubnets('10.20.0.0/16','/24',devices);
eq(r.range,'10.20.0.0/16','range shown');eq(r.free.slice(0,3),['10.20.2.0/24','10.20.4.0/24','10.20.5.0/24'],'first free /24s skip used ones, including a partly used /24');
ok(!r.free.includes('10.20.8.0/24')&&r.free.includes('10.20.12.0/24'),'a routed /22 is used');
ok(!r.free.includes('10.20.99.0/24')&&!r.free.includes('10.20.255.0/24'),'firewall subnet and loopback count');
eq(r.freeCount,256-9,'free /24 count');
eq(r.summaries.map(s=>s.prefix),['10.20.0.0/16'],'a summary route covering the range is listed, not counted');
ok(r.used.some(u=>u.prefix==='10.20.3.0/25'&&/shut down/.test(u.source)),'shut-down interface still counts, and says so');
eq(r.free.length,16,'list is capped');
r=P.freeSubnets('10.20.0.0/22','50 hosts',devices);eq(r.bits,26,'hosts converted');eq(r.free,['10.20.2.0/26','10.20.2.64/26','10.20.2.128/26','10.20.2.192/26','10.20.3.128/26','10.20.3.192/26'],'free /26s around a /25');
r=P.freeSubnets('192.0.2.0/24','/28',devices);eq(r.freeCount,16,'untouched range is all free');eq(r.used,[],'nothing used');
ok(/larger than/.test(P.freeSubnets('10.20.0.0/24','/16',devices).error),'size larger than range refused');
ok(/range as a network/.test(P.freeSubnets('10.20.0.1','/24',devices).error),'a single address is not a range');
ok(/size as a prefix/.test(P.freeSubnets('10.20.0.0/16','huge',devices).error),'bad size refused');
// Free addresses.
let a=P.freeAddresses('10.20.0.0/24',devices,{arp:[{ip:'10.20.0.25',mac:'0000.5e00.5325',device:'EXAMPLE-CORE'}]});
eq(a.used.map(u=>u.address),['10.20.0.1','10.20.0.5','10.20.0.25','10.20.0.50'],'interface, next hop, ARP and host object');
ok(a.used.find(u=>u.address==='10.20.0.50').seen[0]==='EXAMPLE-CORE: Address object printer','where each address was seen');
eq(a.hosts,254,'usable hosts');eq(a.freeCount,250,'free count');eq(a.free.slice(0,4),['10.20.0.2','10.20.0.3','10.20.0.4','10.20.0.6'],'first free addresses');
eq(a.ranges.slice(0,3),['10.20.0.2 to 10.20.0.4','10.20.0.6 to 10.20.0.24','10.20.0.26 to 10.20.0.49'],'free ranges');eq(a.ranges[a.ranges.length-1],'10.20.0.51 to 10.20.0.254','last free range ends before broadcast');
a=P.freeAddresses('10.20.99.0/30',devices,null);eq(a.used.map(u=>u.address),['10.20.99.2'],'small subnet');eq(a.free,['10.20.99.1'],'only the free host');
ok(/\/16 or smaller/.test(P.freeAddresses('10.0.0.0/8',devices).error),'very large subnet refused');ok(/Enter a subnet/.test(P.freeAddresses('nonsense',devices).error),'bad subnet refused');
// VLAN IDs.
const v=P.vlanPlan([{id:'10',name:'USERS',device:'EXAMPLE-CORE'},{id:'10',name:'STAFF',device:'EXAMPLE-ACCESS'},{id:'20',name:'VOICE',device:'EXAMPLE-CORE'},{id:'1',name:'default',device:'EXAMPLE-CORE'},{id:'5000'}],'',5);
eq(v.used.map(x=>x.id),[1,10,20],'used IDs, invalid dropped');eq(v.used[1].names,['USERS','STAFF'],'names kept');eq(v.conflicts,1,'same ID with two names counted');
eq(v.free,[2,3,4,5,6],'next free IDs');eq(P.vlanPlan([{id:'1000'},{id:'1001'}],'1000',3).free,[1006,1007,1008],'reserved 1002-1005 skipped');
ok(/1 to 4094/.test(P.vlanPlan([], '5000').error),'start out of range refused');
console.log('Planning tests passed: '+checks+' checks');
