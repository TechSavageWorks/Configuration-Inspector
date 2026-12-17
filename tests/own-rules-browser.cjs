// Your rules page: add review rules and lifecycle notes, see them in Config review, keep them, export and import.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),os=require('node:os');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const file=(name,text)=>({name,mimeType:'text/plain',buffer:Buffer.from(text)});
// Fictional switch. Documentation addresses only.
const config='version 15.2\nhostname EXAMPLE-SW1\nip http server\nsnmp-server community example-ro RO\ninterface Vlan10\n ip address 192.0.2.10 255.255.255.0\nip route 0.0.0.0 0.0.0.0 192.0.2.1\n';
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 try{
  const context=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve('webview/index.html'));
  // The page works before any configuration is open.
  await page.locator('[data-view="rules"]').first().click();await page.locator('[data-rules]').waitFor();
  ok(await page.locator('#page-title').innerText()==='Your rules','page title');
  ok(/No rules yet/.test(await page.locator('[data-rules]').innerText()),'empty state explains what to add');
  ok(await page.locator('[data-action="rules-export"]').isDisabled(),'nothing to export yet');

  await page.locator('#import-file').setInputFiles(file('sw1.conf',config));await page.waitForFunction(()=>document.querySelector('[data-remove-workspace]'));
  await page.locator('[data-view="rules"]').first().click();await page.locator('[data-rules]').waitFor();
  // A rule without a pattern is refused with a reason.
  await page.locator('[data-rules-field="name"]').fill('NTP is configured');await page.locator('[data-action="rule-add"]').click();
  ok(/Enter the text or \/pattern\//.test(await page.locator('.rules-error').innerText()),'missing pattern explained');
  ok(await page.locator('[data-rules-field="name"]').inputValue()==='NTP is configured','typed name kept after an error');
  await page.locator('[data-rules-set="check:include"]').click();
  ok(await page.locator('[data-rules-set="check:include"]').getAttribute('aria-pressed')==='true','segmented choice selected');
  await page.locator('[data-rules-field="pattern"]').fill('ntp server');await page.locator('[data-rules-field="pattern"]').press('Enter');
  await page.locator('[data-rules] tbody tr').first().waitFor();
  ok(/NTP is configured[\s\S]*Must include[\s\S]*ntp server[\s\S]*Every device[\s\S]*1 finding/.test(await page.locator('[data-rules] table').first().innerText()),'rule listed with its result on this device');
  // A must-not-include rule, High.
  await page.locator('[data-rules-field="name"]').fill('No plain HTTP management');await page.locator('[data-rules-field="pattern"]').fill('/^ip http server$/');
  await page.locator('[data-rules-set="check:exclude"]').click();await page.locator('[data-rules-set="severity:High"]').click();await page.locator('[data-rules-field="advice"]').fill('Use ip http secure-server instead.');await page.locator('[data-action="rule-add"]').click();
  await page.waitForFunction(()=>document.querySelectorAll('[data-rules] table')[0].querySelectorAll('tbody tr').length===2);
  // A lifecycle note on the firmware.
  await page.locator('[data-rules-set="target:firmware"]').click();await page.locator('[data-rules-field="match"]').fill('15.2');
  await page.locator('[data-rules-field="endOfSupport"]').fill('2020-01-31');await page.locator('[data-rules-field="replacement"]').fill('17.9');await page.locator('[data-action="note-add"]').click();
  await page.waitForFunction(()=>document.querySelectorAll('[data-rules] table').length===2);
  ok(/15\.2[\s\S]*Firmware[\s\S]*2020-01-31[\s\S]*17\.9[\s\S]*1 finding/.test(await page.locator('[data-rules] table').nth(1).innerText()),'lifecycle note listed with its result');
  ok(/^3$/.test(await page.locator('[data-view="rules"] .nav-count').innerText()),'navigation counts rules and notes');

  // The findings appear in Config review.
  await page.locator('[data-view="findings"]').first().click();await page.locator('.findings-list').waitFor();
  const review=await page.locator('.findings-list').innerText();
  ok(/No plain HTTP management/.test(review)&&/Found: ip http server/.test(review)&&/Use ip http secure-server instead/.test(review),'own rule finding with evidence and advice');
  ok(/NTP is configured/.test(review),'missing-line finding');
  ok(/Firmware 15\.2 is past end of support/.test(review)&&/Plan the move to 17\.9/.test(review),'lifecycle finding with the replacement');
  await page.locator('#findings-area').selectOption('Your rules');await page.waitForTimeout(200);
  const shown=await page.locator('.findings-toolbar .count-label').innerText();ok(/^2 of \d+ findings$/.test(shown),'area filter shows your rules: '+shown);

  // Export and import.
  await page.locator('[data-view="rules"]').first().click();await page.locator('[data-rules]').waitFor();
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-action="rules-export"]').click()]);
  const saved=path.join(os.tmpdir(),'own-rules-'+process.pid+'.json');await download.saveAs(saved);const exported=JSON.parse(fs.readFileSync(saved,'utf8'));
  ok(download.suggestedFilename()==='Config_Inspector_rules.json'&&exported.schema==='config-inspector-rules/v1'&&exported.rules.length===2&&exported.notes.length===1,'export writes a rules file');
  await page.locator('[data-rule-delete]').first().click();await page.waitForFunction(()=>document.querySelectorAll('[data-rules] table')[0].querySelectorAll('tbody tr').length===1);
  ok(true,'rule removed');
  await page.locator('#rules-import-file').setInputFiles(saved);await page.waitForFunction(()=>document.querySelectorAll('[data-rules] table')[0].querySelectorAll('tbody tr').length===2);
  ok(true,'import restores the removed rule without duplicating the others');
  await page.locator('#rules-import-file').setInputFiles(file('other.json','{"rules":[]}'));await page.waitForTimeout(300);
  ok(/not a Config Inspector rules file/.test(await page.locator('body').innerText()),'other files refused with a message');
  fs.unlinkSync(saved);

  // Rules are kept for the next session.
  const again=await context.newPage();again.on('pageerror',e=>errors.push(e.message));await again.goto('file://'+path.resolve('webview/index.html'));
  await again.locator('[data-view="rules"]').first().click();await again.locator('[data-rules]').waitFor();
  ok(await again.locator('[data-rules] table').first().locator('tbody tr').count()===2,'rules kept after reopening');
  ok(errors.length===0,errors.join('\n'));
  console.log(checks+' own rules browser checks passed');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
