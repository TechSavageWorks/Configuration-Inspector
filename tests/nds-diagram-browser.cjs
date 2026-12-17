// Network diagram: pages drawn by NetworkDiagramStudio's engine from the files the app has open.
// In the sidebar whenever a site map can be drawn; the engine starts on first use. Fictional data only.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{demoSite}=require('./xlsx-writer.cjs');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const L=['version 16.12','hostname EXAMPLE-ACCESS1','vlan 10',' name USERS','vlan 30',' name WIRELESS'];
for(let p=1;p<=8;p++)L.push('interface GigabitEthernet1/0/'+p,' switchport mode access',' switchport access vlan '+(p===1?30:10));
L.push('interface TenGigabitEthernet1/1/1',' description Uplink to core',' switchport mode trunk','interface Vlan99',' ip address 10.0.99.11 255.255.255.0');
const file=(name,buffer,type)=>({name,mimeType:type||'text/plain',buffer:Buffer.isBuffer(buffer)?buffer:Buffer.from(buffer)});
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve('webview/index.html'));
  await page.locator('#import-file').setInputFiles([file('example-access1.txt',L.join('\n')+'\n'),file('example-site.xlsx',demoSite(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')]);
  await page.locator('.nav-scroll [data-view="sitemap"]').first().waitFor({timeout:15000});
  ok(await page.locator('.nav-scroll [data-view="netdiagram"]').count()===1,'Network diagram is in the sidebar');
  ok(await page.evaluate(()=>!window.NDSEngine&&!document.querySelector('.nds-panel')),'the engine is not started until a diagram is drawn');
  await page.locator('[data-action="app-settings"]').first().click();await page.locator('#modal .app-settings').waitFor();
  ok(await page.locator('#app-settings-nds').count()===0,'no preview switch is left in App settings');
  await page.locator('#modal [data-action="close-modal"]').first().click();
  await page.locator('.nav-scroll [data-view="netdiagram"]').first().click();
  await page.locator('.nds-svg').waitFor({timeout:120000});
  const tabs=await page.locator('.nds-tab').allInnerTexts();
  ok(tabs.length>=3&&/network/i.test(tabs[0])&&tabs.some(t=>/site map/i.test(t))&&tabs.some(t=>/port map/i.test(t)),'network, site map and port map pages: '+tabs.join(' | '));
  const first=await page.evaluate(()=>{const s=document.querySelector('.nds-svg'),b=document.querySelector('.nds-scroll').getBoundingClientRect();return {text:s.textContent,w:s.getBoundingClientRect().width,h:s.getBoundingClientRect().height,bw:b.width,bh:b.height};});
  ok(first.text.includes('EXAMPLE-ACCESS1'),'the configured switch is drawn on the network page');
  ok(first.w<=first.bw+2&&first.h<=first.bh+2&&first.w>200,'a page opens fitted to the window: '+JSON.stringify([first.w,first.h,first.bw,first.bh]));
  ok(/of \d+ devices/.test(await page.locator('.nds-panel .panel-count').innerText()),'the heading counts the devices drawn');
  // Other pages, zoom and scope.
  const pm=tabs.findIndex(t=>/port map/i.test(t));await page.locator('[data-nds-page="'+pm+'"]').click();await page.waitForTimeout(300);
  ok(await page.locator('.nds-tab.active').innerText()===tabs[pm]&&(await page.locator('.nds-svg').textContent()).includes('EXAMPLE-ACCESS1'),'a port map page opens');
  const z0=await page.locator('.nds-viewport .zoom-level').innerText();await page.locator('.nds-viewport [data-sitemap-zoom="in"]').click();ok(await page.locator('.nds-viewport .zoom-level').innerText()!==z0,'zoom works on a page');
  const count0=await page.locator('.nds-panel .panel-count').innerText();ok(await page.locator('#nds-others').isChecked(),'with one configuration open every device is drawn');await page.locator('#nds-others').uncheck();
  await page.waitForFunction(c=>{const e=document.querySelector('.nds-panel .panel-count');return e&&e.textContent!==c&&document.querySelector('.nds-svg');},count0,{timeout:120000});
  ok((await page.locator('.nds-panel .panel-count').innerText())!==count0,'devices without a configuration can be left out: '+await page.locator('.nds-panel .panel-count').innerText());
  // Downloads.
  const save=async kind=>{const [d]=await Promise.all([page.waitForEvent('download',{timeout:120000}),page.locator('[data-nds-save="'+kind+'"]').click()]);return {name:d.suggestedFilename(),data:fs.readFileSync(await d.path())};};
  const visio=await save('visio');ok(/\.vsdx$/.test(visio.name)&&visio.data.slice(0,2).toString()==='PK'&&visio.data.includes('visio/pages/pages.xml'),'Visio download is a drawing package');
  // Visio checklist: the file is made and checked in the app, then the steps for Visio can be ticked.
  await page.locator('[data-nds-save="checklist"]').click();await page.locator('#modal [data-visio-check]').waitFor({timeout:120000});
  const vc=await page.evaluate(()=>({rows:[...document.querySelectorAll('#modal .visio-row')].map(r=>r.className+' '+r.textContent),steps:[...document.querySelectorAll('#modal [data-visio-step]')].length,chip:document.querySelector('#modal .report-option-title .chip').textContent,foot:!!document.querySelector('#modal .modal-foot [data-action="visio-check-download"]')}));
  ok(vc.rows.length===10&&vc.rows.every(r=>/\bok\b/.test(r))&&/All 10 passed/.test(vc.chip),'every file check passes in the app: '+vc.chip+' '+vc.rows.filter(r=>!/\bok\b/.test(r)).join(' | '));
  ok(vc.rows.some(r=>/Every page is there/.test(r)&&/\d+ pages/.test(r)),'the page check counts the pages');
  ok(vc.steps===6&&vc.foot,'six steps for Visio and a download button in the footer');
  ok((await page.locator('#modal .visio-steps').innerText()).includes(tabs[0]),'the page tab step names the drawn pages');
  await page.locator('#modal .visio-step').nth(0).click();await page.locator('#modal .visio-step').nth(2).click();
  ok(await page.locator('#modal [data-visio-done]').innerText()==='2 of 6 checked','ticking steps counts them');
  const [vd]=await Promise.all([page.waitForEvent('download',{timeout:60000}),page.locator('#modal [data-action="visio-check-download"]').click()]);
  const checked=fs.readFileSync(await vd.path());ok(/\.vsdx$/.test(vd.suggestedFilename())&&checked.slice(0,2).toString()==='PK','the checked file downloads from the checklist');
  await page.locator('#modal [data-action="close-modal"]').first().click();
  await page.locator('[data-nds-save="checklist"]').click();await page.locator('#modal [data-visio-check]').waitFor({timeout:120000});
  ok(await page.locator('#modal [data-visio-done]').innerText()==='2 of 6 checked'&&await page.locator('#modal [data-visio-step="opens"]').isChecked(),'ticks are kept when the checklist is opened again');
  const fit=await page.evaluate(()=>{const m=document.querySelector('#modal'),f=m.querySelector('.modal-foot').getBoundingClientRect();return f.bottom<=innerHeight&&m.scrollHeight<=m.clientHeight+1;});
  ok(fit,'the footer stays in view and the window does not scroll as a whole');
  await page.locator('#modal [data-action="close-modal"]').first().click();
  const svg=await save('svg');ok(/\.svg$/.test(svg.name)&&svg.data.toString().startsWith('<svg'),'this page downloads as SVG');
  const print=await save('print');ok(/\.html$/.test(print.name)&&/<svg/.test(print.data.toString()),'printable pages download as one HTML file');
  const project=JSON.parse((await save('project')).data.toString());ok(project.format==='NetworkDiagramStudio'&&project.project.devices.some(d=>d.name==='EXAMPLE-ACCESS1'),'the project file opens in NetworkDiagramStudio');
  ok(!errors.length,'no page errors: '+errors.join('; '));
  console.log(checks+' network diagram browser checks passed');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
