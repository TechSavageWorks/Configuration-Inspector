// Plan page: free subnets, free addresses and VLAN IDs across open configurations, in the real page.
const assert=require('node:assert/strict'),path=require('node:path');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const file=(name,text)=>({name,mimeType:'text/plain',buffer:Buffer.from(text)});
// Fictional site: a core switch and an access switch. Private and documentation addresses only.
const core='version 15.2\nhostname EXAMPLE-CORE\nvlan 10\n name USERS\nvlan 20\n name VOICE\nvlan 99\n name TRANSIT\ninterface Vlan10\n ip address 10.20.0.1 255.255.255.0\ninterface Vlan20\n ip address 10.20.1.1 255.255.255.0\ninterface Vlan99\n ip address 10.20.99.2 255.255.255.0\nip route 0.0.0.0 0.0.0.0 10.20.99.1\nip route 10.20.8.0 255.255.252.0 10.20.0.5\n';
const access='version 15.2\nhostname EXAMPLE-ACCESS\nvlan 10\n name STAFF\nvlan 30\n name PRINTERS\ninterface Vlan10\n ip address 10.20.0.2 255.255.255.0\nip default-gateway 10.20.0.1\n';
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve('webview/index.html'));
  await page.locator('#import-file').setInputFiles([file('core.conf',core),file('access.conf',access)]);
  await page.waitForFunction(()=>document.querySelectorAll('[data-remove-workspace]').length===2);
  await page.locator('[data-view="plan"]').first().click();await page.locator('[data-plan]').waitFor();
  ok(await page.locator('#page-title').innerText()==='Plan','page title');
  ok(/all 2 open configurations/.test(await page.locator('[data-plan] .section-explainer').innerText()),'scope explains what is used');
  // VLANs show without any input.
  ok(await page.locator('[data-plan-vlans]').getAttribute('data-plan-vlans')==='4','4 VLAN IDs in use across both switches');
  const vlans=await page.locator('.trouble-panel').nth(2).innerText();
  ok(/USERS, STAFF[\s\S]*Different names/.test(vlans),'same VLAN ID with different names is flagged');
  ok(/Next free from 2\s+2\s*3\s*4/.test(vlans),'next free VLAN IDs: '+vlans.slice(0,200));
  // Free subnets.
  await page.locator('#plan-range').fill('10.20.0.0/16');await page.locator('#plan-size').fill('50 hosts');await page.locator('#plan-size').press('Enter');
  await page.locator('[data-plan-subnets]').waitFor();
  const nets=await page.locator('.trouble-panel').first().innerText();
  ok(/free \/26s/.test(nets)&&/62 usable hosts each/.test(nets),'hosts converted to a /26');
  ok(/10\.20\.2\.0\/26/.test(nets)&&!/\b10\.20\.0\.0\/26\b[\s\S]*First free/.test(nets),'first free /26 skips used subnets');
  ok(/10\.20\.8\.0\/22[\s\S]*EXAMPLE-CORE[\s\S]*Route via 10\.20\.0\.5/.test(nets),'a routed subnet counts as used');
  // Free addresses.
  await page.locator('#plan-subnet').fill('10.20.0.0/24');await page.locator('#plan-subnet').press('Enter');
  await page.locator('[data-plan-addresses]').waitFor();
  const addr=await page.locator('.trouble-panel').nth(1).innerText();
  ok(/251 of 254 free/.test(addr),'free count: '+addr.slice(0,300));
  ok(/10\.20\.0\.3 to 10\.20\.0\.4/.test(addr)&&/10\.20\.0\.6 to 10\.20\.0\.254/.test(addr),'free ranges');
  ok(/10\.20\.0\.5[\s\S]*Next hop of a route/.test(addr)&&/10\.20\.0\.2[\s\S]*EXAMPLE-ACCESS: Interface Vlan10/.test(addr),'used addresses with where they were seen');
  ok(await page.locator('#plan-range').inputValue()==='10.20.0.0/16','earlier entries are kept');
  // Errors explain themselves.
  await page.locator('#plan-subnet').fill('10.0.0.0/8');await page.locator('[data-plan-form]').nth(1).locator('[data-action="plan-run"]').click();
  ok(/\/16 or smaller/.test(await page.locator('.trouble-panel').nth(1).innerText()),'large subnet refused with a reason');
  ok(errors.length===0,errors.join('\n'));
  console.log(checks+' planning browser checks passed');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
