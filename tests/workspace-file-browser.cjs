// Workspace file: save everything open to one .ciworkspace file and open it again.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),os=require('node:os');
let playwright;try{playwright=require('playwright');}catch{playwright=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright');}
let checks=0;function ok(v,m){checks++;assert.ok(v,m);}
const file=(name,text)=>({name,mimeType:'text/plain',buffer:Buffer.from(text)});
// Fictional site. Documentation and private addresses; the password is a test marker, not a real secret.
const core='version 15.2\nhostname EXAMPLE-CORE\nusername admin privilege 15 secret 5 WORKSPACE_TEST_SECRET\nvlan 10\n name USERS\ninterface Vlan10\n ip address 10.0.10.1 255.255.255.0\nip route 0.0.0.0 0.0.0.0 10.0.99.1\n';
const access='version 15.2\nhostname EXAMPLE-ACCESS\nvlan 10\n name USERS\ninterface Vlan10\n ip address 10.0.10.2 255.255.255.0\nip default-gateway 10.0.10.1\n';
const live='EXAMPLE-CORE#show ip arp\nProtocol  Address          Age (min)  Hardware Addr   Type   Interface\nInternet  10.0.10.25              0   0000.5e00.5325  ARPA   Vlan10\n';
(async()=>{
 const browser=await playwright.chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CI_CHROME_PATH?{executablePath:process.env.CI_CHROME_PATH}:{})});
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ciw-'));
 try{
  const context=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('file://'+path.resolve('webview/index.html'));
  ok(!(await page.locator('[data-action="workspace-save"]').count()),'nothing to save before anything is open');
  await page.locator('#import-file').setInputFiles([file('core.conf',core),file('access.conf',access)]);
  await page.waitForFunction(()=>document.querySelectorAll('[data-remove-workspace]').length===2);
  await page.locator('#import-file').setInputFiles(file('core-show.txt',live));await page.waitForTimeout(500);
  await page.locator('[data-view="trouble"]').first().click();await page.locator('[data-trouble]').waitFor();
  // Save with passwords and keys left out (the default).
  async function save(name,leave){
   await page.locator('[data-action="workspace-save"]').click();await page.locator('[data-workspace-save]').waitFor();
   if(leave===false)await page.locator('#workspace-leave-secrets').uncheck({force:true});
   await page.locator('#workspace-name').fill(name);
   const [d]=await Promise.all([page.waitForEvent('download'),page.locator('[data-action="workspace-save-confirm"]').click()]);
   const target=path.join(dir,d.suggestedFilename());await d.saveAs(target);return {name:d.suggestedFilename(),path:target,text:fs.readFileSync(target,'utf8')};
  }
  await page.locator('[data-action="workspace-save"]').click();await page.locator('[data-workspace-save]').waitFor();
  ok(/2 configurations, 1 supplementary data file/.test(await page.locator('[data-workspace-save]').innerText()),'dialog says what the file holds');
  ok(await page.locator('#workspace-leave-secrets').isChecked(),'leaving out passwords and keys is the default');
  ok(await page.locator('.modal-foot [data-action="workspace-save-confirm"]').isVisible(),'save button in the footer');
  await page.locator('.modal-foot [data-action="close-modal"]').click();
  const safe=await save('Example Branch');
  ok(safe.name==='Example Branch.ciworkspace','file name from the dialog');
  const data=JSON.parse(safe.text);
  ok(data.schema==='config-inspector-workspace/v1'&&data.secretsLeftOut===true&&data.workspace.models.length===2&&data.evidence.length===1,'file holds both configurations and the live data');
  ok(!safe.text.includes('WORKSPACE_TEST_SECRET'),'passwords and keys left out by default');
  // Saving now with everything keeps the full configuration.
  const full=await save('Example Branch full',false);
  ok(JSON.parse(full.text).secretsLeftOut===false&&full.text.includes('WORKSPACE_TEST_SECRET'),'without the option the file holds the full configuration');
  // Clear, then open the file.
  page.once('dialog',d=>d.accept());await page.locator('[data-action="clear"]').click();await page.waitForFunction(()=>!document.querySelector('[data-remove-workspace]'));
  await page.locator('#import-file').setInputFiles(safe.path);
  await page.waitForFunction(()=>document.querySelectorAll('[data-remove-workspace]').length===2,null,{timeout:20000});
  await page.waitForFunction(()=>/Opened Example Branch: 2 configurations \(passwords and keys were left out\)/.test(document.body.innerText),null,{timeout:5000}).then(()=>ok(true,'toast says what was opened'));
  ok(await page.locator('#page-title').innerText()==='Troubleshoot','the page in use is restored');
  ok(await page.locator('[data-view="evidence"]').count()>0,'supplementary data restored');
  await page.locator('#trouble-address').fill('10.0.10.25');await page.locator('#trouble-address').press('Enter');
  ok(/00:00:5e:00:53:25/.test(await page.locator('.trouble-panel').first().innerText()),'ARP entry from the restored live data is used');
  // A configuration opened from a file without passwords and keys stays without them.
  ok(!(await save('Again',false)).text.includes('WORKSPACE_TEST_SECRET'),'reopened workspace stays without secrets');
  ok(errors.length===0,errors.join('\n'));
  console.log(checks+' workspace file browser checks passed');
 }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1);});
