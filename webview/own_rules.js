// Your own review rules and lifecycle (end-of-sale / end-of-support) notes.
// The user writes them on the "Your rules" page; they are kept on this computer and
// added to the configuration review as ordinary findings, so the Config review page,
// review exports, client report and client workbook all show them.
(function(root,factory){'use strict';var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SWOwnRules=api;})(typeof window!=='undefined'?window:globalThis,function(){
  'use strict';
  var SCHEMA='config-inspector-rules/v1',KEY='config-inspector-own-rules',MAX_ITEMS=200,MAX_TEXT=300,DAY=86400000,SOON=365;
  var SEVERITIES=['High','Warning','Info'],CHECKS=[['include','Must include'],['exclude','Must not include']],TARGETS=[['model','Model'],['firmware','Firmware']];
  function text(v,max){return v===undefined||v===null?'':String(v).replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max||MAX_TEXT);}
  function unique(a){return Array.from(new Set(a.filter(Boolean)));}
  function hash(v){var n=2166136261;for(var i=0;i<v.length;i++){n^=v.charCodeAt(i);n=Math.imul(n,16777619);}return (n>>>0).toString(16);}
  function newId(prefix){return prefix+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);}
  function isoDate(v){var s=text(v,10),m=s.match(/^(\d{4})-(\d\d)-(\d\d)$/);if(!m)return '';var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));return d.getUTCFullYear()===+m[1]&&d.getUTCMonth()===+m[2]-1&&d.getUTCDate()===+m[3]?s:'';}
  // "/pattern/flags" is a regular expression; anything else is plain text, matched without regard to case.
  function matcher(value){
    var s=text(value),m=s.match(/^\/(.+)\/([imsu]*)$/);
    if(m){var re=new RegExp(m[1],m[2]);return {regex:true,label:s,test:function(line){re.lastIndex=0;return re.test(line);}};}
    var needle=s.toLowerCase();return {regex:false,label:s,test:function(line){return line.toLowerCase().includes(needle);}};
  }
  function ruleError(r){
    if(!text(r.name))return 'Give the rule a name.';
    if(!text(r.pattern))return 'Enter the text or /pattern/ to look for.';
    try{matcher(r.pattern);}catch(e){return 'The pattern is not a valid regular expression: '+e.message;}
    return '';
  }
  function noteError(n){
    if(!text(n.match))return 'Enter the model or firmware version the note is for.';
    if(n.endOfSale&&!isoDate(n.endOfSale)||n.endOfSupport&&!isoDate(n.endOfSupport))return 'Use real calendar dates.';
    if(!isoDate(n.endOfSale)&&!isoDate(n.endOfSupport)&&!text(n.note))return 'Add a date or a note.';
    return '';
  }
  function cleanRule(r){r=r||{};var out={id:text(r.id,40)||newId('r'),name:text(r.name,120),check:r.check==='include'?'include':'exclude',pattern:text(r.pattern),appliesTo:text(r.appliesTo,120),severity:SEVERITIES.includes(r.severity)?r.severity:'Warning',advice:text(r.advice)};return ruleError(out)?null:out;}
  function cleanNote(n){n=n||{};var out={id:text(n.id,40)||newId('l'),target:n.target==='firmware'?'firmware':'model',match:text(n.match,120),endOfSale:isoDate(n.endOfSale),endOfSupport:isoDate(n.endOfSupport),replacement:text(n.replacement,120),note:text(n.note)};return noteError(out)?null:out;}
  function normalize(data){
    data=data&&typeof data==='object'?data:{};var seen=new Set();
    function keep(x){if(!x||seen.has(x.id))return false;seen.add(x.id);return true;}
    return {schema:SCHEMA,rules:(Array.isArray(data.rules)?data.rules:[]).slice(0,MAX_ITEMS).map(cleanRule).filter(keep),notes:(Array.isArray(data.notes)?data.notes:[]).slice(0,MAX_ITEMS).map(cleanNote).filter(keep)};
  }
  function serialize(data){return JSON.stringify(normalize(data),null,2);}
  // Reads a file written by serialize(). Rules in the file replace rules with the same id; others are added.
  function merge(current,incoming){
    var parsed;try{parsed=typeof incoming==='string'?JSON.parse(incoming):incoming;}catch(e){throw new Error('The file is not a Config Inspector rules file.');}
    if(!parsed||parsed.schema!==SCHEMA)throw new Error('The file is not a Config Inspector rules file.');
    var a=normalize(current),b=normalize(parsed);
    function join(x,y){var map=new Map(x.map(function(i){return [i.id,i];}));y.forEach(function(i){map.set(i.id,i);});return Array.from(map.values()).slice(0,MAX_ITEMS);}
    return {data:{schema:SCHEMA,rules:join(a.rules,b.rules),notes:join(a.notes,b.notes)},added:b.rules.length+b.notes.length};
  }
  function load(storage){try{var raw=storage&&storage.getItem(KEY);return normalize(raw?JSON.parse(raw):null);}catch(e){return normalize(null);}}
  function save(storage,data){var clean=normalize(data);try{if(storage)storage.setItem(KEY,JSON.stringify(clean));}catch(e){}return clean;}

  // The lines a rule is matched against: the Source view's text (secrets already hidden) when the app
  // passes it, each tied to the record that owns that line; otherwise one line per imported setting.
  function sourceLines(model,options){
    var entries=model.entries||[],secretKey=options.secretKey,out=[];
    if(typeof options.sourceText==='string'){
      var owner=new Map();entries.forEach(function(e,i){var m=String(e.key||'').match(/^(?:line|junos\/statement)\[(\d+)\]/),a=e.sourceLineStart,b=e.sourceLineEnd||a;
        if(a)for(var n=a;n<=b&&n<a+500;n++){if(!owner.has(n))owner.set(n,e.recordId);}else if(m&&!owner.has(+m[1]))owner.set(+m[1],e.recordId);});
      // Rules see the full text, so a rule can be about a credential line; evidence uses the text with secrets hidden.
      var keyValue=options.keyValueSource,raw=options.sourceText.split(/\r?\n/),hidden=typeof options.shownText==='string'?options.shownText.split(/\r?\n/):null;if(hidden&&hidden.length!==raw.length)hidden=null;
      raw.forEach(function(line,i){if(!line.trim())return;var rid=keyValue?(entries[i]||{}).recordId:owner.get(i+1),shown=hidden?hidden[i]:secretKey&&secretKey(line)?'[Sensitive setting omitted]':line;if(shown!==line&&!shown.replace(/\[[A-Za-z ]*\]/g,'').trim())shown='[Sensitive setting omitted]';out.push({recordId:rid||null,line:line,shown:text(shown,200),where:'Source line '+(i+1)});});
      return out;
    }
    entries.forEach(function(e){var base=text(e.base,200),key=String(e.key||''),value=e.value===undefined||e.value===null?'':String(e.value);
      var command=/^(?:line\[|junos\/|routeros\/)/.test(key),line=command?value:(base||key)+' = '+value,sensitive=!!(secretKey&&(secretKey(key)||secretKey(base)||secretKey(value)));
      out.push({recordId:e.recordId,line:line,shown:sensitive?'[Sensitive setting omitted]':text(line,200),where:''});});
    return out;
  }
  function identity(model){
    var meta=model.meta||{},system=((model.categories||{}).system||[]),models=[],firmwares=[];
    function addOne(list,value,record){value=text(value,200);if(value)list.push({value:value,record:record||null});}
    addOne(models,meta.model);(meta.hardwareModels||[]).forEach(function(v){addOne(models,typeof v==='string'?v:v&&v.model);});addOne(firmwares,meta.firmware);
    system.forEach(function(r){var s=r.summary||{};addOne(models,s.model,r);addOne(models,s.productName,r);addOne(firmwares,s.firmware,r);});
    return {models:models,firmwares:firmwares};
  }
  function anchor(model){var cats=model.categories||{},system=(cats.system||[]);return system.find(function(r){return r.family==='device';})||system[0]||(model.records||[])[0]||null;}
  function applies(model,filter){
    var f=text(filter).toLowerCase();if(!f)return true;var meta=model.meta||{},id=identity(model);
    return [meta.vendor,meta.vendorId,meta.name,meta.filename].concat(id.models.map(function(m){return m.value;}),id.firmwares.map(function(m){return m.value;})).some(function(v){return text(v,400).toLowerCase().includes(f);});
  }
  function norm(v){return text(v,200).toLowerCase().replace(/[^a-z0-9]/g,'');}
  // canonical (the app passes SWHardware.canonical) lets FGT100F and FG-100F name the same model.
  function modelMatches(value,match,canonical){var b=norm(match);if(!b)return false;if(norm(value).includes(b))return true;if(!canonical)return false;try{var cb=norm(canonical(match));return !!cb&&norm(canonical(value)).includes(cb);}catch(e){return false;}}
  // "7.1" matches 7.1, 7.1.2 and "SonicOS 7.1.2-7019", but not 7.10 or 17.1.
  function firmwareMatches(value,match){var m=text(match);if(!m)return false;var esc=m.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(?:^|[^0-9.])'+esc+'(?![0-9])','i').test(' '+text(value,200));}
  function days(a,b){return Math.round((Date.parse(a+'T00:00:00Z')-b.getTime())/DAY);}

  function evaluate(model,data,options){
    options=options||{};data=normalize(data);var now=options.now?new Date(options.now):new Date();if(!Number.isFinite(now.getTime()))now=new Date();
    var today=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate())),findings=[],ruleRecords=new Set(),noteRecords=new Set(),notes=[],meta=model.meta||{},vendor=meta.vendor||meta.vendorId||'the device',byId=new Map((model.records||[]).map(function(r){return [r.id,r];})),first=anchor(model);
    if(!first||!data.rules.length&&!data.notes.length)return {findings:[],checks:[]};
    function finding(check,source,severity,kind,title,detail,impact,steps,records,evidence,sourceEvidence,verification){
      records=unique(records.map(function(r){return r&&r.id;})).map(function(id){return byId.get(id);}).filter(Boolean);if(!records.length)records=[first];
      var ids=records.map(function(r){return r.id;});
      findings.push({id:'finding-own-'+hash(check+'|'+source.id+'|'+ids.slice().sort().join('|')+'|'+title),check:check,ownId:source.id,severity:severity,area:check==='lifecycle'?'Lifecycle':'Your rules',title:title,detail:detail,impact:impact,recommendation:steps.join(' '),
        resolution:['Review '+records.slice(0,4).map(function(r){return r.name;}).join(', ')+' in '+vendor+' / '+(records[0].scope||'global')+'.'].concat(steps),verification:verification,recordIds:ids,scope:records[0].scope||'global',evidence:evidence,confidence:check==='lifecycle'?'From your lifecycle notes':'From your own rule',kind:kind,inactive:false,
        locations:unique(sourceEvidence.map(function(x){return x.key;})).slice(0,30).concat(sourceEvidence.length?[]:[records[0].name+' / '+(records[0].scope||'global')]),sourceEvidence:sourceEvidence.slice(0,30),references:[]});
    }
    var lines=data.rules.length?sourceLines(model,options):[];
    data.rules.forEach(function(rule){
      if(!applies(model,rule.appliesTo))return;var m=matcher(rule.pattern),hits=lines.filter(function(l){return m.test(l.line);});
      hits.forEach(function(l){var r=byId.get(l.recordId);if(r)ruleRecords.add(r.id);});if(!hits.length)ruleRecords.add(first.id);
      var advice=rule.advice?[rule.advice]:[],kind=rule.severity==='High'?'Issue':'Recommendation',verify=['Import the revised export and check that "'+rule.name+'" no longer appears on the Config review page.'];
      if(rule.check==='include'&&!hits.length)finding('own-rule',rule,rule.severity,kind,rule.name,'Your rule says this configuration must include '+(m.regex?'a match for '+m.label:'"'+m.label+'"')+', and no setting does.','Your own standard for this kind of device is not met.',advice.length?advice:['Add the missing setting, or narrow the rule with "Applies to" if this device is an exception.'],[first],['Required: '+m.label,'Not found in '+lines.length+' configuration lines'],[],verify);
      if(rule.check==='exclude'&&hits.length){var recs=hits.map(function(l){return byId.get(l.recordId)||first;});
        finding('own-rule',rule,rule.severity,kind,rule.name,'Your rule says this configuration must not include '+(m.regex?'a match for '+m.label:'"'+m.label+'"')+', and '+(hits.length===1?'1 setting does':hits.length+' settings do')+'.','Your own standard for this kind of device is not met.',advice.length?advice:['Remove or change the matching settings, or narrow the rule with "Applies to" if this device is an exception.'],recs,['Not allowed: '+m.label].concat(hits.slice(0,10).map(function(l){return 'Found: '+l.shown;}),hits.length>10?['and '+(hits.length-10)+' more']:[]),hits.map(function(l){var r=byId.get(l.recordId)||first;return {recordId:r.id,key:l.where||r.name+' / '+(r.scope||'global'),setting:'',value:l.shown};}),verify);}
    });
    var id=data.notes.length?identity(model):null;
    data.notes.forEach(function(n){
      var pool=n.target==='firmware'?id.firmwares:id.models,hit=pool.find(function(x){return n.target==='firmware'?firmwareMatches(x.value,n.match):modelMatches(x.value,n.match,options.canonical);});
      notes.push(n);if(!hit)return;var rec=hit.record||first;noteRecords.add(rec.id);
      var what=(n.target==='firmware'?'Firmware ':'Model ')+hit.value,sold=n.endOfSale?days(n.endOfSale,today):null,support=n.endOfSupport?days(n.endOfSupport,today):null,label=n.target==='firmware'?'this firmware':'this model';
      var evidence=[what,'Your note matches: '+n.match].concat(n.endOfSale?['End of sale: '+n.endOfSale]:[],n.endOfSupport?['End of support: '+n.endOfSupport]:[],n.replacement?['Replacement: '+n.replacement]:[],n.note?['Note: '+n.note]:[]);
      var steps=(n.replacement?['Plan the move to '+n.replacement+'.']:[n.target==='firmware'?'Plan an upgrade to a supported firmware release.':'Plan a replacement with a supported model.']).concat(n.note?[n.note]:[]),verify=['Check the vendor\'s current lifecycle notice; these dates come from your own notes.'];
      if(support!==null&&support<0)finding('lifecycle',n,'High','Issue',what+' is past end of support','Your lifecycle note says support for '+label+' ended on '+n.endOfSupport+'.','The vendor may no longer publish security fixes or replacement parts.',steps,[rec],evidence,[],verify);
      else if(support!==null&&support<=SOON)finding('lifecycle',n,'Warning','Recommendation',what+' reaches end of support '+(support===0?'today':'in '+(support===1?'1 day':support+' days')),'Your lifecycle note says support for '+label+' ends on '+n.endOfSupport+'.','After that date the vendor may stop publishing security fixes.',steps,[rec],evidence,[],verify);
      else if(sold!==null&&sold<0)finding('lifecycle',n,'Info','Recommendation',what+' is past end of sale','Your lifecycle note says '+label+' stopped being sold on '+n.endOfSale+(n.endOfSupport?'; support continues until '+n.endOfSupport+'.':'.'),'New units or licenses may be hard to buy.',steps,[rec],evidence,[],verify);
      else if(support===null&&sold===null)finding('lifecycle',n,'Info','Recommendation','Lifecycle note for '+what,n.note||'You added a lifecycle note for '+label+'.','Shown so the note travels with the review.',steps,[rec],evidence,[],verify);
    });
    var checks=[];
    if(data.rules.length)checks.push({id:'own-rule',label:'Your review rules ('+data.rules.length+')',area:'Your rules',sources:[],recordIds:Array.from(ruleRecords),evaluated:ruleRecords.size,findingCount:findings.filter(function(f){return f.check==='own-rule';}).length,status:'',notes:[],references:[]});
    if(data.notes.length)checks.push({id:'lifecycle',label:'Your lifecycle notes ('+data.notes.length+')',area:'Lifecycle',sources:[],recordIds:Array.from(noteRecords),evaluated:noteRecords.size,findingCount:findings.filter(function(f){return f.check==='lifecycle';}).length,status:'',notes:noteRecords.size?[]:['No note matches this device\'s model or firmware'],references:[]});
    checks.forEach(function(c){c.status=!c.evaluated?'Not assessed':c.findingCount?'Findings identified':'No issue identified in assessed inputs';});
    return {findings:findings,checks:checks};
  }
  // Adds the user's findings to a configuration review without changing the review it was given.
  function apply(review,model,data,options){
    if(!review||!model)return review;var own=evaluate(model,data,options);if(!own.findings.length&&!own.checks.length)return review;
    var rank={High:0,Warning:1,Info:2},findings=(review.findings||[]).concat(own.findings);
    findings.sort(function(a,b){return Number(a.kind==='Retained setting')-Number(b.kind==='Retained setting')||rank[a.severity]-rank[b.severity]||Number(a.kind!=='Issue')-Number(b.kind!=='Issue')||String(a.area).localeCompare(String(b.area))||String(a.title).localeCompare(String(b.title))||String(a.id).localeCompare(String(b.id));});
    return Object.assign({},review,{findings:findings,checks:(review.checks||[]).concat(own.checks),limitations:(review.limitations||[]).concat(['Your own rules and lifecycle notes are applied as you wrote them. Lifecycle dates are not checked against vendor notices.'])});
  }
  return {SCHEMA:SCHEMA,KEY:KEY,SEVERITIES:SEVERITIES,CHECKS:CHECKS,TARGETS:TARGETS,matcher:matcher,ruleError:ruleError,noteError:noteError,cleanRule:cleanRule,cleanNote:cleanNote,normalize:normalize,serialize:serialize,merge:merge,load:load,save:save,sourceLines:sourceLines,identity:identity,applies:applies,modelMatches:modelMatches,firmwareMatches:firmwareMatches,evaluate:evaluate,apply:apply};
});
