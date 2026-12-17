// Visio checklist: the file checks on a Network diagram Visio file, made by the same engine the app uses.
// Fictional data only (the demo site workbook and an EXAMPLE switch).
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const V=require('../webview/visio_check.js'),{demoSite}=require('./xlsx-writer.cjs');
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const html=fs.readFileSync(path.join(__dirname,'../webview/index.html'),'utf8');
const E=new Function(/<script[^>]*id="nds-engine"[^>]*>([\s\S]*?)<\/script>/.exec(html)[1]+';return NDSEngine;')();
const L=['version 16.12','hostname EXAMPLE-ACCESS1','vlan 10',' name USERS'];
for(let p=1;p<=8;p++)L.push('interface GigabitEthernet1/0/'+p,' switchport mode access',' switchport access vlan 10');
const failed=(r,id)=>r.checks.find(c=>c.id===id&&!c.ok);
const passedAllBut=(r,id)=>r.checks.filter(c=>!c.ok).map(c=>c.id).join()===id;
(async()=>{
 const p={name:'Example',devices:[],links:[],warnings:[],stencils:{},optics:{},layout:{order:[],corePages:[],coreExclude:[],includeAPs:false,pageSetup:E.newPageSetup(),snapping:{enabled:true}}};
 E.ensureEvidence(p).sources.push(...await E.readSources([new File([L.join('\n')],'example-access1.txt'),new File([demoSite()],'example-site.xlsx')]));
 E.composeEvidence(p);E.applyAutomaticOrder(p);
 const pages=E.buildPages(p),blob=await E.exportVisio(p,pages),bytes=new Uint8Array(await blob.arrayBuffer());
 const names=pages.map(g=>g.displayName||g.name);

 // A file from the engine passes every check.
 const good=await V.check(bytes,{pages:names});
 ok(good.ok,'the engine\'s Visio file passes: '+JSON.stringify(good.checks.filter(c=>!c.ok)));
 ok(good.checks.length===10&&good.checks[0].id==='open','ten checks, opening first');
 ok(good.counts.pages===pages.length&&good.pages.join('|')===names.join('|'),'page names are read from the file: '+good.pages.join(' | '));
 ok(good.counts.masters>0&&good.counts.devices>0&&good.counts.cables>0&&good.counts.shapes>good.counts.devices,'masters, device shapes, glued cables and shapes are counted: '+JSON.stringify(good.counts));
 ok(await V.check(blob).then(r=>r.ok),'a Blob is read too');
 ok(good.checks.find(c=>c.id==='pages').detail===pages.length+' pages','the pages line says how many');

 // Damaged files fail the check that names the problem, and only that one.
 const parts=await V.unzip(bytes),copy=()=>Object.assign({},parts);
 ok(!(await V.check(new Uint8Array([1,2,3]))).ok&&(await V.check(new Uint8Array([1,2,3]))).checks[0].id==='open','a file that is not a package fails the first check');
 ok(/not a Visio drawing/.test((await V.check(Buffer.from('hello world, not a zip file at all'))).checks[0].detail),'and says why');
 ok(!(await V.check(bytes.subarray(0,bytes.length-40))).ok,'a cut-off file fails');

 let f=copy();delete f['visio/windows.xml'];let r=V.checkParts(f);
 ok(failed(r,'parts')&&/windows\.xml is missing/.test(failed(r,'parts').detail),'a missing part is named');
 ok(failed(r,'recalc')&&failed(r,'links'),'and the document link to it is reported');

 f=copy();f['visio/pages/page2.xml']=f['visio/pages/page2.xml'].replace('</Shapes>','');r=V.checkParts(f);
 ok(passedAllBut(r,'xml')&&/page2\.xml/.test(failed(r,'xml').detail),'damaged XML is named by part: '+(failed(r,'xml')||{}).detail);
 ok(V.xmlProblem('<a><b></a>')&&V.xmlProblem('<a x=1/>')&&V.xmlProblem('<a/><b/>')&&!V.xmlProblem('<?xml version="1.0"?><a f="IF(x>1,2,3)"><!-- c --><b/></a>'),'the XML check: unmatched tags, unquoted attributes, two roots; ">" inside quotes is fine');

 f=copy();f['[Content_Types].xml']=f['[Content_Types].xml'].replace(/<Override PartName="\/visio\/document\.xml"[^>]*\/>/,'');r=V.checkParts(f);
 ok(passedAllBut(r,'types'),'a part without its content type fails the content type check');
 f=copy();f['[Content_Types].xml']=f['[Content_Types].xml'].replace('</Types>','<Override PartName="/visio/masters/master99.xml" ContentType="application/vnd.ms-visio.master+xml"/></Types>');r=V.checkParts(f);
 ok(/master99\.xml is listed but missing/.test((failed(r,'types')||{}).detail),'a listed part that is missing is named');

 f=copy();f['visio/pages/_rels/pages.xml.rels']=f['visio/pages/_rels/pages.xml.rels'].replace('Target="page3.xml"','Target="page33.xml"');r=V.checkParts(f);
 ok(failed(r,'links')&&/page33\.xml/.test(failed(r,'links').detail)&&failed(r,'pages'),'a link to a missing page part is named, and the page is reported');

 f=copy();f['docProps/custom.xml']=f['docProps/custom.xml'].replace('<vt:bool>true</vt:bool>','<vt:bool>false</vt:bool>');r=V.checkParts(f);
 ok(passedAllBut(r,'recalc'),'a file that does not ask Visio to recalculate fails (the error 271 repair)');

 // 5.54.1: a master whose ID is not a number drew empty shapes in Visio.
 f=copy();f['visio/masters/masters.xml']=f['visio/masters/masters.xml'].replace('<Master ID="1" ','<Master ID="art-x" ');r=V.checkParts(f);
 ok(failed(r,'masters')&&/"art-x", not a number/.test(failed(r,'masters').detail),'a master ID that is not a number is named: '+(failed(r,'masters')||{}).detail);
 ok(/uses master 1, which is not in the file/.test(failed(r,'masters').detail),'and so are the shapes that use it');
 const user=Object.keys(parts).filter(k=>/^visio\/pages\/page\d+\.xml$/.test(k)).find(k=>/Master="1"/.test(parts[k]));
 f=copy();f[user.replace('pages/','pages/_rels/')+'.rels']=f[user.replace('pages/','pages/_rels/')+'.rels'].replace(/<Relationship [^>]*Target="\.\.\/masters\/master1\.xml"\/>/,'');r=V.checkParts(f);
 ok(passedAllBut(r,'masters')&&/without linking it/.test(failed(r,'masters').detail),'a page that uses a master it does not link fails');
 f=copy();f['visio/masters/master1.xml']=f['visio/masters/master1.xml'].replace(/<Shapes>[\s\S]*<\/Shapes>/,'<Shapes></Shapes>');r=V.checkParts(f);
 ok(passedAllBut(r,'masters')&&/is empty/.test(failed(r,'masters').detail),'an empty master fails');

 f=copy();f[user]=f[user].replace(/<Shape ID="2" /,'<Shape ID="1" ');r=V.checkParts(f);
 ok(passedAllBut(r,'shapes')&&/sharing the ID 1/.test(failed(r,'shapes').detail),'two shapes with one ID on a page fail');
 const glued=Object.keys(parts).find(k=>/^visio\/pages\/page\d+\.xml$/.test(k)&&/<Connect /.test(parts[k]));
 f=copy();f[glued]=f[glued].replace(/(<Connect [^>]*ToSheet=")\d+"/,'$19999"');r=V.checkParts(f);
 ok(passedAllBut(r,'glue')&&/9999/.test(failed(r,'glue').detail),'a cable glued to a shape that is not on the page fails');

 f=copy();f['visio/pages/pages.xml']=f['visio/pages/pages.xml'].replace(/Name="Site Map" NameU="Site Map"/,'Name="Core Network" NameU="Core Network"');r=V.checkParts(f);
 ok(passedAllBut(r,'pages')&&/two pages are named "Core Network"/.test(failed(r,'pages').detail),'two pages with one name fail');
 r=V.checkParts(copy(),{pages:names.slice(1)});
 ok(passedAllBut(r,'pages')&&/drew \d+ pages but the file has/.test(failed(r,'pages').detail),'a file with a different page count from the app fails');

 // What to check in Visio.
 const steps=V.visioSteps(names);
 ok(steps.length===6&&steps[0].id==='opens'&&/error 271/i.test(steps[0].hint),'six steps in Visio, opening first');
 ok(steps[1].label.includes(pages.length+' pages')&&steps[1].label.includes('Core Network'),'the page tab step names the pages: '+steps[1].label);
 ok(/and \d+ more$/.test(steps[1].label)===(names.length>6),'long page lists are shortened');
 ok(V.visioSteps([])[1].label==='Every page tab is at the bottom of the window','without page names the step is general');
 console.log(checks+' Visio checklist checks passed');
})().catch(e=>{console.error(e);process.exit(1);});
