(function(root,factory){
 'use strict';
 var api=factory(root);
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SWVisioCheck=api;
})(typeof window!=='undefined'?window:globalThis,function(root){
 'use strict';
 // Visio checklist (owner roadmap): checks a Network diagram Visio (.vsdx) file before it is opened in
 // Visio, and lists what to look at once it is open there. The file checks cover what made Visio refuse
 // earlier exports (error 271 in 5.47/5.48, empty shapes from non-numeric master IDs in 5.54.1):
 // missing parts, broken links between parts, damaged XML, master and shape references.
 // Nothing is sent anywhere; the file is read in memory.
 var MAX_UNZIPPED=256*1024*1024;
 var REQUIRED=['[Content_Types].xml','_rels/.rels','visio/document.xml','visio/_rels/document.xml.rels','visio/pages/pages.xml','visio/pages/_rels/pages.xml.rels','visio/windows.xml','docProps/custom.xml'];
 function u16(b,o){return b[o]|(b[o+1]<<8);}
 function u32(b,o){return (b[o]|(b[o+1]<<8)|(b[o+2]<<16)|(b[o+3]<<24))>>>0;}
 async function inflateRaw(data){
  if(typeof DecompressionStream!=='undefined'){var stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(stream).arrayBuffer());}
  if(typeof require==='function')return new Uint8Array(require('zlib').inflateRawSync(data));
  throw new Error('This browser cannot read compressed files.');
 }
 // Reads every entry of a ZIP file into {name: text}. Throws when the file is not a ZIP package.
 async function unzip(bytes){
  if(!bytes||bytes.length<22||bytes[0]!==0x50||bytes[1]!==0x4b)throw new Error('The file is not a Visio drawing package.');
  var end=-1;for(var i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(u32(bytes,i)===0x06054b50){end=i;break;}
  if(end<0)throw new Error('The Visio file is incomplete.');
  var count=u16(bytes,end+10),offset=u32(bytes,end+16),files={},total=0,decoder=new TextDecoder('utf-8');
  for(var n=0;n<count;n++){
   if(u32(bytes,offset)!==0x02014b50)throw new Error('The Visio file is damaged.');
   var method=u16(bytes,offset+10),size=u32(bytes,offset+20),usize=u32(bytes,offset+24),nameLen=u16(bytes,offset+28),extra=u16(bytes,offset+30),comment=u16(bytes,offset+32),local=u32(bytes,offset+42);
   var name=decoder.decode(bytes.subarray(offset+46,offset+46+nameLen));offset+=46+nameLen+extra+comment;
   total+=usize;if(total>MAX_UNZIPPED)throw new Error('The Visio file is too large to check.');
   if(u32(bytes,local)!==0x04034b50)throw new Error('The Visio file is damaged.');
   var start=local+30+u16(bytes,local+26)+u16(bytes,local+28),data=bytes.subarray(start,start+size);
   var out=method===0?data:method===8?await inflateRaw(data):null;if(!out)throw new Error('The Visio file uses a compression this check cannot read.');
   files[name]=/\.(xml|rels)$/i.test(name)?decoder.decode(out):out;
  }
  return files;
 }
 // Well-formed XML: every tag closed in order, quoted attributes, one root element. Returns '' or the problem.
 function xmlProblem(text){
  var stack=[],i=0,roots=0,n=text.length;
  while(i<n){
   var lt=text.indexOf('<',i);if(lt<0)break;
   if(text.startsWith('<?',lt)){var e1=text.indexOf('?>',lt+2);if(e1<0)return 'an unfinished declaration';i=e1+2;continue;}
   if(text.startsWith('<!--',lt)){var e2=text.indexOf('-->',lt+4);if(e2<0)return 'an unfinished comment';i=e2+3;continue;}
   if(text.startsWith('<![CDATA[',lt)){var e3=text.indexOf(']]>',lt+9);if(e3<0)return 'an unfinished text block';i=e3+3;continue;}
   if(text.startsWith('<!',lt)){var e4=text.indexOf('>',lt);if(e4<0)return 'an unfinished declaration';i=e4+1;continue;}
   var j=lt+1,quote='';
   while(j<n){var c=text[j];if(quote){if(c===quote)quote='';}else if(c==='"'||c==="'")quote=c;else if(c==='>')break;else if(c==='<')return 'a "<" inside a tag';j++;}
   if(j>=n)return 'an unfinished tag';
   var body=text.slice(lt+1,j);i=j+1;
   if(body[0]==='/'){var close=body.slice(1).trim();if(!stack.length||stack[stack.length-1]!==close)return 'a closing </'+close+'> that does not match';stack.pop();continue;}
   var self=body[body.length-1]==='/',m=/^([A-Za-z_][\w.:-]*)/.exec(body);if(!m)return 'a tag without a name';
   var attrs=body.slice(m[1].length,self?-1:undefined);if(!/^(\s+[A-Za-z_][\w.:-]*\s*=\s*("[^"<]*"|'[^'<]*'))*\s*$/.test(attrs))return 'a badly written attribute on <'+m[1]+'>';
   if(!stack.length){roots++;if(roots>1)return 'more than one top element';}
   if(!self)stack.push(m[1]);
  }
  if(stack.length)return 'an unclosed <'+stack[stack.length-1]+'>';
  if(!roots)return 'no content';
  return '';
 }
 function attr(tag,name){var m=new RegExp('\\s'+name.replace(/[.:]/g,'\\$&')+'="([^"]*)"').exec(tag);return m?m[1]:null;}
 function tags(text,name){return String(text||'').match(new RegExp('<'+name+'\\b[^>]*>','g'))||[];}
 function unescape(s){return String(s||'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');}
 function relsPath(part){var k=part.lastIndexOf('/');return part.slice(0,k+1)+'_rels/'+part.slice(k+1)+'.rels';}
 function resolve(fromPart,target){
  if(target[0]==='/')return target.slice(1);
  var parts=fromPart.split('/');parts.pop();
  target.split('/').forEach(function(p){if(p==='..')parts.pop();else if(p&&p!=='.')parts.push(p);});
  return parts.join('/');
 }
 // {rId: part} for a part's relationships, and the targets that are missing.
 function rels(files,part){
  var text=files[relsPath(part)],map={},missing=[];if(typeof text!=='string')return {map:map,missing:missing,present:false};
  tags(text,'Relationship').forEach(function(t){if(attr(t,'TargetMode')==='External')return;var id=attr(t,'Id'),target=resolve(part,unescape(attr(t,'Target')||''));map[id]=target;if(!(target in files))missing.push(target);});
  return {map:map,missing:missing,present:true};
 }
 function plural(n,one,many){return n+' '+(n===1?one:(many||one+'s'));}
 function list(items,max){max=max||4;return items.slice(0,max).join(', ')+(items.length>max?' and '+(items.length-max)+' more':'');}
 // Checks an unpacked package ({path: text or bytes}). expected (optional): {pages: [names]} drawn in the app.
 function checkParts(files,expected){
  var checks=[];function add(id,label,problems,okDetail){checks.push({id:id,label:label,ok:!problems.length,detail:problems.length?list(problems):(okDetail||'')});}
  var names=Object.keys(files);
  // 1. Every part Visio needs.
  add('parts','Has every part Visio needs',REQUIRED.filter(function(p){return !(p in files);}).map(function(p){return p+' is missing';}),names.length+' parts');
  // 2. XML is well formed.
  var bad=[];names.forEach(function(p){if(typeof files[p]==='string'){var why=xmlProblem(files[p]);if(why)bad.push(p+' has '+why);}});
  add('xml','Every XML part is well formed',bad);
  // 3. Content types: each XML part is typed, and each typed part exists.
  var types=files['[Content_Types].xml']||'',defaults={},overrides={},typeProblems=[];
  tags(types,'Default').forEach(function(t){defaults[String(attr(t,'Extension')||'').toLowerCase()]=attr(t,'ContentType');});
  tags(types,'Override').forEach(function(t){var p=unescape(attr(t,'PartName')||'').replace(/^\//,'');overrides[p]=attr(t,'ContentType');if(!(p in files))typeProblems.push(p+' is listed but missing');});
  names.forEach(function(p){if(p==='[Content_Types].xml'||overrides[p])return;var ext=(/\.([^./]+)$/.exec(p)||[])[1];if(!ext||!defaults[ext.toLowerCase()])typeProblems.push(p+' has no content type');});
  [['visio/document.xml','application/vnd.ms-visio.drawing.main+xml'],['visio/pages/pages.xml','application/vnd.ms-visio.pages+xml'],['visio/masters/masters.xml','application/vnd.ms-visio.masters+xml']].forEach(function(x){if(x[0] in files&&overrides[x[0]]!==x[1])typeProblems.push(x[0]+' is not typed as '+x[1]);});
  add('types','Every part has the right content type',typeProblems);
  // 4. Every relationship points at a part in the file.
  var relProblems=[];names.forEach(function(p){if(!/_rels\/[^/]+\.rels$/.test(p))return;var src=p.replace(/_rels\/([^/]+)\.rels$/,'$1');if(src!==''&&!(src in files))relProblems.push(p+' belongs to a missing part');rels(files,src).missing.forEach(function(m){relProblems.push(p+' points at missing '+m);});});
  var root=rels(files,'');if(!Object.keys(root.map).some(function(k){return root.map[k]==='visio/document.xml';}))relProblems.push('the package does not point at visio/document.xml');
  add('links','Every link between parts leads somewhere',relProblems);
  // 5. Settings Visio uses to rebuild the drawing on open (the error 271 repair).
  var recalc=/name="RecalcDocument"[\s\S]*?<vt:bool>(true|1)<\/vt:bool>/.test(files['docProps/custom.xml']||''),docRels=rels(files,'visio/document.xml'),hasWindows=Object.keys(docRels.map).some(function(k){return docRels.map[k]==='visio/windows.xml';})&&'visio/windows.xml' in files;
  add('recalc','Visio is told to rebuild the drawing when it opens',[recalc?'':'docProps/custom.xml does not ask Visio to recalculate',hasWindows?'':'visio/document.xml does not link visio/windows.xml, the window settings'].filter(Boolean));
  // Masters: numeric IDs, each with its own master part.
  var mastersText=files['visio/masters/masters.xml']||'',masterRels=rels(files,'visio/masters/masters.xml'),masterPart={},masterProblems=[],masterIds=[];
  (mastersText.match(/<Master\b[^>]*>[\s\S]*?<\/Master>/g)||[]).forEach(function(block){
   var open=/^<Master\b[^>]*>/.exec(block)[0],id=attr(open,'ID'),name=unescape(attr(open,'Name')||attr(open,'NameU')||id),rel=/<Rel\b[^>]*r:id="([^"]+)"/.exec(block);
   if(!/^\d+$/.test(String(id)))masterProblems.push('"'+name+'" has the ID "'+id+'", not a number');
   else if(masterIds.indexOf(id)>=0)masterProblems.push('two masters share the ID '+id);
   masterIds.push(id);
   var part=rel&&masterRels.map[rel[1]];if(!part||!(part in files))masterProblems.push('"'+name+'" has no master part');else{masterPart[id]=part;if(!tags(files[part],'Shape').length)masterProblems.push('"'+name+'" is empty');}
  });
  // Pages.
  var pagesText=files['visio/pages/pages.xml']||'',pageRels=rels(files,'visio/pages/pages.xml'),pages=[],pageProblems=[];
  (pagesText.match(/<Page\b[^>]*>[\s\S]*?<\/Page>/g)||[]).forEach(function(block,i){
   var open=/^<Page\b[^>]*>/.exec(block)[0],name=unescape(attr(open,'Name')||attr(open,'NameU')||''),rel=/<Rel\b[^>]*r:id="([^"]+)"/.exec(block),part=rel&&pageRels.map[rel[1]];
   var w=Number((/<Cell N="PageWidth" V="([^"]+)"/.exec(block)||[])[1]),h=Number((/<Cell N="PageHeight" V="([^"]+)"/.exec(block)||[])[1]);
   pages.push({name:name,part:part&&part in files?part:'',background:attr(open,'Background')==='1',width:w,height:h});
   if(!name)pageProblems.push('page '+(i+1)+' has no name');
   if(!part||!(part in files))pageProblems.push('"'+(name||'page '+(i+1))+'" has no page part');
   if(!(w>0&&h>0))pageProblems.push('"'+(name||'page '+(i+1))+'" has no page size');
  });
  var seen={};pages.forEach(function(p){if(p.name&&seen[p.name])pageProblems.push('two pages are named "'+p.name+'"');seen[p.name]=1;});
  if(!pages.length)pageProblems.push('the file has no pages');
  var expectedPages=expected&&Array.isArray(expected.pages)?expected.pages:null;
  if(expectedPages&&expectedPages.length!==pages.filter(function(p){return !p.background;}).length)pageProblems.push('the app drew '+plural(expectedPages.length,'page')+' but the file has '+plural(pages.length,'page'));
  add('pages','Every page is there, named and sized',pageProblems,plural(pages.length,'page'));
  // Shapes on each page: unique IDs, masters that exist and are linked from the page, cables glued to shapes.
  var shapeProblems=[],refProblems=[],glueProblems=[],empty=[],totals={shapes:0,devices:0,cables:0};
  pages.forEach(function(p){
   var text=p.part?files[p.part]:'';if(!text)return;var ids={},dup=[],shapes=tags(text,'Shape'),own=rels(files,p.part),linked={};
   Object.keys(own.map).forEach(function(k){linked[own.map[k]]=1;});
   shapes.forEach(function(t){var id=attr(t,'ID');if(ids[id])dup.push(id);ids[id]=1;var m=attr(t,'Master');
    if(m!==null){if(!masterPart[m])refProblems.push('"'+p.name+'" uses master '+m+', which is not in the file');else if(!linked[masterPart[m]])refProblems.push('"'+p.name+'" uses master '+m+' without linking it');else totals.devices++;}});
   if(dup.length)shapeProblems.push('"'+p.name+'" has shapes sharing the ID '+list(dup.filter(function(x,i,a){return a.indexOf(x)===i;}),3));
   if(!shapes.length)empty.push('"'+p.name+'" is empty');
   totals.shapes+=shapes.length;
   var cables={};tags(text,'Connect').forEach(function(t){var from=attr(t,'FromSheet'),to=attr(t,'ToSheet');cables[from]=1;if(!ids[from]||!ids[to])glueProblems.push('"'+p.name+'" glues shape '+from+' to '+to+', which is not on the page');});
   totals.cables+=Object.keys(cables).length;
  });
  add('shapes','Every page has shapes, each with its own ID',shapeProblems.concat(empty),plural(totals.shapes,'shape'));
  add('masters','Device shapes use masters that are in the file',masterProblems.concat(refProblems),plural(masterIds.length,'master')+', '+plural(totals.devices,'device shape'));
  add('glue','Cables are glued to shapes on the same page',glueProblems,plural(totals.cables,'glued cable'));
  return {ok:checks.every(function(c){return c.ok;}),checks:checks,pages:pages.map(function(p){return p.name;}),counts:{pages:pages.length,masters:masterIds.length,shapes:totals.shapes,devices:totals.devices,cables:totals.cables}};
 }
 async function check(bytes,expected){
  var u8=bytes instanceof Uint8Array?bytes:bytes&&typeof bytes.arrayBuffer==='function'?new Uint8Array(await bytes.arrayBuffer()):new Uint8Array(bytes||[]);
  var files;try{files=await unzip(u8);}catch(e){return {ok:false,checks:[{id:'open',label:'The file is a Visio drawing package',ok:false,detail:String(e&&e.message||e)}],pages:[],counts:{pages:0,masters:0,shapes:0,devices:0,cables:0}};}
  var r=checkParts(files,expected);r.checks.unshift({id:'open',label:'The file is a Visio drawing package',ok:true,detail:Math.round(u8.length/1024)+' KB'});return r;
 }
 // What to look at in Visio itself, which no file check can see. Page names are filled in.
 function visioSteps(pages){
  var p=(pages||[]).filter(Boolean);
  return [
   {id:'opens',label:'The file opens in Visio without a repair or error message',hint:'Error 271 or "Visio found a problem" means the file was not accepted.'},
   {id:'tabs',label:p.length?'The page tabs at the bottom show '+plural(p.length,'page')+': '+list(p,6):'Every page tab is at the bottom of the window'},
   {id:'devices',label:'Devices show their front panels and port numbers, not empty boxes'},
   {id:'cables',label:'Dragging a device keeps its cables attached'},
   {id:'labels',label:'Port and cable labels can be read at 100% zoom'},
   {id:'print',label:'Print preview fits each page on one sheet'}
  ];
 }
 return {check:check,checkParts:checkParts,unzip:unzip,xmlProblem:xmlProblem,visioSteps:visioSteps,REQUIRED:REQUIRED};
});
