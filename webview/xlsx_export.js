(function(root,factory){
 'use strict';
 var api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SWXlsxExport=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 // Writes Excel workbooks (.xlsx, Office Open XML) without any library: plain sheets with
 // a styled, frozen and filterable header row. Every value is written as text or a number,
 // never as a formula, so text from imported configurations cannot run in Excel.
 // Used for the client workbook, built from the same masked data as the client report.
 function text(v){return v===undefined||v===null?'':String(v);}
 function xml(v){return text(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'').replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g,'$1').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
 function utf8(s){
  if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(s);
  return Uint8Array.from(Buffer.from(s,'utf8'));
 }
 var CRC=(function(){var t=new Uint32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
 function crc32(b){var c=0xffffffff;for(var i=0;i<b.length;i++)c=CRC[(c^b[i])&0xff]^(c>>>8);return (c^0xffffffff)>>>0;}
 // A ZIP archive with stored (uncompressed) entries: every spreadsheet app reads it, and
 // it needs no compression code. Dates are fixed so the same report gives the same bytes.
 function zip(files){
  var parts=[],central=[],offset=0;
  function u16(a,o,v){a[o]=v&255;a[o+1]=(v>>>8)&255;}
  function u32(a,o,v){a[o]=v&255;a[o+1]=(v>>>8)&255;a[o+2]=(v>>>16)&255;a[o+3]=(v>>>24)&255;}
  files.forEach(function(f){
   var name=utf8(f[0]),data=typeof f[1]==='string'?utf8(f[1]):f[1],crc=crc32(data),local=new Uint8Array(30),head=new Uint8Array(46);
   u32(local,0,0x04034b50);u16(local,4,20);u16(local,6,0x0800);u16(local,8,0);u16(local,10,0);u16(local,12,0x21);u32(local,14,crc);u32(local,18,data.length);u32(local,22,data.length);u16(local,26,name.length);
   u32(head,0,0x02014b50);u16(head,4,20);u16(head,6,20);u16(head,8,0x0800);u16(head,10,0);u16(head,12,0);u16(head,14,0x21);u32(head,16,crc);u32(head,20,data.length);u32(head,24,data.length);u16(head,28,name.length);u32(head,42,offset);
   parts.push(local,name,data);central.push(head,name);offset+=30+name.length+data.length;
  });
  var size=central.reduce(function(n,p){return n+p.length;},0),end=new Uint8Array(22);
  u32(end,0,0x06054b50);u16(end,8,files.length);u16(end,10,files.length);u32(end,12,size);u32(end,16,offset);
  var all=parts.concat(central,[end]),out=new Uint8Array(offset+size+22),at=0;
  all.forEach(function(p){out.set(p,at);at+=p.length;});
  return out;
 }
 function column(i){var s='';i++;while(i){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26);}return s;}
 // Sheet names: at most 31 characters, none of : \ / ? * [ ], unique ignoring case.
 function sheetNames(names){
  var used=new Set();
  return names.map(function(n){
   var base=text(n).replace(/[:\\\/?*\[\]]/g,' ').replace(/^'+|'+$/g,'').trim().slice(0,31)||'Sheet',name=base,i=2;
   while(used.has(name.toLowerCase())){var suffix=' ('+(i++)+')';name=base.slice(0,31-suffix.length)+suffix;}
   used.add(name.toLowerCase());return name;
  });
 }
 var STYLE={normal:0,header:1,wrap:2,title:3,label:4};
 var STYLES='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
  '<fonts count="3"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><color rgb="FF1F2A3D"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="16"/><color rgb="FF2D3E9A"/><name val="Calibri"/><family val="2"/></font></fonts>'+
  '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE8ECF6"/><bgColor indexed="64"/></patternFill></fill></fills>'+
  '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color rgb="FFB8C2D8"/></bottom><diagonal/></border></borders>'+
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+
  '<cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top"/></xf>'+
  '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="top"/></xf>'+
  '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>'+
  '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>'+
  '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top"/></xf></cellXfs>'+
  '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 var WRAP_AT=60;
 function cellXML(ref,v,style){
  if(v===''||v===undefined||v===null)return style?'<c r="'+ref+'" s="'+style+'"/>':'';
  if(typeof v==='number'&&isFinite(v))return '<c r="'+ref+'"'+(style?' s="'+style+'"':'')+'><v>'+v+'</v></c>';
  var s=text(v);if(s.length>32767)s=s.slice(0,32760)+' [cut]';
  return '<c r="'+ref+'"'+(style?' s="'+style+'"':'')+' t="inlineStr"><is><t'+(/^\s|\s$|\n/.test(s)?' xml:space="preserve"':'')+'>'+xml(s)+'</t></is></c>';
 }
 // sheet: {name, rows: [[cell...]], header: row index of the column headings (default 0; -1 for none),
 // styles: {rowIndex: style name} for rows above the header}
 function sheetXML(sheet){
  var rows=sheet.rows||[],header=sheet.header===undefined?0:sheet.header,width=rows.reduce(function(n,r){return Math.max(n,r.length);},0);
  var widths=[];for(var c=0;c<width;c++){var w=8;rows.forEach(function(r,ri){if(ri<header)return;var v=r[c];if(v===undefined||v===null)return;text(v).split('\n').forEach(function(line){w=Math.max(w,line.length+2);});});widths.push(Math.min(w,WRAP_AT));}
  var wrapCols=widths.map(function(w,c){return rows.some(function(r,ri){return ri>header&&(text(r[c]).length>WRAP_AT-2||/\n/.test(text(r[c])));});});
  var view='<sheetViews><sheetView workbookViewId="0"'+(sheet.first?' tabSelected="1"':'')+'>'+(header>=0&&rows.length>header+1?'<pane ySplit="'+(header+1)+'" topLeftCell="A'+(header+2)+'" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A'+(header+2)+'" sqref="A'+(header+2)+'"/>':'')+'</sheetView></sheetViews>';
  var cols=width?'<cols>'+widths.map(function(w,i){return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>';}).join('')+'</cols>':'';
  var data='<sheetData>'+rows.map(function(r,ri){
   var named=sheet.styles&&sheet.styles[ri],style=ri===header?STYLE.header:named?STYLE[named]:0;
   return '<row r="'+(ri+1)+'">'+r.map(function(v,ci){return cellXML(column(ci)+(ri+1),v,style||(ri>header&&wrapCols[ci]?STYLE.wrap:0));}).join('')+'</row>';
  }).join('')+'</sheetData>';
  var filter=header>=0&&width&&rows.length>header?'<autoFilter ref="'+filterRef(sheet)+'"/>':'';
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'+view+'<sheetFormatPr defaultRowHeight="15"/>'+cols+data+filter+'<pageMargins left="0.5" right="0.5" top="0.75" bottom="0.75" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>';
 }
 function filterRef(sheet){var rows=sheet.rows,header=sheet.header===undefined?0:sheet.header,width=rows.reduce(function(n,r){return Math.max(n,r.length);},0);return 'A'+(header+1)+':'+column(width-1)+rows.length;}
 // Returns the workbook as bytes (Uint8Array).
 function workbook(sheets,options){
  options=options||{};sheets=(sheets||[]).filter(Boolean);if(!sheets.length)sheets=[{name:'Sheet1',rows:[],header:-1}];
  var names=sheetNames(sheets.map(function(s){return s.name;}));sheets=sheets.map(function(s,i){return Object.assign({},s,{name:names[i],first:i===0});});
  var defined=sheets.map(function(s,i){var header=s.header===undefined?0:s.header,width=(s.rows||[]).reduce(function(n,r){return Math.max(n,r.length);},0);if(header<0||!width||s.rows.length<=header)return '';var ref=filterRef(s).split(':');return '<definedName name="_xlnm._FilterDatabase" localSheetId="'+i+'" hidden="1">\''+xml(s.name.replace(/'/g,"''"))+'\'!$'+ref[0].replace(/(\d+)$/,'$$$1')+':$'+ref[1].replace(/(\d+)$/,'$$$1')+'</definedName>';}).join('');
  var created=(options.date instanceof Date&&!isNaN(options.date)?options.date:new Date()).toISOString().replace(/\.\d+Z$/,'Z');
  var files=[
   ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map(function(s,i){return '<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';}).join('')+'<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>'],
   ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>'],
   ['docProps/core.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>'+xml(options.title||'')+'</dc:title><dc:creator>Config Inspector</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">'+created+'</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">'+created+'</dcterms:modified></cp:coreProperties>'],
   ['docProps/app.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Config Inspector</Application></Properties>'],
   ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView activeTab="0"/></bookViews><sheets>'+sheets.map(function(s,i){return '<sheet name="'+xml(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>';}).join('')+'</sheets>'+(defined?'<definedNames>'+defined+'</definedNames>':'')+'</workbook>'],
   ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map(function(s,i){return '<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>';}).join('')+'<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
   ['xl/styles.xml',STYLES]
  ];
  sheets.forEach(function(s,i){files.push(['xl/worksheets/sheet'+(i+1)+'.xml',sheetXML(s)]);});
  return zip(files);
 }
 // Numbers stay numbers (VLAN IDs, counts) so Excel sorts and sums them.
 function num(v){var s=text(v).trim();return /^\d{1,9}$/.test(s)?Number(s):s;}
 var STATE_LABELS={used:'In use',configured:'Configured, not in use',disabled:'Disabled',unconfigured:'Unconfigured'};
 // devices: the client report's device list (already masked and filtered by the caller).
 // options: {title, preparedFor, date, redacted, appVersion, sections, notes: [text]}
 function clientWorkbook(devices,options){
  options=options||{};devices=devices||[];
  var on=options.sections||{},show=function(k){return on[k]!==false;};
  var date=options.date instanceof Date?options.date:new Date(),stamp=date.toLocaleString?date.toLocaleString([], {dateStyle:'long',timeStyle:'short'}):String(date);
  function counts(d){if(d.portCounts)return d.portCounts;var c={used:0,configured:0,disabled:0,unconfigured:0,total:d.ports.length};d.ports.forEach(function(p){if(c[p.state]!==undefined)c[p.state]++;});return c;}
  var meta=[[text(options.title).trim()||'Network configuration report'],[options.preparedFor?'Prepared for':'',options.preparedFor||''],['Generated',stamp],['Devices',devices.length],['Sensitive values',options.redacted===false?'included':'masked']];
  if(options.appVersion)meta.push(['Config Inspector',options.appVersion]);
  (options.notes||[]).forEach(function(n){meta.push(['Includes',n]);});
  meta=meta.filter(function(r){return r.length===1||r[0]!=='';});
  meta.push(['Built from saved configuration exports, not live device state. Confirm against the devices before making changes.'],[]);
  var styles={0:'title'};meta.forEach(function(r,i){if(i>0&&r.length===2)styles[i]='label';});
  var header=meta.length;
  var summary=meta.concat([['Device','Vendor','Model','Firmware','Serial number','Source file','Physical ports','In use','Configured, disabled or idle','Unconfigured','VLANs','Review findings','High severity']]).concat(devices.map(function(d){var c=counts(d),f=d.findings||[];return [d.name,d.vendor,d.model,d.firmware,d.serial,d.filename,c.total!==undefined?c.total:d.ports.length,c.used,c.configured+c.disabled,c.unconfigured,(d.vlans||[]).length,f.length,f.filter(function(x){return x.severity==='High';}).length];}));
  // Summary cells: label column bold, rest plain; the label rows have two cells.
  var sheets=[{name:'Summary',rows:summary,header:header,styles:styles}];
  function each(key,fn){var rows=[];devices.forEach(function(d){(d[key]||[]).forEach(function(x){rows.push(fn(d,x));});});return rows;}
  if(show('ports'))sheets.push({name:'Ports',rows:[['Device','Port','State','Mode','VLANs','Description','Speed']].concat(each('ports',function(d,p){return [d.name,p.name,STATE_LABELS[p.state]||p.state,p.mode,p.vlans,p.description,p.speed];}))});
  if(show('logical'))sheets.push({name:'Logical interfaces',rows:[['Device','Interface','Type','Addresses','VLAN','Description']].concat(each('logical',function(d,p){return [d.name,p.name,p.type,p.addresses,num(p.vlan),p.description];}))});
  if(show('vlans'))sheets.push({name:'VLANs',rows:[['Device','VLAN','Name','Ports','Interface address']].concat(each('vlans',function(d,v){return [d.name,num(v.id),v.name,v.ports,v.address];}))});
  if(show('addresses'))sheets.push({name:'IP addresses',rows:[['Device','Interface','Address','Network','VLAN / context']].concat(each('addresses',function(d,a){return [d.name,a.interface,a.address,a.network,a.context];}))});
  if(show('findings')){var rank=function(f){var r={High:0,Warning:1,Info:2}[f.severity];return r===undefined?3:r;},rows=[];devices.forEach(function(d){(d.findings||[]).slice().sort(function(a,b){return rank(a)-rank(b)||text(a.title).localeCompare(text(b.title));}).forEach(function(f){rows.push([d.name,f.severity,f.kind,f.title,f.detail,f.recommendation,(f.evidence||[]).slice(0,5).join('\n')]);});});sheets.push({name:'Findings',rows:[['Device','Severity','Kind','Finding','Details','Recommended','Evidence']].concat(rows)});}
  return workbook(sheets,{title:options.title,date:date});
 }
 return {workbook:workbook,clientWorkbook:clientWorkbook,sheetNames:sheetNames,crc32:crc32,MIME:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'};
});
