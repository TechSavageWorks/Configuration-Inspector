// Workspace file (webview/workspace_file.js): one .ciworkspace file with everything open.
const assert=require('node:assert/strict'),W=require('../webview/workspace_file.js');
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}function eq(a,b,m){checks++;assert.deepEqual(a,b,m);}
const snapshot={schema:1,count:1,selected:0,comparison:-1,models:[{filename:'sw1.conf',snapshot:'{}',decodedText:''}],view:'overview'};
const bytes=new Uint8Array(70000).map((_,i)=>i*7%256);
const text=W.build({snapshot:JSON.stringify(snapshot),name:'Example Branch',appVersion:'5.83.0',secretsLeftOut:true,now:Date.UTC(2026,11,17),evidence:[{name:'core-show.txt',bytes,assigned:0},{name:'',bytes}],siteEdits:{links:[{a:'SW1',b:'FW1'}]},reportOptions:{title:'Example',ports:'used'}});
const back=W.read(text);
eq(back.workspace,snapshot,'configurations snapshot round trip');
eq(back.name,'Example Branch','name kept');eq(back.savedAt,'2026-12-17T00:00:00.000Z','saved time');eq(back.appVersion,'5.83.0','app version');ok(back.secretsLeftOut,'secrets flag kept');
eq(back.evidence.length,1,'unnamed evidence dropped');eq(back.evidence[0].name,'core-show.txt','evidence name');eq(back.evidence[0].assigned,0,'evidence assignment');
ok(Buffer.from(back.evidence[0].bytes).equals(Buffer.from(bytes)),'evidence bytes round trip (larger than one base64 chunk)');
eq(back.siteEdits,{links:[{a:'SW1',b:'FW1'}]},'site edits kept');eq(back.reportOptions,{title:'Example',ports:'used'},'report options kept');
eq(JSON.parse(text).schema,'config-inspector-workspace/v1','file carries its schema');
// Names.
eq(W.filename('Example Branch'),'Example Branch.ciworkspace','plain name');eq(W.filename('../a/b:c*'),'a_b_c.ciworkspace','unsafe characters replaced');eq(W.filename(''),'Config_Inspector_workspace.ciworkspace','empty name');
ok(W.isWorkspaceFile('Site.CIWORKSPACE')&&!W.isWorkspaceFile('site.json'),'file type by extension');
// Refusals.
for(const bad of ['not json','{"schema":"other"}','{"schema":"config-inspector-workspace/v1"}',JSON.stringify({schema:'config-inspector-rules/v1',rules:[]})])assert.throws(()=>W.read(bad),/not a Config Inspector workspace/),checks++;
assert.throws(()=>W.build({snapshot:{schema:2}}),/could not be saved/);checks++;
const odd=W.read(JSON.stringify({schema:W.SCHEMA,workspace:snapshot,evidence:[{name:'x',data:'@@notbase64@@'},{name:'y'}],siteEdits:[1],reportOptions:'x'}));
eq(odd.evidence.length,0,'broken evidence entries skipped');eq(odd.siteEdits,null,'non-object site edits ignored');eq(odd.reportOptions,null,'non-object report options ignored');
console.log('Workspace file tests passed: '+checks+' checks');
