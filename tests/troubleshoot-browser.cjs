// Troubleshoot page: address lookup and path trace across open configurations, in the real page.
const assert=require('node:assert/strict'),path=require('node:path');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const file=(name,text)=>({name,mimeType:'text/plain',buffer:Buffer.from(text)});
// Fictional site: a router, a core switch and an access switch. Documentation addresses only.
const router='version 15.2\nhostname EXAMPLE-RTR\ninterface GigabitEthernet0/0\n description ISP\n ip address 203.0.113.2 255.255.255.0\ninterface GigabitEthernet0/1\n description To core\n ip address 10.0.99.1 255.255.255.0\nip route 0.0.0.0 0.0.0.0 203.0.113.1\nip route 10.0.0.0 255.255.0.0 10.0.99.2 name CAMPUS\n';
const core='version 15.2\nhostname EXAMPLE-CORE\nvlan 10\n name USERS\nvlan 99\n name TRANSIT\ninterface Vlan10\n ip address 10.0.10.1 255.255.255.0\ninterface Vlan99\n ip address 10.0.99.2 255.255.255.0\ninterface Vlan30\n shutdown\n ip address 10.0.30.1 255.255.255.0\nip route 0.0.0.0 0.0.0.0 10.0.99.1\n';
const access='version 15.2\nhostname EXAMPLE-ACCESS\nvlan 10\n name USERS\ninterface Vlan10\n ip address 10.0.10.2 255.255.255.0\nip default-gateway 10.0.10.1\nip route 0.0.0.0 0.0.0.0 10.0.10.1\n';
const live='EXAMPLE-CORE#show ip arp\nProtocol  Address          Age (min)  Hardware Addr   Type   Interface\nInternet  10.0.10.25              0   0000.5e00.5325  ARPA   Vlan10\nEXAMPLE-CORE#show mac address-table\n          Mac Address Table\n-------------------------------------------\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n  10    0000.5e00.5325    DYNAMIC     Gi1/0/7\n';
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve('webview/index.html'));
  await page.locator('#import-file').setInputFiles([file('rtr.conf',router),file('core.conf',core),file('access.conf',access)]);
  await page.waitForFunction(()=>document.querySelectorAll('[data-remove-workspace]').length===3);
  await page.locator('#import-file').setInputFiles(file('core-show.txt',live));await page.waitForTimeout(500);
  await page.locator('[data-view="trouble"]').first().click();await page.locator('[data-trouble]').waitFor();
  ok(await page.locator('#page-title').innerText()==='Troubleshoot','page title');
  ok(/all 3 open configurations, plus ARP and MAC tables/.test(await page.locator('[data-trouble] .section-explainer').innerText()),'scope explains what is used');

  await page.locator('#trouble-address').fill('10.0.10.25');await page.locator('#trouble-address').press('Enter');
  await page.locator('[data-trouble-lookup="10.0.10.25"]').waitFor();
  const lookup=await page.locator('.trouble-panel').first().innerText();
  ok(/In 2 connected subnets/.test(lookup),'connected subnet count');
  ok(/EXAMPLE-CORE\s+Vlan10\s+10\s+10\.0\.10\.0\/24\s+10\.0\.10\.1/.test(lookup),'core subnet row with gateway address: '+lookup);
  ok(/EXAMPLE-RTR\s+Route to 10\.0\.0\.0\/16 via 10\.0\.99\.2 \(CAMPUS\)/.test(lookup),'router route row');
  ok(/Seen in ARP: 00:00:5e:00:53:25/i.test(lookup),'ARP entry from supplementary data');
  ok(/MAC\s+00:00:5e:00:53:25\s+Gi1\/0\/7\s+10/i.test(lookup),'switch port from the MAC table');
  ok(await page.evaluate(()=>{const c=document.querySelector('.content')||document.body;return [...document.querySelectorAll('[data-trouble] *')].every(e=>{const s=getComputedStyle(e);return !(/(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1);});}),'no nested vertical scroll areas');

  await page.locator('#trouble-source').fill('10.0.10.25');await page.locator('#trouble-destination').fill('8.8.8.8');
  await page.locator('.trouble-panel').nth(1).locator('[data-action="trouble-run"]').click();
  await page.locator('[data-trouble-trace="leaves"]').waitFor();
  const hops=await page.locator('.trouble-hop').allInnerTexts();
  ok(hops.length===2&&/EXAMPLE-CORE/.test(hops[0])&&/Default route via 10\.0\.99\.1/.test(hops[0])&&/EXAMPLE-RTR/.test(hops[1])&&/Default route via 203\.0\.113\.1/.test(hops[1]),'hop by hop: '+hops.join(' | '));
  ok(/also on EXAMPLE-ACCESS/.test(await page.locator('.trouble-notes').innerText()),'gateway choice is explained');
  ok(await page.locator('#trouble-address').inputValue()==='10.0.10.25','lookup input is kept');

  await page.locator('#trouble-source').fill('10.0.99.1');await page.locator('#trouble-destination').fill('10.0.10.2');await page.locator('#trouble-destination').press('Enter');
  await page.locator('[data-trouble-trace="reached"]').waitFor();
  ok((await page.locator('.trouble-hop').count())===3,'router, core, then the access switch that owns the address');
  await page.locator('#trouble-source').fill('10.0.30.9');await page.locator('#trouble-destination').fill('10.0.99.1');await page.locator('#trouble-destination').press('Enter');
  await page.waitForFunction(()=>/shut down/.test(document.querySelector('.trouble-notes')?.textContent||''));ok(true,'shut-down gateway interface is noted');
  await page.locator('#trouble-address').fill('10.0.10');await page.locator('#trouble-address').press('Enter');
  await page.waitForFunction(()=>/Enter an IPv4 address/.test(document.querySelector('.trouble-panel').textContent));ok(true,'invalid address message');
  // The SonicWall example keeps its routes as route policies that name address objects.
  const page2=await browser.newPage({viewport:{width:1440,height:900}});page2.on('pageerror',e=>errors.push(e.message));
  await page2.goto('file://'+path.resolve('webview/index.html'));await page2.locator('[data-action="demo"]').first().click();
  await page2.locator('[data-view="trouble"]').first().waitFor();await page2.locator('[data-view="trouble"]').first().click();
  await page2.locator('#trouble-source').fill('10.20.10.50');await page2.locator('#trouble-destination').fill('10.10.5.5');await page2.locator('#trouble-destination').press('Enter');
  await page2.locator('[data-trouble-trace="leaves"]').waitFor();
  ok(/Route to 10\.10\.0\.0\/16 via 10\.20\.10\.254 \(HQ route to HQ Network\)/.test(await page2.locator('.trouble-hop').first().innerText()),'route policy to a named address object: '+await page2.locator('.trouble-hop').first().innerText());
  await page2.locator('#trouble-address').fill('10.20.10.10');await page2.locator('#trouble-address').press('Enter');
  const demo=await page2.locator('.trouble-panel').first().innerText();
  ok(/Default route via 203\.0\.113\.9|Connected 10\.20\.10\.0\/24 on X0/.test(demo)&&/DC01/.test(demo)&&/Domain Controllers/.test(demo),'demo lookup: connected subnet, host object and its group');
  ok(errors.length===0,errors.join('\n'));
  console.log(checks+' troubleshoot browser checks passed');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
