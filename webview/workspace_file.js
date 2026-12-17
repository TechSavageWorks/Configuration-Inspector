(function(root,factory){
 'use strict';
 var api=factory(root);
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SWWorkspaceFile=api;
})(typeof window!=='undefined'?window:globalThis,function(root){
 'use strict';
 // Workspace file (owner roadmap): save everything open (configurations, supplementary data,
 // site map edits, report options) in one .ciworkspace file and open it again later.
 // The configurations use the same snapshot as the update restart (SWUpdates.snapshot), so a
 // file is read back by the same, tested decoder. Nothing here reads or sends anything else.
 var SCHEMA='config-inspector-workspace/v1',EXT='.ciworkspace',MAX=160*1024*1024;
 function text(v,max){return v===undefined||v===null?'':String(v).replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max||200);}
 function toBase64(bytes){var out='',chunk=0x8000;for(var i=0;i<bytes.length;i+=chunk)out+=String.fromCharCode.apply(null,bytes.subarray(i,i+chunk));return btoa(out);}
 function fromBase64(s){var bin=atob(s),bytes=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return bytes;}
 // A safe file name from the workspace name: letters, digits, spaces, dots, dashes and underscores.
 function filename(name){var base=text(name,80).replace(/[^A-Za-z0-9 ._-]+/g,'_').replace(/^[ ._]+|[ ._]+$/g,'')||'Config_Inspector_workspace';return base+EXT;}
 function isWorkspaceFile(name){return new RegExp('\\'+EXT+'$','i').test(String(name||''));}
 function build(parts){
  parts=parts||{};var snapshot=typeof parts.snapshot==='string'?JSON.parse(parts.snapshot):parts.snapshot;
  if(!snapshot||snapshot.schema!==1)throw new Error('The open workspace could not be saved.');
  var data={schema:SCHEMA,name:text(parts.name,120),savedAt:new Date(parts.now||Date.now()).toISOString(),appVersion:text(parts.appVersion,20),secretsLeftOut:!!parts.secretsLeftOut,workspace:snapshot,
   evidence:(parts.evidence||[]).filter(function(e){return e&&e.bytes&&e.name;}).map(function(e){return {name:text(e.name,200),assigned:Number.isInteger(e.assigned)?e.assigned:-1,data:toBase64(e.bytes)};}),
   siteEdits:parts.siteEdits&&typeof parts.siteEdits==='object'?parts.siteEdits:null,reportOptions:parts.reportOptions&&typeof parts.reportOptions==='object'?parts.reportOptions:null};
  var out=JSON.stringify(data);if(out.length>MAX)throw new Error('The workspace is too large to save in one file. Close some configurations or supplementary data first.');return out;
 }
 function read(content){
  if(typeof content!=='string'||content.length>MAX)throw new Error('The file is too large to be a workspace file.');
  var data;try{data=JSON.parse(content);}catch(e){throw new Error('The file is not a Config Inspector workspace.');}
  if(!data||data.schema!==SCHEMA||!data.workspace||typeof data.workspace!=='object')throw new Error('The file is not a Config Inspector workspace.');
  var evidence=(Array.isArray(data.evidence)?data.evidence:[]).filter(function(e){return e&&typeof e.data==='string'&&typeof e.name==='string';}).map(function(e){try{return {name:text(e.name,200),assigned:Number.isInteger(e.assigned)?e.assigned:-1,bytes:fromBase64(e.data)};}catch(err){return null;}}).filter(Boolean);
  function plain(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:null;}
  return {name:text(data.name,120),savedAt:text(data.savedAt,40),appVersion:text(data.appVersion,20),secretsLeftOut:!!data.secretsLeftOut,workspace:data.workspace,evidence:evidence,siteEdits:plain(data.siteEdits),reportOptions:plain(data.reportOptions)};
 }
 return {SCHEMA:SCHEMA,EXT:EXT,filename:filename,isWorkspaceFile:isWorkspaceFile,build:build,read:read,toBase64:toBase64,fromBase64:fromBase64};
});
