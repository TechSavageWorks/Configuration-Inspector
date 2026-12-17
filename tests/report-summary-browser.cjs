// Client report export and comparison change summary in the real page.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const cfg=(host,o={})=>'version 15.2\nhostname '+host+'\nusername admin privilege 15 secret '+(o.secret||'TEST_SECRET_ONLY')+'\nsnmp-server community TEST_COMMUNITY_ONLY RO\nvlan 10\n name USERS\nvlan 30\n name PRINTERS\n'+
 'interface GigabitEthernet1/0/1\n description Example desk\n switchport mode access\n switchport access vlan '+(o.access||10)+'\n'+
 'interface GigabitEthernet1/0/2\n shutdown\n'+'interface GigabitEthernet1/0/3\n'+
 'interface GigabitEthernet1/0/48\n description Example uplink\n switchport mode trunk\n'+
 (o.extra?'interface GigabitEthernet1/0/20\n description Example AP\n switchport mode access\n switchport access vlan 10\n':'')+
 'interface Vlan10\n ip address 10.0.10.2 255.255.255.0\n';
const file=(name,text)=>({name,mimeType:'text/plain',buffer:Buffer.from(text)});
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve('webview/index.html'));
  await page.locator('#import-file').setInputFiles([file('core-sw1.conf',cfg('CORE-SW1')),file('branch-sw2.conf',cfg('BRANCH-SW2',{access:30}))]);
  await page.waitForFunction(()=>document.querySelectorAll('[data-remove-workspace]').length===2);
  await page.locator('[data-view="exports"]').first().click();await page.locator('[data-export-format="client"]').first().waitFor();
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-export-format="client"]').first().click()]);
  ok(download.suggestedFilename()==='Config_Inspector_client_report.html','multi-device report filename: '+download.suggestedFilename());
  const html=fs.readFileSync(await download.path(),'utf8');
  ok(html.includes('<title>Network configuration report</title>'),'multi-device title');
  ok(html.includes('<h2>CORE-SW1</h2>')&&html.includes('<h2>BRANCH-SW2</h2>'),'a section for each open configuration');
  ok(/GigabitEthernet1\/0\/1<\/td><td>In use<\/td><td>Access<\/td><td>Untagged 10<\/td><td>Example desk/.test(html),'used port row with mode, VLAN and description');
  ok(/GigabitEthernet1\/0\/2<\/td><td>(?:Disabled|Unconfigured)<\/td>/.test(html),'shut down port is not listed as in use');
  ok(/GigabitEthernet1\/0\/3<\/td><td>Unconfigured<\/td>/.test(html),'empty port is unconfigured');
  ok(/Untagged 30/.test(html),'second device keeps its own VLAN assignment');
  ok(/<td>10<\/td><td>USERS<\/td>/.test(html),'VLAN table');
  ok(/<td>Vlan10<\/td><td>10\.0\.10\.2 \/ 255\.255\.255\.0<\/td><td>10\.0\.10\.0\/24<\/td>/.test(html),'IP address table');
  ok(html.includes('Trunks carry every VLAN'),'review findings are included');
  ok(!/TEST_SECRET_ONLY|TEST_COMMUNITY_ONLY/.test(html),'secrets are never included');
  ok(!/>undefined<|>null</.test(html),'no placeholder values');
  ok(await page.locator('[data-remove-workspace]').count()===2,'the workspace is unchanged after the report');
  const glance=await page.evaluate(()=>document.querySelector('.workspace-file.active, [data-remove-workspace]')!==null);ok(glance,'the active configuration is restored');

  // Client workbook (Excel) with the same content, then report options for both formats.
  const E=require('../webview/evidence.js');
  const [xl]=await Promise.all([page.waitForEvent('download'),page.locator('.export-card [data-export-format="xlsx"]').first().click()]);
  ok(xl.suggestedFilename()==='Config_Inspector_client_report.xlsx','workbook filename: '+xl.suggestedFilename());
  const book=await E.readXlsx(new Uint8Array(fs.readFileSync(await xl.path()))),sheet=n=>book.find(t=>t.name===n).rows;
  ok(book.map(t=>t.name).join()==='Summary,Ports,Logical interfaces,VLANs,IP addresses,Findings','workbook sheets: '+book.map(t=>t.name));
  ok(sheet('Ports').some(r=>r[0]==='CORE-SW1'&&r[1]==='GigabitEthernet1/0/1'&&r[2]==='In use'&&r[4]==='Untagged 10'),'workbook port row');
  ok(sheet('Findings').some(r=>r[3]==='Trunks carry every VLAN'),'workbook findings');
  ok(!JSON.stringify(book).includes('TEST_SECRET_ONLY')&&!JSON.stringify(book).includes('TEST_COMMUNITY_ONLY'),'workbook never includes secrets');
  ok(!(await page.locator('#export-preview-format option[value="xlsx"]').count()),'binary workbook is not offered as a text preview');

  await page.locator('.export-card [data-action="report-options"]').first().click();await page.locator('[data-report-options]').waitFor();
  ok(await page.locator('[data-report-device]').count()===2&&await page.locator('[data-report-section]').count()===5,'options list every device and section');
  const foot=await page.locator('#modal .modal-foot').boundingBox(),vh=page.viewportSize().height;ok(foot&&foot.y+foot.height<=vh,'dialog footer is visible');
  await page.locator('#report-title').fill('Example site review');await page.locator('#report-prepared-for').fill('Example Client');
  await page.locator('label.report-chip:has([data-report-device="1"])').click();
  await page.locator('label.report-chip:has([data-report-section="addresses"])').click();
  await page.locator('[data-report-ports="used"]').click();ok(await page.locator('[data-report-ports="used"]').getAttribute('aria-pressed')==='true','segmented choice is shown as chosen');
  await page.locator('[data-report-findings="high"]').click();
  const [opt]=await Promise.all([page.waitForEvent('download'),page.locator('#modal [data-export-format="client"]').click()]);
  ok(opt.suggestedFilename()==='CORE-SW1_client_report.html','one chosen device names the file: '+opt.suggestedFilename());
  const oh=fs.readFileSync(await opt.path(),'utf8');
  ok(oh.includes('<title>Example site review</title>')&&oh.includes('Prepared for Example Client'),'title and recipient from the options');
  ok(oh.includes('<h2>CORE-SW1</h2>')&&!oh.includes('<h2>BRANCH-SW2</h2>'),'only the chosen devices');
  ok(!oh.includes('<h3>IP addresses</h3>')&&oh.includes('<h3>VLANs</h3>'),'only the chosen sections');
  ok(!/GigabitEthernet1\/0\/3</.test(oh)&&/GigabitEthernet1\/0\/1</.test(oh),'only ports in use');
  ok(!oh.includes('Trunks carry every VLAN')&&oh.includes('High severity findings only'),'only high findings, and the cover says so');
  ok(!(await page.locator('#modal').evaluate(m=>m.open)),'the dialog closes after the download');
  await page.locator('.export-card [data-action="report-options"]').first().click();await page.locator('[data-report-options]').waitFor();
  ok(await page.locator('#report-title').inputValue()==='Example site review'&&!(await page.locator('[data-report-device="1"]').isChecked()),'options are kept for the next report');
  const [xl2]=await Promise.all([page.waitForEvent('download'),page.locator('#modal [data-export-format="xlsx"]').click()]);
  const book2=await E.readXlsx(new Uint8Array(fs.readFileSync(await xl2.path())));
  ok(book2.map(t=>t.name).join()==='Summary,Ports,Logical interfaces,VLANs,Findings','workbook follows the same options: '+book2.map(t=>t.name));
  ok(book2[0].rows[0][0]==='Example site review','workbook title from the options');
  await page.locator('.export-card [data-action="report-options"]').first().click();await page.locator('[data-report-options]').waitFor();
  await page.locator('label.report-chip:has([data-report-device="0"])').click();
  await page.locator('#modal [data-export-format="client"]').click();
  await page.waitForFunction(()=>/at least one device/.test(document.getElementById('toast').textContent));ok(true,'a report needs at least one device');
  await page.locator('label.report-chip:has([data-report-device="0"])').click();await page.locator('label.report-chip:has([data-report-device="1"])').click();
  await page.locator('#report-title').fill('');await page.locator('#modal [data-action="close-modal"]').last().click();

  // Change summary in the object comparison.
  await page.locator('[data-view="compare"]').first().click();
  await page.locator('#compare-left-file').setInputFiles(file('before.conf',cfg('ACCESS-SW')));await page.locator('#modal').waitFor({state:'hidden'});
  await page.locator('#compare-file').setInputFiles(file('after.conf',cfg('ACCESS-SW',{access:30,extra:true,secret:'TEST_SECRET_NEW'})));await page.locator('#modal').waitFor({state:'hidden'});
  await page.locator('.comparison-card').first().waitFor();
  await page.locator('[data-action="change-summary"]').click();await page.locator('.change-summary').waitFor();
  const text=await page.locator('.change-summary').innerText();
  ok(text.startsWith('Configuration changes: ACCESS-SW → ACCESS-SW'),'summary header');
  ok(/Changed GigabitEthernet1\/0\/1: [^\n]*Untagged VLANs: 10 → 30/.test(text),'VLAN move uses readable labels: '+text);
  ok(/Added GigabitEthernet1\/0\/20 \("Example AP"\)/.test(text),'added port');
  ok(!/TEST_SECRET/.test(text),'secrets are masked in the summary');
  const [txt]=await Promise.all([page.waitForEvent('download'),page.locator('[data-action="download-change-summary"]').click()]);
  ok(fs.readFileSync(await txt.path(),'utf8')===text.replace(/\r/g,''),'download matches the shown summary');
  await page.locator('[data-action="copy-change-summary"]').click();await page.waitForFunction(()=>/Copied|copy/i.test(document.getElementById('toast').textContent));ok(true,'copy reports success');
  ok(errors.length===0,errors.join('\n'));
  console.log(checks+' client report and change summary browser checks passed');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
