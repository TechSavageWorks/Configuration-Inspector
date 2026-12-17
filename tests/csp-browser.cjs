// Content-Security-Policy (5.76.0): the app works with no policy violations, while text from
// an imported configuration can never load or send anything outside the app.
const assert=require('node:assert/strict'),path=require('node:path');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const hostile='<img src="https://example.com/beacon.png"><script src="https://example.com/x.js"></script>';
const cfg='version 16.12\nhostname CSP-SW1\nvlan 10\n name USERS\ninterface GigabitEthernet1/0/1\n description '+hostile+'\n switchport mode access\n switchport access vlan 10\ninterface Vlan10\n ip address 10.0.10.2 255.255.255.0\n';
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 try{
  const context=await browser.newContext({viewport:{width:1440,height:900}}),page=await context.newPage(),errors=[],outside=[];
  page.on('pageerror',e=>errors.push(e.message));
  await context.route(/^https?:\/\//,route=>{const url=route.request().url();if(url.startsWith('https://api.github.com/repos/netbox-community/devicetype-library/'))return route.fulfill({status:200,contentType:'application/json',body:'[]'});outside.push(url);return route.abort();});
  await page.addInitScript(()=>{window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+e.blockedURI));});
  await page.goto('file://'+path.resolve('webview/index.html'));
  const policy=await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  for(const rule of ["default-src 'none'","object-src 'none'","base-uri 'none'","form-action 'none'","frame-src 'none'"])ok(policy.includes(rule),'policy has '+rule);
  ok(!/connect-src[^;]*(\*|https:(?!\/\/api\.github\.com\/repos\/netbox-community\/devicetype-library\/))/.test(policy),'connect-src allows only the NetBox catalog');
  await page.locator('#import-file').setInputFiles({name:'csp-sw1.conf',mimeType:'text/plain',buffer:Buffer.from(cfg)});
  await page.waitForFunction(()=>document.querySelectorAll('[data-remove-workspace]').length===1);
  for(const view of ['interfaces','topology','sitemap','compare']){
   const item=page.locator('[data-view="'+view+'"]').first();if(await item.count()){await item.evaluate(el=>el.click());await page.waitForTimeout(300);}
  }
  ok((await page.evaluate(()=>window.__csp)).length===0,'the app runs with no policy violations: '+JSON.stringify(await page.evaluate(()=>window.__csp)));
  ok(errors.length===0,'no page errors: '+errors.join(' | '));
  // Anything that tries to reach outside the app is refused by the policy itself.
  const blocked=await page.evaluate(async()=>{
   const r={};try{await fetch('https://example.com/exfiltrate');r.fetch='sent';}catch(e){r.fetch='blocked';}
   try{await fetch('https://api.github.com/repos/netbox-community/devicetype-library/contents/device-types');r.catalog='allowed';}catch(e){r.catalog='blocked';}
   const img=new Image();img.src='https://example.com/beacon.png';document.body.appendChild(img);
   const s=document.createElement('script');s.src='https://example.com/x.js';document.head.appendChild(s);
   const f=document.createElement('iframe');f.src='https://example.com/';document.body.appendChild(f);
   await new Promise(res=>setTimeout(res,300));img.remove();s.remove();f.remove();r.violations=window.__csp.slice();return r;});
  ok(blocked.fetch==='blocked','fetch to another site is blocked');
  ok(blocked.catalog==='allowed','the NetBox device-type catalog can still be fetched');
  for(const directive of ['connect-src','img-src','script-src','frame-src'])ok(blocked.violations.some(v=>v.startsWith(directive)),directive+' blocks outside requests: '+blocked.violations.join(', '));
  ok(outside.length===0,'no request left the app: '+outside.join(', '));
  console.log('CSP browser checks passed: '+checks);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
