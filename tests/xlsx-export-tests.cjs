// Excel workbook writer (webview/xlsx_export.js) and the shared report options in client_report.js.
const assert=require('node:assert/strict'),zlib=require('node:zlib'),X=require('../webview/xlsx_export.js'),R=require('../webview/client_report.js'),E=require('../webview/evidence.js');
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}function eq(a,b,m){checks++;assert.deepEqual(a,b,m);}

// Reads every entry of a ZIP and checks its CRC, so a damaged archive fails here, not in Excel.
function entries(bytes){
 const b=Buffer.from(bytes),end=b.lastIndexOf(Buffer.from([0x50,0x4b,5,6])),count=b.readUInt16LE(end+10),files={};
 let at=b.readUInt32LE(end+16);
 for(let i=0;i<count;i++){
  assert.equal(b.readUInt32LE(at),0x02014b50,'central directory entry');
  const method=b.readUInt16LE(at+10),crc=b.readUInt32LE(at+16),size=b.readUInt32LE(at+20),nameLen=b.readUInt16LE(at+28),local=b.readUInt32LE(at+42),name=b.toString('utf8',at+46,at+46+nameLen);
  assert.equal(b.readUInt32LE(local),0x04034b50,'local header for '+name);
  const start=local+30+b.readUInt16LE(local+26)+b.readUInt16LE(local+28),data=b.subarray(start,start+size);
  assert.equal(method,0,'stored entry');assert.equal(X.crc32(data),crc,'CRC of '+name);assert.equal(zlib.crc32?zlib.crc32(data):crc,crc,'CRC matches zlib for '+name);
  files[name]=data.toString('utf8');at+=46+nameLen+b.readUInt16LE(at+30)+b.readUInt16LE(at+32);
 }
 return files;
}

// Sheet names follow Excel's rules.
eq(X.sheetNames(['Ports','ports','A/B:C?*[x]','x'.repeat(40),'']),['Ports','ports (2)','A B C   x','x'.repeat(31),'Sheet'],'sheet names are cleaned, cut to 31 characters and unique');

const device={name:'CORE<1> & "A"',vendor:'Cisco IOS / IOS-XE / NX-OS',model:'C9300-48P',firmware:'17.9',serial:'EXAMPLE-0001',filename:'core.conf',
 ports:[{name:'Gi1/0/1',state:'used',mode:'Access',vlans:'Untagged 10',description:'=HYPERLINK("http://example.com")',speed:''},{name:'Gi1/0/2',state:'unconfigured',mode:'',vlans:'',description:'',speed:''},{name:'Gi1/0/3',state:'disabled',mode:'Access',vlans:'Untagged 1',description:'Bad\u0001char',speed:''}],
 logical:[{name:'Vlan10',type:'VLAN interface',addresses:'10.0.10.1 / 255.255.255.0',vlan:'10',description:''}],
 vlans:[{id:'10',name:'USERS',ports:'1 (Gi1/0/1)',address:'10.0.10.1'},{id:'200',name:'VOICE',ports:'0',address:''}],
 addresses:[{interface:'Vlan10',address:'10.0.10.1 / 255.255.255.0',network:'10.0.10.0/24',context:'VLAN 10'}],
 findings:[{severity:'Info',kind:'Recommendation',title:'Trunks carry every VLAN',detail:'d',recommendation:'r',evidence:['Trunks: Gi1/0/48','Second line']},{severity:'High',kind:'Issue',title:'Weak password',detail:'x',recommendation:'',evidence:[]},{severity:'Warning',kind:'Issue',title:'Access port in VLAN 1',detail:'y',recommendation:'',evidence:[]}]};
const other={name:'EDGE-SW',vendor:'Aruba AOS-CX',ports:[{name:'1/1/1',state:'used',mode:'Access',vlans:'Untagged 10',description:'',speed:''}],vlans:[],addresses:[],findings:[]};

(async()=>{
 const bytes=X.clientWorkbook([device,other],{title:'Example report',preparedFor:'Example Client',redacted:true,appVersion:'9.9.9',date:new Date('2026-11-04T10:00:00Z')});
 ok(bytes instanceof Uint8Array&&bytes[0]===0x50&&bytes[1]===0x4b,'workbook is a ZIP file');
 const files=entries(bytes);
 ['[Content_Types].xml','_rels/.rels','xl/workbook.xml','xl/_rels/workbook.xml.rels','xl/styles.xml','docProps/core.xml','docProps/app.xml'].forEach(f=>ok(files[f],'has '+f));
 const sheets=(files['xl/workbook.xml'].match(/<sheet name="([^"]+)"/g)||[]).map(s=>s.slice(13,-1));
 eq(sheets,['Summary','Ports','Logical interfaces','VLANs','IP addresses','Findings'],'one sheet per section after the summary');
 sheets.forEach((s,i)=>ok(files['[Content_Types].xml'].includes('/xl/worksheets/sheet'+(i+1)+'.xml')&&files['xl/_rels/workbook.xml.rels'].includes('worksheets/sheet'+(i+1)+'.xml'),'sheet '+s+' is registered'));
 const all=Object.values(files).join('');
 ok(!/<f>|<f /.test(all),'no formulas are written');
 ok(!/\u0001/.test(all),'control characters are removed');
 ok(files['xl/worksheets/sheet2.xml'].includes('=HYPERLINK(&quot;http://example.com&quot;)</t>'),'formula-like text stays text');
 ok(files['xl/worksheets/sheet1.xml'].includes('CORE&lt;1&gt; &amp; &quot;A&quot;'),'text is escaped');
 ok(/<pane ySplit="1" topLeftCell="A2"[^>]*state="frozen"/.test(files['xl/worksheets/sheet2.xml']),'header row is frozen');
 ok(/<autoFilter ref="A1:G5"\/>/.test(files['xl/worksheets/sheet2.xml']),'ports sheet is filterable: '+files['xl/worksheets/sheet2.xml'].match(/<autoFilter[^>]*>/));
 ok(files['xl/workbook.xml'].includes("<definedName name=\"_xlnm._FilterDatabase\" localSheetId=\"1\" hidden=\"1\">'Ports'!$A$1:$G$5</definedName>"),'filter range is defined for Excel');
 ok(/<c r="B1" s="1" t="inlineStr"><is><t>Port<\/t>/.test(files['xl/worksheets/sheet2.xml']),'header cells use the header style');

 // The app's own reader opens the workbook (same reader as Auvik imports).
 const tables=await E.readXlsx(bytes),get=n=>tables.find(t=>t.name===n).rows;
 const summary=get('Summary');
 eq(summary[0],['Example report'],'summary title');
 ok(summary.some(r=>r[0]==='Prepared for'&&r[1]==='Example Client'),'prepared for');
 ok(summary.some(r=>r[0]==='Sensitive values'&&r[1]==='masked'),'masking is stated');
 const head=summary.findIndex(r=>r[0]==='Device');
 eq(summary[head+1].slice(0,3),['CORE<1> & "A"','Cisco IOS / IOS-XE / NX-OS','C9300-48P'],'device row');
 eq(summary[head+1].slice(6),['3','1','1','1','2','3','1'],'device counts: ports, in use, idle, unconfigured, VLANs, findings, high');
 eq(get('Ports')[1],['CORE<1> & "A"','Gi1/0/1','In use','Access','Untagged 10','=HYPERLINK("http://example.com")'],'port row');
 eq(get('Ports')[4].slice(0,3),['EDGE-SW','1/1/1','In use'],'second device follows the first');
 eq(get('VLANs')[1],['CORE<1> & "A"','10','USERS','1 (Gi1/0/1)','10.0.10.1'],'VLAN row');
 ok(/<c r="B2"[^>]*><v>10<\/v><\/c>/.test(files['xl/worksheets/sheet4.xml']),'VLAN IDs are numbers');
 eq(get('Findings').slice(1).map(r=>r[1]),['High','Warning','Info'],'findings ordered by severity');
 eq(get('Findings')[3][6],'Trunks: Gi1/0/48\nSecond line','evidence lines are kept');
 eq(get('IP addresses')[1],['CORE<1> & "A"','Vlan10','10.0.10.1 / 255.255.255.0','10.0.10.0/24','VLAN 10'],'IP address row');

 // Report options: filters and sections, shared by both formats.
 eq(R.normalize({}),{sections:{ports:true,logical:true,vlans:true,addresses:true,findings:true},ports:'all',findings:'all'},'defaults include everything');
 const opts={sections:{logical:false,addresses:false},ports:'used',findings:'warning'};
 const prepared=R.prepare([device,other],opts);
 eq(prepared[0].ports.map(p=>p.name),['Gi1/0/1'],'ports in use only');
 eq(prepared[0].portCounts.total,3,'port totals are kept from before filtering');
 eq(prepared[0].findings.map(f=>f.severity),['High','Warning'],'warning and high findings only');
 eq(device.ports.length,3,'the caller\'s data is not changed');
 eq(R.notes(opts),['Ports in use only','High and warning findings only','Left out: Logical interfaces, IP addresses'],'notes say what was left out');
 eq(R.prepare([device],{findings:'high'})[0].findings.map(f=>f.title),['Weak password'],'high only');
 const filtered=X.clientWorkbook(prepared,{title:'T',sections:R.normalize(opts).sections,notes:R.notes(opts)}),ft=await E.readXlsx(filtered);
 eq(ft.map(t=>t.name),['Summary','Ports','VLANs','Findings'],'sections left out have no sheet');
 ok(ft[0].rows.some(r=>r[0]==='Includes'&&r[1]==='Ports in use only'),'workbook summary notes the filters');
 const head2=ft[0].rows.findIndex(r=>r[0]==='Device');eq(ft[0].rows[head2+1].slice(6,8),['3','1'],'summary keeps every port in the total');
 const html=R.build(prepared,{title:'T',sections:R.normalize(opts).sections,notes:R.notes(opts),date:new Date('2026-11-04T10:00:00Z')});
 ok(!html.includes('<h3>Logical interfaces</h3>')&&!html.includes('<h3>IP addresses</h3>'),'HTML report leaves out the same sections');
 ok(html.includes('<h3>Port usage</h3>')&&html.includes('<h3>VLANs</h3>')&&html.includes('<h3>Review findings</h3>'),'HTML report keeps the others');
 ok(html.includes('Ports in use only')&&html.includes('Left out: Logical interfaces, IP addresses'),'HTML cover notes the filters');
 ok(html.includes('<strong>3</strong><span>Physical ports</span>'),'HTML tiles keep every port in the total');
 ok(!html.includes('Gi1/0/2<'),'HTML lists only ports in use');
 ok(!html.includes('Trunks carry every VLAN'),'HTML leaves out info findings');
 const empty=X.clientWorkbook([],{});ok(entries(empty)['xl/worksheets/sheet1.xml'],'a workbook with no devices still opens');
 console.log(checks+' Excel workbook and report option checks passed');
})().catch(e=>{console.error(e);process.exit(1);});
