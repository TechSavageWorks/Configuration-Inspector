// Your own review rules and lifecycle notes (webview/own_rules.js).
const assert=require('node:assert/strict'),{boot}=require('./harness.cjs'),O=require('../webview/own_rules.js');
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}function eq(a,b,m){checks++;assert.deepEqual(a,b,m);}
const {ctx,load}=boot(),C=ctx.SWCore,I=ctx.SWImporters,NOW='2026-12-17T12:00:00Z';
function texts(m){return {sourceText:I.configurationText(m,false),shownText:I.configurationText(m,true)};}
function run(m,data,extra){return O.evaluate(m,data,Object.assign({now:NOW,secretKey:C.secretKey,canonical:ctx.SWHardware.canonical},texts(m),extra||{}));}
const cisco=load('tests/fixtures/review-cisco.conf'),forti=load('tests/fixtures/review-forti.conf');

// Matching text and patterns.
ok(O.matcher('SNMP-server community').test('snmp-server community public RW'),'plain text ignores case');
ok(O.matcher('/^ip http server$/').test('ip http server')&&!O.matcher('/^ip http server$/').test('no ip http server'),'regular expression anchors');
ok(!O.matcher('/^ip http/').test('IP HTTP')&&O.matcher('/^ip http/i').test('IP HTTP'),'regular expression flags kept');
ok(/not a valid regular expression/.test(O.ruleError({name:'x',pattern:'/(/'})),'broken pattern rejected with a reason');
ok(/name/.test(O.ruleError({pattern:'x'}))&&/text or/.test(O.ruleError({name:'x'})),'name and pattern required');

// Normalizing stored and imported data.
const data=O.normalize({rules:[{id:'a',name:'NTP configured',check:'include',pattern:'ntp server',severity:'Warning'},{name:'',pattern:'x'},{id:'a',name:'dup',pattern:'y'},{id:'b',name:'No SNMP write',check:'exclude',pattern:'/snmp-server community \\S+ RW/',severity:'Bogus'}],notes:[{id:'n1',target:'model',match:'FG-100F',endOfSupport:'2026-02-30'},{id:'n2',target:'model',match:'FG-100F',endOfSale:'2025-05-01',endOfSupport:'2027-03-01',replacement:'FortiGate 120G'}]});
eq(data.rules.map(r=>r.id),['a','b'],'invalid and duplicate rules dropped');
eq(data.rules[1].severity,'Warning','unknown severity becomes Warning');
eq(data.notes.map(n=>n.id),['n2'],'impossible date rejected');
eq(O.normalize(JSON.parse(O.serialize(data))),data,'serialize round trip');
eq(O.serialize(data).includes('"schema": "config-inspector-rules/v1"'),true,'file carries its schema');

// Must include / must not include on a command-line export.
let r=run(cisco,data);
const missing=r.findings.find(f=>f.ownId==='a'),write=r.findings.find(f=>f.ownId==='b');
ok(missing&&missing.title==='NTP configured'&&missing.area==='Your rules'&&missing.kind==='Recommendation','missing required text is reported');
ok(missing.recordIds.length===1&&cisco.records.some(x=>x.id===missing.recordIds[0]&&x.category==='system'),'a missing line is tied to the device record');
ok(write&&write.evidence.includes('Found: [Sensitive setting omitted]')&&write.locations.some(l=>/^Source line \d+$/.test(l)),'a rule can match a credential line; the line itself stays hidden');
const http=run(cisco,{rules:[{id:'h',name:'No HTTP server',check:'exclude',pattern:'/^ip http server$/'}]}).findings[0];
ok(http&&http.evidence.includes('Found: ip http server')&&http.locations.includes('Source line 4'),'forbidden text shows the line and where it is');
ok(write.recordIds.every(id=>cisco.records.some(x=>x.id===id)),'findings link to real records');
ok(r.findings.every(f=>f.resolution.length>=2&&f.verification.length&&f.evidence.length&&f.locations.length),'findings carry resolution, verification, evidence and location');
eq(new Set(r.findings.map(f=>f.id)).size,r.findings.length,'finding ids are unique');
eq(run(cisco,data).findings.map(f=>f.id),r.findings.map(f=>f.id),'finding ids are stable');
eq(r.checks.map(c=>[c.id,c.findingCount]),[['own-rule',2],['lifecycle',0]],'coverage row for your rules');

// Applies to limits a rule to matching devices.
r=run(cisco,{rules:[{id:'c',name:'FortiGate only',check:'include',pattern:'set admin-sport',appliesTo:'fortinet'}]});
eq(r.findings.length,0,'rule for another vendor is skipped');
r=run(forti,{rules:[{id:'c',name:'Admin HTTPS port moved',check:'include',pattern:'set admin-sport',appliesTo:'fortinet'}]});
eq(r.findings.length,1,'rule applies to the matching vendor');
r=run(forti,{rules:[{id:'d',name:'No TLS 1.0 for admin',check:'exclude',pattern:'tlsv1-0',severity:'High'}]});
ok(r.findings[0]&&r.findings[0].kind==='Issue'&&r.findings[0].severity==='High'&&r.findings[0].evidence.some(e=>/set admin-https-ssl-versions tlsv1-0/.test(e)),'FortiOS source line matched as written, High becomes an issue');
ok(r.findings[0].recordIds.includes('fortigate:system:global:0'),'FortiOS line tied to its record by source line');

// Secrets: hidden in the source text, so never shown or matched.
const secret=run(cisco,{rules:[{id:'s',name:'No password lines',check:'exclude',pattern:'password'}]});
ok(secret.findings.length&&secret.findings.every(f=>!/NEVER_EXPORT|public RW|secret 5|password 7 \S/.test(JSON.stringify(f))),'credential values never appear in evidence');
const fallback=O.evaluate(cisco,{rules:[{id:'s',name:'x',check:'exclude',pattern:'snmp-server'}]},{now:NOW,secretKey:C.secretKey});
ok(fallback.findings.length===1,'without source text, imported settings are matched');

// Lifecycle notes.
const notes=[{id:'l1',target:'model',match:'FGT100F',endOfSale:'2025-01-01',endOfSupport:'2026-06-30',replacement:'FortiGate 120G'},{id:'l2',target:'firmware',match:'7.4',endOfSupport:'2027-03-01'},{id:'l3',target:'firmware',match:'7.2',endOfSupport:'2020-01-01'},{id:'l4',target:'model',match:'FG-100F',endOfSale:'2026-01-01',endOfSupport:'2030-01-01'}];
r=run(forti,{notes:[notes[0]]});
ok(r.findings[0]&&r.findings[0].severity==='High'&&/past end of support/.test(r.findings[0].title)&&r.findings[0].resolution.some(s=>/FortiGate 120G/.test(s)),'past end of support is High with the replacement');
r=run(forti,{notes:[notes[1]]});
ok(r.findings[0]&&r.findings[0].severity==='Warning'&&/in 74 days/.test(r.findings[0].title),'support ending within a year warns with the day count');
r=run(forti,{notes:[notes[2]]});eq(r.findings.length,0,'firmware 7.2 note does not match 7.4.8');
eq(r.checks[0].notes,['No note matches this device\'s model or firmware'],'coverage says when no note matches');
r=run(forti,{notes:[notes[3]]});
ok(r.findings[0]&&r.findings[0].severity==='Info'&&/past end of sale/.test(r.findings[0].title),'model match ignores punctuation; past end of sale is Info');
r=run(forti,{notes:[{id:'l5',target:'model',match:'FGT100F',note:'Owned by the branch office'}]});
ok(r.findings[0]&&/Lifecycle note for/.test(r.findings[0].title)&&r.findings[0].detail==='Owned by the branch office','a note without dates is still shown');
ok(O.firmwareMatches('7.1.2 (example)','7.1')&&O.firmwareMatches('SonicOS 7.1.2-7019','7.1')&&!O.firmwareMatches('7.10.1','7.1')&&!O.firmwareMatches('17.1.0','7.1'),'firmware matches whole version parts');

// Adding findings to the review.
const review=C.analyzeConfiguration(cisco,{now:NOW}),merged=O.apply(review,cisco,data,Object.assign({now:NOW,secretKey:C.secretKey},texts(cisco)));
eq(merged.findings.length,review.findings.length+2,'review gains your findings');
ok(review.findings.every(f=>!f.ownId),'original review left unchanged');
ok(merged.checks.some(c=>c.id==='own-rule')&&merged.limitations.some(l=>/Your own rules/.test(l)),'coverage and limits mention your rules');
const order={High:0,Warning:1,Info:2};ok(merged.findings.filter(f=>f.kind!=='Retained setting').every((f,i,a)=>!i||order[a[i-1].severity]<=order[f.severity]),'merged findings stay in severity order');
ok(O.apply(review,cisco,{rules:[],notes:[]},{now:NOW})===review,'no rules returns the same review');
for(const format of ['json','text','html']){const out=ctx.SWReview.report(merged,cisco.records,format);ok(out.includes('NTP configured'),format+' review export includes your rule');}

// Import merges by id and refuses other files.
const merged2=O.merge(data,O.serialize({rules:[{id:'b',name:'Renamed',check:'exclude',pattern:'x'},{id:'z',name:'New',check:'include',pattern:'y'}]}));
eq(merged2.data.rules.map(x=>x.name),['NTP configured','Renamed','New'],'import replaces same id and adds new');
assert.throws(()=>O.merge(data,'{"rules":[]}'),/not a Config Inspector rules file/);checks++;
assert.throws(()=>O.merge(data,'not json'),/not a Config Inspector rules file/);checks++;

// Storage.
const store=new Map(),storage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,v)};
O.save(storage,data);eq(O.load(storage),data,'saved rules load back');store.set(O.KEY,'{broken');eq(O.load(storage),O.normalize(null),'broken storage starts empty');

console.log('Own rules tests passed: '+checks+' checks');
