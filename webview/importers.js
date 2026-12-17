
(function(root,factory){
  'use strict';
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./core.js'));
  else {root.SWImporters=factory(root.SWCore);root.SWImporterFactory=factory.toString();}
})(typeof globalThis!=='undefined'?globalThis:this,function(C){
  'use strict';
  var MAX=25*1024*1024,MAX_FIELDS=250000;
  var vendors={generic:'Generic structured configuration',fortigate:'Fortinet FortiGate',paloalto:'Palo Alto Networks',sophos:'Sophos Firewall','aruba-aos':'HPE / Aruba AOS-Switch','aruba-cx':'Aruba AOS-CX','aruba-instant-on':'Aruba Instant On 1960',cisco:'Cisco IOS / NX-OS','arista-eos':'Arista EOS','huawei-vrp':'Huawei VRP',juniper:'Juniper Junos',meraki:'Cisco Meraki',mikrotik:'MikroTik RouterOS'};
  function unique(values){return Array.from(new Set(values.filter(function(v){return v!==''&&v!==undefined&&v!==null;})));}
  function text(value){return value===undefined||value===null?'':String(value);}
  function joined(values,fallback){return values.length?values.join(', '):fallback===undefined?'Not specified':fallback;}
  function enabled(value,fallback){if(value==='')return fallback||'Not specified';if(/^(?:up|active|accept)$/i.test(value))return 'Enabled';if(/^(?:down|deactive|inactive)$/i.test(value))return 'Disabled';return C.bool(value);}
  function action(value){return {accept:'Allow',allow:'Allow',deny:'Deny',drop:'Discard',reject:'Reject',reset:'Reject','reset-client':'Reject','reset-server':'Reject','reset-both':'Reject'}[String(value).toLowerCase()]||value||'Not specified';}
  function maskFromPrefix(prefix){if(!/^\d{1,2}$/.test(text(prefix))||Number(prefix)>32)return '';var n=Number(prefix)===0?0:(0xffffffff<<(32-Number(prefix)))>>>0;return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join('.');}
  function ipv6Subnet(ip,prefix){
    var source=ip.split('%')[0];if(source.includes('.')){var last=source.slice(source.lastIndexOf(':')+1),v4=C.ipv4(last);if(v4===null)return '';source=source.slice(0,source.lastIndexOf(':')+1)+(v4>>>16).toString(16)+':'+(v4&65535).toString(16);}
    var halves=source.split('::'),left=halves[0]?halves[0].split(':'):[],right=halves[1]?halves[1].split(':'):[],parts=halves.length===2?left.concat(Array(8-left.length-right.length).fill('0'),right):left;
    if(parts.length!==8)return '';var n=parts.reduce(function(total,p){return (total<<16n)|BigInt(parseInt(p,16));},0n),bits=BigInt(prefix),masked=bits===0n?0n:n>>128n-bits<<128n-bits,groups=[];
    for(var i=7;i>=0;i--)groups.push(Number(masked>>BigInt(i*16)&65535n).toString(16));var bestStart=-1,bestLength=1;for(var at=0;at<8;){if(groups[at]!=='0'){at++;continue;}var end=at;while(end<8&&groups[end]==='0')end++;if(end-at>bestLength){bestStart=at;bestLength=end-at;}at=end;}
    var rendered=bestStart<0?groups.join(':'):groups.slice(0,bestStart).join(':')+'::'+groups.slice(bestStart+bestLength).join(':');return rendered+'/'+prefix;
  }
  function address(ip,mask,allowZero){
    var parts=text(ip).split('/'),value=parts[0],m=text(mask)||(parts[1]!==undefined?maskFromPrefix(parts[1]):'');
    if(value&&C.ipv4(value)===null&&!C.ipv6(value))return {ip:'',mask:'',network:'',reference:value};
    if(!allowZero&&(value==='0.0.0.0'||value==='::'))return {ip:'',mask:'',network:''};
    if(value.includes(':')){var prefix=parts[1]!==undefined?parts[1]:text(mask).replace(/^\//,'');if(prefix!==''&&(!/^\d{1,3}$/.test(prefix)||Number(prefix)>128))return {ip:'',mask:'',network:'',reference:text(ip)};return {ip:value,mask:prefix!==''?'/'+prefix:'',network:prefix!==''?ipv6Subnet(value,Number(prefix)):''};}
    if(/^\/?\d{1,2}$/.test(m))m=maskFromPrefix(m.replace('/',''));
    return {ip:value,mask:m,network:C.subnet(value,m)};
  }
  function recordSummary(category,name){
    var defaults={interfaces:{zone:'',ip:'',mask:'',network:'',gateway:'',vlan:'',parent:'',mode:'Not specified',status:'Not specified',comment:'',ifnum:''},zones:{type:'Not specified',gav:'Not specified',ips:'Not specified',cfs:'Not specified',comment:''},policies:{sourceZone:'Not specified',destinationZone:'Not specified',source:'Not specified',destination:'Not specified',service:'Not specified',action:'Not specified',status:'Not specified',priority:'Not specified',comment:'',ipVersion:'Not specified'},nat:{source:'Not specified',destination:'Not specified',service:'Not specified',translatedSource:'Original',translatedDestination:'Original',translatedService:'Original',inbound:'Any',outbound:'Any',status:'Not specified',comment:'',ipVersion:'Not specified'},addresses:{kind:'Not specified',value:'',secondary:'',network:'',zone:'Not specified',members:'',comment:'',ipVersion:''},services:{kind:'Service',protocol:'Not specified',ports:'Not specified',members:'',comment:''},routes:{source:'Any',destination:'Not specified',gateway:'Not specified',interface:'Not specified',metric:'Not specified',status:'Not specified',comment:''},vpn:{peer:'Not specified',local:'Not specified',remote:'Not specified',status:'Not specified',comment:''}};
    return Object.assign({name:name},defaults[category]||{status:'Not specified',comment:''});
  }
  function Builder(vendor,source,options,format){
    this.vendor=vendor;this.entries=[];this.records=[];this.notes=[];this.counts=Object.create(null);this.scopeParents=Object.create(null);this.source=source;this.options=options||{};
    this.meta={vendorId:vendor,vendor:vendors[vendor],name:'',model:'',firmware:'',serial:'',filename:this.options.filename||'pasted-configuration',format:format,importedAt:new Date().toISOString(),demo:!!this.options.demo};
  }
  Builder.prototype.entry=function(node,key,base,value){
    if(this.entries.length>=MAX_FIELDS)throw new Error('The configuration exceeds the 250,000 field limit.');
    var e={key:key,base:base,value:text(value),ordinal:this.entries.length,position:this.entries.length,index:'',member:'',_node:node};this.entries.push(e);(node._entries||(node._entries=[])).push(e);return e;
  };
  Builder.prototype.record=function(category,family,name,scope,node,summary){
    var index=this.counts[category]||0;this.counts[category]=index+1;
    var r={id:this.vendor+':'+category+':'+encodeURIComponent(scope||'global')+':'+this.records.length,category:category,family:family,index:String(index),scope:scope||'global',name:name||family,fields:[],summary:recordSummary(category,name||family),notes:[],members:[],references:{},matches:{}};
    Object.assign(r.summary,summary||{});this.records.push(r);if(node)this.claim(node,r);return r;
  };
  Builder.prototype.claim=function(node,r){(node._entries||[]).forEach(function(e){e._owner=r;});(node.children||[]).forEach(function(n){this.claim(n,r);},this);};
  Builder.prototype.note=function(message){if(!this.notes.includes(message))this.notes.push(message);};
  Builder.prototype.finish=function(fallbackNodes){
    var self=this;
    (fallbackNodes||[]).forEach(function(n){var pending=new Map();function collect(x){(x._entries||[]).forEach(function(e){if(e._owner)return;var at=x;while(at&&at.scope===undefined)at=at.parent;var scope=at&&at.scope||'global';if(!pending.has(scope))pending.set(scope,[]);pending.get(scope).push(e);});(x.children||[]).forEach(collect);}collect(n);pending.forEach(function(entries,scope){var r=self.record('other','unmapped',n.label||n.tag||'Additional settings',scope,null);entries.forEach(function(e){e._owner=r;});r.notes.push('These settings are retained as original fields and have no interpreted summary.');});});
    var orphan=this.entries.filter(function(e){return !e._owner;});if(orphan.length){var raw=this.record('other','metadata','Export metadata','global',null);orphan.forEach(function(e){e._owner=raw;});}
    this.entries.forEach(function(e){var r=e._owner;e.recordId=r.id;e.category=r.category;e.family=r.family;e.index=r.index;e.scope=r.scope;r.fields.push(e);delete e._node;delete e._owner;});
    this.records=this.records.filter(function(r){return r.fields.length||r.derived;});
    if(!this.meta.model){var hardware=unique(this.records.filter(function(r){return r.category==='switching'&&/stack|vsf|vsx|virtual-chassis/i.test(r.family+' '+(r.summary.section||''));}).map(function(r){return r.summary.model;}));if(hardware.length===1)this.meta.model=hardware[0];}
    this.records.forEach(function(r){if(r.category==='interfaces'&&r.summary.portType&&!r.summary.interfaceType)r.summary.interfaceType=r.summary.portType;r.summary.fields=String(r.fields.length);if(!r.summary.family)r.summary.family=r.family;if(r.addresses)r.summary.additionalAddresses=r.addresses.slice(1).map(function(a){return a.ip+' / '+a.mask;}).join(', ');});
    this.records.filter(function(r){return r.category==='identities'&&r.summary.kind==='Group';}).forEach(function(g){g.members=unique((g.members||[]).concat(self.records.filter(function(u){return u.category==='identities'&&u.summary.kind==='User'&&u.scope===g.scope&&(u.references.groups||[]).includes(g.name);}).map(function(u){return u.name;})));g.summary.members=joined(g.members,'');});
    this.records.filter(function(r){return r.category==='identities'&&r.summary.kind==='User';}).forEach(function(r){r.references.groups=unique((r.references.groups||[]).concat(self.records.filter(function(g){return g.category==='identities'&&g.scope===r.scope&&g.summary.kind==='Group'&&(g.members||[]).includes(r.name);}).map(function(g){return g.name;})));r.summary.groups=joined(r.references.groups,'');});
    if(!this.entries.length)throw new Error('The export contains no configuration settings.');
    var categories={},lookup={interfaces:Object.create(null),zones:Object.create(null),addresses:Object.create(null),services:Object.create(null)};
    C.CATEGORIES.forEach(function(c){categories[c.id]=self.records.filter(function(r){return r.category===c.id;});});
    Object.keys(lookup).forEach(function(type){categories[type].forEach(function(r){if(!lookup[type][r.name])lookup[type][r.name]=r.id;});});
    var counts={};this.records.forEach(function(r){if(r.category!=='other')counts[r.category]=(counts[r.category]||0)+1;});
    this.meta.name=this.meta.name||(this.meta.filename.replace(/\.[^.]+$/,'')||'Imported configuration');
    this.meta.contexts=unique(this.records.map(function(r){return r.scope;}).filter(function(s){return s!=='global'&&s!=='shared';}));
    if(/^(aruba-aos|aruba-cx|aruba-instant-on|cisco|arista-eos|huawei-vrp|juniper|meraki)$/.test(this.vendor)&&!this.meta.deviceType)this.meta.deviceType='switch';
    this.meta.importNotes=this.notes;this.meta.coverage='Core settings mapped; vendor-specific settings retained for inspection';
    return {format:'firewall-config-studio',version:C.VERSION,meta:this.meta,records:this.records,entries:this.entries,categories:categories,lookup:lookup,unparsed:[],warnings:{duplicates:this.entries.length-new Set(this.entries.map(function(e){return e.key;})).size,malformedEncoding:0},decodedText:this.source,scopeParents:this.scopeParents,coverage:{mappedRecords:this.records.filter(function(r){return r.category!=='other';}).length,originalOnlyRecords:categories.other.length,categories:counts,notes:this.notes}};
  };
  function entities(value){
    return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,function(match,key){if(key[0]==='#'){var n=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1));if(!Number.isFinite(n)||n<=0||n>0x10ffff||n>=0xd800&&n<=0xdfff)throw new Error('Invalid XML character reference.');return String.fromCodePoint(n);}return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[key.toLowerCase()];});
  }
  function xml(source){
    if(/<!DOCTYPE|<!ENTITY/i.test(source))throw new Error('XML document types and external entities are unsupported. Use a standard configuration XML export.');
    var doc={tag:'#document',attrs:Object.create(null),children:[],text:'',path:''},stack=[doc],i=0,count=0;
    while(i<source.length){
      if(source.startsWith('<!--',i)){var end=source.indexOf('-->',i+4);if(end<0)throw new Error('The XML comment is incomplete.');i=end+3;continue;}
      if(source.startsWith('<![CDATA[',i)){var end=source.indexOf(']]>',i+9);if(end<0)throw new Error('The XML CDATA value is incomplete.');stack[stack.length-1].text+=source.slice(i+9,end);i=end+3;continue;}
      if(source.startsWith('<?',i)){var end=source.indexOf('?>',i+2);if(end<0)throw new Error('The XML declaration is incomplete.');i=end+2;continue;}
      if(source[i]!=='<'){var end=source.indexOf('<',i);if(end<0)end=source.length;var chunk=source.slice(i,end);if(/&(?!(?:#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);)/i.test(chunk))throw new Error('The XML contains an invalid entity reference.');stack[stack.length-1].text+=entities(chunk);i=end;continue;}
      var j=i+1,quote='';for(;j<source.length;j++){var ch=source[j];if(quote){if(ch===quote)quote='';}else if(ch==='"'||ch==="'")quote=ch;else if(ch==='>')break;}
      if(j===source.length)throw new Error('The XML tag is incomplete.');
      var sourceStart=i,token=source.slice(i+1,j).trim();i=j+1;
      if(token[0]==='/'){var name=token.slice(1).trim();if(stack.length<2||stack[stack.length-1].tag!==name)throw new Error('The XML has mismatched closing tags.');stack.pop().sourceEnd=i;continue;}
      var closed=/\/$/.test(token);if(closed)token=token.slice(0,-1).trim();var match=token.match(/^([A-Za-z_][\w.:-]*)/);if(!match)throw new Error('Unsupported XML declaration.');
      var tag=match[1],attrs=Object.create(null),rest=token.slice(tag.length),am;
      while(rest.trim()){am=rest.match(/^\s+([A-Za-z_][\w.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/);if(!am||Object.hasOwn(attrs,am[1]))throw new Error('The XML contains invalid or repeated attributes.');attrs[am[1]]=entities(am[2]===undefined?am[3]:am[2]);rest=rest.slice(am[0].length);}
      var parent=stack[stack.length-1];if(!parent._tagCounts)parent._tagCounts=Object.create(null);var same=parent._tagCounts[tag]||0;parent._tagCounts[tag]=same+1;
      var part=tag+(attrs.name!==undefined?'['+encodeURIComponent(attrs.name)+']':'['+same+']'),node={tag:tag,attrs:attrs,children:[],text:'',path:parent.path+'/'+part,parent:parent,sourceStart:sourceStart,sourceEnd:closed?i:null};parent.children.push(node);
      if(++count>500000||stack.length>128)throw new Error('The XML exceeds the supported structure limit.');if(!closed)stack.push(node);
    }
    if(stack.length!==1||doc.children.length!==1||doc.text.trim())throw new Error('The XML is incomplete or has multiple root elements.');return doc.children[0];
  }
  function children(n,tag){return n?n.children.filter(function(c){return c.tag===tag;}):[];}
  function child(n,tag){return children(n,tag)[0]||null;}
  function path(n,parts){return parts.split('/').filter(Boolean).reduce(function(at,tag){return child(at,tag);},n);}
  function value(n,parts,fallback){var found=parts?path(n,parts):n;return found?found.text.trim():fallback===undefined?'':fallback;}
  function values(n,parts){var bits=parts.split('/'),tag=bits.pop(),parent=bits.length?path(n,bits.join('/')):n;return children(parent,tag).map(function(c){return c.text.trim()||c.attrs.name||'';}).filter(Boolean);}
  function flattenXML(b,node){Object.keys(node.attrs).forEach(function(k){b.entry(node,node.path+'/@'+k,'@'+k,node.attrs[k]);});if(!node.children.length||node.text.trim())b.entry(node,node.path,node.tag,node.text.trim());node.children.forEach(function(c){flattenXML(b,c);});}
  function cliTokens(line){var words=[],word='',quote='',inWord=false,escaped=false;for(var i=0;i<line.length;i++){var c=line[i];if(escaped){word+=c;escaped=false;inWord=true;}else if(c==='\\'){escaped=true;inWord=true;}else if(quote){if(c===quote)quote='';else word+=c;inWord=true;}else if(c==='"'||c==="'"){quote=c;inWord=true;}else if(/\s/.test(c)){if(inWord){words.push(word);word='';inWord=false;}}else {word+=c;inWord=true;}}if(quote)throw new Error('The FortiGate configuration contains an unfinished quoted value.');if(escaped)word+='\\';if(inWord)words.push(word);return words;}
  function cli(source,b){
    var root={tag:'root',label:'FortiOS configuration',path:'',children:[],settings:Object.create(null)},stack=[root],pending='',quote='',escape=false,lineNo=0,pendingLineStart=0;
    source.split(/\r?\n/).forEach(function(line){lineNo++;if(!pending&&/^\s*(?:#|$)/.test(line))return;
      if(!pending)pendingLineStart=lineNo;pending+=(pending?'\n':'')+line;for(var k=0;k<line.length;k++){var ch=line[k];if(escape){escape=false;continue;}if(ch==='\\'){escape=true;continue;}if(quote){if(ch===quote)quote='';}else if(ch==='"'||ch==="'")quote=ch;}
      if(escape){pending=pending.slice(0,-1);escape=false;return;}if(quote)return;
      var words=cliTokens(pending),command=words.shift(),at=stack[stack.length-1],logicalLine=pending;pending='';
      function sourceEntry(node,key,base,value){var entry=b.entry(node,key,base,value);entry.sourceLineStart=pendingLineStart;entry.sourceLineEnd=lineNo;return entry;}
      if(command==='config'||command==='edit'){
        if(stack.length>128)throw new Error('The FortiGate configuration exceeds the supported nesting limit.');
        var label=words.join(' '),node={tag:command,label:label,words:words,settings:Object.create(null),children:[],parent:at,sourceLineStart:pendingLineStart,path:at.path+'/'+command+'['+encodeURIComponent(label)+']'};at.children.push(node);stack.push(node);sourceEntry(node,node.path+'/@'+command,'@'+command,label);
      }else if(command==='set'||command==='unset'||command==='append'||command==='select'||command==='unselect'){
        var key=words.shift();if(!key)throw new Error('Missing FortiGate setting name at line '+lineNo+'.');
        if(command==='set'||command==='select')at.settings[key]=words;else if(command==='unset')delete at.settings[key];else if(command==='append')at.settings[key]=(at.settings[key]||[]).concat(words);else at.settings[key]=(at.settings[key]||[]).filter(function(v){return !words.includes(v);});
        sourceEntry(at,at.path+'/'+key, key,command==='unset'?'[unset]':words.join(' '));
      }else if(command==='next'){if(at.tag!=='edit')throw new Error('Unexpected next at FortiGate line '+lineNo+'.');at.sourceLineEnd=lineNo;stack.pop();}
      else if(command==='end'){if(at.tag==='edit'){at.sourceLineEnd=lineNo;stack.pop();}if(stack[stack.length-1].tag!=='config')throw new Error('Unexpected end at FortiGate line '+lineNo+'.');stack[stack.length-1].sourceLineEnd=lineNo;stack.pop();}
      else {sourceEntry(at,at.path+'/line['+lineNo+']','unrecognized-command',logicalLine);b.note('Some CLI commands were retained without interpretation.');}
    });
    if(pending||quote||stack.length!==1)throw new Error('The FortiGate configuration is incomplete. Export the full FortiOS text configuration.');return root;
  }
  function get(n,key,fallback){var a=n&&n.settings[key];return a?a.join(' '):fallback===undefined?'':fallback;}
  function list(n,key,fallback){return n&&n.settings[key]?n.settings[key].slice():fallback?fallback.slice():[];}
  function blocks(n,name){return n.children.filter(function(c){return c.tag==='config'&&c.label===name;});}
  function edits(n,name){return blocks(n,name).flatMap(function(c){return c.children.filter(function(x){return x.tag==='edit';});});}
  function allNodes(n,callback){callback(n);n.children.forEach(function(c){allNodes(c,callback);});}
  function setMatches(r,sourceZones,destinationZones,source,destination,services){
    r.matches={sourceZones:sourceZones,destinationZones:destinationZones};r.references.sourceZone=sourceZones;r.references.destinationZone=destinationZones;r.references.source=source;r.references.destination=destination;r.references.service=services;
    Object.assign(r.summary,{sourceZone:joined(sourceZones),destinationZone:joined(destinationZones),source:joined(source),destination:joined(destination),service:joined(services)});
  }
  function interfaceAddresses(r,addresses){r.addresses=addresses.filter(function(a){return a.ip;});addresses.filter(function(a){return a.reference;}).forEach(function(a){r.notes.push('Address value '+a.reference+' is a reference or an unsupported literal. It is retained in original fields and is not presented as a resolved IP.');});if(r.addresses.length)Object.assign(r.summary,r.addresses[0]);}
  function connectParents(b){b.records.filter(function(r){return r.category==='interfaces'&&r.summary.parent;}).forEach(function(r){var candidates=b.records.filter(function(p){return p.category==='interfaces'&&p.name===r.summary.parent&&(p.scope===r.scope||(r.scopes||[]).some(function(s){return (p.scopes||[]).includes(s);}));});if(candidates.length===1)r.parentId=candidates[0].id;});}
  // Vendor adapters follow. All original values are collected before mapping.
  function mapFortiNetwork(b,configs,each){
    ['system sdwan','system virtual-wan-link'].forEach(function(table){configs(table).forEach(function(n){
      var scope=n.scope,settings=b.record('sdwan','sdwan-settings','SD-WAN settings',scope,n,{section:'settings',status:enabled(get(n,'status')),algorithm:get(n,'load-balance-mode')}),members=[],checks=[],thresholds=[],rules=[];
      edits(n,'zone').forEach(function(z){b.record('zones','sdwan-zone',z.label,scope,z,{type:'SD-WAN zone',tieBreak:get(z,'service-sla-tie-break')});});
      edits(n,'members').forEach(function(m){var port=get(m,'interface'),gateway=get(m,'gateway'),r=b.record('sdwan','sdwan-member',(port||'Interface unavailable')+' / member '+m.label,scope,m,{section:'members',memberId:m.label,interface:port,zone:get(m,'zone','virtual-wan-link'),gateway:gateway&&gateway!=='0.0.0.0'?gateway:'Not explicitly configured; may be learned from interface',ipv6Gateway:get(m,'gateway6')==='::'?'':get(m,'gateway6'),priority:get(m,'priority'),cost:get(m,'cost'),weight:get(m,'weight'),status:enabled(get(m,'status'))});r.references.interfaces=port?[port]:[];r.references.zones=[r.summary.zone];r.references.sdwanSettings=[settings.id];if(!get(m,'zone'))r.notes.push('The zone uses the FortiOS default virtual-wan-link.');r.notes.push('');members.push(r);});
      if(members.some(function(m){return m.summary.zone==='virtual-wan-link';})&&!b.records.some(function(r){return r.category==='zones'&&r.scope===scope&&r.name==='virtual-wan-link';})){var z=b.record('zones','sdwan-zone','virtual-wan-link',scope,null,{type:'SD-WAN zone'});z.derived=true;z.notes.push('The default zone is referenced by members and was not explicitly defined in the export.');}
      b.records.filter(function(r){return r.family==='sdwan-zone'&&r.scope===scope;}).forEach(function(z){z.members=members.filter(function(m){return m.summary.zone===z.name;}).map(function(m){return m.summary.interface;}).filter(Boolean);z.references.sdwanSettings=[settings.id];});
      function memberRefs(ids){return ids.map(function(id){var m=members.find(function(m){return m.summary.memberId===id;});return m?m.id:'Member '+id;});}
      edits(n,'health-check').forEach(function(c){var ids=list(c,'members'),all=ids.includes('0'),r=b.record('sdwan','sdwan-health-check',c.label,scope,c,{section:'checks',protocol:get(c,'protocol','Not explicitly configured'),targets:get(c,'system-dns')==='enable'?'System DNS servers':joined(list(c,'server'),'Not explicitly configured'),detectMode:get(c,'detect-mode'),interval:get(c,'interval'),timeout:get(c,'probe-timeout'),failures:get(c,'failtime'),recovery:get(c,'recoverytime'),memberSelection:all?'All SD-WAN members':ids.length?'Members '+ids.join(', '):'Not explicitly configured',status:'Configured'});r.references.sdwanMembers=all?members.map(function(m){return m.id;}):memberRefs(ids);r.notes.push('');checks.push(r);
        edits(c,'sla').forEach(function(sla){var s=b.record('sdwan','sdwan-sla',c.label+' / SLA '+sla.label,scope,sla,{section:'thresholds',healthCheck:c.label,slaId:sla.label,latency:get(sla,'latency-threshold'),jitter:get(sla,'jitter-threshold'),packetLoss:get(sla,'packetloss-threshold'),mos:get(sla,'mos-threshold'),metrics:joined(list(sla,'link-cost-factor'),'')});s.references.healthChecks=[r.id];s.references.sdwanMembers=r.references.sdwanMembers.slice();thresholds.push(s);});
      });
      edits(n,'service').forEach(function(s,index){var preferred=list(s,'priority-members'),selected=edits(s,'sla'),r=b.record('sdwan','sdwan-rule',get(s,'name')||'Traffic rule '+s.label,scope,s,{section:'rules',ruleId:s.label,priority:String(index+1),selectionMode:get(s,'mode','Not explicitly configured'),memberPreference:preferred.length?'Members '+preferred.join(', '):'Not explicitly configured',zonePreference:joined(list(s,'priority-zone'),''),source:joined(list(s,'src').concat(list(s,'src6')),'Not specified'),destination:joined(list(s,'dst').concat(list(s,'dst6')),'Not specified'),status:enabled(get(s,'status')),loadBalance:get(s,'load-balance')?enabled(get(s,'load-balance')):'',comment:get(s,'comment')});r.references.sdwanMembers=memberRefs(preferred);r.references.zones=list(s,'priority-zone');r.references.source=list(s,'src').concat(list(s,'src6'));r.references.destination=list(s,'dst').concat(list(s,'dst6'));r.references.healthChecks=list(s,'health-check').map(function(name){var c=checks.find(function(c){return c.name===name;});return c?c.id:name;});r.references.slaThresholds=[];selected.forEach(function(t){list(t,'id').forEach(function(id){var target=thresholds.find(function(x){return x.summary.healthCheck===t.label&&x.summary.slaId===id;});r.references.slaThresholds.push(target?target.id:t.label+' / SLA '+id);});});r.summary.slaTargets=joined(r.references.slaThresholds.map(function(id){var target=thresholds.find(function(x){return x.id===id;});return target?target.name:id;}),'');r.notes.push('Preference order is preserved.');rules.push(r);});
      settings.references.sdwanMembers=members.map(function(m){return m.id;});settings.references.healthChecks=checks.map(function(c){return c.id;});settings.references.trafficRules=rules.map(function(r){return r.id;});Object.assign(settings.summary,{memberCount:String(members.length),checkCount:String(checks.length),ruleCount:String(rules.length)});
    });});
    function scopeFor(n,scope){if(get(n,'vdom'))return 'VDOM '+get(n,'vdom');var matches=b.records.filter(function(r){return r.category==='interfaces'&&r.name===n.label;});return matches.length===1?matches[0].scope:scope;}
    each('system virtual-wire-pair',function(n,scope){var ports=list(n,'member'),wild=get(n,'wildcard-vlan','disable'),r=b.record('links','virtual-wire-pair',n.label,scope,n,{section:'pairs',kind:'Virtual wire pair',interfaces:joined(ports,''),wildcardVLAN:enabled(wild),vlanFilter:get(n,'vlan-filter'),allowedVLANs:wild==='enable'?get(n,'vlan-filter')||'All VLANs (filter omitted)':'Wildcard VLAN disabled',status:'Configured'});r.members=ports;r.references.interfaces=ports;if(ports.length!==2)r.notes.push('A virtual wire pair requires two interfaces. This export lists '+ports.length+'.');if(!get(n,'wildcard-vlan'))r.notes.push('Wildcard VLAN handling uses the FortiOS default of disabled.');r.notes.push('This is a Layer 2 pair. Firewall policies control permitted traffic; the pair is not an IP gateway.');});
    each('system virtual-switch',function(n,scope){var ports=edits(n,'port').map(function(p){return p.label;}),r=b.record('links','hardware-switch',n.label,scopeFor(n,scope),n,{section:'switches',kind:'Hardware switch',hardwareSwitch:get(n,'physical-switch'),interfaces:joined(ports,''),status:'Configured'});r.members=ports;r.references.interfaces=ports;r.references.linkInterface=[n.label];});
    each('system switch-interface',function(n,scope){var ports=list(n,'member'),r=b.record('links','software-switch',n.label,scopeFor(n,scope),n,{section:'switches',kind:get(n,'type')==='hub'?'Software hub':'Software switch',interfaces:joined(ports,''),intraSwitchPolicy:get(n,'intra-switch-policy'),status:'Configured'});r.members=ports;r.references.interfaces=ports;r.references.linkInterface=[n.label];});
    b.records.filter(function(r){return r.category==='interfaces'&&['aggregate','redundant'].includes(r.summary.interfaceType);}).forEach(function(i){var r=b.record('links','interface-bundle',i.name,i.scope,null,{section:'bundles',kind:i.summary.interfaceType==='aggregate'?'Aggregate interface':'Redundant interface',interfaces:i.summary.memberInterfaces,status:i.summary.status});r.derived=true;r.relatedRecordId=i.id;r.members=i.members||[];r.references.interfaces=r.members.slice();r.references.linkInterface=[i.id];});
  }
  function enrichFortiNetwork(b){
    var members=b.records.filter(function(r){return r.family==='sdwan-member';});
    function interfaces(scope,names){return b.records.filter(function(r){return r.category==='interfaces'&&r.scope===scope&&names.includes(r.name);});}
    function networks(ports){return ports.map(function(i){var values=unique((i.addresses||[]).map(function(a){return a.network||a.ip;}));return i.name+': '+(joined(values,'')||i.summary.network||i.summary.ip||(/DHCP|PPPoE/.test(i.summary.mode)?'Address learned dynamically':'No IP configured'));}).join('; ');}
    function gatewayText(selected){return selected.map(function(m){return (m.summary.interface||m.name)+': '+m.summary.gateway+(m.summary.ipv6Gateway?' / '+m.summary.ipv6Gateway:'')+(m.summary.status==='Disabled'?' [member disabled]':'')+(m.summary.sdwanState==='Disabled'?' [SD-WAN disabled]':'');}).join('; ');}
    members.forEach(function(m){var port=interfaces(m.scope,[m.summary.interface]);m.summary.interfaceAddresses=port.length===1?(port[0].addresses||[]).map(function(a){return a.ip+(a.network?' / '+a.network:'');}).join('; '):'';var parent=b.records.find(function(r){return r.id===m.references.sdwanSettings[0];});m.summary.sdwanState=parent?parent.summary.status:'Not specified';if(m.summary.sdwanState==='Disabled')m.notes.push('SD-WAN is disabled in the exported settings; this is retained configuration.');});
    b.records.filter(function(r){return ['interfaces','zones','routes'].includes(r.category);}).forEach(function(r){var names=r.category==='zones'?r.members||[]:r.category==='interfaces'?[r.name]:[],selected=members.filter(function(m){return m.scope===r.scope&&(r.category==='routes'?(r.references.zones||[]).includes(m.summary.zone):r.family==='sdwan-zone'?m.summary.zone===r.name:names.includes(m.summary.interface));});if(r.summary.gateway==='Discard traffic')selected=[];r.summary.configuredGateways=gatewayText(selected);if(selected.length){r.references.sdwanMembers=selected.map(function(m){return m.id;});r.summary.sdwanZones=joined(unique(selected.map(function(m){return m.summary.zone;})),'');r.notes.push('SD-WAN member gateways.');}if(r.category==='zones')r.summary.networks=networks(interfaces(r.scope,names));if(r.category==='routes'&&(r.summary.gateway==='0.0.0.0'||r.summary.gateway==='::'))r.summary.gateway=(r.references.zones||[]).length?'Via configured SD-WAN member gateways':'Not explicitly configured';});
    b.records.filter(function(r){return r.category==='links';}).forEach(function(r){r.summary.networks=networks(interfaces(r.scope,r.members));});
  }
  // DNS and DHCP enrichment. Keep the original entry objects and assign each one
  // to one record only; derived links never copy source fields.
  function enrichFirewallNetwork(b,root,vendor){
    function owner(n,category){
      var result=null;
      function visit(x){(x._entries||[]).some(function(e){if(e._owner&&(!category||e._owner.category===category)){result=e._owner;return true;}return false;});if(!result)(x.children||[]).some(function(c){visit(c);return !!result;});}
      if(n)visit(n);return result;
    }
    function record(n,family,name,scope,summary){var r=owner(n,'network');if(!r)r=b.record('network',family,name,scope,n,summary);else {r.family=family;r.name=name;r.summary.name=name;Object.assign(r.summary,summary);}return r;}
    function scopeOf(n){for(var at=n;at;at=at.parent)if(at.scope!==undefined)return at.scope;return 'global';}
    function asText(items){return unique(items).join(', ');}
    function meaningful(items){return unique(items.filter(function(x){return x&&x!=='0.0.0.0'&&x!=='::';}));}
    function paired(start,end){return start&&end?start+' to '+end:start?start+' (end not specified)':end?'Start not specified to '+end:'';}
    function minutes(seconds){return /^\d+$/.test(seconds)?String(Number(seconds)/60):'';}
    function note(r,message){if(!r.notes.includes(message))r.notes.push(message);}
    function interfaces(r,names){r.references.interfaces=unique(names.filter(Boolean));}
    function serverRef(r,parent){r.relatedRecordId=parent.id;r.references.dhcpServers=[parent.id];r.summary.parentServer=parent.name;}
    function finishRecord(r){if(r.summary.interface)interfaces(r,[r.summary.interface]);note(r,'');}
    function selectedEntries(n,predicate,r){(n._entries||[]).forEach(function(e){if(predicate(e.base))e._owner=r;});}
    function inherited(v,source){return v==='inherited'?'Inherited from '+(source||'unspecified source')+'; current value unavailable':v;}
    b.records.filter(function(r){return r.category==='network'&&/dns/i.test(r.family);}).forEach(function(r){r.summary.section='dns';r.summary.kind=r.summary.kind||'DNS settings';});
    b.records.filter(function(r){return r.category==='network'&&/dhcp/i.test(r.family);}).forEach(function(r){r.summary.section='dhcp';});
    if(vendor==='fortigate'){
      var tables=[];allNodes(root,function(n){if(n.tag==='config')tables.push(n);});
      function each(table,fn){tables.filter(function(n){return n.label===table;}).forEach(function(n){n.children.filter(function(x){return x.tag==='edit';}).forEach(function(x){fn(x,n.scope);});});}
      ['system dhcp server','system dhcp6 server'].forEach(function(table){each(table,function(n,scope){
        var ipv6=table==='system dhcp6 server',mode=get(n,'dns-service'),saved=meaningful([1,2,3,4].map(function(k){return get(n,'dns-server'+k);})),ranges=edits(n,'ip-range').map(function(x){return paired(get(x,'start-ip'),get(x,'end-ip'));}).filter(Boolean),r=record(n,ipv6?'dhcp6-server':'dhcppool',(ipv6?'DHCPv6':'DHCP')+' server '+n.label,scope,{section:'dhcp',kind:ipv6?'DHCPv6 server':'DHCP server',ipVersion:ipv6?'IPv6':'IPv4',interface:get(n,'interface'),ranges:ranges.join('; '),mask:ipv6?'':get(n,'netmask'),gateway:ipv6?'':get(n,'default-gateway'),domain:get(n,'domain'),status:enabled(get(n,'status')),leaseMinutes:minutes(get(n,'lease-time')),dnsMode:mode||'Not explicitly configured',dns:'',savedDNSServers:''});
        // The earlier mapper used an assumed DNS mode. Replace its summary while
        // retaining all source values in their original fields.
        r.notes=r.notes.filter(function(message){return !/^DNS settings use /.test(message);});
        if(mode==='specify')r.summary.dns=asText(saved);
        else if(mode==='default')r.summary.dns='Use firewall DNS settings';
        else if(mode==='local')r.summary.dns='Use interface address';
        else if(mode==='delegated')r.summary.dns='Delegated DNS; current servers unavailable';
        else if(mode)r.summary.dns='DNS selection: '+mode;
        if(mode!=='specify'&&saved.length){r.summary.savedDNSServers=asText(saved);note(r,mode?'Saved explicit DNS servers are not selected by DNS mode '+mode+'.':'The DNS selection mode is omitted. Saved explicit servers are retained without assuming they are active.');}
        if(ipv6){r.summary.network=get(n,'subnet');r.summary.addressMode=get(n,'ip-mode')||'Not explicitly configured';r.summary.upstreamInterface=get(n,'upstream-interface');r.summary.prefixRanges=edits(n,'prefix-range').map(function(x){return paired(get(x,'start-prefix'),get(x,'end-prefix'))+(get(x,'prefix-length')?' /'+get(x,'prefix-length'):'');}).join('; ');if(r.summary.addressMode==='delegated'){r.summary.savedRanges=r.summary.ranges;r.summary.ranges='Delegated from '+(get(n,'upstream-interface')||'unspecified upstream interface')+'; current range unavailable';}}
        r.summary.reservations=String(edits(n,'reserved-address').length);
        edits(n,'reserved-address').forEach(function(x){var reservation=b.record('network','dhcp-reservation','Reservation '+get(x,'ip',x.label),scope,x,{section:'dhcp',kind:'DHCP reservation',interface:r.summary.interface,ip:get(x,'ip'),mac:get(x,'mac'),action:get(x,'action')||'Not specified',reservationType:get(x,'type'),description:get(x,'description'),ipVersion:ipv6?'IPv6':'IPv4'});serverRef(reservation,r);interfaces(reservation,[r.summary.interface]);});
        finishRecord(r);
      });});
      each('system interface',function(n,scope){scope=get(n,'vdom')?'VDOM '+get(n,'vdom'):scope;var parent=owner(n,'interfaces');
        [{node:n,key:'dhcp-relay',af:'IPv4'},{node:blocks(n,'ipv6')[0],key:'dhcp6-relay',af:'IPv6'}].forEach(function(spec){var settings=spec.node;if(!settings)return;var mode=get(settings,spec.key+'-service'),saved=meaningful(list(settings,spec.key+'-ip'));if(!mode&&!saved.length)return;var r=b.record('network',spec.af==='IPv6'?'dhcp6-relay':'dhcp-relay',spec.af+' DHCP relay / '+n.label,scope,null,{section:'dhcp',kind:'DHCP relay',interface:n.label,ipVersion:spec.af,status:enabled(mode),servers:mode==='enable'?asText(saved):'',savedServers:mode==='enable'?'':asText(saved),relayType:get(settings,spec.key+'-type'),relaySource:get(settings,spec.key+'-source-ip')||get(settings,spec.key+'-interface-id')});r.derived=true;if(parent)r.relatedRecordId=parent.id;selectedEntries(settings,function(key){return key.indexOf(spec.key)===0;},r);interfaces(r,[n.label]);if(mode!=='enable'&&saved.length)note(r,mode==='disable'?'DHCP relay is disabled; server targets are retained in the configuration.':'Relay activation is omitted. Saved server targets are retained without assuming the relay is enabled.');finishRecord(r);});
      });
      tables.filter(function(n){return n.label==='system dns';}).forEach(function(n){var r=owner(n,'network');if(r){Object.assign(r.summary,{section:'dns',kind:'DNS resolver',domain:get(n,'domain'),sourceAddress:get(n,'source-ip'),interface:get(n,'interface'),interfaceSelection:get(n,'interface-select-method'),dns:asText(meaningful([get(n,'primary'),get(n,'secondary')]))});interfaces(r,list(n,'interface'));}});
    }
    if(vendor==='paloalto'){
      allNodes(root,function(n){if(n.tag!=='network'||!n.parent||n.parent.tag!=='entry'||!n.parent.parent||n.parent.parent.tag!=='devices')return;var scope=scopeOf(n),dhcp=path(n,'dhcp/interface');
        children(dhcp,'entry').forEach(function(port){var name=port.attrs.name||'Unspecified interface',server=child(port,'server');
          if(server){var opts=child(server,'option'),source=value(opts,'inheritance/source'),mode=value(server,'mode'),dns=meaningful([value(opts,'dns/primary'),value(opts,'dns/secondary')]).map(function(v){return inherited(v,source);}),r=record(server,'dhcp-server','DHCP server / '+name,scope,{section:'dhcp',kind:'DHCP server',interface:name,ipVersion:'IPv4',status:mode==='auto'?'Auto (disabled if another server is detected)':enabled(mode),mode:mode||'Not explicitly configured',ranges:asText(values(server,'ip-pool/member')),gateway:inherited(value(opts,'gateway'),source),mask:value(opts,'subnet-mask'),dns:asText(dns),domain:inherited(value(opts,'dns-suffix'),source),inheritanceSource:source,leaseMinutes:child(path(opts,'lease'),'unlimited')?'Unlimited':value(opts,'lease/timeout'),reservations:String(children(child(server,'reserved'),'entry').length)});
            interfaces(r,[name]);if(source)note(r,'DHCP options inherit values from '+source+'. Values marked inherited are not resolved from saved static fields.');
            children(child(server,'reserved'),'entry').forEach(function(x){var reservation=b.record('network','dhcp-reservation','Reservation '+(x.attrs.name||'Unspecified address'),scope,x,{section:'dhcp',kind:value(x,'mac')?'DHCP reservation':'DHCP exclusion',interface:name,ip:x.attrs.name||'',mac:value(x,'mac'),description:value(x,'description'),ipVersion:'IPv4'});serverRef(reservation,r);interfaces(reservation,[name]);if(!value(x,'mac'))note(reservation,'This address is excluded from dynamic allocation; the export does not associate a client MAC address.');});finishRecord(r);
          }
          ['ip','ipv6'].forEach(function(af){var relay=path(port,'relay/'+af);if(!relay)return;var mode=value(relay,'enabled'),saved=af==='ip'?meaningful(values(relay,'server/member')):meaningful(children(child(relay,'server'),'entry').map(function(x){return x.attrs.name||'';})),r=record(relay,af==='ipv6'?'dhcp6-relay':'dhcp-relay',(af==='ipv6'?'IPv6':'IPv4')+' DHCP relay / '+name,scope,{section:'dhcp',kind:'DHCP relay',interface:name,ipVersion:af==='ipv6'?'IPv6':'IPv4',status:enabled(mode),servers:mode==='yes'?asText(saved):'',savedServers:mode==='yes'?'':asText(saved),outboundInterfaces:asText(children(child(relay,'server'),'entry').map(function(x){return value(x,'interface');}))});if(mode!=='yes'&&saved.length)note(r,mode==='no'?'DHCP relay is disabled; server targets are retained in the configuration.':'Relay activation is omitted. Saved targets are retained without assuming activation.');finishRecord(r);});
        });
        children(child(n,'dns-proxy'),'entry').forEach(function(proxy){var name=proxy.attrs.name||'DNS proxy',ports=values(proxy,'interface/member'),source=value(proxy,'default/inheritance/source'),primary=inherited(value(proxy,'default/primary'),source),secondary=inherited(value(proxy,'default/secondary'),source),r=record(proxy,'dns-proxy',name,scope,{section:'dns',kind:'DNS proxy',interfaces:asText(ports),interface:asText(ports),status:enabled(value(proxy,'enabled')),primary:primary,secondary:secondary,dns:asText(meaningful([primary,secondary])),inheritanceSource:source,dnsServerProfile:value(proxy,'dns-server-profile'),dnsTransport:child(path(proxy,'encrypted-dns/server-side-config'),'connection-type')?path(proxy,'encrypted-dns/server-side-config/connection-type').children.map(function(x){return x.tag;}).join(', '):'',domainRules:String(children(child(proxy,'domain-servers'),'entry').length),staticEntries:String(children(child(proxy,'static-entries'),'entry').length)});interfaces(r,ports);
          children(child(proxy,'domain-servers'),'entry').forEach(function(x){var rule=b.record('network','dns-forwarding','DNS forwarding / '+(x.attrs.name||'Unnamed rule'),scope,x,{section:'dns',kind:'DNS forwarding rule',domain:asText(values(x,'domain-name/member')),dns:asText(meaningful([value(x,'primary'),value(x,'secondary')])),interface:asText(ports),parentProxy:name});rule.relatedRecordId=r.id;rule.references.dnsProxies=[r.id];interfaces(rule,ports);});
          children(child(proxy,'static-entries'),'entry').forEach(function(x){var host=b.record('network','dns-host','DNS host / '+(x.attrs.name||value(x,'domain')||'Unnamed entry'),scope,x,{section:'dns',kind:'DNS host entry',domain:value(x,'domain'),ip:asText(values(x,'address/member')),parentProxy:name});host.relatedRecordId=r.id;host.references.dnsProxies=[r.id];});
        });
      });
    }
    if(vendor==='sophos'){
      var container=root.tag==='Request'?(child(root,'Set')||root):root,scope=scopeOf(container);
      children(container,'DHCPRelay').forEach(function(n){var targets=meaningful(values(n,'DHCPServerIP').flatMap(function(v){return v.split(/[,\s]+/);})),port=value(n,'Interface'),r=record(n,'dhcp-relay',value(n,'Name')||'DHCP relay',scope,{section:'dhcp',kind:'DHCP relay',interface:port,ipVersion:value(n,'IPFamily'),servers:asText(targets),relayThroughIPsec:value(n,'RelaythroughIPSec'),status:enabled(value(n,'Status'))});finishRecord(r);});
      children(container,'DHCPServer').forEach(function(n){var r=owner(n,'network');if(!r)return;r.summary.section='dhcp';r.summary.kind='DHCP server';r.summary.ipVersion='IPv4';var useGateway=value(n,'UseInterfaceIPasGateway'),useDNS=value(n,'UseApplianceDNSSettings');if(/^(?:enable|yes|true|1|UseInterfaceIPAsGateway)$/i.test(useGateway))r.summary.gateway='Use interface address';if(/^(?:enable|yes|true|1)$/i.test(useDNS)){r.summary.savedDNSServers=asText(meaningful([value(n,'PrimaryDNSServer'),value(n,'SecondaryDNSServer')]));r.summary.dns='Use firewall DNS settings';}finishRecord(r);});
    }
  }

  function parseFortiGate(source,options){
    var b=new Builder('fortigate',source,options,'FortiOS CLI text'),root=cli(source,b),tables=[];
    if(!root.children.some(function(n){return n.tag==='config';}))throw new Error('Use an unencrypted FortiOS text configuration backup. YAML and encrypted backup formats are unsupported.');
    var header=source.match(/^#config-version=([^\r\n]+)/m);if(header){var info=header[1].split('-');b.meta.model=info[0];b.meta.firmware=(header[1].match(/\b\d+\.\d+\.\d+\b/)||[])[0]||header[1];}
    function scopeOf(node){var at=node;while(at&&at.parent){if(at.tag==='edit'&&at.parent.tag==='config'&&at.parent.label==='vdom')return 'VDOM '+at.label;if(at.tag==='config'&&at.label==='global')return 'global';at=at.parent;}return 'VDOM root';}
    allNodes(root,function(n){n.scope=scopeOf(n);if(n.tag==='config')tables.push(n);});
    function each(name,callback){tables.filter(function(t){return t.label===name;}).forEach(function(t){t.children.filter(function(n){return n.tag==='edit';}).forEach(function(n){callback(n,t.scope);});});}
    function configs(name){return tables.filter(function(t){return t.label===name;});}
    configs('system global').forEach(function(n){b.meta.name=get(n,'hostname')||b.meta.name;b.meta.model=get(n,'model')||b.meta.model;var r=b.record('system','device',b.meta.name||'Device settings','global',n);r.summary.comment='FortiGate device settings';});
    var central=new Set();configs('system settings').forEach(function(n){if(get(n,'central-nat','disable')==='enable'||get(n,'ngfw-mode')==='policy-based')central.add(n.scope);b.record('system','vdom-settings','Virtual firewall settings',n.scope,n);});
    each('system interface',function(n,scope){
      scope=get(n,'vdom')?'VDOM '+get(n,'vdom'):scope;var mode=get(n,'mode','static'),ip=list(n,'ip'),tag=get(n,'vlanid'),parent=get(n,'interface'),r=b.record('interfaces',tag&&parent?'vlan':'interface',n.label,scope,n,{mode:mode==='dhcp'?'DHCP':mode==='pppoe'?'PPPoE':mode==='static'?'Static':mode,status:enabled(get(n,'status','up')),vlan:tag,parent:parent,comment:joined([get(n,'alias'),get(n,'description')].filter(Boolean),''),role:get(n,'role')==='undefined'?'':get(n,'role'),zone:'',interfaceType:get(n,'type','Not specified')});
      var addresses=[];if(mode==='static'&&ip.length)addresses.push(Object.assign(address(ip[0],ip[1]),{kind:'Primary IPv4'}));
      if(get(n,'secondary-IP','disable')==='enable')edits(n,'secondaryip').forEach(function(x){var pair=list(x,'ip');if(pair.length)addresses.push(Object.assign(address(pair[0],pair[1]),{kind:'Secondary IPv4'}));});
      blocks(n,'ipv6').forEach(function(x){var mode6=get(x,'ip6-mode','static');if(mode6==='static'){var a=get(x,'ip6-address');if(a)addresses.push(Object.assign(address(a),{kind:'IPv6'}));edits(x,'ip6-extra-addr').forEach(function(e){addresses.push(Object.assign(address(e.label),{kind:'Additional IPv6'}));});}else r.notes.push('IPv6 uses '+mode6+'; its current assigned address is unavailable in a configuration backup.');});
      interfaceAddresses(r,addresses);if(mode==='dhcp'||mode==='pppoe')r.notes.push('The current dynamic IPv4 address is unavailable. Retained static address fields are not used.');
      if(['aggregate','redundant'].includes(r.summary.interfaceType)){r.members=list(n,'member');r.summary.memberInterfaces=joined(r.members,'');r.summary.lacpMode=get(n,'lacp-mode');}
      if(!Object.hasOwn(n.settings,'status'))r.notes.push('Administrative state uses the FortiOS default of up.');
    });
    each('system zone',function(n,scope){var r=b.record('zones','security-zone',n.label,scope,n,{type:'Security zone',comment:get(n,'description'),intrazone:get(n,'intrazone','deny')});r.members=list(n,'interface');});
    mapFortiNetwork(b,configs,each);
    b.records.filter(function(r){return r.category==='interfaces';}).forEach(function(r){r.zones=b.records.filter(function(z){return z.category==='zones'&&z.scope===r.scope&&z.members.includes(r.name);}).map(function(z){return z.name;});r.summary.zone=joined(r.zones,'');});
    ['firewall address','firewall address6','firewall ippool','firewall ippool6'].forEach(function(table){each(table,function(n,scope){var v6=/6$/.test(table),pool=table.includes('ippool'),type=get(n,'type',v6?'ipprefix':'ipmask'),s={ipVersion:v6?'IPv6':'IPv4',zone:get(n,'associated-interface','Not specified'),comment:get(n,'comment')};
      if(pool||type==='iprange'){s.kind='Range';s.value=get(n,pool?'startip':'start-ip');s.secondary=get(n,pool?'endip':'end-ip');}
      else if(type==='fqdn'){s.kind='FQDN';s.value=get(n,'fqdn');}
      else if(type==='ipmask'||type==='ipprefix'){var pair=list(n,v6?'ip6':'subnet',v6?['::/0']:['0.0.0.0','0.0.0.0']),a=address(pair[0]||'',pair[1],true);s.kind=v6&&/\/128$/.test(pair[0])||!v6&&pair[1]==='255.255.255.255'?'Host':'Network';s.value=a.ip||pair[0]||'';s.secondary=a.mask;s.network=a.network||(/\//.test(pair[0]||'')?pair[0]:'');}
      else {s.kind=type;s.value=get(n,'fqdn')||get(n,'wildcard')||get(n,'country')||get(n,'interface')||'Vendor-specific value';}
      var r=b.record('addresses',pool?'ip-pool':table.replace(/ /g,'-'),n.label,scope,n,s);if(!pool&&['ipmask','ipprefix'].includes(type)&&!Object.hasOwn(n.settings,v6?'ip6':'subnet'))r.notes.push('The network uses the documented FortiOS default '+(v6?'::/0':'0.0.0.0/0')+'. This value is inferred; it was not added to original fields.');if(!['ipmask','ipprefix','iprange','fqdn'].includes(type)&&!pool)r.notes.push('Original settings are retained for this object type.');
    });});
    ['firewall addrgrp','firewall addrgrp6'].forEach(function(table){each(table,function(n,scope){var r=b.record('addresses','address-group',n.label,scope,n,{kind:'Group',ipVersion:/6$/.test(table)?'IPv6':'IPv4',comment:get(n,'comment')});r.members=list(n,'member');r.summary.members=joined(r.members,'');if(get(n,'exclude','disable')==='enable'){r.excludedMembers=list(n,'exclude-member');r.summary.exclusions=joined(r.excludedMembers);r.notes.push('This group excludes '+joined(r.excludedMembers)+' from its listed members.');}});});
    each('firewall service custom',function(n,scope){var protocol=get(n,'protocol','TCP/UDP/SCTP'),ports=[];['tcp','udp','sctp'].forEach(function(p){if(get(n,p+'-portrange'))ports.push(p.toUpperCase()+' '+get(n,p+'-portrange'));});if(protocol==='ICMP'||protocol==='ICMP6')ports.push('Type '+get(n,'icmptype','Any')+', code '+get(n,'icmpcode','Any'));if(protocol==='IP')ports.push('IP protocol '+get(n,'protocol-number','Any'));var r=b.record('services','service',n.label,scope,n,{protocol:protocol,ports:joined(ports),comment:get(n,'comment')});if(ports.some(function(p){return p.includes(':');}))r.notes.push('Port values after a colon restrict source ports. The full source and destination port expressions are shown.');});
    each('firewall service group',function(n,scope){var r=b.record('services','service-group',n.label,scope,n,{kind:'Group',protocol:'',ports:'',comment:get(n,'comment')});r.members=list(n,'member');r.summary.members=joined(r.members,'');});
    var policyOrders=Object.create(null);
    ['firewall policy','firewall policy6','firewall consolidated policy','firewall security-policy'].forEach(function(table){each(table,function(n,scope){var v6=table==='firewall policy6',has4=list(n,'srcaddr').length||list(n,'dstaddr').length,has6=list(n,'srcaddr6').length||list(n,'dstaddr6').length,version=v6?'IPv6':has4&&has6?'Dual stack':has6?'IPv6':has4?'IPv4':'Not specified',orderKey=scope+' / '+table;policyOrders[orderKey]=(policyOrders[orderKey]||0)+1;var r=b.record('policies','security-policy',get(n,'name')||'Policy '+n.label,scope,n,{ipVersion:version,action:action(get(n,'action','deny')),status:enabled(get(n,'status','enable')),priority:String(policyOrders[orderKey]),comment:get(n,'comments'),ruleId:n.label,schedule:get(n,'schedule','Not specified'),logging:get(n,'logtraffic','Not specified'),users:joined(list(n,'users').concat(list(n,'groups')),''),applications:joined(list(n,'application').concat(list(n,'app-category')),'')});
      var src=list(n,'srcaddr').concat(list(n,'srcaddr6')),dst=list(n,'dstaddr').concat(list(n,'dstaddr6'));setMatches(r,list(n,'srcintf'),list(n,'dstintf'),src,dst,list(n,'service'));
      if(!list(n,'srcintf').length||!list(n,'dstintf').length)r.notes.push('Incoming or outgoing selectors are missing. They remain unspecified instead of being treated as Any.');
      if(table==='firewall security-policy')r.notes.push('Policy-based NGFW rule. Application, identity, and security conditions in original fields can affect the match.');
      ['srcaddr-negate','dstaddr-negate','srcaddr6-negate','dstaddr6-negate','service-negate'].forEach(function(k){if(get(n,k,'disable')==='enable'){r.summary[k]='Enabled';r.notes.push('Negated '+k+' match: traffic must be outside the listed values.');}});
      if(get(n,'internet-service','disable')==='enable'){r.summary.internetServices=joined(list(n,'internet-service-name').concat(list(n,'internet-service-id')));r.notes.push('Internet Service matching is enabled. Destination addresses and services alone do not describe this rule.');}
      if(get(n,'internet-service-src','disable')==='enable'){r.summary.sourceInternetServices=joined(list(n,'internet-service-src-name').concat(list(n,'internet-service-src-id'),list(n,'internet-service-src-group')));r.notes.push('Source Internet Service matching is enabled. Ordinary source address fields do not fully describe this rule.');}
      if(!Object.hasOwn(n.settings,'status')||!Object.hasOwn(n.settings,'action'))r.notes.push('Omitted state/action fields use FortiOS defaults: enabled and deny.');
      if(get(n,'nat','disable')==='enable'&&!central.has(scope)){var nat=b.record('nat','policy-source-nat',r.name+' / source NAT',scope,null,{ipVersion:version,source:joined(src),destination:joined(dst),service:r.summary.service,translatedSource:get(n,'ippool','disable')==='enable'?joined(list(n,'poolname').concat(list(n,'poolname6'))):'Outgoing interface address',inbound:joined(r.matches.sourceZones),outbound:joined(r.matches.destinationZones),status:r.summary.status,comment:'Source NAT configured on '+r.name});nat.derived=true;nat.relatedRecordId=r.id;nat.references={source:src,destination:dst,service:r.references.service,translatedSource:list(n,'poolname').concat(list(n,'poolname6'))};nat.notes.push('This summary comes from the access rule. Open the related rule for original NAT settings.');}
      if(central.has(scope))r.notes.push('Central NAT is enabled in this virtual firewall. Central SNAT rules determine source translation.');
    });});
    ['firewall vip','firewall vip6'].forEach(function(table){each(table,function(n,scope){var forwarding=get(n,'portforward','disable')==='enable',r=b.record('nat','virtual-ip',n.label,scope,n,{ipVersion:/6$/.test(table)?'IPv6':'IPv4',source:joined(list(n,'src-filter'), 'Any'),destination:get(n,'extip','Not specified'),service:forwarding?get(n,'protocol','tcp').toUpperCase()+' '+get(n,'extport'):'Any',translatedDestination:get(n,'mappedip','Not specified'),translatedService:forwarding?get(n,'mappedport','Not specified'):'Original',inbound:get(n,'extintf','Any'),outbound:'Not specified',status:enabled(get(n,'status','enable')),comment:get(n,'comment')});r.notes.push('A virtual IP defines translation. A matching access rule is also required; this definition does not establish allowed access.');if(get(n,'type','static-nat')!=='static-nat')r.notes.push('VIP type '+get(n,'type')+' has specialized translation behavior. Review its original fields.');});});
    each('firewall central-snat-map',function(n,scope){var v6=get(n,'type','ipv4')==='ipv6',nat=get(n,'nat','enable')!=='disable',r=b.record('nat','central-source-nat','Central SNAT '+n.label,scope,n,{ipVersion:v6?'IPv6':'IPv4',source:joined(list(n,v6?'orig-addr6':'orig-addr'), 'Any'),destination:joined(list(n,v6?'dst-addr6':'dst-addr'),'Any'),service:get(n,'protocol','0')==='0'?'Any protocol':'IP protocol '+get(n,'protocol'),sourcePorts:get(n,'orig-port','Any'),destinationPorts:get(n,'dst-port','Any'),translatedSourcePorts:nat?get(n,'nat-port','Original'):'Original',translatedSource:nat?joined(list(n,v6?'nat-ippool6':'nat-ippool'),'Outgoing interface address'):'Original',inbound:joined(list(n,'srcintf')),outbound:joined(list(n,'dstintf')),status:enabled(get(n,'status','enable')),comment:get(n,'comments')});if(!central.has(scope))r.notes.push('Central NAT is not enabled in the exported settings; this retained entry may be inactive.');if(!nat)r.notes.push('This entry exempts matching traffic from source translation. The original source is retained.');});
    ['router static','router static6'].forEach(function(table){each(table,function(n,scope){var v6=/6$/.test(table),dst=list(n,'dst'),a=dst.length?address(dst[0],dst[1],true):null,blackhole=get(n,'blackhole','disable')==='enable';var r=b.record('routes','static-route','Static route '+n.label,scope,n,{ipVersion:v6?'IPv6':'IPv4',source:get(n,'src','Any'),destination:get(n,'dstaddr')||(a?(v6?dst[0]:a.network||get(n,'dst')):v6?'::/0':'0.0.0.0/0'),gateway:blackhole?'Discard traffic':get(n,'gateway',v6?'::':'0.0.0.0'),interface:get(n,'device')||joined(list(n,'sdwan-zone'),'Not specified'),metric:get(n,'metric','Not specified'),administrativeDistance:get(n,'distance','10'),routePriority:get(n,'priority','Not specified'),status:enabled(get(n,'status','enable')),comment:get(n,'comment')});r.references.zones=list(n,'sdwan-zone');r.summary.sdwanZone=joined(r.references.zones,'');if(blackhole)r.notes.push('This is a blackhole route. Matching traffic is discarded.');if(!blackhole&&get(n,'dynamic-gateway','disable')==='enable'){r.summary.gateway='Learned dynamically; unavailable in export';r.notes.push('The current dynamic gateway is unavailable; retained static gateway fields are not used.');}});});
    each('router policy',function(n,scope){var src=list(n,'srcaddr'),dst=list(n,'dstaddr'),r=b.record('routes','policy-route','Policy route '+n.label,scope,n,{source:src.length?joined(src):get(n,'src','Not specified'),destination:dst.length?joined(dst):get(n,'dst','Not specified'),inbound:joined(list(n,'input-device')),gateway:get(n,'gateway','Not specified'),interface:get(n,'output-device','Not specified'),status:enabled(get(n,'status','enable')),comment:get(n,'comments'),routingAction:get(n,'action','permit')});r.references={source:src,destination:dst};['src-negate','dst-negate','srcaddr-negate','dstaddr-negate'].forEach(function(k){if(get(n,k,'disable')==='enable')r.notes.push('Negated '+k+' condition: the route matches outside the listed selectors.');});if(get(n,'action','permit')==='deny')r.notes.push('This entry stops policy routing and falls back to the normal routing table. It does not deny firewall access.');});
    function vpnSelector(n,side){var type=get(n,side+'-addr-type','subnet');if(type==='subnet')return get(n,side+'-subnet','0.0.0.0 0.0.0.0');if(type==='subnet6')return get(n,side+'-subnet6','::/0');if(type==='name'||type==='name6')return get(n,side+(type==='name6'?'-name6':'-name'),'Not specified');if(type==='range'||type==='range6'){var suffix=type==='range6'?'6':'';return joined([get(n,side+'-start-ip'+suffix),get(n,side+'-end-ip'+suffix)],'Not specified').replace(', ',' to ');}if(type==='ip'||type==='ip6')return get(n,side+'-start-ip'+(type==='ip6'?'6':''),'Not specified');return 'Selector type '+type+' / see original fields';}
    ['vpn ipsec phase1-interface','vpn ipsec phase1'].forEach(function(table){each(table,function(n,scope){var peerType=get(n,'type','static'),peer=peerType==='dynamic'?'Dynamic peer':peerType==='ddns'?get(n,'remotegw-ddns','Not specified'):get(n,'remote-gw','Not specified');if(peer==='0.0.0.0')peer='Not specified';var r=b.record('vpn','ipsec',n.label,scope,n,{peer:peer,peerType:peerType,interface:get(n,'interface'),status:'Configured',comment:get(n,'comments')}),locals=[],remotes=[];each(table==='vpn ipsec phase1-interface'?'vpn ipsec phase2-interface':'vpn ipsec phase2',function(p,ps){if(ps!==scope||get(p,'phase1name')!==n.label)return;b.claim(p,r);locals.push(vpnSelector(p,'src'));remotes.push(vpnSelector(p,'dst'));});r.summary.local=joined(unique(locals));r.summary.remote=joined(unique(remotes));r.notes.push('');});});
    each('system dhcp server',function(n,scope){var ranges=edits(n,'ip-range'),r=b.record('network','dhcppool','DHCP server '+n.label,scope,n,{start:joined(ranges.map(function(x){return get(x,'start-ip');}),''),end:joined(ranges.map(function(x){return get(x,'end-ip');}),''),mask:get(n,'netmask'),gateway:get(n,'default-gateway'),interface:get(n,'interface'),dns:unique([get(n,'dns-server1'),get(n,'dns-server2'),get(n,'dns-server3')]).join(', '),status:enabled(get(n,'status','enable')),leaseMinutes:get(n,'lease-time')?String(Number(get(n,'lease-time'))/60):''});if(get(n,'dns-service','default')!=='specify')r.notes.push('DNS settings use '+get(n,'dns-service','default')+' service selection; explicit DNS fields may be inactive.');});
    configs('system dns').forEach(function(n){b.record('network','dns','DNS settings',n.scope,n,{primary:get(n,'primary'),secondary:get(n,'secondary'),dns6:joined(unique([get(n,'ip6-primary'),get(n,'ip6-secondary')]),''),dnsTransport:joined(list(n,'protocol'),''),dnsHostname:get(n,'server-hostname')});});
    configs('system ntp').forEach(function(n){b.record('system','time','Time synchronization',n.scope,n,{ntpServers:joined(edits(n,'ntpserver').map(function(s){return get(s,'server');}),''),status:enabled(get(n,'ntpsync')),timeSource:get(n,'type'),serverMode:get(n,'server-mode')?enabled(get(n,'server-mode')):''});});
    configs('system ha').forEach(function(n){b.record('system','ha','High availability',n.scope,n,{haMode:get(n,'mode'),haGroup:get(n,'group-name'),haPriority:get(n,'priority'),heartbeatInterfaces:joined(list(n,'hbdev'),''),override:get(n,'override')?enabled(get(n,'override')):''});});
    configs('vpn ssl settings').forEach(function(n){var r=b.record('vpn','remote-access','SSL VPN settings',n.scope,n,{interfaces:joined(list(n,'source-interface'),''),source:joined(list(n,'source-address'),''),port:get(n,'port'),certificate:get(n,'servercert'),addressPools:joined(list(n,'tunnel-ip-pools').concat(list(n,'tunnel-ipv6-pools')),''),defaultPortal:get(n,'default-portal'),status:enabled(get(n,'status'))});r.references.interfaces=list(n,'source-interface');r.references.source=list(n,'source-address');r.references.addressPools=list(n,'tunnel-ip-pools').concat(list(n,'tunnel-ipv6-pools'));});
    each('system admin',function(n,scope){b.record('identities','administrator',n.label,scope,n,{kind:'Administrator',role:'Administrator',profile:get(n,'accprofile'),authMethod:get(n,'remote-auth')==='enable'?'Remote authentication':'Local',status:enabled(get(n,'status')),email:get(n,'email-to'),mfa:get(n,'two-factor'),comment:get(n,'comments')});});
    each('user local',function(n,scope){var r=b.record('identities','user',''+n.label,scope,n,{kind:'User',authMethod:get(n,'type'),server:get(n,'ldap-server')||get(n,'radius-server')||get(n,'tacacs+-server'),status:enabled(get(n,'status')),email:get(n,'email-to'),mfa:get(n,'two-factor'),comment:get(n,'comments')});r.references.server=r.summary.server?[r.summary.server]:[];});
    each('user group',function(n,scope){var r=b.record('identities','user-group',n.label,scope,n,{kind:'Group',groupType:get(n,'group-type'),comment:get(n,'comments')});r.members=list(n,'member');r.summary.members=joined(r.members,'');if(edits(n,'match').length)r.notes.push('Remote group match conditions are configured. Listed members can include authentication servers, and remote directory membership is not available from this export.');});
    ['user ldap','user radius','user tacacs+','user fsso','user saml'].forEach(function(table){each(table,function(n,scope){b.record('identities',table,n.label,scope,n,{kind:'Authentication server',authMethod:table.slice(5).toUpperCase(),server:get(n,'server'),secondaryServer:get(n,'secondary-server'),port:get(n,'port')||get(n,'auth-port'),directory:get(n,'dn'),domain:get(n,'domain'),security:get(n,'secure'),comment:get(n,'comments')});});});
    ['router ospf','router ospf6','router bgp','router rip','router ripng','router isis'].forEach(function(table){configs(table).forEach(function(n){
      var peers=edits(n,'neighbor').map(function(x){return x.label;}),nets=edits(n,'network').map(function(x){return get(x,'prefix')||get(x,'ip-prefix');}).filter(Boolean),ports=edits(n,'ospf-interface').concat(edits(n,'ospf6-interface'),edits(n,'interface')).map(function(x){return get(x,'interface')||x.label;}),r=b.record('routes','routing-protocol',table.slice(7).toUpperCase(),n.scope,n,{routeType:'Dynamic routing configuration',protocol:table.slice(7).toUpperCase(),routerId:get(n,'router-id'),autonomousSystem:get(n,'as'),neighbors:joined(peers,''),networks:joined(nets,''),interface:joined(ports,''),status:enabled(get(n,'status'))});r.references.interfaces=ports;
    });});
    each('system dns-database',function(n,scope){
      var zone=b.record('network','dns-zone',get(n,'domain')||n.label,scope,n,{section:'dns',kind:'DNS zone',domain:get(n,'domain'),dns:joined(list(n,'forwarder'),''),status:enabled(get(n,'status')),mode:get(n,'type')}),domain=get(n,'domain');
      edits(n,'dns-entry').forEach(function(x){var host=get(x,'hostname'),fqdn=host&&domain&&!host.endsWith(domain)?host+'.'+domain:host||domain,r=b.record('network','dns-host',fqdn||'DNS entry '+x.label,scope,x,{section:'dns',kind:'DNS record',recordType:get(x,'type'),domain:fqdn,ip:get(x,'ip')||get(x,'ipv6'),target:get(x,'canonical-name')||get(x,'hostname2')||get(x,'ip6'),status:enabled(get(x,'status'))});r.relatedRecordId=zone.id;r.references.dnsZones=[zone.id];
      });
    });
    var known=new Set(['system interface','system global','system settings','system zone','system sdwan','system virtual-wan-link','system dhcp server','system dns','system admin','user local','user group','user ldap','user radius','user tacacs+','user fsso','user saml']);
    tables.forEach(function(n){if(known.has(n.label)||n.label.startsWith('firewall ')||n.label.startsWith('router ')||n.label.startsWith('vpn ipsec '))return;var cat=/^(antivirus|ips|webfilter|application|ssl-ssh)/.test(n.label)?'security':/^(user|authentication)/.test(n.label)?'identities':/^vpn certificate/.test(n.label)?'certificates':null;if(cat){var definitions=n.children.filter(function(x){return x.tag==='edit';});
      var container=b.record(cat,n.label,n.label,n.scope,n);
      if(cat==='security'||cat==='certificates')definitions.forEach(function(x){b.record(cat,cat==='security'?'security-profile':'certificate',x.label,n.scope,x,{kind:cat==='security'?'Security profile':'Certificate',profileType:n.label,comment:get(x,'comment')||get(x,'comments'),subject:get(x,'subject'),issuer:get(x,'issuer'),status:enabled(get(x,'status'))});});
    }});
    enrichFortiNetwork(b);connectParents(b);b.note('FortiOS defaults are used for documented omitted fields. Original fields show only values present in the export.');b.note('');
    enrichFirewallNetwork(b,root,'fortigate');return b.finish(root.children);
  }
  function parsePaloAlto(source,options,root){
    if(!child(root,'devices')&&!child(root,'shared'))throw new Error('This XML is not a PAN-OS configuration export. Export a named or running configuration snapshot.');
    var b=new Builder('paloalto',source,options,'PAN-OS XML'),contexts=[],networks=[],interfaceRecords=[],devices=children(child(root,'devices'),'entry');flattenXML(b,root);
    b.meta.firmware=root.attrs.version?'Configuration schema '+root.attrs.version:'';
    children(path(root,'mgt-config/users'),'entry').forEach(function(n){b.record('identities','administrator',n.attrs.name||'Administrator','global',n,{kind:'Administrator',role:'Administrator',authMethod:value(n,'authentication-profile')||'Local',status:child(n,'disabled')?enabled(value(n,'disabled')==='yes'?'disable':'enable'):'Not specified'});});
    var shared=child(root,'shared');if(shared){shared.scope='shared';contexts.push({node:shared,scope:'shared',kind:'Shared'});}
    function network(n,deviceScope){if(n)networks.push({node:n,scope:deviceScope});}
    devices.forEach(function(d){
      var deviceName=d.attrs.name||'Device',deviceScope='Device '+deviceName,sys=path(d,'deviceconfig/system');d.scope=deviceScope;
      if(sys){b.meta.name=value(sys,'hostname')||b.meta.name;b.meta.model=value(sys,'model')||b.meta.model;b.meta.serial=value(sys,'serial')||b.meta.serial;var systemRecord=b.record('system','device',value(sys,'hostname')||deviceName,deviceScope,sys,{comment:'PAN-OS device settings'}),ip=value(sys,'ip-address'),ip6=value(sys,'ipv6-address'),dhcp=!!path(sys,'type/dhcp-client');if(ip||ip6||dhcp){var r=b.record('interfaces','management','Management',deviceScope,null,{mode:dhcp?'DHCP':'Management',role:'Management',comment:'Dedicated management interface'});r.derived=true;r.relatedRecordId=systemRecord.id;var addresses=[];if(!dhcp&&ip)addresses.push(Object.assign(address(ip,value(sys,'netmask')),{kind:'Management IPv4'}));if(ip6)addresses.push(Object.assign(address(ip6),{kind:'Management IPv6'}));interfaceAddresses(r,addresses);r.summary.gateway=r.summary.ip.includes(':')?value(sys,'ipv6-default-gateway'):!dhcp?value(sys,'default-gateway'):'';}}
      if(sys){Object.assign(systemRecord.summary,{domain:value(sys,'domain'),timezone:value(sys,'timezone'),ntpServers:joined(unique([value(sys,'ntp-servers/primary-ntp-server/ntp-server-address'),value(sys,'ntp-servers/secondary-ntp-server/ntp-server-address')]),'')});var dns=child(sys,'dns-setting');if(dns)b.record('network','dns','DNS settings',deviceScope,dns,{primary:value(dns,'servers/primary'),secondary:value(dns,'servers/secondary')});}
      network(child(d,'network'),deviceScope);
      children(child(d,'vsys'),'entry').forEach(function(v){var scope=deviceName+' / '+(v.attrs.name||'vsys');v.scope=scope;contexts.push({node:v,scope:scope,kind:'Virtual system',deviceScope:deviceScope});b.scopeParents[scope]=['shared',deviceScope];});
      children(child(d,'device-group'),'entry').forEach(function(g){var scope='Device group '+(g.attrs.name||'Unnamed');g.scope=scope;contexts.push({node:g,scope:scope,kind:'Device group'});var parent=value(g,'parent-dg');b.scopeParents[scope]=(parent?['Device group '+parent]:[]).concat(['shared']);});
      ['template','template-stack'].forEach(function(kind){children(child(d,kind),'entry').forEach(function(t){var scope=(kind==='template'?'Template ':'Template stack ')+(t.attrs.name||'Unnamed');t.scope=scope;var cfg=child(t,'config');if(cfg){children(child(cfg,'devices'),'entry').forEach(function(td){var templateDevice=scope+' / Device '+(td.attrs.name||'default');td.scope=templateDevice;network(child(td,'network'),templateDevice);children(child(td,'vsys'),'entry').forEach(function(v){var vsysScope=scope+' / '+(td.attrs.name||'default')+' / '+(v.attrs.name||'vsys');v.scope=vsysScope;contexts.push({node:v,scope:vsysScope,kind:'Template virtual system',deviceScope:templateDevice});b.scopeParents[vsysScope]=[templateDevice,'shared'];});});}b.note('Panorama templates and template stacks are shown as separate contexts. Template inheritance and overrides are not merged.');});});
      if(value(d,'deviceconfig/setting/advance-routing')==='yes'||path(d,'network/logical-router'))b.note('Advanced routing/logical-router settings are retained in original fields. The routing summary currently maps virtual-router static routes.');
    });
    // Keep device-group ancestry explicit, without evaluating merged rule order.
    var directParents=Object.assign(Object.create(null),b.scopeParents);
    Object.keys(directParents).forEach(function(scope){var chain=[],seen=new Set([scope]);function collect(at){(directParents[at]||[]).filter(function(p){return p!=='shared';}).forEach(function(p){if(seen.has(p))return;seen.add(p);chain.push(p);collect(p);});}collect(scope);chain.push('shared');b.scopeParents[scope]=chain;});
    networks.forEach(function(net){var scope=net.scope,n=net.node,base=child(n,'interface');
      function addInterface(entry,settings,parent,kind){
        var name=entry.attrs.name||kind,mode=path(settings,'dhcp-client')&&value(settings,'dhcp-client/enable','yes')==='yes'?'DHCP':path(settings,'ip')?'Static':child(entry,'layer3')?'Layer 3':child(entry,'layer2')?'Layer 2':child(entry,'tap')?'Tap':child(entry,'virtual-wire')?'Virtual wire':child(entry,'ha')?'HA':value(entry,'aggregate-group')?'Aggregate member':'Not specified',r=b.record('interfaces',parent?'vlan':kind,name,scope,entry,{mode:mode,vlan:value(settings,'tag'),parent:parent||'',comment:value(entry,'comment')||value(settings,'comment'),interfaceType:kind,status:'Not specified'}),addresses=[];
        if(r.summary.mode!=='DHCP')children(child(settings,'ip'),'entry').forEach(function(ip){addresses.push(Object.assign(address(ip.attrs.name),{kind:'IPv4'}));});
        var ipv6=child(settings,'ipv6');if(ipv6&&value(ipv6,'enabled','no')==='yes')children(child(ipv6,'address'),'entry').forEach(function(ip){if(value(ip,'enable-on-interface','yes')!=='no')addresses.push(Object.assign(address(ip.attrs.name),{kind:'IPv6'}));});
        interfaceAddresses(r,addresses);if(r.summary.mode==='DHCP')r.notes.push('The current DHCP address is unavailable in the exported configuration.');interfaceRecords.push(r);return r;
      }
      ['ethernet','aggregate-ethernet'].forEach(function(kind){children(child(base,kind),'entry').forEach(function(e){var l3=child(e,'layer3'),l2=child(e,'layer2');var r=addInterface(e,l3||l2||e,'',kind);['layer3','layer2'].forEach(function(layer){children(path(e,layer+'/units'),'entry').forEach(function(unit){var u=addInterface(unit,unit,r.name,'subinterface');u.parentId=r.id;});});});});
      ['vlan','loopback','tunnel'].forEach(function(kind){children(path(base,kind+'/units'),'entry').forEach(function(e){addInterface(e,e,'',kind);});});
      children(child(n,'virtual-router'),'entry').forEach(function(vr){['ip','ipv6'].forEach(function(af){children(path(vr,'routing-table/'+af+'/static-route'),'entry').forEach(function(e){var next=child(e,'nexthop'),gateway=value(next,af==='ip'?'ip-address':'ipv6-address')||value(next,'next-vr')||(child(next,'discard')?'Discard traffic':'Not specified');var r=b.record('routes','static-route',e.attrs.name||'Static route',scope,e,{ipVersion:af==='ip'?'IPv4':'IPv6',destination:value(e,'destination','Not specified'),gateway:gateway,interface:value(e,'interface','Not specified'),metric:value(e,'metric','Not specified'),administrativeDistance:value(e,'admin-dist','Not specified'),virtualRouter:vr.attrs.name,status:'Configured'});if(child(next,'discard'))r.notes.push('This is a discard route. Matching traffic is dropped.');});});});
      children(path(n,'ike/gateway'),'entry').forEach(function(e){var peer=value(e,'peer-address/ip')||value(e,'peer-address/fqdn')||(path(e,'peer-address/dynamic')?'Dynamic peer':'Not specified'),port=value(e,'local-address/interface'),r=b.record('vpn','ike-gateway',e.attrs.name||'IKE gateway',scope,e,{vpnType:'IKE gateway',peer:peer,remoteGateway:peer,localAddress:value(e,'local-address/ip')||value(e,'local-address/ipv6'),interface:port,status:value(e,'disabled','no')==='yes'?'Disabled':'Enabled',comment:value(e,'comment')});r.references.interfaces=port?[port]:[];});
      children(path(n,'tunnel/ipsec'),'entry').forEach(function(e){var gateways=children(path(e,'auto-key/ike-gateway'),'entry').map(function(x){return x.attrs.name;}).filter(Boolean),proxies=children(path(e,'auto-key/proxy-id'),'entry').concat(children(path(e,'auto-key/proxy-id-v6'),'entry')),port=value(e,'tunnel-interface'),r=b.record('vpn','ipsec-tunnel',e.attrs.name||'IPsec tunnel',scope,e,{vpnType:'IPsec tunnel',peer:joined(gateways),ikeGateways:joined(gateways,''),local:joined(unique(proxies.map(function(x){return value(x,'local');}))),remote:joined(unique(proxies.map(function(x){return value(x,'remote');}))),interface:port,tunnelInterface:port,status:value(e,'disabled','no')==='yes'?'Disabled':'Enabled'});r.references.ikeGateways=gateways;r.references.interfaces=port?[port]:[];r.notes.push('The peer field names IKE gateway objects.');});
    });
    contexts.forEach(function(ctx){var n=ctx.node,scope=ctx.scope;
      children(child(n,'zone'),'entry').forEach(function(z){var memberPorts=['layer3','layer2','virtual-wire','tap'].flatMap(function(t){return values(z,'network/'+t+'/member');}),r=b.record('zones','security-zone',z.attrs.name||'Zone',scope,z,{type:joined(['layer3','layer2','virtual-wire','tap','external'].filter(function(t){return !!path(z,'network/'+t);})),comment:value(z,'description')});r.members=memberPorts;
        memberPorts.forEach(function(port){var candidates=interfaceRecords.filter(function(i){return i.name===port&&i.scope===ctx.deviceScope;});candidates.forEach(function(i){i.scopes=unique((i.scopes||[]).concat([scope]));i.zones=unique((i.zones||[]).concat([r.name]));(i.zoneBindings||(i.zoneBindings=[])).push({zone:r.name,scope:scope});i.summary.zone=joined(i.zones);});});
      });
      values(n,'import/network/interface/member').forEach(function(port){interfaceRecords.filter(function(i){return i.name===port&&i.scope===ctx.deviceScope;}).forEach(function(i){i.scopes=unique((i.scopes||[]).concat([scope]));});});
      children(child(n,'address'),'entry').forEach(function(e){var ip=value(e,'ip-netmask'),range=value(e,'ip-range'),fqdn=value(e,'fqdn'),wild=value(e,'ip-wildcard'),a=address(ip,'',true),kind=fqdn?'FQDN':range?'Range':wild?'Wildcard':ip.includes('/')&&!(ip.endsWith('/32')||ip.endsWith('/128'))?'Network':'Host';b.record('addresses','address',e.attrs.name||'Address',scope,e,{kind:kind,value:fqdn||(range?range.split('-')[0]:wild||a.ip),secondary:range?range.split('-').slice(1).join('-'):a.mask,network:kind==='Network'?(a.network||ip):'',ipVersion:ip.includes(':')||range.includes(':')?'IPv6':fqdn?'':'IPv4',comment:value(e,'description')});});
      children(child(n,'address-group'),'entry').forEach(function(e){var dynamic=value(e,'dynamic/filter'),r=b.record('addresses','address-group',e.attrs.name||'Address group',scope,e,{kind:'Group',members:dynamic?'Dynamic filter: '+dynamic:joined(values(e,'static/member'),''),dynamicFilter:dynamic,comment:value(e,'description')});r.members=values(e,'static/member');if(dynamic)r.notes.push('Dynamic address group filter: '+dynamic+'.');});
      children(child(n,'service'),'entry').forEach(function(e){var protocols=child(e,'protocol'),parts=(protocols?protocols.children:[]).map(function(p){return p.tag.toUpperCase()+' '+value(p,'port')+(value(p,'source-port')?' (source '+value(p,'source-port')+')':'');});b.record('services','service',e.attrs.name||'Service',scope,e,{protocol:joined(protocols?protocols.children.map(function(p){return p.tag.toUpperCase();}):[]),ports:joined(parts),comment:value(e,'description')});});
      children(child(n,'service-group'),'entry').forEach(function(e){var r=b.record('services','service-group',e.attrs.name||'Service group',scope,e,{kind:'Group',protocol:'',ports:'',comment:value(e,'description')});r.members=values(e,'members/member');r.summary.members=joined(r.members,'');});
      ['pre-rulebase','rulebase','post-rulebase'].forEach(function(base){['security','nat'].forEach(function(type){children(path(n,base+'/'+type+'/rules'),'entry').forEach(function(e,index){
        var from=values(e,'from/member'),to=values(e,'to/member'),src=values(e,'source/member'),dst=values(e,'destination/member'),services=type==='security'?values(e,'service/member'):[value(e,'service','any')],r=b.record(type==='security'?'policies':'nat',type==='security'?'security-rule':'nat-rule',e.attrs.name||'Rule '+(index+1),scope,e,{ipVersion:'Dual stack',status:value(e,'disabled','no')==='yes'?'Disabled':'Enabled',priority:String(index+1),comment:value(e,'description'),rulebase:base,uuid:e.attrs.uuid||''});
        from=from.length?from:['any'];to=to.length?to:['any'];src=src.length?src:['any'];dst=dst.length?dst:['any'];services=services.length?services:['application-default'];
        if(type==='security'){setMatches(r,from,to,src,dst,services);Object.assign(r.summary,{action:action(value(e,'action')),applications:joined(values(e,'application/member'),'any'),users:joined(values(e,'source-user/member'),'any'),schedule:value(e,'schedule'),ruleType:value(e,'rule-type','universal'),logging:value(e,'log-setting'),urlCategories:joined(values(e,'category/member'),'any')});
          ['negate-source','negate-destination'].forEach(function(k){if(value(e,k,'no')==='yes')r.notes.push('Negated '+(k==='negate-source'?'source':'destination')+' address match: traffic must be outside the listed addresses.');});
          if(r.summary.service==='application-default')r.notes.push('Application-default restricts services to the selected applications\' default ports. It does not mean any service.');
        }else {var natType=value(e,'nat-type','ipv4');Object.assign(r.summary,{source:joined(src),destination:joined(dst),service:joined(services),inbound:joined(from),outbound:value(e,'to-interface')||joined(to),natType:natType,ipVersion:natType==='ipv4'?'IPv4':natType==='nptv6'?'IPv6':natType==='nat64'?'Dual stack':'Not specified'});r.references={source:src,destination:dst,service:services};if(natType==='nat64')r.notes.push('NAT64 translates between IPv6 and IPv4 address families.');
          var st=child(e,'source-translation'),translated=[];if(st){var method=st.children[0];if(method){translated=values(method,'translated-address/member');var single=value(method,'translated-address');if(single)translated.push(single);var iface=child(method,'interface-address');r.summary.translatedSource=translated.length?joined(translated):iface?'Interface '+value(iface,'interface')+(value(iface,'ip')?' / '+value(iface,'ip'):''):method.tag;r.summary.sourceTranslationMethod=method.tag;}}
          r.references.translatedSource=translated;var dt=child(e,'destination-translation')||child(e,'dynamic-destination-translation');if(dt){r.summary.translatedDestination=value(dt,'translated-address','Not specified');r.references.translatedDestination=[r.summary.translatedDestination];r.summary.translatedService=value(dt,'translated-port','Original');}
          if(value(e,'source-translation/static-ip/bi-directional')==='yes')r.notes.push('Bidirectional static source NAT is enabled. Review the original reverse-translation conditions.');if(path(e,'source-translation/dynamic-ip/fallback'))r.notes.push('Fallback source translation is configured and retained in original fields.');
        }
        if(base!=='rulebase')r.notes.push('This is a '+base.replace('-',' ')+' rule in '+scope+'. Inherited policy order is not merged with other contexts.');
      });});});
      children(path(n,'rulebase/default-security-rules/rules'),'entry').forEach(function(e){var r=b.record('security','default-security-rule','Default rule / '+(e.attrs.name||'Unnamed'),scope,e,{action:action(value(e,'action')),status:value(e,'disabled','no')==='yes'?'Disabled':'Enabled'});r.notes.push('This overrides a built-in default security rule. Its intrazone or interzone semantics are not represented as an ordinary any-to-any access rule.');b.note('Configured default security rule overrides are shown under Security services with original conditions, separately from ordinary Access Rules.');});
      ['application','application-group','application-filter','profiles','profile-group'].forEach(function(tag){var group=child(n,tag);if(group)b.record('security',tag,tag+' definitions',scope,group);});
      var database=child(n,'local-user-database');if(database){b.record('identities','local-user-database','Local user database settings',scope,database,{kind:'Authentication settings'});children(child(database,'user'),'entry').forEach(function(e){b.record('identities','user',e.attrs.name||'Local user',scope,e,{kind:'User',authMethod:'Local database',status:child(e,'disabled')?(value(e,'disabled')==='yes'?'Disabled':'Enabled'):'Not specified'});});children(child(database,'user-group'),'entry').forEach(function(e){var r=b.record('identities','user-group',e.attrs.name||'Local user group',scope,e,{kind:'Group'});r.members=values(e,'user/member');r.summary.members=joined(r.members,'');});}
      ['ldap','radius','tacplus','kerberos','saml-idp'].forEach(function(method){children(path(n,'server-profile/'+method),'entry').forEach(function(profile){var servers=children(child(profile,'server'),'entry'),r=b.record('identities','authentication-server',profile.attrs.name||method,scope,profile,{kind:'Authentication server',authMethod:method.toUpperCase(),server:joined(servers.map(function(server){return value(server,'address')||value(server,'ip-address')||value(server,'host');}),''),port:joined(servers.map(function(server){return value(server,'port');}),''),domain:value(profile,'domain'),directory:value(profile,'base')});});});
      ['authentication-profile','authentication-sequence'].forEach(function(tag){var group=child(n,tag);if(group){b.record('identities',tag,tag+' settings',scope,group,{kind:'Authentication settings'});children(group,'entry').forEach(function(e){var method=child(e,'method'),type=method&&method.children[0];b.record('identities',tag,e.attrs.name||tag,scope,e,{kind:'Authentication settings',authMethod:type?type.tag:'',server:type?value(type,'server-profile'):'',domain:value(e,'user-domain')});});}});
      ['certificate','trusted-root-CA','ssl-tls-service-profile'].forEach(function(tag){var group=child(n,tag);if(group){b.record('certificates',tag,tag+' settings',scope,group);children(group,'entry').forEach(function(e){b.record('certificates',tag,e.attrs.name||tag,scope,e,{subject:value(e,'subject'),issuer:value(e,'issuer'),expiry:value(e,'expiry')||value(e,'not-valid-after'),certificate:tag==='ssl-tls-service-profile'?value(e,'certificate'):'',minimumTLS:value(e,'protocol-settings/min-version'),maximumTLS:value(e,'protocol-settings/max-version')});});}});
    });
    b.records.filter(function(r){return ['routes','vpn'].includes(r.category)&&r.summary.interface;}).forEach(function(r){var related=interfaceRecords.filter(function(i){return i.scope===r.scope&&i.name===r.summary.interface;});r.scopes=unique(related.flatMap(function(i){return i.scopes||[];}));});
    b.records.filter(function(r){return r.family==='ipsec-tunnel';}).forEach(function(r){var names=r.references.ikeGateways||[],peers=names.map(function(name){return b.records.filter(function(g){return g.family==='ike-gateway'&&g.scope===r.scope&&g.name===name;});});r.references.ikeGateways=peers.map(function(matches,index){return matches.length===1?matches[0].id:names[index];});if(peers.length){if(peers.every(function(matches){return matches.length===1;}))r.summary.remoteGateway=joined(unique(peers.map(function(matches){return matches[0].summary.remoteGateway;})));else {r.summary.remoteGateway='Unresolved or ambiguous IKE gateway reference';r.notes.push('At least one IKE gateway reference is absent or ambiguous in this device context. No remote address was inferred.');}}var node=networks.find(function(n){return n.scope===r.scope;});if(node){var entry=children(path(node.node,'tunnel/ipsec'),'entry').find(function(e){return e.attrs.name===r.name;});if(entry&&child(entry,'manual-key'))r.notes.push('This VPN uses manual keys. Its specialized endpoint and selector settings remain in original fields.');}});
    connectParents(b);b.note('PAN-OS XML may contain running, candidate, or partial settings. Panorama-pushed settings may require a separate export and are not assumed present.');b.note('Virtual systems, shared objects, device groups, and templates retain separate contexts. Effective inherited policy is not evaluated.');b.note('Object names overridden at multiple allowed inheritance levels remain unresolved, including configurations with ancestor object precedence. Inspect the individual scoped objects.');
    enrichFirewallNetwork(b,root,'paloalto');return b.finish(root.children);
  }
  function parseSophos(source,options,root){
    var b=new Builder('sophos',source,options,'Sophos Firewall XML'),container=root;
    if(root.tag==='Request'){if(child(root,'Get')&&!child(root,'Set'))throw new Error('A Sophos API Get request is a query, not a configuration. Open Entities.xml or a populated API response.');container=child(root,'Set')||root;}
    var recognized=['Interface','VLAN','LAG','Alias','Zone','FirewallRule','NATRule','IPHost','IPHostGroup','FQDNHost','FQDNHostGroup','Services','ServiceGroup','UnicastRoute','GatewayHost','SDWANPolicyRoute','VPNIPSecConnection','User','UserGroup','DNS','DHCPServer'];
    if(!root.attrs.APIVersion&&!container.children.some(function(n){return recognized.includes(n.tag);}))throw new Error('Use a Sophos Firewall SFOS Entities.xml configuration export. Legacy UTM backups require a separate importer.');
    flattenXML(b,root);b.meta.firmware=root.attrs.APIVersion?'API schema '+root.attrs.APIVersion:'';var scope='Firewall';container.scope=scope;
    var deviceInfo=child(container,'DeviceInfo')||child(container,'SystemInformation');if(deviceInfo){b.meta.model=value(deviceInfo,'Model')||value(deviceInfo,'ApplianceModel')||'';b.meta.serial=value(deviceInfo,'SerialNumber')||'';b.meta.name=value(deviceInfo,'Hostname')||b.meta.name;}
    function records(tag,callback){children(container,tag).forEach(callback);}
    function named(n,fallback){return value(n,'Name')||n.attrs.name||fallback;}
    ['Interface','VLAN','LAG','Alias'].forEach(function(tag){records(tag,function(n){
      var label=named(n,tag),name=value(n,'Hardware')||label,parent=tag==='VLAN'||tag==='Alias'?value(n,'Interface'):'',mode=value(n,tag==='LAG'?'IPAssignment':'IPv4Assignment'),disabled4=/^(disable|off|no|0|false)$/i.test(value(n,'IPv4Configuration')),r=b.record('interfaces',tag==='VLAN'?'vlan':tag.toLowerCase(),name,scope,n,{zone:value(n,'NetworkZone')||value(n,'Zone'),vlan:value(n,'VLANID'),parent:parent,mode:disabled4?'IPv4 disabled':mode||'Not specified',status:enabled(value(n,'InterfaceStatus')),comment:label!==name?label:value(n,'Description'),interfaceType:tag});
      if(tag==='LAG')r.summary.memberInterfaces=joined(values(n,'MemberInterface/Interface'));
      var addresses=[],ip=value(n,'IPAddress')||value(n,'IPv4Address'),isStatic=!mode||/^static$/i.test(mode);
      if(!disabled4&&isStatic&&ip)addresses.push(Object.assign(address(ip,value(n,'Netmask')),{kind:tag==='Alias'?'Alias IPv4':'IPv4'}));
      var ip6=value(n,'IPv6Address')||value(n,'IPv6'),mode6=value(n,'IPv6Assignment');if(ip6&&(!mode6||/^static$/i.test(mode6))&&!/^(disable|off|no|0|false)$/i.test(value(n,'IPv6Configuration'))){var prefix=value(n,'IPv6Prefix')||value(n,'Prefix');addresses.push(Object.assign(address(ip6+(prefix&&!ip6.includes('/')?'/'+prefix:'')),{kind:'IPv6'}));}
      interfaceAddresses(r,addresses);r.summary.gateway=r.summary.ip.includes(':')?value(n,'GatewayIPv6')||value(n,'IPv6GatewayAddress'):!disabled4&&isStatic?value(n,'GatewayIP')||value(n,'GatewayAddress'):'';if(!isStatic&&!disabled4)r.notes.push('The interface uses '+mode+'. Its current assigned IPv4 address is unavailable; saved static address and gateway fields are not used.');
      if(tag==='Alias'&&parent)r.notes.push('This is an additional address on '+parent+'. It is not a separate VLAN.');
    });});
    records('Zone',function(n){var r=b.record('zones','security-zone',named(n,'Zone'),scope,n,{type:value(n,'Type','Not specified'),comment:value(n,'Description')});r.members=unique(b.records.filter(function(i){return i.category==='interfaces'&&i.summary.zone===r.name;}).map(function(i){return i.name;}));if(child(n,'ApplianceAccess'))r.notes.push('Appliance access settings control access to firewall services. Transit access rules are shown separately.');});
    records('IPHost',function(n){var type=value(n,'HostType'),ip=value(n,'IPAddress'),mask=value(n,'Subnet'),af=value(n,'IPFamily'),s={kind:{IP:'Host',Network:'Network',IPRange:'Range',IPList:'IP list'}[type]||type||'Not specified',value:ip,secondary:mask,ipVersion:af,comment:value(n,'Description')};
      if(type==='Network'){var a=address(ip,mask,true);s.value=a.ip;s.secondary=a.mask;s.network=a.network||(af==='IPv6'?ip+(mask?'/'+mask:''):'');}
      if(type==='IPRange'){s.value=value(n,'StartIPAddress');s.secondary=value(n,'EndIPAddress');}if(type==='IPList')s.value=value(n,'ListOfIPAddresses');b.record('addresses','address',named(n,'IP host'),scope,n,s);
    });
    records('FQDNHost',function(n){b.record('addresses','fqdn',named(n,'FQDN host'),scope,n,{kind:'FQDN',value:value(n,'FQDN'),comment:value(n,'Description')});});
    ['IPHostGroup','FQDNHostGroup'].forEach(function(tag){records(tag,function(n){var r=b.record('addresses','address-group',named(n,tag),scope,n,{kind:'Group',ipVersion:value(n,'IPFamily'),comment:value(n,'Description')});r.members=values(n,tag==='IPHostGroup'?'HostList/Host':'FQDNHostList/FQDNHost');r.summary.members=joined(r.members,'');});});
    records('Services',function(n){var details=children(path(n,'ServiceDetails'),'ServiceDetail'),protocols=[],ports=[];details.forEach(function(d){var protocol=value(d,'Protocol')||value(d,'ProtocolName')||value(n,'Type');protocols.push(protocol);var dest=value(d,'DestinationPort'),src=value(d,'SourcePort'),icmp=unique([value(d,'ICMPType'),value(d,'ICMPCode'),value(d,'ICMPv6Type'),value(d,'ICMPv6Code')]);ports.push(protocol+' '+(dest||(icmp.length?'type/code '+icmp.join('/'):'protocol '+value(d,'ProtocolName','Not specified')))+(src&&src!=='1:65535'?' (source '+src+')':''));});var r=b.record('services','service',named(n,'Service'),scope,n,{protocol:joined(unique(protocols)),ports:joined(ports),comment:value(n,'Description')});if(details.length>1)r.notes.push('This service has '+details.length+' protocol/port entries. All entries are shown.');});
    records('ServiceGroup',function(n){var r=b.record('services','service-group',named(n,'Service group'),scope,n,{kind:'Group',protocol:'',ports:'',comment:value(n,'Description')});r.members=values(n,'ServiceList/Service');r.summary.members=joined(r.members,'');});
    records('FirewallRule',function(n,index){var policy=child(n,'NetworkPolicy')||child(n,'UserPolicy');
      if(!policy){var r=b.record('security','specialized-firewall-rule',named(n,'Specialized firewall rule'),scope,n,{status:enabled(value(n,'Status')),comment:value(n,'Description')});r.notes.push('This specialized/WAF rule is retained for inspection. It is not represented as an ordinary network access rule.');return;}
      var r=b.record('policies','security-rule',named(n,'Access rule '+(index+1)),scope,n,{ipVersion:value(n,'IPFamily','Not specified'),action:action(value(policy,'Action')),status:enabled(value(n,'Status')),priority:String(index+1),position:value(n,'Position'),comment:value(n,'Description'),rulebase:value(n,'Section','Not specified'),schedule:value(policy,'Schedule'),logging:value(policy,'LogTraffic'),users:joined(values(policy,'Identity/Member'),'')});
      setMatches(r,values(policy,'SourceZones/Zone'),values(policy,'DestinationZones/Zone'),values(policy,'SourceNetworks/Network'),values(policy,'DestinationNetworks/Network'),values(policy,'Services/Service'));
      if(child(policy,'Exclusions'))r.notes.push('This rule has exclusions. The exclusion conditions are retained in Advanced details and are not merged into its ordinary match lists.');
      ['MatchIdentity','SourceNetworkExclusion','DestinationNetworkExclusion','ServiceExclusion'].forEach(function(k){if(/^(enable|yes|on)$/i.test(value(policy,k)))r.notes.push(k.replace(/([A-Z])/g,' $1').trim()+' is enabled. Review its original conditions.');});
      if(!value(n,'Status'))r.notes.push('The export omits the configured rule state; the viewer does not assume it is enabled.');
    });
    records('NATRule',function(n,index){var src=values(n,'OriginalSourceNetworks/Network'),dst=values(n,'OriginalDestinationNetworks/Network'),svc=values(n,'OriginalServices/Service'),r=b.record('nat','nat-rule',named(n,'NAT rule '+(index+1)),scope,n,{ipVersion:value(n,'IPFamily','Not specified'),status:enabled(value(n,'Status')),source:joined(src),destination:joined(dst),service:joined(svc),translatedSource:value(n,'TranslatedSource','Not specified'),translatedDestination:value(n,'TranslatedDestination','Not specified'),translatedService:value(n,'TranslatedService','Not specified'),inbound:joined(values(n,'InboundInterfaces/Interface')),outbound:joined(values(n,'OutboundInterfaces/Interface')),priority:String(index+1),comment:value(n,'Description')});
      r.references={source:src,destination:dst,service:svc,translatedSource:[r.summary.translatedSource],translatedDestination:[r.summary.translatedDestination],translatedService:[r.summary.translatedService]};
      if(r.summary.translatedSource==='MASQ')r.notes.push('MASQ translates the source using the applicable outgoing interface address.');if(child(n,'InterfaceNATPolicyList'))r.notes.push('Interface-specific NAT overrides are present. Review Advanced details for their conditions.');if(value(n,'LinkedFirewallrule'))r.summary.linkedRule=value(n,'LinkedFirewallrule');
    });
    records('UnicastRoute',function(n,index){var dst=value(n,'DestinationIP'),mask=value(n,'Netmask'),a=address(dst,mask,true),port=value(n,'Interface'),r=b.record('routes','static-route',named(n,'Static route '+(index+1)),scope,n,{routeType:'Static route',ipVersion:value(n,'IPFamily','Not specified'),destination:a.network||dst+(mask&&!dst.includes('/')?'/'+mask:''),mask:mask,gateway:value(n,'Gateway','Not specified'),interface:port||'Not specified',metric:value(n,'Distance','Not specified'),administrativeDistance:value(n,'AdministrativeDistance','Not specified'),status:enabled(value(n,'Status')),comment:value(n,'Description')});r.references.interfaces=port&&!/^blackhole$/i.test(port)?[port]:[];if(/^(enable|on|yes|1|true)$/i.test(value(n,'Blackhole'))||/^blackhole$/i.test(r.summary.interface)){r.summary.gateway='Discard traffic';r.notes.push('This is a blackhole route. Matching traffic is discarded.');}});
    records('GatewayHost',function(n){var port=value(n,'Interface'),gateway=value(n,'GatewayIP'),r=b.record('routes','gateway',named(n,'Gateway'),scope,n,{routeType:'Gateway definition',gateway:gateway,gatewayAddress:gateway,interface:port,comment:value(n,'Description'),ipVersion:value(n,'IPFamily'),status:enabled(value(n,'Status'))});r.references.interfaces=port?[port]:[];});
    records('SDWANPolicyRoute',function(n,index){var family=value(n,'IPFamily','Not specified'),primary=value(n,'Gateway'),backup=value(n,'BackupGateway'),port=value(n,'Interface'),r=b.record('routes','policy-route',named(n,'SD-WAN route '+(index+1)),scope,n,{routeType:'SD-WAN policy route',source:joined(values(n,'SourceNetworks/Network')),destination:joined(values(n,'DestinationNetworks/Network')),service:joined(values(n,'Services/Service')),gateway:primary||'Not specified',primaryGateway:primary,interface:port||'Not specified',additionalNextHops:backup,backupGateway:backup,linkSelection:value(n,'LinkSelection'),sdwanProfile:value(n,'SDWANProfileName'),status:enabled(value(n,'Status')),comment:value(n,'Description'),ipVersion:['IPv4','IPv6'].includes(family)?family:'Unresolved family '+family});r.references.primaryGateway=primary?[primary]:[];r.references.backupGateway=backup?[backup]:[];r.references.interfaces=port?[port]:[];r.references.source=values(n,'SourceNetworks/Network');r.references.destination=values(n,'DestinationNetworks/Network');r.references.service=values(n,'Services/Service');r.notes.push('');});
    records('VPNIPSecConnection',function(n){var conf=child(n,'Configuration')||n,r=b.record('vpn','ipsec',named(conf,'IPsec VPN'),scope,n,{peer:value(conf,'RemoteHost','Not specified'),local:value(conf,'LocalSubnet','Not specified'),remote:joined(values(conf,'RemoteNetwork/Network')),interface:value(conf,'AliasLocalWANPort')||value(conf,'LocalWANPort'),physicalInterface:value(conf,'LocalWANPort'),originalLocalNetwork:value(conf,'NATedLAN'),status:enabled(value(conf,'Status')),comment:value(conf,'Description')});r.notes.push('Active or deactive describes configured activation.');if(value(conf,'NATedLAN'))r.notes.push('Local subnet translation is configured. The local selector is translated; the original local network is shown separately.');});
    records('User',function(n){var r=b.record('identities','user',value(n,'Username')||named(n,'User'),scope,n,{kind:'User',displayName:value(n,'Name'),role:value(n,'UserType'),profile:value(n,'Profile'),status:enabled(value(n,'Status')),email:joined(values(n,'EmailList/EmailID'),''),comment:value(n,'Description'),vpnAccess:value(n,'SSLVPNPolicy'),schedule:value(n,'AccessTimePolicy')});r.references.groups=value(n,'Group')?[value(n,'Group')]:[];});
    records('UserGroup',function(n){var detail=child(n,'GroupDetail')||n,r=b.record('identities','user-group',value(detail,'Name')||named(n,'User group'),scope,n,{kind:'Group',groupType:value(detail,'GroupType'),vpnAccess:value(detail,'SSLVPNPolicy'),schedule:value(detail,'AccessTimePolicy')});r.members=values(n,'GroupMembers/UserName');r.summary.members=joined(r.members,'');});
    records('DNS',function(n){var r=b.record('network','dns','DNS settings',scope,n,{});['IPv4','IPv6'].forEach(function(af){var settings=child(n,af+'Settings'),mode=value(settings,'ObtainDNSFrom'),servers=unique([value(settings,'DNSIPList/DNS1'),value(settings,'DNSIPList/DNS2'),value(settings,'DNSIPList/DNS3')]);r.summary[af==='IPv4'?'dnsMode':'dns6Mode']=mode;if(mode==='Static'||!mode)r.summary[af==='IPv4'?'dns':'dns6']=joined(servers,'');else if(servers.length)r.notes.push(af+' DNS comes from '+mode+'. Saved static server addresses are inactive and remain in original fields.');});});
    records('DHCPServer',function(n){var ranges=values(n,'IPLease/IP'),r=b.record('network','dhcp',''+named(n,'DHCP server'),scope,n,{interface:value(n,'Interface'),ranges:joined(ranges,''),gateway:/^UseInterfaceIPAsGateway$/i.test(value(n,'UseInterfaceIPasGateway'))?'Use interface address':value(n,'Gateway'),mask:value(n,'SubnetMask'),domain:value(n,'DomainName'),dnsMode:value(n,'UseApplianceDNSSettings'),dns:joined(unique([value(n,'PrimaryDNSServer'),value(n,'SecondaryDNSServer')]),''),leaseMinutes:value(n,'DefaultLeaseTime'),status:enabled(value(n,'Status'))});if(/^enable$/i.test(r.summary.dnsMode)){r.summary.dns='Use firewall DNS settings';r.notes.push('This pool uses appliance DNS settings. Explicit pool DNS addresses may be inactive.');}});
    container.children.forEach(function(n){if(recognized.includes(n.tag)||['User','UserGroup','DNS','DHCPServer'].includes(n.tag))return;var tag=n.tag,category=/DNS|DHCP|Relay/i.test(tag)?'network':/User|Group|Authentication|ADServer|LDAP|Radius/i.test(tag)?'identities':/Certificate|CA$/i.test(tag)?'certificates':/IPSPolicy|WebFilter|ApplicationFilter|SSL|Malware|AntiVirus/i.test(tag)?'security':/Admin|Hostname|Time|SNMP|Syslog|Device|System/i.test(tag)?'system':null;
      if(category)b.record(category,tag,named(n,tag),scope,n,{status:enabled(value(n,'Status')),comment:value(n,'Description'),server:category==='identities'?value(n,'ServerAddress')||value(n,'ServerIP')||value(n,'ServerName'):'',port:category==='identities'?value(n,'Port'):''});if(/Hostname|DeviceName/.test(tag))b.meta.name=value(n,'Name')||value(n,'Hostname')||value(n)||b.meta.name;
    });
    connectParents(b);b.note('Sophos Firewall SFOS XML is supported. Legacy Sophos UTM and encrypted backup files require a different export.');b.note('Selective/API exports may omit dependent interfaces, hosts, services, or policies. Unresolved references stay visible.');enrichFirewallNetwork(b,root,'sophos');return b.finish(container.children);
  }
  // BEGIN STRUCTURED SWITCH ADAPTERS
  // Junos configuration snapshots and offline Meraki Dashboard API responses.
  function structuredObject(value){return value&&typeof value==='object'&&!Array.isArray(value);}
  function merakiPort(value){return structuredObject(value)&&value.portId!==undefined&&['access','trunk','routed','stack','svl','dad'].includes(value.type)&&['vlan','allowedVlans','poeEnabled','voiceVlan','rstpEnabled'].some(function(k){return Object.hasOwn(value,k);});}
  function merakiL3(value){return structuredObject(value)&&value.interfaceId!==undefined&&(Object.hasOwn(value,'interfaceIp')||Object.hasOwn(value,'vlanId'))&&Object.hasOwn(value,'subnet');}
  function merakiRoute(value){return structuredObject(value)&&value.staticRouteId!==undefined&&typeof value.subnet==='string'&&Object.hasOwn(value,'nextHopIp');}
  function merakiShape(value){if(Array.isArray(value)&&value.length){if(value.every(merakiPort))return 'ports';if(value.every(merakiL3))return 'routingInterfaces';if(value.every(merakiRoute))return 'staticRoutes';}return '';}
  function detectStructuredSwitch(source){
    var s=text(source).replace(/^\uFEFF/,'').trim();
    if(/^(?:set|deactivate|activate|delete)\s+(?:system|interfaces|vlans|routing-options|protocols|forwarding-options|access|routing-instances|logical-systems|groups|chassis|virtual-chassis|security)\b/m.test(s))return 'juniper';
    if(/(?:^|\n)\s*(?:configuration|system|interfaces|vlans|routing-options|forwarding-options|chassis|virtual-chassis|security)\s*\{/.test(s)&&/[;}]/.test(s))return 'juniper';
    if(s[0]!=='{'&&s[0]!=='[')return '';
    var obj;try{obj=JSON.parse(s);}catch(e){return '';}
    if(obj&&obj.format==='firewall-config-studio')return '';
    if(merakiShape(obj)||merakiPort(obj)||merakiL3(obj)||merakiRoute(obj))return 'meraki';
    if(!structuredObject(obj))return '';
    var marker=[obj.vendor,obj.platform,obj.product,obj.format,obj.source,obj.meta&&obj.meta.vendor].filter(function(v){return typeof v==='string';}).join(' ');
    if(/meraki|dashboard.api/i.test(marker))return 'meraki';
    if(Object.keys(obj).some(function(k){return ['ports','switchPorts','routingInterfaces','staticRoutes'].includes(k)&&merakiShape(obj[k]);}))return 'meraki';
    if(/(?:getDeviceSwitch|getNetworkSwitch|get(?:Network|Organization)Appliance|\/switch\/|\/appliance\/)/.test(text(obj.operationId||obj.endpoint||obj.path)))return 'meraki';
    if(['responses','apiResponses'].some(function(k){return Array.isArray(obj[k])&&obj[k].some(function(r){return structuredObject(r)&&/(?:getDeviceSwitch|getNetworkSwitch|get(?:Network|Organization)Appliance|\/switch\/|\/appliance\/)/.test(text(r.operationId||r.endpoint||r.path));});}))return 'meraki';
    if(Array.isArray(obj.devices)&&obj.devices.some(function(d){return structuredObject(d)&&['ports','switchPorts','routingInterfaces','staticRoutes'].some(function(k){return merakiShape(d[k]);});}))return 'meraki';
    return '';
  }
  function parseStructuredSwitch(source,options,vendor){return vendor==='juniper'?parseJunosSwitch(source,options):parseMerakiSwitch(source,options);}
  function junosTokens(source){
    var out=[],word='',quoted=false,line=1,start=1,inWord=false;
    function flush(){if(inWord){out.push({value:word,line:start});word='';inWord=false;}}
    for(var i=0;i<source.length;i++){
      var ch=source[i];if(ch==='\n')line++;
      if(quoted){if(ch==='\\'&&i+1<source.length){word+=source[++i];continue;}if(ch==='"'){quoted=false;flush();}else word+=ch;continue;}
      if(ch==='"'){flush();quoted=true;inWord=true;start=line;continue;}
      if(ch==='#'){flush();while(i+1<source.length&&source[i+1]!=='\n')i++;continue;}
      if(ch==='/'&&source[i+1]==='*'){flush();var end=source.indexOf('*/',i+2);if(end<0)throw new Error('The Junos configuration has an incomplete comment.');line+=(source.slice(i,end+2).match(/\n/g)||[]).length;i=end+1;continue;}
      if(/[{};\[\]]/.test(ch)){flush();out.push({value:ch,line:line});continue;}
      if(/\s/.test(ch)){flush();continue;}
      if(!inWord)start=line;word+=ch;inWord=true;
    }
    if(quoted)throw new Error('The Junos configuration has an incomplete quoted value.');flush();return out;
  }
  function junosStatements(source){
    var statements=[],setStyle=/^\s*(?:set|deactivate|activate|delete)\s+(?:system|interfaces|vlans|routing-options|protocols|forwarding-options|access|routing-instances|logical-systems|groups|chassis|virtual-chassis|security)\b/m.test(source);
    if(setStyle){
      source.split(/\r?\n/).forEach(function(line,i){var trimmed=line.trim();if(!trimmed||/^(?:#|\/\*|\[edit|\{(?:master|backup))/.test(trimmed)||/^\S+@[^\s>#]+[>#]\s*(?:show\b.*)?$/.test(trimmed))return;
        var words=junosTokens(line).map(function(t){return t.value;}).filter(function(t){return !['[',']',';'].includes(t);}),op=words.shift();
        if(!['set','deactivate','activate','delete'].includes(op)){statements.push({tokens:['unrecognized-command'],operation:'raw',line:i+1,raw:line,inactive:true});return;}
        if(words.length)statements.push({tokens:words,operation:op,line:i+1,raw:line,inactive:false});
      });
    }else{
      var cleanSource=source.split(/\r?\n/).map(function(line){return /^\s*(?:\S+@[^\s>#]+[>#]\s*(?:show\b.*)?|\{(?:master|backup)(?::\d+)?\})\s*$/.test(line)?'':line;}).join('\n'),tokens=junosTokens(cleanSource),stack=[],pending=[],inactive=false;
      tokens.forEach(function(token){var v=token.value;
        if(v==='['||v===']')return;
        if(v==='{'){if(!pending.length)throw new Error('The Junos configuration contains an unnamed block.');var disabled=pending[0]==='inactive:';if(disabled||pending[0]==='protect:')pending.shift();stack.push({tokens:pending.slice(),inactive:inactive});inactive=inactive||disabled;pending=[];return;}
        if(v==='}'){if(pending.length)throw new Error('The Junos configuration has a missing semicolon.');if(!stack.length)throw new Error('The Junos configuration has unmatched braces.');inactive=stack.pop().inactive;return;}
        if(v===';'){if(!pending.length)return;var disabled=pending[0]==='inactive:';if(disabled||pending[0]==='protect:')pending.shift();var words=stack.flatMap(function(s){return s.tokens;}).concat(pending);if(words[0]==='configuration')words.shift();statements.push({tokens:words,operation:'set',line:token.line,raw:words.join(' '),inactive:inactive||disabled});pending=[];return;}
        pending.push(v);
      });
      if(stack.length||pending.length)throw new Error('The Junos configuration is incomplete. Export the full configuration or its display set form.');
    }
    var active=[],disabled=[];
    function starts(a,p){return p.length<=a.length&&p.every(function(v,i){return a[i]===v;});}
    statements.forEach(function(s){if(s.operation==='delete'){active=active.filter(function(x){return !starts(x.tokens,s.tokens);});return;}if(s.operation==='deactivate'){disabled.push(s.tokens);return;}if(s.operation==='activate'){disabled=disabled.filter(function(p){return !starts(p,s.tokens);});return;}if(s.operation==='set')active.push(s);});
    active.forEach(function(s){s.inactive=s.inactive||disabled.some(function(p){return starts(s.tokens,p);});});return {all:statements,active:active,setStyle:setStyle};
  }
  function parseJunosSwitch(source,options){
    var parsed=junosStatements(source),b=new Builder('juniper',source,options,parsed.setStyle?'Junos display set':'Junos hierarchical text'),fallback=[],effective=[],scopeInterfaces=new Map();b.meta.deviceType='switch';
    parsed.all.forEach(function(s,i){s.node={label:s.tokens[0]||'Additional settings',children:[]};var semantic=s.tokens[0]||'statement';if(C.secretKey(s.tokens.join('/'))||s.tokens.some(function(t){return /^(?:key|certificate|certificate-chain|private-key|ssh-rsa|ssh-ed25519)$/.test(t);}))semantic+='/password';b.entry(s.node,'junos/statement['+i+']/'+semantic,s.tokens[0]||'statement',s.raw);fallback.push(s.node);});
    parsed.active.forEach(function(s){var t=s.tokens.slice(),scope='global';if(t[0]==='logical-systems'){scope='Logical system '+t[1];t=t.slice(2);}if(t[0]==='routing-instances'){var parent=scope;scope=(scope==='global'?'':scope+' / ')+'Routing instance '+t[1];b.scopeParents[scope]=[parent];t=t.slice(2);}effective.push({tokens:t,scope:scope,inactive:s.inactive,node:s.node,original:s});});
    function inScope(scope){return effective.filter(function(s){return s.scope===scope;});}
    function prefix(a,p){return p.length<=a.length&&p.every(function(v,i){return a[i]===v;});}
    function matching(lines,p,includeInactive){return lines.filter(function(s){return (includeInactive||!s.inactive)&&prefix(s.tokens,p);});}
    function tails(lines,p){return matching(lines,p).flatMap(function(s){return s.tokens.slice(p.length);});}
    function first(lines,p){return tails(lines,p)[0]||'';}
    function has(lines,p){return matching(lines,p).length>0;}
    function claim(record,lines){lines.forEach(function(s){b.claim(s.node,record);});}
    function rec(category,family,name,scope,lines,summary){var r=b.record(category,family,name,scope,null,summary);r.derived=true;claim(r,lines);return r;}
    b.meta.firmware=effective.filter(function(s){return s.scope==='global'&&s.tokens[0]==='version'&&!s.inactive;}).map(function(s){return s.tokens[1];}).filter(Boolean).pop()||'';
    var scopes=unique(effective.map(function(s){return s.scope;})),vlanMaps=new Map();
    scopes.forEach(function(scope){
      var lines=inScope(scope),vlanNames=unique(matching(lines,['vlans'],true).map(function(s){return s.tokens[1];})),vmap=new Map();
      ['radius-server','tacplus-server','authentication-order'].forEach(function(method){var ls=matching(lines,['system',method],true);if(ls.length)rec('identities','authentication',method,scope,ls,{kind:'Authentication settings',authMethod:method.replace('-server','').toUpperCase(),server:method==='authentication-order'?'':joined(unique(ls.map(function(x){return x.tokens[2];})),''),status:'Configured'});});
      var rootAuth=matching(lines,['system','root-authentication'],true);if(rootAuth.length)rec('identities','administrator','root',scope,rootAuth,{kind:'Administrator',role:'Root',authMethod:'Local account',status:'Configured'});
      unique(matching(lines,['system','login','user'],true).map(function(x){return x.tokens[3];})).forEach(function(name){var p=['system','login','user',name],ls=matching(lines,p,true);rec('identities','administrator',name,scope,ls,{kind:'Administrator',role:first(ls,p.concat(['class'])),status:ls.every(function(x){return x.inactive;})?'Disabled':'Configured',authMethod:'Local account',uid:first(ls,p.concat(['uid']))});});
      vlanNames.forEach(function(name){var vl=matching(lines,['vlans',name],true),active=vl.filter(function(s){return !s.inactive;}),id=first(active,['vlans',name,'vlan-id']),r=rec('vlans','vlan',id||name,scope,vl,{name:name,vlan:id,comment:first(active,['vlans',name,'description']),taggedPorts:'',untaggedPorts:'',voice:'Not specified',status:active.length?'Configured':'Inactive',interface:first(active,['vlans',name,'l3-interface'])});r.references.interfaces=r.summary.interface?[r.summary.interface]:[];r.aliases=unique([name,id]);vmap.set(name,r);if(id)vmap.set(id,r);});vlanMaps.set(scope,vmap);
      var interfaces=new Map(),baseNames=unique(matching(lines,['interfaces'],true).map(function(s){return s.tokens[1];}));
      baseNames.forEach(function(name){
        if(!name||name==='interface-range'){b.note('Junos interface-range definitions are retained without expanding inheritance.');return;}
        var all=matching(lines,['interfaces',name],true),live=all.filter(function(s){return !s.inactive;}),units=unique(live.filter(function(s){return s.tokens[2]==='unit';}).map(function(s){return s.tokens[3];})),logicalBase=/^(?:irb|vlan|lo\d*)$/.test(name),base=null;
        if(!logicalBase||!units.length){var baseLines=all.filter(function(s){return s.tokens[2]!=='unit';});base=rec('interfaces',/^ae\d/.test(name)?'aggregation':/^(?:fxp|em|me|vme)/.test(name)?'management':'physical',name,scope,baseLines,{portType:/^ae\d/.test(name)?'Link aggregation':/^(?:fxp|em|me|vme)/.test(name)?'Management':'Physical port',comment:first(live,['interfaces',name,'description']),status:has(live,['interfaces',name,'disable'])?'Disabled':all.some(function(s){return !s.inactive;})?'Configured':'Inactive',mode:'Not specified',portMode:'Not specified',speed:first(live,['interfaces',name,'speed']),mtu:first(live,['interfaces',name,'mtu']),aggregate:first(live,['interfaces',name,'ether-options','802.3ad'])||first(live,['interfaces',name,'gigether-options','802.3ad'])});interfaces.set(name,base);}
        units.forEach(function(unit){var ul=all.filter(function(s){return s.tokens[2]==='unit'&&s.tokens[3]===unit;}),active=ul.filter(function(s){return !s.inactive;}),p=['interfaces',name,'unit',unit],isL2=has(active,p.concat(['family','ethernet-switching'])),addressLines=active.filter(function(s){return prefix(s.tokens,p.concat(['family','inet','address']))||prefix(s.tokens,p.concat(['family','inet6','address']));}),r=isL2&&unit==='0'&&base?base:rec('interfaces',logicalBase?'vlan-interface':'logical-interface',name+'.'+unit,scope,ul,{portType:logicalBase?'VLAN interface':'Logical interface',parent:base?name:'',comment:first(active,p.concat(['description']))||first(live,['interfaces',name,'description']),vlan:first(active,p.concat(['vlan-id'])),status:has(active,p.concat(['disable']))||base&&base.summary.status==='Disabled'?'Disabled':active.length?'Configured':'Inactive',mode:isL2?'Switching':'Not specified'});
          if(r===base){claim(r,ul);r.aliases=unique((r.aliases||[]).concat([name+'.'+unit]));}else if(base){r.parentId=base.id;}
          interfaces.set(name+'.'+unit,r);r.summary.mtu=first(active,p.concat(['family','inet','mtu']))||r.summary.mtu||'';
          var vmode=first(active,p.concat(['family','ethernet-switching','interface-mode']))||first(active,p.concat(['family','ethernet-switching','port-mode']));
          if(isL2){r.summary.mode='Switching';r.summary.portMode=vmode||'Switching';var named=unique(tails(active,p.concat(['family','ethernet-switching','vlan','members']))),resolved=named.map(function(v){var match=vmap.get(v);return match&&match.summary.vlan||v;}),native=first(live,['interfaces',name,'native-vlan-id'])||first(active,p.concat(['native-vlan-id']));r.summary.nativeVLAN=native;r.summary.allowedVLANs=joined(resolved,'');r.summary.accessVLAN=vmode==='access'?joined(resolved,''):'';r.summary.untaggedVLANs=vmode==='access'?joined(resolved,''):native;r.summary.taggedVLANs=vmode==='trunk'?joined(resolved.filter(function(v){return v!==native;}),''):'';r.references.vlans=unique(resolved.concat(native?[native]:[]));if(named.some(function(v){return !vmap.has(v)&&v!=='all'&&!/^\d+(?:-\d+)?$/.test(v);}))r.notes.push('Some VLAN names are unresolved in this export. Their names remain visible.');}
          var addresses=addressLines.map(function(s){var at=s.tokens.indexOf('address');return Object.assign(address(s.tokens[at+1]),{kind:s.tokens.includes('inet6')?'IPv6':'IPv4'});});interfaceAddresses(r,addresses);if(addresses.some(function(a){return a.ip;}))r.summary.mode='Static';else if(has(active,p.concat(['family','inet','dhcp']))||has(active,p.concat(['family','inet','dhcp-client']))||has(active,p.concat(['family','inet6','dhcpv6-client'])))r.summary.mode='DHCP';
          var vlan=Array.from(vmap.values()).find(function(v){return v.summary.interface===name+'.'+unit;});if(vlan){r.summary.vlan=vlan.summary.vlan;r.references.vlans=[vlan.name];if(r.summary.ip)Object.assign(vlan.summary,{ip:r.summary.ip,network:r.summary.network,mask:r.summary.mask});}
        });
        if(base&&!units.length){var directAddresses=live.filter(function(s){return prefix(s.tokens,['interfaces',name,'family','inet','address'])||prefix(s.tokens,['interfaces',name,'family','inet6','address']);});interfaceAddresses(base,directAddresses.map(function(s){return address(s.tokens[s.tokens.indexOf('address')+1]);}));if(base.summary.ip)base.summary.mode='Static';}
      });
      var uniquePorts=unique(Array.from(interfaces.values()));scopeInterfaces.set(scope,interfaces);
      uniquePorts.forEach(function(r){var agg=r.summary.aggregate;if(agg&&interfaces.has(agg)){r.parentId=interfaces.get(agg).id;r.references.interfaces=[agg];}var vrefs=r.references.vlans||[];vrefs.forEach(function(id){var vr=vmap.get(id);if(!vr)return;vr.references.interfaces=unique(vr.references.interfaces.concat([r.name]));if(!r.summary.portMode||r.summary.portMode==='Not specified')return;var field=r.summary.untaggedVLANs&&r.summary.untaggedVLANs.split(/,\s*/).includes(id)?'untaggedPorts':'taggedPorts';vr.summary[field]=joined(unique(vr.summary[field]?vr.summary[field].split(', ').concat([r.name]):[r.name]),'');});});
      uniquePorts.filter(function(r){return /^ae\d/.test(r.name);}).forEach(function(r){var members=uniquePorts.filter(function(p){return p.summary.aggregate===r.name;}).map(function(p){return p.name;}),al=matching(lines,['interfaces',r.name,'aggregated-ether-options'],true),a=rec('switching','aggregation',r.name,scope,al,{section:'aggregation',members:joined(members,''),mode:has(al,['interfaces',r.name,'aggregated-ether-options','lacp','active'])?'LACP active':has(al,['interfaces',r.name,'aggregated-ether-options','lacp','passive'])?'LACP passive':'Configured',minimumLinks:first(al,['interfaces',r.name,'aggregated-ether-options','minimum-links']),status:r.summary.status});a.references.interfaces=unique([r.name].concat(members));});
      var dnsLines=matching(lines,['system','name-server'],true);if(dnsLines.length)rec('network','dns','DNS settings',scope,dnsLines,{dns:joined(unique(tails(dnsLines,['system','name-server']).filter(function(v){return C.ipv4(v)!==null||C.ipv6(v);})),''),domain:first(lines,['system','domain-name']),status:dnsLines.some(function(s){return !s.inactive;})?'Configured':'Inactive'});
      var routePaths=unique(lines.filter(function(s){return !s.inactive&&s.tokens[0]==='routing-options'&&s.tokens.includes('static')&&s.tokens.includes('route');}).map(function(s){return JSON.stringify(s.tokens.slice(0,s.tokens.indexOf('route')+2));}));
      routePaths.forEach(function(key){var p=JSON.parse(key),rl=matching(lines,p,true),live=rl.filter(function(s){return !s.inactive;}),destination=p[p.length-1],next=unique(tails(live,p.concat(['next-hop'])).concat(live.filter(function(s){return s.tokens[p.length]==='qualified-next-hop';}).map(function(s){return s.tokens[p.length+1];}))),discard=has(live,p.concat(['discard']))||has(live,p.concat(['reject']));rec('routes','static-route',destination,scope,rl,{routeType:'Static route',destination:destination,gateway:discard?'Discard traffic':joined(next,'Not specified'),metric:first(live,p.concat(['metric'])),administrativeDistance:first(live,p.concat(['preference'])),status:has(live,p.concat(['no-install']))?'Not installed':'Configured',ipVersion:destination.includes(':')?'IPv6':'IPv4'});});
      var pools=unique(lines.filter(function(s){return s.tokens[0]==='access'&&s.tokens[1]==='address-assignment'&&s.tokens[2]==='pool';}).map(function(s){return s.tokens[3];}));
      pools.forEach(function(name){var p=['access','address-assignment','pool',name],pl=matching(lines,p,true),family=first(pl,p.concat(['family'])),fp=p.concat(['family',family||'inet']),ranges=unique(pl.filter(function(s){return prefix(s.tokens,fp.concat(['range']));}).map(function(s){return s.tokens[fp.length+1];})),rangeText=ranges.map(function(n){return [first(pl,fp.concat(['range',n,'low'])),first(pl,fp.concat(['range',n,'high']))].filter(Boolean).join(' to ');});rec('network','dhcp','DHCP pool '+name,scope,pl,{network:first(pl,fp.concat(['network'])),ranges:joined(rangeText,''),gateway:joined(unique(tails(pl,fp.concat(['dhcp-attributes','router']))),''),dns:joined(unique(tails(pl,fp.concat(['dhcp-attributes','name-server']))),''),domain:first(pl,fp.concat(['dhcp-attributes','domain-name'])),leaseSeconds:first(pl,fp.concat(['dhcp-attributes','maximum-lease-time'])),ipVersion:family==='inet6'?'IPv6':'IPv4',status:pl.some(function(s){return !s.inactive;})?'Configured':'Inactive'});});
      unique(matching(lines,['system','services','dhcp','pool'],true).map(function(s){return s.tokens[4];})).forEach(function(name){var p=['system','services','dhcp','pool',name],pl=matching(lines,p,true);rec('network','dhcp','DHCP pool '+name,scope,pl,{network:name,start:first(pl,p.concat(['address-range','low'])),end:first(pl,p.concat(['address-range','high'])),gateway:joined(unique(tails(pl,p.concat(['router']))),''),dns:joined(unique(tails(pl,p.concat(['name-server']))),''),domain:first(pl,p.concat(['domain-name'])),leaseSeconds:first(pl,p.concat(['maximum-lease-time'])),status:pl.some(function(s){return !s.inactive;})?'Configured':'Inactive'});});
      ['dhcp-relay','dhcpv6-relay'].forEach(function(kind){var p=['forwarding-options',kind],relay=matching(lines,p,true);if(!relay.length)return;var groups=unique(matching(relay,p.concat(['group']),true).map(function(s){return s.tokens[p.length+1];}));if(!groups.length)groups=[''];groups.forEach(function(name){var gp=name?p.concat(['group',name]):p,gl=name?matching(relay,gp,true):relay,activeGroup=first(gl,gp.concat(['active-server-group']))||first(relay,p.concat(['active-server-group'])),servers=activeGroup?unique(tails(relay,p.concat(['server-group',activeGroup]))):[],ports=unique(tails(gl,gp.concat(['interface']))),r=rec('network','dhcp-relay','DHCP relay'+(name?' '+name:''),scope,gl,{interface:joined(ports,''),relayServers:joined(servers,''),server:joined(servers,''),serverGroup:activeGroup,status:gl.some(function(s){return !s.inactive;})?'Configured':'Inactive',ipVersion:kind==='dhcpv6-relay'?'IPv6':'IPv4'});r.references.interfaces=ports;if(!activeGroup)r.notes.push('No active server group was present. Saved server-group definitions are retained without assuming that they are used.');});});
      var bootp=matching(lines,['forwarding-options','helpers','bootp'],true);if(bootp.length){var servers=unique(tails(bootp,['forwarding-options','helpers','bootp','server'])),ports=unique(matching(bootp,['forwarding-options','helpers','bootp','interface']).map(function(s){return s.tokens[4];})),r=rec('network','dhcp-relay','BOOTP / DHCP relay',scope,bootp,{interface:joined(ports,''),relayServers:joined(servers,''),server:joined(servers,''),status:'Configured'});r.references.interfaces=ports;}
      ['rstp','mstp','vstp','stp','lldp','lldp-med'].forEach(function(proto){var pl=matching(lines,['protocols',proto],true);if(!pl.length)return;var r=rec('switching',/lldp/.test(proto)?'lldp':'spanning-tree',proto.toUpperCase(),scope,pl,{section:/lldp/.test(proto)?'lldp':'spanning-tree',protocol:proto.toUpperCase(),bridgePriority:first(pl,['protocols',proto,'bridge-priority']),interfaces:joined(unique(matching(pl,['protocols',proto,'interface']).map(function(s){return s.tokens[3];})),''),status:has(pl,['protocols',proto,'disable'])?'Disabled':pl.some(function(s){return !s.inactive;})?'Configured':'Inactive'});r.references.interfaces=r.summary.interfaces?r.summary.interfaces.split(', '):[];});
      ['ospf','ospf3','bgp','rip','ripng','isis'].forEach(function(proto){var pl=matching(lines,['protocols',proto],true);if(!pl.length)return;var ports=unique(pl.filter(function(s){return !s.inactive&&s.tokens.includes('interface');}).map(function(s){return s.tokens[s.tokens.indexOf('interface')+1];})),neighbors=unique(pl.filter(function(s){return !s.inactive&&s.tokens.includes('neighbor');}).map(function(s){return s.tokens[s.tokens.indexOf('neighbor')+1];})),r=rec('routes','routing-protocol',proto.toUpperCase()+' configuration',scope,pl,{routeType:'Dynamic routing configuration',protocol:proto.toUpperCase(),interface:joined(ports,''),neighbors:joined(neighbors,''),status:has(pl,['protocols',proto,'disable'])?'Disabled':pl.some(function(s){return !s.inactive;})?'Configured':'Inactive'});r.references.interfaces=ports;r.notes.push('Routing protocol settings.');});
      var filterPaths=unique(lines.filter(function(s){return s.tokens[0]==='firewall'&&s.tokens.includes('filter')&&s.tokens.includes('term');}).map(function(s){return JSON.stringify(s.tokens.slice(0,s.tokens.indexOf('term')+2));}));
      filterPaths.forEach(function(key){var p=JSON.parse(key),fl=matching(lines,p,true),live=fl.filter(function(s){return !s.inactive;}),name=p[p.indexOf('filter')+1],term=p[p.length-1],source=unique(tails(live,p.concat(['from','source-address']))),destination=unique(tails(live,p.concat(['from','destination-address']))),protocol=unique(tails(live,p.concat(['from','protocol']))),ports=unique(tails(live,p.concat(['from','destination-port']))),actions=unique(live.filter(function(s){return prefix(s.tokens,p.concat(['then']));}).map(function(s){return s.tokens[p.length+1];})),decision=actions.find(function(a){return ['accept','discard','reject','next','next-term','routing-instance'].includes(a);}),r=rec('policies','switch-acl',name+' / '+term,scope,fl,{policyType:'Switch ACL term',rulebase:name,source:joined(source,'Any'),destination:joined(destination,'Any'),service:joined(protocol.concat(ports.map(function(v){return 'port '+v;})),'Any'),action:decision==='accept'?'Allow':decision==='discard'?'Discard':decision==='reject'?'Reject':decision||'No terminating action shown',status:live.length?'Configured':'Inactive',ipVersion:p.includes('inet6')?'IPv6':'IPv4',logging:actions.includes('log')||actions.includes('syslog')?'Enabled':'Not specified'});r.references.source=source;r.references.destination=destination;r.matches={sourceZones:[],destinationZones:[]};r.notes.push('This is an ordered Junos firewall filter term. Interface filter bindings and additional match or action conditions remain in original fields. A filter definition alone does not establish that it is applied.');});
      var system=lines.filter(function(s){return s.tokens[0]==='system'&&!s.node._entries.every(function(e){return e._owner;});});if(system.length){var name=first(system,['system','host-name']);if(name&&!b.meta.name)b.meta.name=name;rec('system','device',name||'System settings',scope,system,{domain:first(system,['system','domain-name']),timezone:first(system,['system','time-zone']),ntpServers:joined(unique(matching(system,['system','ntp','server']).map(function(s){return s.tokens[3];})),''),syslogServers:joined(unique(matching(system,['system','syslog','host']).map(function(s){return s.tokens[3];})),''),ssh:has(system,['system','services','ssh'])?'Configured':'Not specified',status:'Configured'});}
      ['chassis','virtual-chassis','snmp','poe'].forEach(function(branch){var pl=matching(lines,[branch],true);if(!pl.length)return;var r=rec(branch==='snmp'?'system':'switching',branch,branch==='poe'?'Power over Ethernet':branch==='chassis'?'Chassis and stack settings':branch==='virtual-chassis'?'Virtual Chassis':'SNMP management',scope,pl,{section:branch==='poe'?'poe':/chassis/.test(branch)?'stack':'settings',status:pl.some(function(s){return !s.inactive;})?'Configured':'Inactive'});if(branch==='virtual-chassis'){r.summary.members=unique(pl.filter(function(s){return !s.inactive&&s.tokens[1]==='member';}).map(function(s){return s.tokens[2];})).map(function(id){return 'Member '+id+' / '+(first(pl,[branch,'member',id,'role'])||'Role not specified')+(first(pl,[branch,'member',id,'serial-number'])?' / '+first(pl,[branch,'member',id,'serial-number']):'');}).join('; ');}if(branch==='snmp'){r.summary.location=first(pl,['snmp','location']);r.summary.contact=first(pl,['snmp','contact']);}});
    });
    if(effective.some(function(s){return s.tokens.includes('apply-groups')||s.tokens.includes('apply-groups-except')||s.tokens[0]==='groups'||s.tokens[1]==='interface-range';}))b.note('Junos configuration groups, interface ranges, and inheritance are retained as original settings. Effective inherited configuration is not expanded. Export show configuration | display inheritance when an expanded view is needed.');
    b.note('Junos EX/QFX core switch settings are interpreted; omitted defaults are not inferred.');
    b.note('Inactive and deleted settings remain in original fields and are excluded from active addressing and membership summaries.');return b.finish(fallback);
  }
  function parseMerakiSwitch(source,options){
    var obj;try{obj=JSON.parse(source);}catch(e){throw new Error('The Meraki Dashboard JSON is invalid.');}
    if(detectStructuredSwitch(source)!=='meraki')throw new Error('This JSON does not identify a Meraki export. Use Dashboard API responses with endpoint identities or a bundle with vendor: Meraki.');
    var b=new Builder('meraki',source,options,'Meraki Dashboard API JSON'),nodeByValue=new Map(),mapped=new Set(),fallback=[],count=0;b.meta.deviceType=/(?:get(?:Network|Organization)Appliance|\/appliance\/)/.test(source)?'firewall':'switch';
    function flat(value,key,parent,depth){if(depth>128)throw new Error('The JSON exceeds the supported nesting limit.');var n={label:key.split('/').pop()||'Dashboard export',children:[],parent:parent};if(parent)parent.children.push(n);if(value&&typeof value==='object')nodeByValue.set(value,n);if(Array.isArray(value)){if(!value.length)b.entry(n,key,'array','[]');value.forEach(function(v,i){flat(v,key+'['+i+']',n,depth+1);});}else if(structuredObject(value)){var keys=Object.keys(value);if(!keys.length)b.entry(n,key,'object','{}');keys.forEach(function(k){flat(value[k],key+'/'+k,n,depth+1);});}else b.entry(n,key,key.split('/').pop(),value===null?'null':value);if(++count>500000)throw new Error('The JSON exceeds the supported structure limit.');return n;}
    var rootNode=flat(obj,'meraki',null,0);fallback.push(rootNode);
    function scopeOf(value,inherited){return value&&value.serial?'Device '+value.serial:value&&value.networkId?'Network '+value.networkId:inherited||'global';}
    function boolValue(v){return typeof v==='boolean'?(v?'Enabled':'Disabled'):'Not specified';}
    function array(v){return Array.isArray(v)?v:[];}
    function strings(v){return array(v).map(function(x){return structuredObject(x)?text(x.address||x.ip||x.name):text(x);}).filter(Boolean);}
    function make(cat,family,name,scope,value,summary){var node=nodeByValue.get(value),r=b.record(cat,family,name,scope,node,summary);r.derived=true;return r;}
    var vlanRecords=new Map(),interfaces=new Map();
    function vlan(id,scope){if(id===null||id===undefined||id==='')return null;id=String(id);if(!/^\d+$/.test(id)||Number(id)<1||Number(id)>4094)return null;var key=scope+'|'+id;if(vlanRecords.has(key))return vlanRecords.get(key);var r=make('vlans','vlan',id,scope,null,{vlan:id,name:'VLAN '+id,taggedPorts:'',untaggedPorts:'',status:'Referenced'});r.notes.push('VLAN derived from a port or routed interface in the imported API response; a full VLAN inventory was not assumed.');r.references.interfaces=[];vlanRecords.set(key,r);return r;}
    function addVlanPort(id,scope,name,tagged){var r=vlan(id,scope);if(!r)return;var key=tagged?'taggedPorts':'untaggedPorts';r.summary[key]=joined(unique((r.summary[key]?r.summary[key].split(', '):[]).concat([name])),'');r.references.interfaces=unique(r.references.interfaces.concat([name]));}
    function vlanIds(expr){var out=[];text(expr).split(',').forEach(function(token){var m=token.trim().match(/^(\d+)(?:-(\d+))?$/);if(!m)return;var from=Number(m[1]),to=Number(m[2]||m[1]);if(from<1||to>4094||to<from)return;for(var n=from;n<=to;n++)out.push(String(n));});return unique(out);}
    function ports(rows,scope){rows.forEach(function(p){if(mapped.has(p)||!merakiPort(p))return;mapped.add(p);var ps=scopeOf(p,scope),name=String(p.portId),native=p.type==='trunk'?text(p.vlan):'',access=p.type==='access'?text(p.vlan):'',allowed=p.type==='trunk'?text(p.allowedVlans):'',r=make('interfaces','physical',name,ps,p,{portType:['stack','svl','dad'].includes(p.type)?'Stack port':'Physical port',comment:text(p.name),status:boolValue(p.enabled),mode:p.type==='routed'?'Routed':'Switching',portMode:p.type,accessVLAN:access,nativeVLAN:native,taggedVLANs:p.type==='trunk'?(allowed==='all'?(native?'All except native VLAN '+native:'All allowed VLANs'):joined(vlanIds(allowed).filter(function(id){return id!==native;}),'')):text(p.voiceVlan),untaggedVLANs:access||native,allowedVLANs:allowed,voiceVLAN:text(p.voiceVlan),poe:boolValue(p.poeEnabled),speed:text(p.linkNegotiation),stp:boolValue(p.rstpEnabled),stpGuard:text(p.stpGuard),portIsolation:boolValue(p.isolationEnabled),accessPolicy:text(p.accessPolicyType),udld:text(p.udld)});interfaces.set(ps+'|'+name,r);var ids=unique(vlanIds(allowed).concat(access?[access]:[],native?[native]:[],p.voiceVlan?[String(p.voiceVlan)]:[]));r.references.vlans=ids;ids.forEach(function(id){addVlanPort(id,ps,name,id!==(access||native));});if(allowed==='all')r.notes.push('This trunk allows all eligible VLANs. The export does not provide a complete VLAN inventory, so individual VLAN records are not invented.');});}
    function routed(rows,scope){rows.forEach(function(p){if(mapped.has(p)||!merakiL3(p))return;mapped.add(p);var ps=scopeOf(p,scope),mode=p.mode||'vlan',name=mode==='vlan'?'VLAN '+text(p.vlanId):mode==='routed'?'Port '+text(p.switchPortId)+' / routed':p.name||'Interface '+p.interfaceId,r=make('interfaces',mode==='vlan'?'vlan-interface':mode==='oob_management'?'management':'logical-interface',name,ps,p,{portType:mode==='vlan'?'VLAN interface':mode==='oob_management'?'Management':'Routed interface',comment:text(p.name),vlan:text(p.vlanId),mode:'Static',gateway:text(p.defaultGateway),mtu:text(p.mtu),vrf:structuredObject(p.vrf)?text(p.vrf.name):'',status:'Configured'}),prefix=text(p.subnet).split('/')[1],addresses=[];if(p.interfaceIp)addresses.push(Object.assign(address(p.interfaceIp,prefix),{kind:'IPv4'}));if(p.ipv6&&p.ipv6.address&&(!p.ipv6.assignmentMode||p.ipv6.assignmentMode==='static'))addresses.push(Object.assign(address(p.ipv6.address,text(p.ipv6.prefix).split('/')[1]),{kind:'IPv6'}));interfaceAddresses(r,addresses);r.aliases=unique([text(p.interfaceId),text(p.name)]);interfaces.set(ps+'|'+p.interfaceId,r);if(p.vlanId!==undefined){var vr=vlan(p.vlanId,ps);if(vr){r.references.vlans=[vr.name];vr.references.interfaces=unique(vr.references.interfaces.concat([r.name]));Object.assign(vr.summary,{interface:r.name,ip:r.summary.ip,mask:r.summary.mask,network:r.summary.network,status:'Configured'});}}if(mode==='routed'&&p.switchPortId!==undefined)r.references.interfaces=[String(p.switchPortId)];if(p.ipv6&&p.ipv6.assignmentMode&&p.ipv6.assignmentMode!=='static')r.notes.push('IPv6 addressing is dynamic. Saved IPv6 addresses are retained in original fields.');});}
    function routes(rows,scope){rows.forEach(function(p){if(mapped.has(p)||!merakiRoute(p))return;mapped.add(p);var ps=scopeOf(p,scope),r=make('routes','static-route',p.name||p.subnet,ps,p,{routeType:'Static route',destination:text(p.subnet),gateway:text(p.nextHopIp),status:typeof p.enabled==='boolean'?boolValue(p.enabled):'Configured',advertiseViaOspf:boolValue(p.advertiseViaOspfEnabled),preferOverOspf:boolValue(p.preferOverOspfRoutesEnabled),ipVersion:text(p.subnet).includes(':')?'IPv6':'IPv4'});r.notes.push('Route configuration does not establish whether this next hop is currently reachable.');});}
    function aggregation(rows,scope){rows.forEach(function(p,i){if(mapped.has(p)||!structuredObject(p)||!Array.isArray(p.switchPorts)&&!Array.isArray(p.switchProfilePorts))return;mapped.add(p);var members=array(p.switchPorts),ps=members.length&&members.every(function(x){return x.serial===members[0].serial;})&&members[0].serial?'Device '+members[0].serial:scope,r=make('switching','aggregation','Link aggregation '+text(p.id||i+1),ps,p,{section:'aggregation',members:members.map(function(x){return (ps==='global'&&x.serial?x.serial+' / ':'')+x.portId;}).join(', '),mode:'Link aggregation',status:'Configured'});r.references.interfaces=members.filter(function(x){return !x.serial||ps==='Device '+x.serial;}).map(function(x){return String(x.portId);});if(array(p.switchProfilePorts).length)r.notes.push('Switch-profile aggregation members are template references. Device-local ports are not inferred.');});}
    function dhcp(value,scope,label){if(mapped.has(value)||!structuredObject(value)||!value.dhcpMode)return;mapped.add(value);var id=text(value.interfaceId||label),r=make('network',value.dhcpMode==='dhcpRelay'?'dhcp-relay':'dhcp','DHCP '+(id||'settings'),scope,value,{interface:id,mode:text(value.dhcpMode),relayServers:joined(strings(value.dhcpRelayServerIps),''),server:joined(strings(value.dhcpRelayServerIps),''),dns:joined(strings(value.dnsCustomNameservers),''),dnsMode:text(value.dnsNameserversOption),leaseTime:text(value.dhcpLeaseTime),status:value.dhcpMode==='dhcpDisabled'?'Disabled':'Configured',reservations:String(array(value.fixedIpAssignments).length),reservedRanges:array(value.reservedIpRanges).map(function(x){return x.start+' to '+x.end;}).join(', ')});r.references.interfaces=id?[id]:[];if(value.dnsNameserversOption&&value.dnsNameserversOption!=='custom')r.summary.dns='Selected DNS option: '+value.dnsNameserversOption;}
    function device(value,scope){if(!structuredObject(value)||mapped.has(value)||!value.serial&&!value.model)return;mapped.add(value);var ps=scopeOf(value,scope);if(!b.meta.serial){b.meta.serial=text(value.serial);b.meta.name=text(value.name);b.meta.model=text(value.model);b.meta.firmware=text(value.firmware);}var r=make('system','device',value.name||value.serial||'Switch device',ps,value,{model:text(value.model),serial:text(value.serial),firmware:text(value.firmware),managementIp:text(value.lanIp),location:text(value.address),comment:text(value.notes),tags:joined(strings(value.tags),''),status:'Exported'});if(value.lanIp){var mgmt=make('interfaces','management','Management',ps,null,{portType:'Management',mode:'Address assignment unavailable',ip:text(value.lanIp),status:'Exported'});mgmt.notes.push('Management address from the device API response.');mgmt.relatedRecordId=r.id;}}
    function settings(value,scope,label){if(!structuredObject(value)||mapped.has(value))return;var fields={status:'Configured'},family='settings',category='switching',section='settings';if(/stp/i.test(label)){family='spanning-tree';section='spanning-tree';fields.rstp=boolValue(value.rstpEnabled);fields.priorities=array(value.stpBridgePriority).map(function(x){return (x.switches||[]).join(', ')+': '+text(x.stpPriority);}).join('; ');}else if(/mtu/i.test(label)){fields.mtu=text(value.defaultMtuSize);}else if(/dns/i.test(label)){category='network';family='dns';fields.dns=joined(strings(value.dnsNameservers||value.nameservers||value.servers),'');}else if(/settings/i.test(label)){fields.useCombinedPower=boolValue(value.useCombinedPower);fields.powerExceptions=JSON.stringify(value.powerExceptions||[]);}else return;mapped.add(value);fields.section=section;make(category,family,label,scope,value,fields);}
    function appliance(payload,operation,scope){
      function list(value){return Array.isArray(value)?value:[];}
      if(/ApplianceVlans$|\/appliance\/vlans\/?$/.test(operation))list(payload).forEach(function(p){
        if(!structuredObject(p)||p.id===undefined||!p.subnet)return;var id=text(p.id),name='VLAN '+id,ps=scopeOf(p,scope),r=make('interfaces','vlan-interface',name,ps,p,{portType:'VLAN interface',vlan:id,comment:text(p.name),mode:'Static',status:'Configured'});interfaceAddresses(r,p.applianceIp?[Object.assign(address(p.applianceIp,text(p.subnet).split('/')[1]),{kind:'IPv4'})]:[]);r.aliases=[id];interfaces.set(ps+'|'+id,r);
        var vr=vlan(id,ps);if(vr){Object.assign(vr.summary,{vlanName:text(p.name),interface:name,ip:r.summary.ip,mask:r.summary.mask,network:text(p.subnet)});vr.references.interfaces=[r.id];vr.sourceFieldKeys=b.entries.filter(function(e){return e._owner===r;}).map(function(e){return e.key;});r.references.vlans=[vr.name];}
        if(p.dhcpHandling){var relay=/Relay/.test(p.dhcpHandling),dh=make('network',relay?'dhcp-relay':'dhcp-server','DHCP / '+name,ps,null,{section:'dhcp',kind:relay?'DHCP relay':'DHCP server',mode:text(p.dhcpHandling),interface:name,network:text(p.subnet),gateway:text(p.applianceIp),servers:joined(strings(p.dhcpRelayServerIps),''),dns:text(p.dnsNameservers),leaseTime:text(p.dhcpLeaseTime),status:/Do not respond/.test(p.dhcpHandling)?'Disabled':'Configured'});dh.sourceFieldKeys=r.sourceFieldKeys=b.entries.filter(function(e){return e._owner===r;}).map(function(e){return e.key;});dh.references.interfaces=[r.id];Object.keys(p.fixedIpAssignments||{}).forEach(function(mac){var entry=p.fixedIpAssignments[mac];make('network','dhcp-reservation',entry.name||entry.ip,ps,entry,{section:'dhcp',kind:'DHCP reservation',interface:name,ip:text(entry.ip),mac:mac,hostname:text(entry.name),status:'Configured'});});}
      });
      if(/ApplianceStaticRoutes$|\/appliance\/staticRoutes\/?$/.test(operation))list(payload).forEach(function(p){if(!p.subnet)return;var ps=scopeOf(p,scope),r=make('routes','static-route',p.name||p.subnet,ps,p,{routeType:'Static route',destination:text(p.subnet),gateway:text(p.gatewayIp),status:typeof p.enabled==='boolean'?boolValue(p.enabled):'Configured',ipVersion:text(p.subnet).includes(':')?'IPv6':'IPv4'});});
      if(/ApplianceFirewallL3FirewallRules$|\/appliance\/firewall\/l3FirewallRules\/?$/.test(operation))list(payload&&payload.rules).forEach(function(p,i){var r=make('policies','security-rule',p.comment||'Rule '+(i+1),scope,p,{source:text(p.srcCidr),destination:text(p.destCidr),service:text(p.protocol).toUpperCase()+' '+text(p.destPort),sourcePorts:text(p.srcPort),action:/allow/i.test(p.policy)?'Allow':/deny/i.test(p.policy)?'Deny':text(p.policy),priority:String(i+1),status:'Configured',ipVersion:'IPv4'});r.references.source=[text(p.srcCidr)];r.references.destination=[text(p.destCidr)];});
      if(/ApplianceVpnSiteToSiteVpn$|\/appliance\/vpn\/siteToSiteVpn\/?$/.test(operation)){var p=payload||{},nets=list(p.subnets).filter(function(s){return s.useVpn===true;}).map(function(s){return text(s.nat&&s.nat.enabled?s.nat.remoteSubnet:s.localSubnet);}),r=make('vpn','ipsec','AutoVPN',scope,p,{vpnType:'IPsec AutoVPN',peer:list(p.hubs).map(function(h){return text(h.hubId);}).join(', '),local:joined(nets,''),mode:text(p.mode),status:p.mode==='none'?'Disabled':'Configured'});r.notes.push('AutoVPN peers are exported hub network IDs. They are not inferred IP addresses.');}
      if(/ApplianceVpnThirdPartyVPNPeers$|\/appliance\/vpn\/thirdPartyVPNPeers\/?$/.test(operation))list(payload&&payload.peers).forEach(function(p){var r=make('vpn','ipsec',p.name||p.publicIp,scope,p,{vpnType:'IPsec tunnel',peer:text(p.publicIp),remote:joined(strings(p.privateSubnets),''),ikeVersion:text(p.ikeVersion),status:'Configured'});});
    }
    function walk(value,scope,key,depth){if(depth>128)return;if(Array.isArray(value)){var shape=merakiShape(value);if(shape==='ports')ports(value,scope);else if(shape==='routingInterfaces')routed(value,scope);else if(shape==='staticRoutes')routes(value,scope);else if(/linkAggregations|aggregations/i.test(key))aggregation(value,scope);value.forEach(function(v){if(structuredObject(v))walk(v,scope,key,depth+1);});return;}if(!structuredObject(value))return;var operation=text(value.operationId||value.endpoint||value.path),endpointDevice=operation.match(/\/devices\/([^/?#]+)/),ps=scopeOf(value.serial?value:structuredObject(value.device)?value.device:endpointDevice?{serial:endpointDevice[1]}:value,scope),payload=value.data!==undefined?value.data:value.response!==undefined?value.response:value.body;
      if(merakiPort(value))ports([value],ps);else if(merakiL3(value))routed([value],ps);else if(merakiRoute(value))routes([value],ps);
      if(payload!==undefined){var networkId=(operation.match(/\/networks\/([^/]+)/)||[])[1]||value.networkId,orgId=(operation.match(/\/organizations\/([^/]+)/)||[])[1]||value.organizationId,applianceScope=networkId?'Network '+networkId:orgId?'Organization '+orgId:ps;appliance(payload,operation,applianceScope);if(/getDeviceSwitchPorts$|\/switch\/ports\/?$/.test(operation))ports(array(payload),ps);else if(/RoutingInterfaces$|\/routing\/interfaces\/?$/.test(operation))routed(array(payload),ps);else if(/StaticRoutes$|\/routing\/staticRoutes\/?$/.test(operation))routes(array(payload),ps);else if(/LinkAggregations$|\/linkAggregations\/?$/.test(operation))aggregation(array(payload),ps);else if(/InterfaceDhcp$|\/dhcp\/?$/.test(operation)){var match=operation.match(/\/interfaces\/([^/]+)\/dhcp/);dhcp(payload,ps,text(value.interfaceId)||match&&match[1]);}}
      if(/^(?:device|devices)$/i.test(key))device(value,ps);if(value.dhcpMode)dhcp(value,ps,key);if(/^(?:stp|mtu|settings|dns)$/i.test(key))settings(value,ps,key==='stp'?'Spanning tree':key==='mtu'?'MTU settings':key==='dns'?'DNS settings':'Switch settings');Object.keys(value).forEach(function(k){if(value[k]&&typeof value[k]==='object')walk(value[k],ps,k,depth+1);});
    }
    walk(obj,'global','export',0);
    b.records.filter(function(r){return r.category==='network'&&/dhcp/.test(r.family);}).forEach(function(r){var resolved=interfaces.get(r.scope+'|'+r.summary.interface);if(resolved){r.summary.interface=resolved.name;r.references.interfaces=[resolved.name];r.summary.network=resolved.summary.network;}});
    b.note('Meraki imports are offline Dashboard API JSON responses. Recognized switch and appliance endpoints provide ports, VLANs, routing, DHCP, access rules, NAT, VPN and redundancy when present. Missing API endpoints are not treated as empty configuration.');b.note('Meraki template references are retained without expanding inherited settings.');
    return b.finish(fallback);
  }

  // END STRUCTURED SWITCH ADAPTERS
  // BEGIN CLI SWITCH ADAPTERS
  // Switch CLI adapters. Original physical lines are retained once, including terminal metadata.
  function detectSwitchCLI(source){
    if(typeof source!=='string')return '';
    if(/^vInstantOn_1960_/im.test(source))return 'aruba-instant-on';
    // Arista EOS and Huawei VRP share Cisco-like interface names, so their own
    // export markers are checked first instead of being labeled as Cisco.
    if(/^!\s*device:\s*\S+\s*\([^)]*\bEOS-\d|^!\s*boot system flash:\/?EOS|^\s*daemon TerminAttr\b|^\s*management api (?:http-commands|gnmi)\b|^\s*transceiver qsfp default-mode\b/im.test(source))return 'arista-eos';
    if(/^!Software Version V\d{3}R\d{3}|^\s*interface (?:Vlanif|Eth-Trunk|MEth)\d|^\s*port trunk allow-pass vlan\b|^\s*vlan batch\s+\d|^\s*port link-type\s+(?:access|trunk|hybrid)\b[\s\S]*^\s*sysname\s+\S|^\s*sysname\s+\S[\s\S]*^\s*port link-type\s+(?:access|trunk|hybrid)\b/im.test(source))return 'huawei-vrp';
    if(/ArubaOS-CX|^\s*vlan trunk (?:allowed|native)\b|^\s*interface lag \d+|^\s*interface \d+\/\d+\/\d+/im.test(source))return 'aruba-cx';
    if(/Configuration Editor; Created on release|^\s*trunk\s+\S+\s+trk\d+\s+(?:lacp|trunk)|^\s*(?:no )?(?:un)?tagged\s+[A-Za-z0-9]/im.test(source))return 'aruba-aos';
    if(/Cisco IOS|Cisco Nexus|NX-OS|^\s*(?:version\s+\d+(?:\.\d+)|boot nxos |feature (?:vpc|interface-vlan|lacp)|switchport(?:\s|$)|interface\s+(?:range\s+)?(?:[A-Za-z]*Ethernet|[FGTE]i(?:gabitEthernet)?\d|Te\d|Eth\d|Port-channel\d|Vlan\d))/im.test(source))return 'cisco';
    return '';
  }
  function parseSwitchCLI(source,options,vendor){
    var labels={'aruba-aos':'HPE / Aruba AOS-Switch','aruba-cx':'Aruba AOS-CX','aruba-instant-on':'Aruba Instant On 1960',cisco:'Cisco IOS / IOS-XE / NX-OS','arista-eos':'Arista EOS','huawei-vrp':'Huawei VRP'};
    // arista: Cisco-style syntax with EOS naming. huawei: VRP views (sysname, port link-type, undo).
    var ciscoNames=vendor==='cisco'||vendor==='arista-eos',arista=vendor==='arista-eos',huawei=vendor==='huawei-vrp';
    var b=new Builder(vendor,source,options,labels[vendor]+' CLI text'),raw={label:'Export metadata and additional commands',_entries:[],children:[]};
    b.meta.vendor=labels[vendor];b.meta.deviceType='switch';b.meta.configurationKind='Configuration export';
    var ports=new Map(),vlans=new Map(),groups=new Map(),contexts=[],statements=[],captureStarts=[],activeStart=0,dhcpEnabled='',removedVLANs=[];
    var dns={servers:[],domain:'',search:[],nodes:[]},system={node:{_entries:[],children:[]},nodes:[],summary:{}},time={nodes:[],servers:[],summary:{}},logging={nodes:[],servers:[]},relay=new Map(),defaultGateway='';
    function clean(s){return s.replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g,'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');}
    function tokens(s){var result=[],re=/"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^\s]+)/g,m;while((m=re.exec(s)))result.push((m[1]!==undefined?m[1]:m[2]!==undefined?m[2]:m[3]).replace(/\\(["'\\])/g,'$1'));return result;}
    function name(s){var t=tokens(s);return t.join(' ');}
    function secret(s){if(huawei&&/\bcipher\b|%\^%#|%\$%\$|\bauthentication-mode\b/i.test(s))return true;return /password|passwd|\bsecret\b|community|shared-key|auth-pass|priv-pass|authentication-key|message-digest-key|auth-key|privacy-key|key-string|private.?key|credential|ciphertext|\bsnmp(?:v3|-server)\s+user\b|(?:^|\s)(?:key|key-string|auth-key|privacy-key)(?:\s|$)|BEGIN .*PRIVATE KEY|BEGIN CERTIFICATE/i.test(s);}
    var pending=null,quote='',escape=false,secretBlock=false,sshKeyBlock=false;
    source.split(/\r?\n/).forEach(function(original,index,lines){
      var line=clean(original.replace(/\r$/,'')),trim=line.trim(),key='line['+(index+1)+']/',base=trim.split(/\s+/).slice(0,3).join(' ')||'blank';
      if(/^ip ssh-client key (?:rsa|dsa) key-pair$/i.test(trim))sshKeyBlock=true;
      var sensitive=secret(trim)||sshKeyBlock||secretBlock||!!(pending&&pending._secret);if(/BEGIN (?:.*PRIVATE KEY|CERTIFICATE)|^crypto pki certificate chain|^certificate (?:ca|self-signed)\b/i.test(trim)){secretBlock=true;sensitive=true;}
      if(/END (?:.*PRIVATE KEY|CERTIFICATE)|^(?:quit|exit)$/i.test(trim))secretBlock=false;
      var node={line:index+1,indent:(line.match(/^\s*/)||[''])[0].length,text:trim,_entries:[],children:[],_secret:sensitive};
      var entry=b.entry(raw,key+(sensitive?'secret':base.replace(/[\s/]+/g,'-')),sensitive?'secret':base,original.replace(/\r$/,''));node._entries.push(entry);if(sshKeyBlock&&trim==='.')sshKeyBlock=false;
      if(/^Current configuration\s*:/i.test(trim))captureStarts.push(statements.length);
      if(/--\s*MORE\s*--|^(?:\S+[>#](?:\s*(?:sh(?:ow)?\s+run(?:ning-config)?|terminal\s+length\s+\d+))?)\s*$/i.test(trim)){node.terminal=true;statements.push(node);return;}
      if(!pending&&(trim===''||/^[!;#]/.test(trim))){statements.push(node);return;}
      if(pending&&quote&&!/^\s/.test(line)&&/^(?:oobm|vlan \d|interface |router |ip access-list|ipv6 access-list|vsf(?: |$)|module )/i.test(trim)&&! /^(?:banner|snmp-server (?:contact|location)|description|name)\b/i.test(pending.text)){statements.push(pending);pending=null;quote='';escape=false;b.note('Recovered configuration sections after an unmatched quote in an unrecognized fragment. The original text is retained.');}
      if(pending){pending.text+=(quote?'\n':/[-,]$/.test(pending.text)||/^\//.test(trim)?'':' ')+trim;pending._entries=pending._entries.concat(node._entries);}else pending=node;
      for(var k=0;k<line.length;k++){var ch=line[k];if(escape){escape=false;continue;}if(ch==='\\'){escape=true;continue;}if(quote){if(ch===quote)quote='';}else if(ch==='"'||ch==="'")quote=ch;}
      escape=false;
      if(quote||/[-,]$/.test(pending.text)||/^\s*,/.test(lines[index+1]||'')||(/\d$/.test(pending.text)&&/^\s*\/\d/.test(lines[index+1]||'')&&/^(?:(?:no )?(?:un)?tagged|sflow\b)/i.test(pending.text))||/^(?:(?:no )?(?:un)?tagged|sflow\s+\d+\s+(?:polling|sampling))\s*$/i.test(pending.text))return;
      statements.push(pending);pending=null;
    });
    if(pending){statements.push(pending);if(quote)b.note('An unfinished quoted value is retained in original fields. The file may be incomplete.');}
    // Use the final displayed snapshot rather than combining multiple terminal captures.
    if(captureStarts.length){activeStart=captureStarts[captureStarts.length-1];if(captureStarts.length>1)b.note('Multiple terminal snapshots were found. The last Current configuration snapshot supplies the interpreted views; all earlier lines remain in original fields.');}
    if(statements.some(function(s){return s.terminal;}))b.note('Terminal prompts and pager text are retained but excluded from interpreted settings. A paginated capture may be incomplete.');
    var delta=/Apply as CLI commands|VLAN REBUILD|^\s*configure terminal\s*$/im.test(source)&&!captureStarts.length;
    if(delta){b.meta.configurationKind='Partial configuration commands';b.meta.partial=true;b.note('This is a partial configuration command file. Only settings present in the file are interpreted; existing device settings and omitted ports are unknown.');}
    function expand(expression,isVLAN){
      var input=text(expression).trim().replace(/\s*-\s*/g,'-'),out=[],limited=false;
      if(!input)return out;
      input.split(/\s*,\s*|\s+/).filter(Boolean).forEach(function(part){
        if(out.length>=4096){limited=true;return;}
        var m=part.match(/^(.*?)(\d+)-(.*?)(\d+)$/),items;
        if(m){var left=m[1],right=m[3]||left,start=Number(m[2]),end=Number(m[4]);if(left.toLowerCase()===right.toLowerCase()&&end>=start&&end-start<4096){items=[];for(var at=start;at<=end&&out.length+items.length<4096;at++)items.push(left+at);}else {items=[part];if(end-start>=4096)limited=true;}}
        else items=[part];
        items.forEach(function(item){if(isVLAN){if(!/^\d+$/.test(item)||Number(item)<1||Number(item)>4094)return;item=String(Number(item));}if(out.length<4096&&!out.includes(item))out.push(item);});
      });
      if(limited)b.note('A port or VLAN range exceeded the 4,096 item expansion limit. Its complete command remains in original fields.');return out;
    }
    function node(){return {_entries:[],children:[]};}
    function remember(target,statement){target.sourceFieldKeys=unique((target.sourceFieldKeys||[]).concat(statement._entries.map(function(e){return e.key;})));}
    function own(target,statement){remember(target,statement);target.node._entries=target.node._entries.concat(statement._entries);}
    function canonPort(value){value=name(value).trim();if(/^trk\d+$/i.test(value))return 'Trk'+value.replace(/^trk/i,'');if(/^lag\s+\d+$/i.test(value))return 'lag '+value.split(/\s+/)[1];return value;}
    function port(portName,derived){
      portName=canonPort(portName);var key=portName.toLowerCase();if(!ports.has(key)){var vm=portName.match(huawei?/^vlanif\s*(\d+)$/i:/^vlan\s*(\d+)$/i),aggregate=/^(?:lag\s+|trk|port-channel|po)\d+$/i.test(portName)||huawei&&/^eth-trunk\d+$/i.test(portName),management=/^(?:mgmt|management\S*|oobm)$/i.test(portName)||huawei&&/^meth\d/i.test(portName),type=vm?'VLAN interface':aggregate?'Link aggregation':management?'Management':/^loopback/i.test(portName)?'Loopback':portName.includes('.')?'Subinterface':'Physical port';ports.set(key,{name:portName,node:node(),summary:{interfaceType:type,status:'Not specified',mode:vm?'VLAN interface':type==='Physical port'?'Switch port':type,parent:'',vlan:vm?String(Number(vm[1])):'',portMode:'',nativeVLAN:'',untaggedVLANs:'',taggedVLANs:'',allowedVLANs:'',voiceVLAN:'',aggregate:'',poe:'',speed:'',duplex:'',mtu:'',vrf:''},addresses:[],helpers:[],accessVLAN:'',native:'',nativeTagged:false,allowed:null,tagged:new Set(),untagged:new Set(),members:[],stp:[],acl:[],derived:!!derived,notes:[]});}return ports.get(key);
    }
    function vlan(id,derived){id=String(Number(id));if(!vlans.has(id))vlans.set(id,{name:id,node:node(),summary:{vlan:id,vlanName:'',status:'Configured',voice:'',comment:''},tagged:new Set(),untagged:new Set(),addresses:[],derived:!!derived});return vlans.get(id);}
    function group(category,family,key,label,summary,statement){
      var id=category+' / '+key;if(!groups.has(id))groups.set(id,{category:category,family:family,name:label,node:node(),summary:summary||{},members:[],notes:[]});var obj=groups.get(id);if(statement)own(obj,statement);return obj;
    }
    function portNames(expression){return expand(expression,false).map(canonPort);}
    function findAggregate(value){return port(value,true);}
    function setAllowed(p,expression,operation){
      expression=expression.trim();var ids=expand(expression,true);
      if(expression==='all'){p.allowed={type:'all',set:new Set()};return;}
      if(expression==='none'){p.allowed={type:'set',set:new Set()};return;}
      if(operation==='except'){p.allowed={type:'except',set:new Set(ids)};return;}
      if(operation==='add'||operation==='remove'){
        if(!p.allowed){p.allowed=delta?{type:'unknown',add:new Set(),remove:new Set()}:{type:'all',set:new Set()};if(delta)p.notes.push('The prior allowed-VLAN list is unavailable. Only the explicit additions and removals are known.');}
        if(p.allowed.type==='unknown'){ids.forEach(function(id){if(operation==='add'){p.allowed.add.add(id);p.allowed.remove.delete(id);}else {p.allowed.remove.add(id);p.allowed.add.delete(id);}});return;}
        if(p.allowed.type==='all'){if(operation==='remove')p.allowed={type:'except',set:new Set(ids)};}
        else ids.forEach(function(id){if(operation==='add')p.allowed.type==='except'?p.allowed.set.delete(id):p.allowed.set.add(id);else p.allowed.type==='except'?p.allowed.set.add(id):p.allowed.set.delete(id);});return;
      }
      p.allowed={type:'set',set:new Set(ids)};
    }
    function parseAddress(p,statement,words){
      var t=statement.text,m=t.match(/^(?:ip|ipv4|ipv6) address\s+(.+)$/i);if(!m)return false;
      var args=tokens(m[1]);if(/^(?:dhcp(?:-bootp)?|dhcp-bootp|autoconfig|negotiated)$/i.test(args[0]||'')){p.dynamic=p.dynamic||[];p.dynamic.push(/ipv6/i.test(t)?'IPv6 '+args[0].toUpperCase():args[0].toUpperCase());return true;}
      var a=address(args[0],args[0]&&args[0].includes('/')?'':C.ipv4(args[1])!==null||/^\d+$/.test(args[1]||'')?args[1]:'');if(a.ip){a.kind=/secondary|\ssub$/i.test(m[1])?'Secondary address':a.ip.includes(':')?'IPv6':'IPv4';p.addresses=p.addresses.filter(function(existing){return existing.ip!==a.ip;});p.addresses.push(a);}return true;
    }
    function makeRelay(p,statement,ips){
      var k=p.name.toLowerCase(),r=relay.get(k);if(!r){r={name:p.name+' DHCP relay',node:node(),interface:p.name,servers:[]};relay.set(k,r);}own(r,statement);r.servers=unique(r.servers.concat(ips));p.helpers=unique(p.helpers.concat(ips));
    }
    function interfaceCommand(p,st,attach){
      var t=st.text,m,w=tokens(t);remember(p,st);if(attach)own(p,st);
      if(huawei&&huaweiInterfaceCommand(p,st,attach))return;
      if(arista&&(m=t.match(/^vrf\s+(\S+)$/i))){p.summary.vrf=m[1];return;}
      if((m=t.match(/^(?:description|name)\s+(.+)/i))){p.summary.comment=name(m[1]);if(vendor==='aruba-instant-on'&&p.summary.vlan&&/^name /i.test(t))vlan(p.summary.vlan,true).summary.vlanName=name(m[1]);}
      else if(/^(?:shutdown|disable)$/i.test(t))p.summary.status='Disabled';
      else if(/^(?:no shutdown|enable)$/i.test(t))p.summary.status='Enabled';
      else if(/^ip dhcp$/i.test(t)){p.dynamic=unique((p.dynamic||[]).concat('DHCP'));}
      else if(parseAddress(p,st,w)){}
      else if(/^no (?:ip|ipv4|ipv6) address\s*$/i.test(t)){p.addresses=p.addresses.filter(function(a){return /^no ipv6/i.test(t)?!a.ip.includes(':'):a.ip.includes(':');});if(!/^no ipv6/i.test(t))p.dynamic=[];}
      else if((m=t.match(/^vlan access\s+(\d+)/i))){p.accessVLAN=m[1];p.summary.portMode='Access';}
      else if((m=t.match(/^vlan trunk native\s+(\d+)(?:\s+(tag))?/i))){p.native=m[1];p.nativeTagged=!!m[2];p.summary.portMode='Trunk';}
      else if((m=t.match(/^no vlan trunk native\s+(\d+)\s+tag/i))){p.nativeTagged=false;}
      else if((m=t.match(/^vlan trunk allowed\s+(.+)/i))){setAllowed(p,m[1]);p.summary.portMode='Trunk';}
      else if((m=t.match(/^switchport general allowed vlan (add|remove) (.+?) (tagged|untagged)$/i))){var membership=m[3].toLowerCase()==='tagged'?p.tagged:p.untagged;expand(m[2],true).forEach(function(id){if(m[1].toLowerCase()==='remove')membership.delete(id);else {membership.add(id);vlan(id,true);}});p.summary.portMode='General';}
      else if((m=t.match(/^switchport general pvid (\d+)$/i))){p.summary.nativeVLAN=m[1];p.summary.portMode='General';}
      else if((m=t.match(/^switchport mode\s+(\S+)/i)))p.summary.portMode=m[1].toLowerCase()==='trunk'?'Trunk':m[1].toLowerCase()==='access'?'Access':name(m[1]);
      else if((m=t.match(/^switchport access vlan\s+(\d+)/i))){p.accessVLAN=m[1];if(!p.summary.portMode)p.summary.portMode='Access';}
      else if((m=t.match(/^switchport trunk native vlan\s+(\d+)/i))){p.native=m[1];}
      else if((m=t.match(/^switchport trunk allowed vlan\s+(?:(add|remove|except)\s+)?(.+)/i)))setAllowed(p,m[2],(m[1]||'').toLowerCase());
      else if((m=t.match(/^switchport voice vlan\s+(\S+)/i)))p.summary.voiceVLAN=m[1];
      else if(/^(?:no switchport|routing)$/i.test(t)){p.summary.portMode='Routed';p.summary.mode='Routed';}
      else if(/^(?:no routing|switchport)$/i.test(t)){if(!p.summary.portMode)p.summary.portMode='Switched';}
      else if((m=t.match(/^lag\s+(\d+)/i))){p.summary.aggregate='lag '+m[1];findAggregate(p.summary.aggregate).members.push(p.name);}
      else if((m=t.match(/^channel-group\s+(\d+)(?:\s+mode\s+(\S+))?/i))){p.summary.aggregate=(vendor==='aruba-instant-on'?'Trk':arista?'Port-Channel':'Port-channel')+m[1];var agg=findAggregate(p.summary.aggregate);agg.members.push(p.name);if(m[2])agg.summary.lagProtocol=/active|passive/i.test(m[2])?'LACP':vendor==='aruba-instant-on'?m[2]:/desirable|auto/i.test(m[2])?'PAgP':'Static';}
      else if((m=t.match(/^(?:ip vrf forwarding|vrf attach|vrf forwarding|vrf member)\s+(.+)/i)))p.summary.vrf=name(m[1]);
      else if((m=t.match(/^(?:ip helper-address|ip dhcp relay address|dhcp-relay server-address)\s+(.+)/i))){var ips=tokens(m[1]).filter(function(x){return C.ipv4(x)!==null||C.ipv6(x);});if(attach)makeRelay(p,st,ips);else p.helpers=unique(p.helpers.concat(ips));}
      else if((m=t.match(/^speed\s+(.+)/i)))p.summary.speed=m[1];
      else if((m=t.match(/^duplex\s+(.+)/i)))p.summary.duplex=m[1];
      else if((m=t.match(/^(?:mtu|ip mtu)\s+(\d+)/i)))p.summary.mtu=m[1];
      else if(/^(?:no )?power-over-ethernet\b|^power inline\b|^(?:no )?poe\b/i.test(t)){if(/^no |^power inline never/i.test(t))p.summary.poe='Disabled';else if(!p.summary.poe)p.summary.poe='Enabled';if((m=t.match(/priority\s+(\S+)/i)))p.summary.poePriority=m[1];if((m=t.match(/power inline\s+(\S+)/i)))p.summary.poeMode=m[1];}
      else if(/^spanning-tree\b|^no spanning-tree\b/i.test(t)){p.stp.push(t);if(/bpdu-guard|bpduguard/i.test(t))p.summary.bpduGuard=/^no | disable$/i.test(t)?'Disabled':'Enabled';if(/admin-edge|portfast/i.test(t))p.summary.edgePort=/^no | disable$/i.test(t)?'Disabled':'Enabled';}
      else if((m=t.match(/^lacp (?:mode|rate)\s+(\S+)/i))){if(/^lacp mode/i.test(t)){p.summary.lagProtocol='LACP';p.summary.lacpMode=m[1];}else p.summary.lacpRate=m[1];}
      else if((m=t.match(/^(?:ip access-group|ipv6 traffic-filter)\s+(.+?)\s+(in|out|routed-in|routed-out)(?:$|\s)|^apply access-list (?:ip|ipv6|mac)\s+(.+?)\s+(in|out)(?:$|\s)/i))){p.acl.push(name(m[1]||m[3])+' ('+(/out$/i.test(m[2]||m[4])?'out':'in')+')');}
      else if((m=t.match(/^encapsulation dot1[qQ]\s+(\d+)(?:\s+(native))?/))){p.summary.vlan=m[1];p.summary.parent=p.name.split('.')[0];p.summary.nativeTagged=m[2]?'Untagged':'Tagged';}
      else if((m=t.match(/^ip (?:default-gateway|gateway)\s+(\S+)/i)))p.summary.gateway=m[1];
    }
    function huaweiVLANs(expression){return text(expression).replace(/(\d+)\s+to\s+(\d+)/gi,'$1-$2');}
    // VRP interface view. Unrecognized commands fall through to the shared handlers.
    function huaweiInterfaceCommand(p,st,attach){
      var t=st.text,m;
      if(/^undo shutdown$/i.test(t)){p.summary.status='Enabled';return true;}
      if((m=t.match(/^port link-type\s+(\S+)$/i))){var mode=m[1].toLowerCase();p.summary.portMode=mode==='access'?'Access':mode==='trunk'?'Trunk':mode==='hybrid'?'Hybrid':name(m[1]);return true;}
      if((m=t.match(/^port default vlan\s+(\d+)$/i))){p.accessVLAN=m[1];if(!p.summary.portMode)p.summary.portMode='Access';return true;}
      if((m=t.match(/^port (?:trunk|hybrid) pvid vlan\s+(\d+)$/i))){p.native=m[1];return true;}
      if((m=t.match(/^(undo )?port trunk allow-pass vlan\s+(.+)$/i))){
        // allow-pass is additive in VRP; long lists are exported as several lines.
        var expression=huaweiVLANs(m[2]).trim();
        if(m[1]){if(p.allowed&&p.allowed.type==='set')expand(expression,true).forEach(function(id){p.allowed.set.delete(id);});else p.notes.push('Removed from the allowed VLAN list: '+expression+'.');}
        else if(/^all$/i.test(expression))setAllowed(p,'all');
        else if(p.allowed&&p.allowed.type==='set')expand(expression,true).forEach(function(id){p.allowed.set.add(id);});
        else if(!p.allowed||p.allowed.type!=='all')setAllowed(p,expression);
        return true;
      }
      if((m=t.match(/^(undo )?port hybrid (tagged|untagged) vlan\s+(.+)$/i))){var membership=m[2].toLowerCase()==='tagged'?p.tagged:p.untagged;expand(huaweiVLANs(m[3]),true).forEach(function(id){if(m[1])membership.delete(id);else {membership.add(id);vlan(id,true);}});p.summary.portMode='Hybrid';return true;}
      if((m=t.match(/^eth-trunk\s+(\d+)$/i))){p.summary.aggregate='Eth-Trunk'+m[1];findAggregate(p.summary.aggregate).members.push(p.name);return true;}
      if((m=t.match(/^mode\s+(lacp(?:-static|-dynamic)?|manual(?:\s+load-balance)?)$/i))){p.summary.lagProtocol=/^lacp/i.test(m[1])?'LACP':'Static';p.summary.lacpMode=m[1];return true;}
      if((m=t.match(/^ip binding vpn-instance\s+(\S+)$/i))){p.summary.vrf=m[1];return true;}
      if((m=t.match(/^dhcp relay server-ip\s+(\S+)$/i))){var ips=[m[1]].filter(function(x){return C.ipv4(x)!==null||C.ipv6(x);});if(attach)makeRelay(p,st,ips);else p.helpers=unique(p.helpers.concat(ips));return true;}
      if((m=t.match(/^stp edged-port\s+(enable|disable)$/i))){p.stp.push(t);p.summary.edgePort=m[1].toLowerCase()==='enable'?'Enabled':'Disabled';return true;}
      if((m=t.match(/^stp bpdu-filter\s+(enable|disable)$/i))){p.stp.push(t);return true;}
      if((m=t.match(/^traffic-filter\s+(inbound|outbound)\s+(?:ipv6\s+)?acl\s+(?:name\s+)?(\S+)/i))){p.acl.push(m[2]+' ('+(m[1].toLowerCase()==='outbound'?'out':'in')+')');return true;}
      if((m=t.match(/^jumboframe enable\s+(\d+)$/i))){p.summary.mtu=m[1];return true;}
      return false;
    }
    // VRP system view.
    function huaweiGlobalCommand(st,t,w){
      var m;
      if((m=t.match(/^sysname\s+(.+)$/i))){b.meta.name=name(m[1]);system.summary.hostname=b.meta.name;own(system,st);return true;}
      if((m=t.match(/^vlan batch\s+(.+)$/i))){var vs=expand(huaweiVLANs(m[1]),true).map(function(id){return vlan(id,false);});if(vs.length){own(vs[0],st);vs.forEach(function(v){remember(v,st);v.derived=false;v.declared=true;});}return true;}
      if(/^(?:ip|ipv6) route-static\s/i.test(t)){staticRoute(st);return true;}
      if((m=t.match(/^dns server\s+(?:ipv6\s+)?(\S+)/i))){if(C.ipv4(m[1])!==null||C.ipv6(m[1]))dns.servers=unique(dns.servers.concat(m[1]));dns.nodes.push(st);return true;}
      if(/^dns resolve$/i.test(t)){dns.nodes.push(st);return true;}
      if(/^ntp-service\b/i.test(t)){time.nodes.push(st);if((m=t.match(/^ntp-service\s+unicast-(?:server|peer)\s+(?:ipv6\s+)?(\S+)/i)))time.servers=unique(time.servers.concat(m[1]));if(/^ntp-service enable$/i.test(t))time.summary.status='Enabled';return true;}
      if((m=t.match(/^info-center loghost\s+(?:ipv6\s+)?(\S+)/i))){logging.servers.push(m[1]);logging.nodes.push(st);return true;}
      if(/^snmp-agent\b/i.test(t)){var snmp=group('system','snmp','snmp','SNMP management',{status:'Configured'},st);if((m=t.match(/^snmp-agent sys-info location\s+(.+)$/i)))snmp.summary.location=name(m[1]);if((m=t.match(/^snmp-agent sys-info contact\s+(.+)$/i)))snmp.summary.contact=name(m[1]);if((m=t.match(/^snmp-agent target-host\b.*?\baddress\s+(?:udp-domain\s+)?(\S+)/i)))snmp.summary.destinations=joined(unique((snmp.summary.destinations?snmp.summary.destinations.split(', '):[]).concat(m[1])),'');return true;}
      if(/^(?:undo )?(?:stp|lldp)\b/i.test(t)){var kind=/^(?:undo )?stp\b/i.test(t)?'spanning-tree':'lldp',g=group('switching',kind,kind,kind==='lldp'?'LLDP':'Spanning tree',{kind:kind,status:'Configured'},st);g.commands=g.commands||[];g.commands.push(t);g.summary.settings=g.commands.join('; ');if((m=t.match(/^stp mode\s+(\S+)$/i)))g.summary.mode=m[1];if((m=t.match(/^stp priority\s+(\d+)$/i)))g.summary.priority=m[1];return true;}
      if(/^hwtacacs-server\b|^radius-server\b/i.test(t)){var auth=group('identities','authentication','authentication','Authentication settings',{kind:'Authentication settings',status:'Configured'},st);var ip=w.find(function(x){return C.ipv4(x)!==null||C.ipv6(x);});if(ip)auth.summary.server=joined(unique((auth.summary.server?auth.summary.server.split(', '):[]).concat(ip)),'');return true;}
      if(/^(?:undo )?(?:user-interface|stelnet server|telnet server|ssh (?:server|user|authentication-type)|http (?:secure-)?server|dhcp enable|header)\b/i.test(t)){own(system,st);return true;}
      return false;
    }
    function vlanCommand(v,st,attach){remember(v,st);
      var t=st.text,m;if(attach)own(v,st);
      if((m=t.match(/^name\s+(.+)/i)))v.summary.vlanName=name(m[1]);
      else if((m=t.match(/^description\s+(.+)/i)))v.summary.comment=name(m[1]);
      else if((m=t.match(/^(no )?(untagged|tagged)\s+(.+)/i))){var names=portNames(m[3]),set=m[2].toLowerCase()==='tagged'?v.tagged:v.untagged;names.forEach(function(n){if(m[1])set.delete(n);else {set.add(n);port(n,true);}});}
      else if(/^voice$/i.test(t))v.summary.voice='Enabled';
      else if(/^no voice$/i.test(t))v.summary.voice='Disabled';
      else if(/^shutdown|^disable$/i.test(t))v.summary.status='Disabled';
      else if(/^no shutdown|^enable$/i.test(t))v.summary.status='Enabled';
      else if(/^(?:ip|ipv6) address\b|^no (?:ip|ipv6) address\b|^ip helper-address\b|^(?:ip access-group|ipv6 traffic-filter|apply access-list)\b/i.test(t)){var portName=ciscoNames?'Vlan'+v.name:'VLAN '+v.name;if(/^no (?:ip|ipv6) address/i.test(t)&&!ports.has(portName.toLowerCase()))return;var p=port(portName,true);interfaceCommand(p,st,false);if(/^ip helper-address/i.test(t)&&attach)makeRelay(p,st,p.helpers);}
    }
    function staticRoute(st,defaultVRF){
      var w=tokens(st.text),v6=w[0].toLowerCase()==='ipv6',at=2,vrf=defaultVRF||'',destination='',mask='',gateway='',iface='',distance='',metric='',routeName='';
      if(w[at]&&/^(?:vrf|vpn-instance)$/i.test(w[at])){vrf=w[at+1]||'';at+=2;}
      destination=w[at++]||'';if(!destination.includes('/')&&!v6&&C.ipv4(w[at])!==null)mask=w[at++];else if(huawei&&!destination.includes('/')&&/^\d{1,3}$/.test(w[at]||''))mask=w[at++];
      var a=address(destination,mask,true),next=w[at++]||'';
      if(C.ipv4(next)!==null||C.ipv6(next))gateway=next;else if(/^(?:null0|reject|blackhole|discard)$/i.test(next)){iface=next;gateway='Discard traffic';}else {iface=next;if(C.ipv4(w[at])!==null||C.ipv6(w[at]))gateway=w[at++];}
      if(/^\d+$/.test(w[at]||''))distance=w[at++];
      for(;at<w.length;at++){if(w[at].toLowerCase()==='vrf')vrf=w[++at]||vrf;else if(w[at].toLowerCase()==='metric')metric=w[++at]||'';else if(/^(?:distance|preference)$/i.test(w[at]))distance=w[++at]||'';else if(w[at].toLowerCase()==='name'||huawei&&w[at].toLowerCase()==='description')routeName=w[++at]||'';}
      var obj=group('routes','static-route','static '+st.line,routeName||'Route to '+(a.network||destination),{routeType:'Static route',destination:a.network||destination,gateway:gateway||'Not specified',interface:iface||'Not specified',vrf:vrf,administrativeDistance:distance||'Not specified',metric:metric||'Not specified',ipVersion:v6?'IPv6':'IPv4',status:'Configured'},st);obj.interface=iface;
    }
    function poolCommand(obj,st){
      own(obj,st);var t=st.text,m,w=tokens(t);
      if((m=t.match(/^(?:network|net)\s+(\S+)(?:\s+(\S+))?/i))){var a=address(m[1],m[2],true);obj.summary.network=a.network||m[1];obj.summary.mask=a.mask;}
      else if((m=t.match(/^range\s+(\S+)\s+(\S+)/i))){obj.ranges=obj.ranges||[];obj.ranges.push(m[1]+' to '+m[2]);obj.summary.start=obj.summary.start||m[1];obj.summary.end=m[2];obj.summary.ranges=obj.ranges.join(', ');}
      else if((m=t.match(/^default-router\s+(.+)/i)))obj.summary.gateway=name(m[1]);
      else if((m=t.match(/^dns-server\s+(.+)/i)))obj.summary.dns=name(m[1]).replace(/\s+/g,', ');
      else if((m=t.match(/^domain-name\s+(.+)/i)))obj.summary.domain=name(m[1]);
      else if((m=t.match(/^lease\s+(.+)/i))){obj.summary.lease=m[1];if(/^\d+$/.test(w[1]||''))obj.summary.leaseMinutes=String(Number(w[1])*1440+Number(w[2]||0)*60+Number(w[3]||0));else if(/^\d+:\d{2}:\d{2}$/.test(w[1]||'')){var tm=w[1].split(':').map(Number);obj.summary.leaseMinutes=String(tm[0]*60+tm[1]+tm[2]/60);}}
      else if((m=t.match(/^host\s+(\S+)(?:\s+(\S+))?/i)))obj.summary.reservation=address(m[1],m[2],true).ip||m[1];
      else if((m=t.match(/^(?:hardware-address|client-identifier)\s+(.+)/i)))obj.summary.client=m[1];
      else if(/^enable$/i.test(t))obj.summary.status='Enabled';else if(/^disable|^shutdown$/i.test(t))obj.summary.status='Disabled';
    }
    function contextHeader(st){
      var t=st.text,m;
      if((m=t.match(/^interface\s+(?:range\s+)?(.+)/i))){
        var spec=name(m[1]),names;if(/^vlan\s+\d+$/i.test(spec))names=[ciscoNames?'Vlan'+spec.split(/\s+/)[1]:'VLAN '+spec.split(/\s+/)[1]];else if(/^lag\s+\d+$/i.test(spec))names=[spec];else names=portNames(spec.replace(/([A-Za-z][A-Za-z-]*)\s+(?=\d)/g,'$1'));
        var ps=names.map(function(n){return port(n,false);});if(!ps.length)return null;own(ps[0],st);ps.forEach(function(p){remember(p,st);p.derived=false;});return {type:'interface',objects:ps,indent:st.indent};
      }
      if((m=t.match(/^vlan\s+([\d, -]+)$/i))){var vs=expand(m[1],true).map(function(id){return vlan(id,false);});if(!vs.length)return null;own(vs[0],st);vs.forEach(function(v){remember(v,st);v.derived=false;v.declared=true;});return {type:'vlan',objects:vs,indent:st.indent};}
      if((m=t.match(/^(?:ip|ipv6|mac) access-list\s+(?:(standard|extended)\s+)?(.+)/i))){var acl=group('security','access-list','acl '+name(m[2]),name(m[2]),{kind:'Access control list',aclType:(t.split(/\s+/)[0].toUpperCase())+' '+(m[1]||'ACL'),entries:'0',status:'Configured'},st);acl.ruleLines=acl.ruleLines||[];return {type:'acl',objects:[acl],indent:st.indent};}
      if((m=t.match(/^(?:ip dhcp pool|dhcp-server pool)\s+(.+)/i))){var pool=group('network','dhcppool','pool '+name(m[1]),name(m[1]),{kind:'DHCP pool',status:'Configured',vrf:''},st);return {type:'pool',objects:[pool],indent:st.indent};}
      if((m=t.match(/^dhcp-server\s+vrf\s+(.+)/i))){var settings=group('network','dhcp-settings','server '+name(m[1]),'DHCP server / '+name(m[1]),{kind:'DHCP server',vrf:name(m[1]),status:'Configured'},st);return {type:'dhcp-server',objects:[settings],indent:st.indent};}
      if((m=t.match(/^router\s+(rip|ospf|ospfv3|bgp|eigrp|isis)(?:\s+(.+))?/i))){var router=group('routes','dynamic-routing',t,'Routing: '+m[1].toUpperCase()+(m[2]?' '+m[2]:''),{routeType:'Dynamic routing configuration',protocol:m[1].toUpperCase(),process:m[2]||'',status:'Configured'},st);router.networks=router.networks||[];router.neighbors=router.neighbors||[];return {type:'router',objects:[router],indent:st.indent};}
      if((m=t.match(/^vsf member\s+(\d+)/i))){var stack=group('switching','stack','vsf '+m[1],'VSF member '+m[1],{kind:'Stack member',member:m[1],technology:'VSF',status:'Configured'},st);stack.links=stack.links||[];return {type:'stack',objects:[stack],indent:st.indent};}
      if((m=t.match(/^(?:monitor|mirror) session\s+(\S+)/i))){var mirror=group('switching','mirror','mirror '+m[1],'Mirror session '+m[1],{kind:'Port mirroring',session:m[1],status:'Configured'},st);return {type:'mirror',objects:[mirror],indent:st.indent};}
      if(/^(?:oobm)$/i.test(t)){var mgmt=port('OOBM',false);own(mgmt,st);return {type:'interface',objects:[mgmt],indent:st.indent};}
      if((m=t.match(/^(?:vrf (?:context|definition|instance)|ip vrf|ip vpn-instance)\s+(\S+)/i))){var vr=group('switching','vrf','vrf '+m[1],'VRF '+m[1],{kind:'Virtual routing context',vrf:m[1],status:'Configured'},st);return {type:'vrf',objects:[vr],indent:st.indent};}
      return null;
    }
    statements.slice(activeStart).forEach(function(st){
      var t=st.text,m,w=tokens(t);if(!t||st.terminal||/^[!;#]/.test(t)||/^Current configuration\s*:/i.test(t))return;
      if(/^(?:exit|exit-vlan-config|end)$/i.test(t)||huawei&&/^(?:quit|return)$/i.test(t)){var ended=contexts.pop();if(ended&&ended.objects[0])own(ended.objects[0],st);if(/^(?:end|return)$/i.test(t))contexts=[];return;}
      if(/^(?:configure terminal|conf t|write memory|copy running-config startup-config)$/i.test(t)){own(system,st);return;}
      while(contexts.length&&st.indent<=contexts[contexts.length-1].indent)contexts.pop();
      var ctx=contexts[contexts.length-1];
      if(ctx&&ctx.type==='dhcp-server'&&(m=t.match(/^pool\s+(.+)/i))){var pool=group('network','dhcppool','pool '+ctx.objects[0].summary.vrf+' '+name(m[1]),name(m[1]),{kind:'DHCP pool',status:'Configured',vrf:ctx.objects[0].summary.vrf},st);contexts.push({type:'pool',objects:[pool],indent:st.indent});return;}
      var header=contextHeader(st);if(header){contexts.push(header);return;}
      if(ctx){
        if(ctx.type==='interface'){ctx.objects.forEach(function(p,index){interfaceCommand(p,st,index===0);});return;}
        if(ctx.type==='vlan'){ctx.objects.forEach(function(v,index){vlanCommand(v,st,index===0);});return;}
        if(ctx.type==='pool'){poolCommand(ctx.objects[0],st);return;}
        if(ctx.type==='acl'){var acl=ctx.objects[0];own(acl,st);if(!/^remark\b|^\d+ remark\b/i.test(t))acl.ruleLines.push(secret(t)?'[Sensitive command omitted]':t);acl.summary.entries=String(acl.ruleLines.length);return;}
        if(ctx.type==='router'){var router=ctx.objects[0];own(router,st);if((m=t.match(/^network\s+(.+)/i)))router.networks.push(m[1]);if((m=t.match(/^neighbor\s+(\S+)/i)))router.neighbors=unique(router.neighbors.concat(m[1]));if((m=t.match(/^(?:router-id|bgp router-id)\s+(\S+)/i)))router.summary.routerId=m[1];if(/^enable$/i.test(t))router.summary.status='Enabled';router.summary.networks=router.networks.join(', ');router.summary.neighbors=router.neighbors.join(', ');return;}
        if(ctx.type==='stack'){var stack=ctx.objects[0];own(stack,st);if((m=t.match(/^type\s+(.+)/i)))stack.summary.model=m[1];if((m=t.match(/^link\s+(\S+)\s+(.+)/i)))stack.links.push('Link '+m[1]+': '+m[2]);stack.summary.links=stack.links.join('; ');return;}
        if(ctx.type==='mirror'){var mirror=ctx.objects[0];own(mirror,st);if((m=t.match(/^destination\s+(?:interface\s+)?(.+)/i)))mirror.summary.destination=m[1];if((m=t.match(/^source\s+(.+)/i)))mirror.summary.source=joined(unique((mirror.summary.source?[mirror.summary.source]:[]).concat(m[1])),'');if(/^enable$/i.test(t))mirror.summary.status='Enabled';return;}
        if(ctx.type==='dhcp-server'){own(ctx.objects[0],st);if(/^enable$/i.test(t)){ctx.objects[0].summary.status='Enabled';dhcpEnabled=ctx.objects[0].summary.vrf;}else if(/^disable$/i.test(t))ctx.objects[0].summary.status='Disabled';return;}
        if(ctx.type==='vrf'){if(/^(?:ip|ipv6) route\s+/i.test(t)){staticRoute(st,ctx.objects[0].summary.vrf);return;}own(ctx.objects[0],st);if((m=t.match(/^rd\s+(.+)/i)))ctx.objects[0].summary.routeDistinguisher=m[1];return;}
      }
      if(huawei&&huaweiGlobalCommand(st,t,w))return;
      if((m=t.match(/^hostname\s+(.+)/i))){b.meta.name=name(m[1]);system.summary.hostname=b.meta.name;own(system,st);}
      else if((m=t.match(/^version\s+(.+)/i))){b.meta.firmware=m[1];own(system,st);}
      else if((m=t.match(/^module\s+(\S+)\s+type\s+(\S+)/i))){var mod=group('switching','module','module '+m[1],'Module '+m[1],{kind:'Hardware module',module:m[1],model:m[2],status:'Configured'},st);}
      else if((m=t.match(/^trunk\s+(\S+)\s+(trk\d+)\s+(lacp|trunk)/i))){var aggregate=port(m[2],false);own(aggregate,st);aggregate.members=unique(aggregate.members.concat(portNames(m[1])));aggregate.summary.lagProtocol=m[3].toLowerCase()==='lacp'?'LACP':'Static';aggregate.members.forEach(function(n){port(n,true).summary.aggregate=aggregate.name;});}
      else if((m=t.match(/^no vlan\s+(.+)/i))){removedVLANs=unique(removedVLANs.concat(expand(m[1],true)));group('switching','configuration-change','removed-vlans','Removed VLAN commands',{kind:'Partial configuration change',removedVLANs:removedVLANs.join(', '),status:'Removal commands'},st);}
      else if(/^(?:ip|ipv6) route\s+/i.test(t))staticRoute(st);
      else if((m=t.match(/^ip default-gateway\s+(\S+)/i))){defaultGateway=m[1];group('routes','management-gateway','default-gateway','Management default gateway',{routeType:'Management default gateway',destination:'Management traffic',gateway:m[1],status:'Configured'},st);}
      else if((m=t.match(/^ip (?:dns server-address(?:\s+priority\s+\d+)?|name-server)\s+(.+)/i))){dns.servers=unique(dns.servers.concat(tokens(m[1]).filter(function(x){return C.ipv4(x)!==null||C.ipv6(x);})));dns.nodes.push(st);}
      else if((m=t.match(/^(?:(?:ip )?domain(?:-name| name)|dns domain)\s+(?:vrf\s+\S+\s+)?(.+)/i))){dns.domain=name(m[1]);dns.nodes.push(st);}
      else if((m=t.match(/^ip domain(?:-list| list)\s+(.+)/i))){dns.search.push(name(m[1]));dns.nodes.push(st);}
      else if((m=t.match(/^ip dhcp excluded-address\s+(.+)/i)))group('network','dhcp-exclusion','exclusion '+st.line,'DHCP excluded range',{kind:'DHCP excluded addresses',ranges:m[1],status:'Configured'},st);
      else if((m=t.match(/^access-list\s+(\S+)\s+(.+)/i))){var acl=group('security','access-list','acl '+m[1],m[1],{kind:'Access control list',aclType:'Numbered ACL',status:'Configured'},st);acl.ruleLines=acl.ruleLines||[];acl.ruleLines.push(m[2]);acl.summary.entries=String(acl.ruleLines.length);}
      else if(/^(?:no )?(?:spanning-tree|lldp|lacp|loop-protect|vlan dot1q tag native|vlan dot1Q tag native|vpc|vsf|stackwise|switch \d+ provision|errdisable|storm-control)\b/i.test(t)){
        var kind=/spanning-tree/i.test(t)?'spanning-tree':/lldp/i.test(t)?'lldp':/lacp/i.test(t)?'lacp':/loop-protect/i.test(t)?'loop-protection':/vsf|stackwise|switch \d+ provision/i.test(t)?'stack':'switching';var g=group('switching',kind,kind,{'spanning-tree':'Spanning tree',lldp:'LLDP',lacp:'LACP','loop-protection':'Loop protection',stack:'Stack settings',switching:'Switching settings'}[kind],{kind:kind,status:'Configured'},st);g.commands=g.commands||[];g.commands.push(t);g.summary.settings=g.commands.join('; ');if(/^spanning-tree priority\s+/i.test(t))g.summary.priority=w[w.length-1];if(/^spanning-tree mode\s+/i.test(t))g.summary.mode=w[w.length-1];if(/^vlan dot1q tag native$/i.test(t))b._nativeTagged=true;
      }
      else if(/^(?:ntp|sntp|timesync|clock timezone|time timezone|time daylight-time-rule)\b/i.test(t)){time.nodes.push(st);if((m=t.match(/^(?:ntp|sntp) server(?:\s+priority\s+\d+)?(?:\s+vrf\s+\S+)?\s+(\S+)/i)))time.servers=unique(time.servers.concat(m[1]));if((m=t.match(/^(?:clock timezone|time timezone)\s+(.+)/i)))time.summary.timezone=name(m[1]);if((m=t.match(/^timesync\s+(.+)/i)))time.summary.timeSource=m[1];if(/^ntp enable$/i.test(t))time.summary.status='Enabled';}
      else if((m=t.match(/^logging(?:\s+vrf\s+\S+)?(?:\s+host)?\s+((?:\d+\.){3}\d+|[0-9a-f:]{4,}|\S+\.\S+)(?:\s|$)/i))){logging.servers.push(m[1]);logging.nodes.push(st);}
      else if((m=t.match(/^password\s+(manager|operator)(?:\s+user-name\s+("[^"]*"|\S+))?/i))){group('identities','user','account '+m[1]+' '+(m[2]||''),m[2]?name(m[2]):m[1]+' account',{kind:'User',role:m[1],authMethod:'Local credential configured',status:'Configured'},st);}
      else if((m=t.match(/^(?:user|username|local-user)\s+(\S+)(.*)/i))){var rest=m[2],account=group('identities','user','user '+name(m[1]),name(m[1]),{kind:'User',status:'Configured'},st);if((m=rest.match(/\b(?:group|role)\s+(\S+)/i)))account.summary.groups=m[1];if((m=rest.match(/\bprivilege\s+(?:level\s+)?(\d+)/i)))account.summary.privilege=m[1];if(account.summary.authMethod!=='Local credential configured')account.summary.authMethod=/password|secret/i.test(rest)?'Local credential configured':'Not specified';}
      else if(/^aaa\b|^(?:radius|tacacs)(?:-server)?\b/i.test(t)){var auth=group('identities','authentication','authentication','Authentication settings',{kind:'Authentication settings',status:'Configured'},st);var ip=w.find(function(x){return C.ipv4(x)!==null||C.ipv6(x);});if(ip)auth.summary.server=joined(unique((auth.summary.server?auth.summary.server.split(', '):[]).concat(ip)),'');}
      else if(/^snmp-server|^snmpv3\b/i.test(t)){var snmp=group('system','snmp','snmp','SNMP management',{status:'Configured'},st);if((m=t.match(/(?:system-location|\blocation)\s+([\s\S]+)/i)))snmp.summary.location=name(m[1]).replace(/\s+/g,' ');if((m=t.match(/\bcontact\s+"([^"]*)"/i)))snmp.summary.contact=m[1];if((m=t.match(/^snmp-server host\s+(\S+)/i)))snmp.summary.destinations=joined(unique((snmp.summary.destinations?snmp.summary.destinations.split(', '):[]).concat(m[1])),'');}
      else if(/^ip routing$|^no ip routing$|^ip ssh\b|^(?:no )?(?:ssh server|https-server|web-management|tftp|autorun|console|service|enable secret|enable password|password manager|banner|line |boot |crypto |ip http)\b/i.test(t)||arista&&/^(?:no )?(?:management (?:api|ssh|telnet|console)|daemon|transceiver)\b/i.test(t)){own(system,st);if(/^ip routing$|^no ip routing$/i.test(t))system.summary.ipRouting=/^no /i.test(t)?'Disabled':'Enabled';}
    });
    if(vendor==='aruba-instant-on'){var ionVersion=source.match(/^vInstantOn_1960_([^\r\n]+)/im),ionModel=source.match(/^SKU Description "([^"]+)"/im);if(ionVersion)b.meta.firmware=ionVersion[1];if(ionModel)b.meta.model=ionModel[1];b.note('Instant On 1960 explicit port, VLAN and aggregation settings are interpreted. Omitted ports are included only where the model and evidenced member type establish their layout. Implicit configuration defaults are not inferred.');}
    var version=source.match(/(?:!Version ArubaOS-CX\s+|Created on release\s+#)([^\r\n]+)/i);if(version)b.meta.firmware=version[1].trim();
    // A show-version banner provides a patch release that 'version 16.9' omits.
    if(arista){var eosDevice=source.match(/^!\s*device:\s*(\S+)\s*\(([^,()]+),\s*EOS-([^\s)]+)\)/im);if(eosDevice){b.meta.model=eosDevice[2].trim();b.meta.firmware=eosDevice[3];if(!b.meta.name)b.meta.name=eosDevice[1];}}
    if(huawei){var vrpVersion=source.match(/^!Software Version\s+(\S+)/im);if(vrpVersion)b.meta.firmware=vrpVersion[1];b.note('Huawei VRP views are interpreted for interfaces, VLANs, aggregation, routes, DNS, time, logging and SNMP. Other commands remain in original fields. VRP defaults that are not exported are not inferred.');}
    if(vendor==='cisco'){var iosVersion=source.match(/^Cisco IOS(?: XE)? Software[^\r\n]*?\bVersion\s+([^\s,]+)/im);if(iosVersion)b.meta.firmware=iosVersion[1];}
    var hardware=source.match(/^;\s+(\S+) Configuration Editor/i);if(hardware)b.meta.model=hardware[1];
    if(!b.meta.name){var prompt=source.match(/^([^\s>#]+)#\s*(?:sh(?:ow)?\s+run(?:ning-config)?)?\s*$/im);if(prompt)b.meta.name=prompt[1];}
    if(vendor==='aruba-instant-on'&&!delta){
      var skuStatement=statements.find(function(st){return /^SKU Description /i.test(st.text);}),unitStatements=new Map(),observedUnits=new Set();
      statements.forEach(function(st){var match=st.text.match(/^unit-type unit (\d+) network (\S+) uplink (\S+)/i);if(match)unitStatements.set(match[1],{network:match[2].toLowerCase(),uplink:match[3].toLowerCase(),statement:st});});
      ports.forEach(function(p){var match=p.name.match(/^(\d+)\/\d+$/);if(match)observedUnits.add(match[1]);});
      var model=b.meta.model||'',layout=model.match(/1960\s+(\d+)(G|XGT)\b.*?\s+(?:(\d+)XGT\s+)?(\d+)SFP\+/i);
      if(layout){var capacity=Number(layout[1])+Number(layout[3]||0)+Number(layout[4]),network=layout[2].toUpperCase()==='G'?'gi':'te';
        // The SKU identifies the primary unit. Other members must be evidenced by port commands and matching unit types.
        observedUnits.add('1');var primary=unitStatements.get('1');
        observedUnits.forEach(function(unit){var descriptor=unitStatements.get(unit);if(unit!=='1'&&(network!=='te'||capacity!==16||!descriptor||!primary||descriptor.network!==primary.network||descriptor.uplink!==primary.uplink))return;if(descriptor&&descriptor.network!==network)return;
          for(var number=1;number<=capacity;number++){var id=unit+'/'+number;if(ports.has(id.toLowerCase()))continue;var inferred=port(id,true);inferred.notes.push('No explicit configuration is present for this port. The port is included from the model layout; omitted default settings are unknown.');if(skuStatement)remember(inferred,skuStatement);if(descriptor)remember(inferred,descriptor.statement);}
        });
      }
    }
    // VLANs configured on an SVI or an explicit port command also appear in the VLAN inventory.
    if(huawei)ports.forEach(function(p){if(p.summary.portMode==='Trunk'&&!p.allowed){p.allowed={type:'set',set:new Set()};p.huaweiUnlisted=true;p.notes.push('No allow-pass VLAN list is exported for this trunk. VRP trunks do not carry every VLAN by default, so no tagged VLANs are inferred.');}});
    ports.forEach(function(p){if(p.summary.vlan)vlan(p.summary.vlan,true);[p.accessVLAN,p.native,p.summary.voiceVLAN].filter(function(v){return /^\d+$/.test(v);}).forEach(function(v){vlan(v,true);});if(p.allowed&&p.allowed.type==='set')p.allowed.set.forEach(function(id){vlan(id,true);});});
    removedVLANs.forEach(function(id){vlans.delete(id);});
    // AOS-Switch membership is VLAN-oriented. A trunk in that syntax is an aggregate link.
    vlans.forEach(function(v){v.tagged.forEach(function(n){port(n,true).tagged.add(v.name);});v.untagged.forEach(function(n){port(n,true).untagged.add(v.name);});});
    ports.forEach(function(p){
      if(p.summary.portMode==='Access'||(!p.summary.portMode&&p.accessVLAN)){if(p.accessVLAN)p.untagged.add(p.accessVLAN);}
      if(p.summary.portMode==='Trunk'||p.allowed){p.summary.portMode='Trunk';var native=p.native||'';if(native&&!p.nativeTagged&&!b._nativeTagged)p.untagged.add(native);var ids=p.allowed&&p.allowed.type==='set'?Array.from(p.allowed.set):p.allowed&&p.allowed.type==='unknown'?[]:Array.from(vlans.keys()).filter(function(id){return !p.allowed||p.allowed.type!=='except'||!p.allowed.set.has(id);});ids.forEach(function(id){if(id!==native||p.nativeTagged||b._nativeTagged)p.tagged.add(id);});p.summary.nativeVLAN=native;p.summary.nativeTagged=native?(p.nativeTagged||b._nativeTagged?'Tagged':'Untagged'):'';p.summary.allowedVLANs=!p.allowed?'Not explicitly limited':p.allowed.type==='all'?'All VLANs':p.allowed.type==='unknown'?'Prior allowed list unavailable'+(p.allowed.add.size?'; add: '+Array.from(p.allowed.add).join(', '):'')+(p.allowed.remove.size?'; remove: '+Array.from(p.allowed.remove).join(', '):''):p.allowed.type==='except'?'All except '+Array.from(p.allowed.set).join(', '):Array.from(p.allowed.set).join(', ')||'None';}
      if(!p.summary.portMode&&(p.tagged.size||p.untagged.size))p.summary.portMode=p.tagged.size?'Tagged / untagged':'Untagged';
      if(!p.summary.nativeVLAN&&p.untagged.size===1)p.summary.nativeVLAN=Array.from(p.untagged)[0];
      if(p.summary.voiceVLAN&&/^\d+$/.test(p.summary.voiceVLAN))p.tagged.add(p.summary.voiceVLAN);
      if(p.summary.aggregate){var ag=ports.get(p.summary.aggregate.toLowerCase());if(ag){ag.members=unique(ag.members.concat(p.name));p.tagged=new Set(Array.from(p.tagged).concat(Array.from(ag.tagged)));p.untagged=new Set(Array.from(p.untagged).concat(Array.from(ag.untagged)));if(!p.summary.portMode&&ag.summary.portMode)p.summary.portMode=ag.summary.portMode;if(!p.summary.nativeVLAN&&ag.summary.nativeVLAN)p.summary.nativeVLAN=ag.summary.nativeVLAN;if(!p.summary.allowedVLANs&&ag.summary.allowedVLANs)p.summary.allowedVLANs=ag.summary.allowedVLANs;p.notes.push('VLAN membership is inherited from aggregate '+ag.name+'; its member configuration is shown separately.');}}
    });
    // Run aggregate inheritance after all aggregate VLAN commands have been finalized.
    ports.forEach(function(p){if(!p.summary.aggregate)return;var ag=ports.get(p.summary.aggregate.toLowerCase());if(!ag)return;p.tagged=new Set(Array.from(p.tagged).concat(Array.from(ag.tagged)));p.untagged=new Set(Array.from(p.untagged).concat(Array.from(ag.untagged)));if(!p.summary.allowedVLANs)p.summary.allowedVLANs=ag.summary.allowedVLANs;if(!p.summary.nativeVLAN)p.summary.nativeVLAN=ag.summary.nativeVLAN;if(!p.summary.portMode||p.summary.portMode==='Switched')p.summary.portMode=ag.summary.portMode;});
    ports.forEach(function(p){p.tagged.forEach(function(id){var v=vlans.get(id);if(v)v.tagged.add(p.name);});p.untagged.forEach(function(id){var v=vlans.get(id);if(v)v.untagged.add(p.name);});});
    // Fixed hardware layouts only. Member-specific models prevent mixed-stack assumptions.
    var hardwareMembers=new Map(),hardwareMember='';
    statements.forEach(function(st){var m=st.text.match(/^(?:vsf )?member\s+(\d+)/i);if(m)hardwareMember=m[1];else if((m=st.text.match(/^type\s+(jl\w+)/i))&&hardwareMember)hardwareMembers.set(hardwareMember,m[1].toUpperCase());else if((m=st.text.match(/^module\s+(\d+)\s+type\s+(jl\w+)/i)))hardwareMembers.set(m[1],m[2].toUpperCase());});
    var fixedLayouts={JL253A:[24,4,'SFP+'],JL254A:[48,4,'SFP+'],JL255A:[24,4,'SFP+'],JL256A:[48,4,'SFP+'],JL258A:[8,2,'SFP+'],JL259A:[24,4,'SFP'],JL260A:[48,4,'SFP'],JL261A:[24,4,'SFP'],JL262A:[48,4,'SFP'],JL727B:[48,4,'SFP+']};
    ports.forEach(function(p){var m=p.name.match(/^(?:(\d+)\/)?(?:1\/)?(\d+)$/);if(!m||/VLAN|aggregate|loopback/i.test(p.summary.interfaceType||''))return;var unit=m[1]||'1',number=Number(m[2]),sku=hardwareMembers.get(unit)||(!m[1]?String(b.meta.model||'').toUpperCase():''),layout=fixedLayouts[sku],form='',rate='';
      if(layout&&number>=1&&number<=layout[0]+layout[1]){form=number<=layout[0]?'RJ45':layout[2];rate=form==='SFP+'?'10G':'1G';}
      if(vendor==='aruba-instant-on'&&typeof capacity!=='undefined'&&capacity&&number>=1&&number<=capacity){var descriptor=unitStatements.get(unit),primary=unitStatements.get('1');if(unit==='1'||network==='te'&&capacity===16&&descriptor&&primary&&descriptor.network===primary.network&&descriptor.uplink===primary.uplink){var ion=String(b.meta.model).match(/1960\s+(\d+)(G|XGT)\b.*?\s+(?:(\d+)XGT\s+)?(\d+)SFP\+/i);if(ion){form=number<=Number(ion[1])+Number(ion[3]||0)?'RJ45':'SFP+';rate=number<=Number(ion[1])&&ion[2].toUpperCase()==='G'?'1G':'10G';sku=b.meta.model;}}}
      if(form){p.summary.portConnector=form;p.summary.portCapacity=rate;p.summary.portIdentification='Model layout: '+sku;}
    });
    var interfaceRecords=new Map(),vlanRecords=new Map();
    ports.forEach(function(p){
      if(p.huaweiUnlisted&&!p.allowed.set.size)p.summary.allowedVLANs='Not listed in export';
      p.summary.untaggedVLANs=Array.from(p.untagged).join(', ');p.summary.taggedVLANs=Array.from(p.tagged).join(', ');if(!p.summary.allowedVLANs&&p.tagged.size)p.summary.allowedVLANs=unique(Array.from(p.tagged).concat(Array.from(p.untagged))).join(', ');
      if(!p.summary.voiceVLAN){var voice=Array.from(p.tagged).concat(Array.from(p.untagged)).filter(function(id){return vlans.has(id)&&vlans.get(id).summary.voice==='Enabled';});p.summary.voiceVLAN=unique(voice).join(', ');}
      if(p.helpers.length)p.summary.dhcpRelay=p.helpers.join(', ');
      if(p.acl.length)p.summary.accessLists=p.acl.join(', ');
      if(p.stp.length)p.summary.spanningTree=p.stp.join('; ');
      if(p.members.length)p.summary.members=unique(p.members).join(', ');
      if(p.addresses.length){p.summary.mode='Static';if(p.dynamic&&p.dynamic.length)p.notes.push('Static addresses are configured alongside '+unique(p.dynamic).join(', ')+'. Static addressing takes precedence for AOS-CX IPv4. Dynamic lease values are unavailable in a configuration export.');}
      else if(p.dynamic&&p.dynamic.length){p.summary.mode=unique(p.dynamic).join(', ');p.summary.addressSource='Dynamic address unavailable in configuration export';}
      var r=b.record('interfaces',p.summary.interfaceType==='VLAN interface'?'vlan-interface':p.summary.interfaceType==='Link aggregation'?'aggregate':p.summary.interfaceType==='Management'?'management':'switch-port',p.name,'global',p.node,p.summary);r.derived=p.derived||!p.node._entries.length;r.sourceFieldKeys=p.sourceFieldKeys||[];r.notes=r.notes.concat(p.notes);interfaceAddresses(r,p.addresses);r.references.vlans=unique(Array.from(p.tagged).concat(Array.from(p.untagged),p.summary.vlan?[p.summary.vlan]:[]));r.references.interfaces=unique(p.members.concat(p.summary.aggregate?[p.summary.aggregate]:[]));r.members=unique(p.members);interfaceRecords.set(p.name.toLowerCase(),r);
      if(p.derived&&!p.node._entries.length)r.notes.push('This interface is identified by VLAN or aggregate membership. Parameters absent from the export remain unspecified.');
      if(p.summary.vlan){var v=vlans.get(p.summary.vlan);if(v){v.addresses=p.addresses;v.svi=r;}}
      if(p.members.length){var link=b.record('links','interface-bundle',p.name,'global',null,{section:'bundles',kind:/^Trk/i.test(p.name)?'TRK aggregation':'Link aggregation',interfaces:unique(p.members).join(', '),protocol:p.summary.lagProtocol||'Not specified',members:unique(p.members).join(', '),nativeVLAN:p.summary.nativeVLAN,taggedVLANs:p.summary.taggedVLANs,untaggedVLANs:p.summary.untaggedVLANs,status:'Configured'});link.derived=true;link.relatedRecordId=r.id;link.members=unique(p.members);link.references.interfaces=[r.id].concat(link.members);}
    });
    vlans.forEach(function(v){var s=Object.assign({},v.summary,{name:v.name,displayName:'VLAN '+v.name+(v.summary.vlanName?' / '+v.summary.vlanName:''),ports:unique(Array.from(v.untagged).concat(Array.from(v.tagged))).join(', '),taggedPorts:Array.from(v.tagged).join(', '),untaggedPorts:Array.from(v.untagged).join(', '),ip:v.addresses.map(function(a){return a.ip;}).join(', '),network:v.addresses.map(function(a){return a.network;}).filter(Boolean).join(', ')}),r=b.record('vlans','vlan',v.name,'global',v.node,s);r.derived=v.derived||!v.node._entries.length;r.declared=!v.derived&&(v.node._entries.length>0||!!v.declared);r.sourceFieldKeys=v.sourceFieldKeys||[];r.references.interfaces=unique(Array.from(v.untagged).concat(Array.from(v.tagged),v.svi?[v.svi.id]:[]));r.members=unique(Array.from(v.untagged).concat(Array.from(v.tagged)));vlanRecords.set(v.name,r);if(v.derived)r.notes.push('The VLAN is referenced by an interface configuration. A separate VLAN declaration is absent from the supplied file.');});
    groups.forEach(function(g){var r=b.record(g.category,g.family,g.name,'global',g.node,g.summary);r.notes=r.notes.concat(g.notes);if(g.family==='dynamic-routing')r.notes.push('These are routing protocol settings. Learned routes and neighbor state are unavailable in a configuration export.');if(g.family==='access-list'){r.notes.push('This is a switch access control list. It is not a zone-based firewall rule; attachment direction and interface bindings determine where it applies.');r.summary.rules=g.ruleLines?g.ruleLines.join('; '):'';r.aclEntries=(g.ruleLines||[]).map(function(line,index){var match=line.match(/^(?:(\d+)\s+)?(permit|deny)\s+(.+)$/i);return {order:index+1,sequence:match&&match[1]||'',action:match?match[2].toLowerCase()==='permit'?'Allow':'Deny':'Other / unparsed',match:match?match[3]:line,command:line};});r.aclBindings=[];var bindings=[];ports.forEach(function(p){p.acl.forEach(function(a){if(a.startsWith(g.name+' (')){bindings.push(p.name);r.aclBindings.push({interface:p.name,direction:/\(in\)$/.test(a)?'Inbound':'Outbound'});}});});r.summary.interfaces=bindings.join(', ');r.references.interfaces=bindings;}if(g.interface&&g.interface!=='Not specified')r.references.interfaces=[g.interface];if(g.members.length){r.members=g.members;r.summary.members=g.members.join(', ');}if(g.family==='dhcppool'&&dhcpEnabled===g.summary.vrf&&g.summary.status==='Configured')r.summary.status='Enabled';});
    relay.forEach(function(g){var r=b.record('network','dhcp-relay',g.name,'global',g.node,{kind:'DHCP relay',interface:g.interface,servers:g.servers.join(', '),relayServers:g.servers.join(', '),status:'Configured'});r.references.interfaces=[g.interface];});
    if(dns.nodes.length){var dn=node();dns.nodes.forEach(function(s){dn._entries=dn._entries.concat(s._entries);});b.record('network','dns','DNS settings','global',dn,{primary:dns.servers[0]||'',secondary:dns.servers[1]||'',servers:dns.servers.join(', '),additionalDNS:dns.servers.slice(2).join(', '),domain:dns.domain,searchDomains:unique(dns.search).join(', '),status:'Configured'});}
    if(time.nodes.length){var tn=node();time.nodes.forEach(function(s){tn._entries=tn._entries.concat(s._entries);});b.record('system','time','Time synchronization','global',tn,Object.assign(time.summary,{ntpServers:time.servers.join(', ')}));}
    if(logging.nodes.length){var ln=node();logging.nodes.forEach(function(s){ln._entries=ln._entries.concat(s._entries);});b.record('system','logging','System logging','global',ln,{destinations:unique(logging.servers).join(', '),status:'Configured'});}
    if(system.node===undefined)system.node=node();
    if(system.nodes.length){system.nodes.forEach(function(s){system.node._entries=system.node._entries.concat(s._entries);});}
    if(system.node._entries.length)b.record('system','device',b.meta.name||'Device settings','global',system.node,Object.assign(system.summary,{model:b.meta.model,firmware:b.meta.firmware,configurationKind:b.meta.configurationKind}));
    connectParents(b);b.note('Only configured settings are shown. Link state, learned MACs, ARP, LLDP neighbors, dynamic routes and active DHCP leases are unavailable in a configuration file.');
    return b.finish([raw]);
  }

  // END CLI SWITCH ADAPTERS
const tok=s=>s.match(/"[^"]*"|\[[^\]]*\]|\S+/g)||[];
const cl=s=>String(s).replace(/^\[\s*|\s*\]$/g,'').replace(/"/g,'').trim();
const act=s=>/^(accept|allow|permit|pass)$/i.test(s)?'permit':s?'deny':'';
const ap=(o,k,v)=>o[k]=o[k]?o[k]+', '+v:v;
const E=()=>({ifaces:[],vlans:[],rules:[],routes:[],nat:[],objs:[],host:''});
const mk=n=>({name:n,desc:'',ip:'',state:'up',mode:'',vlan:'',notes:'',zone:'',parent:''});
const mkr=id=>({id,name:'',from:'',to:'',src:'',dst:'',svc:'',action:'',notes:''});

function pJ(L,pan){const d=E(),I={},R={},T={};
 for(const l of L){const w=tok(l.slice(4)),ix=k=>w.indexOf(k);
  if(!pan){
   if(w[0]=='system'&&w[1]=='host-name')d.host=cl(w[2]);
   else if(w[0]=='interfaces'&&w[1]){const i=I[w[1]]??=mk(w[1]);
    if(ix('description')>1)i.desc=cl(w.slice(ix('description')+1).join(' '));
    else if(ix('address')>1)ap(i,'ip',w[ix('address')+1]);
    else if(w[2]=='disable')i.state='down';
    else if(ix('interface-mode')>1)i.mode=w[ix('interface-mode')+1];
    else if(ix('members')>1)i.vlan=cl(w[ix('members')+1]||'')}
   else if(w[0]=='vlans'&&w[2]=='vlan-id')d.vlans.push({id:w[3],name:w[1]});
   else if(w[0]=='routing-options'&&w[2]=='route'&&ix('next-hop')>0)d.routes.push({dest:w[3],via:w[ix('next-hop')+1],iface:''});
   else if(w[0]=='security'&&w[1]=='policies'&&w[2]=='from-zone'&&w[6]=='policy'){
    const p=R[w[3]+w[5]+w[7]]??={...mkr(w[7]),from:w[3],to:w[5]},r=w.slice(8),v=cl(r[2]||'');
    if(r[0]=='match')ap(p,{'source-address':'src','destination-address':'dst',application:'svc'}[r[1]]||'notes',v);
    else if(r[0]=='then'){if(/^(permit|deny|reject)$/.test(r[1]))p.action=act(r[1]);else ap(p,'notes',r[1])}}
  }else{
   const h=ix('hostname'),r=ix('rules'),s=ix('static-route');
   if(w[0]=='deviceconfig'&&h>0)d.host=cl(w[h+1]);
   else if(r>0&&w[r-1]=='security'){const p=R[cl(w[r+1])]??=mkr(cl(w[r+1])),M={from:'from',to:'to',source:'src',destination:'dst',service:'svc',action:'action',application:'app',disabled:'off'};
    for(let i=r+2;i<w.length;i+=2){const f=M[w[i]],v=cl(w[i+1]||'');
     if(f=='action')p.action=act(v);else if(f=='off')p.off=v=='yes';else if(f=='app')ap(p,'notes','app: '+v);else if(f)ap(p,f,v)}}
   else if(w[0]=='network'&&w[1]=='interface'&&w[3]){const i=I[w[3]]??=mk(w[3]),k=w[4];
    if(k=='comment')i.desc=cl(w.slice(5).join(' '));
    else if(w.includes('ip')&&w.length>ix('ip')+1)ap(i,'ip',w[ix('ip')+1]);
    else if(k=='tag')i.vlan=w[5];else if(k)i.mode=k}
   else if(s>0){const p=T[w[s+1]]??={dest:'',via:'',iface:''},k=ix('destination'),n=ix('ip-address'),f=w.lastIndexOf('interface');
    if(k>0)p.dest=w[k+1];if(n>0)p.via=w[n+1];if(f>s+1)p.iface=w[f+1]}
  }}
 d.ifaces=Object.values(I);d.rules=Object.values(R);d.routes.push(...Object.values(T));return d}


  function isPANSet(s){return /^\s*set (?:rulebase|deviceconfig|network (?:interface|virtual-router)|vsys|device-group|shared)\b/m.test(s);}
  function parsePANSet(source,options){
    var b=new Builder('paloalto',source,options,'PAN-OS set commands');b.meta.partial=true;b.meta.configurationKind='Partial set-command interpretation';
    b.note('Set-command import maps core interfaces, security rules and static routes using ConfigLens. Remaining commands are retained. Use XML for broader semantic coverage, subinterface details and object resolution.');
    var scopes=new Map();source.split(/\r?\n/).forEach(function(line,i){if(!/^\s*set /.test(line))return;var normalized=line.trim(),m=normalized.match(/^set (vsys|device-group) ("[^"]+"|\S+) /),scope=m?m[1]+' '+cl(m[2]):'global';if(m)normalized='set '+normalized.slice(m[0].length);if(!scopes.has(scope))scopes.set(scope,[]);scopes.get(scope).push({line:line,normalized:normalized,index:i});});
    scopes.forEach(function(lines,scope){var d=pJ(lines.map(function(x){return x.normalized;}),true);if(d.host)b.meta.name=d.host;var available=[];
      function add(cat,family,name,summary,match){var n={children:[]},r=b.record(cat,family,name,scope,n,summary);available.push({r:r,n:n,match:match});return r;}
      d.ifaces.forEach(function(f){var r=add('interfaces','interface',f.name,{ip:f.ip,mode:f.mode,comment:f.desc,vlan:f.vlan,status:'Not specified'},function(w){return w[0]==='network'&&w[1]==='interface'&&cl(w[3])===f.name;});r.addresses=f.ip.split(', ').filter(Boolean).map(function(ip){return address(ip);});if(r.addresses.length)Object.assign(r.summary,r.addresses[0]);});
      d.rules.forEach(function(f){add('policies','security-rule',f.id,{sourceZone:f.from,destinationZone:f.to,source:f.src,destination:f.dst,service:f.svc,action:f.action==='permit'?'Allow':f.action?'Deny':'Not specified',status:f.off?'Disabled':'Not specified',comment:f.notes},function(w){var i=w.indexOf('rules');return i>0&&w[i-1]==='security'&&cl(w[i+1])===f.id;});});
      d.routes.forEach(function(f,i){add('routes','static-route',f.dest||'Route '+(i+1),{destination:f.dest,gateway:f.via,interface:f.iface},function(w){return w.includes('static-route')&&((w.includes('destination')&&w[w.indexOf('destination')+1]===f.dest)||(w.includes('ip-address')&&w[w.indexOf('ip-address')+1]===f.via));});});
      var other=add('other','set-commands','Additional set commands',{},function(){return true;});
      lines.forEach(function(x){var w=tok(x.normalized.slice(4)),owner=available.find(function(a){return a.match(w);});var e=b.entry(owner.n,'/set/'+encodeURIComponent(scope)+'/'+encodeURIComponent(owner.r.name)+'/line'+(x.index+1),'unrecognized-command',x.line);e._owner=owner.r;});
    });return b.finish();
  }
  function parseGeneric(source,options,isXML){
    var b=new Builder('generic',source,options,isXML?'Generic XML':'Generic JSON');b.meta.partial=true;b.note('Generic structured inspection. Values and nested sections are preserved; vendor-specific network semantics are not inferred.');
    if(isXML){var root=xml(source);flattenXML(b,root);
      function identityNodes(n,parentTag){var tag=String(n.tag||'').toLowerCase(),parent=String(parentTag||'').toLowerCase(),name=value(n,'username')||value(n,'Username')||value(n,'name')||value(n,'Name')||n.attrs&&n.attrs.name,account=/^(?:user|account|administrator|admin-user|local-user)$/.test(tag)||tag==='entry'&&/^(?:users|accounts|administrators|admin-users|local-users)$/.test(parent),group=/^(?:usergroup|user-group)$/.test(tag)||tag==='entry'&&/^(?:user-groups|usergroups)$/.test(parent),auth=/^(?:ldap|radius|tacacs|tacacs-server|ldap-server|radius-server|authentication|authentication-profile|saml|sso)$/.test(tag);
        if(account&&name){var admin=/admin/.test(tag+' '+parent);b.record('identities',admin?'administrator':'user',name,'global',n,{kind:admin?'Administrator':'User',role:value(n,'role')||value(n,'Role'),status:value(n,'status')||'Not specified'});return;}
        if(group&&name){var g=b.record('identities','user-group',name,'global',n,{kind:'Group'});g.members=values(n,'members/member').concat(values(n,'member'));g.summary.members=joined(g.members,'');return;}
        if(auth){b.record('identities','authentication',name||n.tag,'global',n,{kind:'Authentication settings',authMethod:n.tag,server:value(n,'server')||value(n,'address')||value(n,'ServerAddress'),port:value(n,'port')||value(n,'Port')});return;}
        (n.children||[]).forEach(function(c){identityNodes(c,n.tag);});
      }identityNodes(root,'');return b.finish([root]);}
    var data=JSON.parse(source);function visit(value,path,node){if(value&&typeof value==='object'){var entries=Object.entries(value);if(!entries.length)b.entry(node,path,'Value',Array.isArray(value)?'[]':'{}');entries.forEach(function(pair){visit(pair[1],path+'/'+pair[0],node);});}else b.entry(node,path,path.split('/').pop(),value===null?'null':String(value));}
    Object.entries(data&&typeof data==='object'?data:{Value:data}).forEach(function(pair){var n={children:[]};visit(pair[1],'/'+pair[0],n);b.record('other','structured',pair[0],'global',n);});
    function accountCollection(v,path,blocked){
      if(!v||typeof v!=='object')return;
      Object.entries(v).forEach(function(pair){var key=pair[0],value=pair[1],at=path+'/'+key,denied=blocked||/^(groups?|roles?|profiles?|permissions?|settings|defaults|polic(?:y|ies)|authentication|authorization|servers?|ldap|radius|tacacs|saml|sso|tokens?)$/i.test(key);
        if(!blocked&&/^(users?|administrators?|admin-users|local-users?|accounts?)$/i.test(key)&&value&&typeof value==='object'){
          Object.entries(value).forEach(function(member){var obj=member[1];if(!obj||typeof obj!=='object'||Array.isArray(obj))return;var keys=Object.keys(obj),identity=keys.find(function(k){return /^(name|username|user_name|login|account_name)$/i.test(k);}),evidence=keys.some(function(k){return /^(password|passwd|secret|phash|password_hash|encrypted_password|role|roles|privilege|class|accprofile|email|uid|shell|credentials|ssh_keys|authentication)$/i.test(k);});if(!evidence)return;var name=identity?String(obj[identity]):Array.isArray(value)?'':member[0];if(!name)return;var admin=/admin/i.test(key),r=b.record('identities',admin?'administrator':'user',name,'global',null,{kind:admin?'Administrator':'User',role:obj.role||obj.class||'',email:obj.email||'',status:obj.status===undefined?'Not specified':String(obj.status)}),prefix=at+'/'+member[0]+'/';b.entries.forEach(function(e){if(e.key.startsWith(prefix))e._owner=r;});});
        }else accountCollection(value,at,denied);
      });
    }accountCollection(data,'',false);
    function authCollections(v,path){if(!v||typeof v!=='object')return;Object.entries(v).forEach(function(pair){var key=pair[0],obj=pair[1],at=path+'/'+key;if(!obj||typeof obj!=='object')return;var group=/^(?:user[_-]?groups|local[_-]?groups)$/i.test(key),auth=/^(?:ldap|radius|tacacs|tacacsplus|saml|sso|authentication|authentication[_-]?profiles|authentication[_-]?servers)$/i.test(key);if(group||auth){var list=group||Array.isArray(obj)?Object.entries(obj):[[key,obj]];list.forEach(function(item){var value=item[1];if(!value||typeof value!=='object')return;var prefix=group||Array.isArray(obj)?at+'/'+item[0]+'/':at+'/',entries=b.entries.filter(function(e){return e.key.startsWith(prefix)&&(!e._owner||e._owner.category!=='identities');});if(!entries.length)return;var r=b.record('identities',group?'user-group':'authentication',value.name||value.username||item[0],'global',null,{kind:group?'Group':'Authentication settings',authMethod:group?'':key.toUpperCase(),server:typeof value.server==='string'?value.server:typeof value.address==='string'?value.address:'',port:value.port===undefined?'':String(value.port)});if(group){r.members=Array.isArray(value.members)?value.members.filter(function(x){return typeof x==='string';}):[];r.summary.members=joined(r.members,'');}entries.forEach(function(e){e._owner=r;});});}else authCollections(obj,at);});
    }authCollections(data,'');return b.finish();
  }

  function detect(input){
    if(typeof input!=='string')return false;
    var s=input.replace(/^\uFEFF/,'').trim();
    if(isPANSet(s))return true;
    if(detectStructuredSwitch(s)||(typeof detectSwitchCLI==='function'&&detectSwitchCLI(s)))return true;
    return s[0]==='<'||s[0]==='['||s[0]==='{'&&!/"format"\s*:\s*"sonicwall-config-studio"/.test(s)||/^#(?:config-version|conf_file_ver)/m.test(s)||/^\s*config\s+(?:system|firewall|vdom|global|router|vpn)\b/m.test(s);
  }
  function parse(input,options){
    options=options||{};if(input.length>36*1024*1024)throw new Error('The configuration exceeds the 25 MB limit.');var s=input.replace(/^\uFEFF/,'').trim();
    // A snapshot can contain vendor signatures in retained fields. Its schema
    // must take precedence over detection of the original CLI format.
    if(s[0]==='{'&&/"format"\s*:\s*"firewall-config-studio"/.test(s))return importJSON(s,options);
    if(isPANSet(s))return parsePANSet(input,options);
    var switchVendor=detectStructuredSwitch(s);if(switchVendor)return parseStructuredSwitch(input,options,switchVendor);
    switchVendor=typeof detectSwitchCLI==='function'?detectSwitchCLI(s):'';if(switchVendor)return parseSwitchCLI(input,options,switchVendor);
    if(s[0]==='{')return /"format"\s*:\s*"(?:firewall|sonicwall)-config-studio"/.test(s)?importJSON(s,options):parseGeneric(s,options,false);
    if(s[0]==='[')return parseGeneric(s,options,false);
    if(s[0]==='<'){var root=xml(s);if(root.tag==='config')return parsePaloAlto(input,options,root);if(['Configuration','Response','Request'].includes(root.tag))return parseSophos(input,options,root);return parseGeneric(s,options,true);}
    return parseFortiGate(input,options);
  }
  function exportJSON(model,redact){
    return JSON.stringify({format:'firewall-config-studio',version:C.VERSION,meta:model.meta,redacted:!!redact,scopeParents:model.scopeParents,coverage:model.coverage,entries:model.entries.map(function(e){return {key:e.key,base:e.base,value:C.redactValue(e.key,e.value,redact),recordId:e.recordId,position:e.position};}),records:model.records.map(function(r){var copy={};['id','category','family','index','scope','scopes','name','summary','matches','references','members','notes','addresses','parentId','aliases','derived','declared','zones','zoneBindings','relatedRecordId','excludedMembers','aclEntries','aclBindings','sourceFieldKeys'].forEach(function(k){if(r[k]!==undefined)copy[k]=r[k];});return copy;}),notes:['Core settings are interpreted by the detected vendor importer. Original fields remain available.']},null,2);
  }
  function importJSON(source,options){
    var obj;try{obj=JSON.parse(source);}catch(e){throw new Error('The Config Studio JSON is invalid.');}
    if(obj.format!=='firewall-config-studio'||!obj.meta||!Object.hasOwn(vendors,obj.meta.vendorId)||!Array.isArray(obj.entries)||!Array.isArray(obj.records))throw new Error('Unsupported JSON schema. Use a Config Studio snapshot or supported Meraki Dashboard switch JSON.');
    if(obj.entries.length>MAX_FIELDS||obj.records.length>MAX_FIELDS)throw new Error('The JSON exceeds the supported record limit.');
    var b=new Builder(obj.meta.vendorId,'',options,'Config Studio JSON'),ids=new Map();
    function strings(items,label){if(!Array.isArray(items)||items.some(function(v){return typeof v!=='string';}))throw new Error('Invalid JSON '+label+'.');return items.slice();}
    obj.records.forEach(function(raw){
      if(!raw||typeof raw.id!=='string'||!C.CATEGORIES.some(function(c){return c.id===raw.category;})||typeof raw.name!=='string'||typeof raw.scope!=='string'||typeof raw.family!=='string'||ids.has(raw.id))throw new Error('Invalid or repeated JSON record.');
      var r=b.record(raw.category,raw.family,raw.name,raw.scope,null);r.id=raw.id;ids.set(r.id,r);
      if(!raw.summary||typeof raw.summary!=='object'||Array.isArray(raw.summary)||Object.values(raw.summary).some(function(v){return typeof v!=='string';}))throw new Error('Invalid JSON summary.');r.summary=Object.assign(Object.create(null),raw.summary);
      ['members','notes','scopes','aliases','zones','excludedMembers','sourceFieldKeys'].forEach(function(key){if(raw[key]!==undefined)r[key]=strings(raw[key],key);});
      ['parentId','relatedRecordId'].forEach(function(key){if(raw[key]!==undefined){if(typeof raw[key]!=='string')throw new Error('Invalid JSON '+key+'.');r[key]=raw[key];}});
      if(raw.derived!==undefined){if(typeof raw.derived!=='boolean')throw new Error('Invalid JSON derived flag.');r.derived=raw.derived;}if(raw.declared!==undefined){if(typeof raw.declared!=='boolean')throw new Error('Invalid JSON declared flag.');r.declared=raw.declared;}
      ['matches','references'].forEach(function(key){if(raw[key]!==undefined){if(!raw[key]||typeof raw[key]!=='object'||Array.isArray(raw[key]))throw new Error('Invalid JSON '+key+'.');r[key]=Object.create(null);Object.keys(raw[key]).forEach(function(k){r[key][k]=strings(raw[key][k],key+' values');});}});
      if(raw.addresses!==undefined){if(!Array.isArray(raw.addresses))throw new Error('Invalid JSON addresses.');r.addresses=raw.addresses.map(function(a){if(!a||typeof a!=='object'||typeof a.ip!=='string')throw new Error('Invalid JSON address.');var clean={};['ip','mask','network','kind'].forEach(function(k){if(a[k]!==undefined){if(typeof a[k]!=='string')throw new Error('Invalid JSON address value.');clean[k]=a[k];}});return clean;});}
      if(raw.aclEntries!==undefined){if(!Array.isArray(raw.aclEntries)||raw.aclEntries.length>MAX_FIELDS)throw new Error('Invalid JSON ACL entries.');r.aclEntries=raw.aclEntries.map(function(e){if(!e||!Number.isInteger(e.order)||e.order<1||['sequence','action','match','command'].some(function(k){return typeof e[k]!=='string';}))throw new Error('Invalid JSON ACL entry.');return {order:e.order,sequence:e.sequence,action:e.action,match:e.match,command:e.command};});}
      if(raw.aclBindings!==undefined){if(!Array.isArray(raw.aclBindings))throw new Error('Invalid JSON ACL bindings.');r.aclBindings=raw.aclBindings.map(function(v){if(!v||typeof v.interface!=='string'||!['Inbound','Outbound'].includes(v.direction))throw new Error('Invalid JSON ACL binding.');return {interface:v.interface,direction:v.direction};});}
      if(raw.zoneBindings!==undefined){if(!Array.isArray(raw.zoneBindings))throw new Error('Invalid JSON zone bindings.');r.zoneBindings=raw.zoneBindings.map(function(v){if(!v||typeof v.zone!=='string'||typeof v.scope!=='string')throw new Error('Invalid JSON zone binding.');return {zone:v.zone,scope:v.scope};});}
    });
    obj.entries.forEach(function(raw){if(!raw||typeof raw.key!=='string'||typeof raw.value!=='string'||!ids.has(raw.recordId))throw new Error('Invalid JSON field or record reference.');var node={},e=b.entry(node,raw.key,text(raw.base)||raw.key,raw.value);e._owner=ids.get(raw.recordId);});
    ['name','model','productName','shortProductName','hardwareId','firmware','serial','deviceType','configurationKind','sourceKind','partialConfiguration'].forEach(function(k){if(typeof obj.meta[k]==='string')b.meta[k]=obj.meta[k];});
    if(Array.isArray(obj.meta.hardwareModels))b.meta.hardwareModels=obj.meta.hardwareModels.slice(0,128).filter(function(a){return a&&typeof a.model==='string'&&a.model.length<=80&&typeof a.scope==='string'&&a.scope.length<=200&&typeof a.member==='string'&&/^\d*$/.test(a.member)&&typeof a.slot==='string'&&/^[A-Z]?$/.test(a.slot);}).map(function(a){return {scope:a.scope,member:a.member,slot:a.slot,model:a.model};});
    if(Array.isArray(obj.meta.importNotes))obj.meta.importNotes.filter(function(n){return typeof n==='string';}).forEach(function(n){b.note(n);});
    if(obj.scopeParents&&typeof obj.scopeParents==='object')Object.keys(obj.scopeParents).forEach(function(k){if(Array.isArray(obj.scopeParents[k]))b.scopeParents[k]=obj.scopeParents[k].filter(function(x){return typeof x==='string';});});
    if(typeof obj.meta.partial==='boolean')b.meta.partial=obj.meta.partial;
    b.meta.demo=!!obj.meta.demo;b.note('Reopened a Config Studio snapshot. Original source formatting is available only in the original vendor export.');return b.finish([]);
  }
  function unpack(bytes,filename){
    var data=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);if(data.length>MAX)throw new Error('The file exceeds the 25 MB limit.');
    var decoder=new TextDecoder('utf-8',{fatal:true});
    if(data[0]===0x1f&&data[1]===0x8b||data[0]===0x50&&data[1]===0x4b)throw new Error('Extract the archive locally and open its configuration XML. Sophos exports use Entities.xml; PAN-OS uses a configuration XML snapshot.');
    if(/\.tar$/i.test(filename||'')||data.length>262&&new TextDecoder().decode(data.slice(257,262))==='ustar'){
      var found=null,offset=0;
      while(offset+512<=data.length){var header=data.slice(offset,offset+512);if(header.every(function(x){return x===0;}))break;var name=new TextDecoder().decode(header.slice(0,100)).replace(/\0.*$/s,''),sizeText=new TextDecoder().decode(header.slice(124,136)).replace(/\0.*$/s,'').trim();if(!/^[0-7]+$/.test(sizeText))throw new Error('Invalid TAR member size.');var size=parseInt(sizeText,8);var expected=parseInt(new TextDecoder().decode(header.slice(148,156)).replace(/\0.*$/s,'').trim(),8),sum=header.reduce(function(total,n,i){return total+(i>=148&&i<156?32:n);},0);if(sum!==expected||offset+512+size>data.length)throw new Error('The TAR export is incomplete or corrupt.');if(/(?:^|\/)Entities\.xml$/i.test(name)&&[0,48].includes(header[156])){if(found)throw new Error('The archive has multiple Entities.xml files. Extract and select the required configuration.');found=decoder.decode(data.slice(offset+512,offset+512+size));}offset+=512+Math.ceil(size/512)*512;}
      if(found===null)throw new Error('No Entities.xml was found. Use Sophos Backup & firmware, Import export, Export full configuration. Encrypted backup and UTM files require a different export.');return {text:found,filename:(filename||'Sophos.tar')+' / Entities.xml'};
    }
    try{return {text:decoder.decode(data),filename:filename};}catch(e){throw new Error('This is a binary or encrypted backup. Use a FortiOS text backup, PAN-OS configuration XML, or Sophos Entities.xml export.');}
  }
  // Plaintext is an inspection view. Normalized XML, Junos and JSON are not
  // generated deployment configurations. Never replace secret strings globally:
  // a short credential may also occur in legitimate addresses and identifiers.
  function configurationText(model,redact){
    redact=redact!==false;
    var source=typeof model.decodedText==='string'?model.decodedText:'',vendor=model.meta&&model.meta.vendorId||'sonicwall';
    if(!source)return C.readable(model,redact);
    if(!redact)return source;
    function sensitive(e){return C.secretKey(e.key)||C.secretKey(e.base)||e.base==='unrecognized-command'&&C.secretKey(e.value);}
    function orderedEntries(){return model.entries.slice().sort(function(a,b){return (Number.isInteger(a.ordinal)?a.ordinal:Number(a.position)||0)-(Number.isInteger(b.ordinal)?b.ordinal:Number(b.position)||0);});}
    if(model.meta.format==='PAN-OS set commands')return orderedEntries().map(function(e){return sensitive(e)?'[REDACTED]':e.value;}).join('\n');
    if(vendor==='sonicwall')return orderedEntries().map(function(e){return e.key+' = '+C.redactValue(e.key,e.value,true);}).join('\n');
    if(/^(?:aruba-aos|aruba-cx|aruba-instant-on|cisco|arista-eos|huawei-vrp)$/.test(vendor))return orderedEntries().map(function(e){return sensitive(e)?((e.value.match(/^\s*/)||[''])[0]+'[REDACTED]'):e.value;}).join('\n');
    if(vendor==='fortigate'){
      var lines=source.split(/\r?\n/),privateEntries=model.entries.filter(sensitive);
      // Source spans are mandatory for native rendering. Legacy snapshots and
      // models without them use the safe original-field representation instead.
      if(privateEntries.some(function(e){return !Number.isInteger(e.sourceLineStart)||!Number.isInteger(e.sourceLineEnd)||e.sourceLineStart<1||e.sourceLineEnd<e.sourceLineStart||e.sourceLineEnd>lines.length;}))return C.readable(model,true);
      privateEntries.forEach(function(e){
        var start=e.sourceLineStart-1,end=e.sourceLineEnd-1,original=lines[start],prefix=original.match(/^(\s*(?:set|append|select|unselect)\s+\S+)(?:\s|$)/);
        if(/^\s*unset\s+\S+\s*$/.test(original))return;
        lines[start]=prefix?prefix[1]+' [REDACTED]':(original.match(/^\s*(?:config|edit)\b/)||original.match(/^\s*/)||[''])[0]+' [REDACTED]';
        for(var i=start+1;i<=end;i++)lines[i]=(lines[i].match(/^\s*/)||[''])[0]+'[REDACTED]';
      });return lines.join('\n');
    }
    if(vendor==='paloalto'||vendor==='sophos'){
      try{
        var tree=xml(source),out=['<?xml version="1.0" encoding="UTF-8"?>'];
        function render(n,depth,inherited){
          var pad='  '.repeat(depth),hidden=inherited||C.secretKey(n.path),attrs=Object.keys(n.attrs).map(function(k){return ' '+k+'="'+C.escapeHTML(hidden||C.secretKey(n.path+'/@'+k)?'[REDACTED]':n.attrs[k])+'"';}).join(''),content=n.text.trim(),opening=pad+'<'+n.tag+attrs;
          if(!n.children.length){out.push(opening+'>'+C.escapeHTML(hidden&&content?'[REDACTED]':content)+'</'+n.tag+'>');return;}
          out.push(opening+'>');if(content)out.push(pad+'  '+C.escapeHTML(hidden?'[REDACTED]':content));n.children.forEach(function(c){render(c,depth+1,hidden);});out.push(pad+'</'+n.tag+'>');
        }
        render(tree,0,false);return out.join('\n');
      }catch(e){return C.readable(model,true);}
    }
    if(vendor==='juniper'){
      try{
        function token(v){return /^[A-Za-z0-9_./:,@+*=-]+$/.test(v)?v:'"'+v.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\r/g,'\\r').replace(/\n/g,'\\n')+'"';}
        var parsedJunos=junosStatements(source);return parsedJunos.all.map(function(s){
          if(s.operation==='raw')return C.secretKey(s.raw)?'# [REDACTED] Unrecognized sensitive statement':s.raw;
          var first=-1;
          for(var i=0;i<s.tokens.length;i++)if(C.secretKey(s.tokens.slice(0,i+1).join('/'))||/^(?:key|certificate|certificate-chain|private-key|ssh-rsa|ssh-ed25519)$/i.test(s.tokens[i])){first=i;break;}
          return (!parsedJunos.setStyle&&s.inactive?'# Inactive: ':'')+s.operation+' '+s.tokens.slice(0,first<0?s.tokens.length:first+1).map(token).join(' ')+(first<0?'':' [REDACTED]');
        }).join('\n');
      }catch(e){return C.readable(model,true);}
    }
    if(vendor==='meraki'){
      try{
        function mask(value,key,inherited){
          var hidden=inherited||C.secretKey(key);
          if(hidden)return value===''?'':'[REDACTED]';
          if(Array.isArray(value))return value.map(function(v,i){return mask(v,key+'/'+i,false);});
          if(value&&typeof value==='object'){
            var clean={},namedSecret=typeof(value.name||value.key||value.header)==='string'&&C.secretKey(value.name||value.key||value.header);
            Object.keys(value).forEach(function(k){Object.defineProperty(clean,k,{value:mask(value[k],key+'/'+k,namedSecret&&/^(?:value|values)$/i.test(k)),enumerable:true,configurable:true,writable:true});});return clean;
          }
          return value;
        }
        return JSON.stringify(mask(JSON.parse(source),'',false),null,2);
      }catch(e){return C.readable(model,true);}
    }
    return C.readable(model,true);
  }
  function sourceFields(model,record){
    var fields=new Set(record.fields||[]),keys=new Set(record.sourceFieldKeys||[]),visited=new Set();
    function visit(r){if(!r||visited.has(r.id))return;visited.add(r.id);(r.fields||[]).forEach(function(e){fields.add(e);});(r.sourceFieldKeys||[]).forEach(function(k){keys.add(k);});if(r.relatedRecordId)visit(model.records.find(function(x){return x.id===r.relatedRecordId;}));}
    visit(record);
    if(!fields.size&&!keys.size&&record.derived){
      var refs=record.references||{};
      ['vlans','interfaces'].forEach(function(category){(refs[category]||[]).forEach(function(value){var matches=model.records.filter(function(r){return r.category===category&&(r.scope||'global')===(record.scope||'global')&&(r.id===value||r.name===value);});if(matches.length===1)visit(matches[0]);});});
      if(record.summary&&record.summary.aggregate){var a=model.records.find(function(r){return r.category==='interfaces'&&r.name===record.summary.aggregate&&r.scope===record.scope;});visit(a);}
    }
    model.entries.forEach(function(e){if(keys.has(e.key))fields.add(e);});return Array.from(fields);
  }
  function recordConfigurationText(model,record,redact){
    redact=redact!==false;
    var fields=sourceFields(model,record).sort(function(a,b){return (a.ordinal??a.position??0)-(b.ordinal??b.position??0);}),vendor=model.meta.vendorId||'sonicwall',source=model.decodedText||'';
    if(!fields.length&&record.relatedRecordId){var owner=model.records.find(function(r){return r.id===record.relatedRecordId;});if(owner){var result=recordConfigurationText(model,owner,redact);result.note='Source record: '+owner.name+'. '+result.note;return result;}}
    if(!fields.length)return {text:'',note:'This is a derived item without its own source block. Open its related records or the full configuration.'};
    function hidden(e){return redact&&(C.secretKey(e.key)||C.secretKey(e.base)||e.base==='unrecognized-command'&&C.secretKey(e.value));}
    function fallback(){return {text:fields.map(function(e){return e.key+' = '+(hidden(e)?'[REDACTED]':e.value);}).join('\n'),note:vendor==='sonicwall'?'Decoded EXP fields for this item, in source order.':'Original field paths and values. Native source formatting is unavailable for this item.'};}
    if(model.meta.format==='PAN-OS set commands')return {text:fields.map(function(e){return hidden(e)?'[REDACTED]':e.value;}).join('\n'),note:'Related set commands; partial semantic interpretation.'};
    if(vendor==='sonicwall')return fallback();
    if(/^(?:aruba-aos|aruba-cx|aruba-instant-on|cisco|arista-eos|huawei-vrp|juniper)$/.test(vendor))return {text:fields.map(function(e){return hidden(e)?'[REDACTED]':e.value;}).join('\n'),note:vendor==='juniper'?'Related Junos statements. Hierarchical exports are represented as set statements.':'Related source lines in their original order; surrounding context may be omitted.'};
    if(vendor==='fortigate'){
      var lines=configurationText(model,redact).split(/\r?\n/),indices=new Set();
      if(fields.every(function(e){return Number.isInteger(e.sourceLineStart)&&Number.isInteger(e.sourceLineEnd)&&e.sourceLineStart>0&&e.sourceLineEnd<=lines.length;})){
        fields.forEach(function(e){for(var i=e.sourceLineStart-1;i<e.sourceLineEnd;i++)indices.add(i);});
        return {text:Array.from(indices).sort(function(a,b){return a-b;}).map(function(i){return lines[i];}).join('\n'),note:'Related FortiOS source lines. Surrounding config, next and end commands may be omitted.'};
      }return fallback();
    }
    var owned=new Set(fields.map(function(e){return e.key;}));
    var sourceCounts=new Map();model.entries.forEach(function(e){var prefixes=new Set([e.key]);for(var i=0;i<e.key.length;i++)if(e.key[i]==='/'||e.key[i]==='[')prefixes.add(e.key.slice(0,i));prefixes.forEach(function(prefix){var count=sourceCounts.get(prefix)||[0,0];count[0]++;if(owned.has(e.key))count[1]++;sourceCounts.set(prefix,count);});});
    function belongs(path){var count=sourceCounts.get(path);return count&&count[0]===count[1];}
    if(vendor==='paloalto'||vendor==='sophos'){
      try{var textSource=configurationText(model,redact),tree=xml(textSource),parts=[];function visit(n){if(belongs(n.path)){parts.push(textSource.slice(n.sourceStart,n.sourceEnd));return;}n.children.forEach(visit);}visit(tree);if(parts.length)return {text:parts.join('\n\n'),note:redact?'Related XML elements, formatted with sensitive values masked.':'Related original XML elements; surrounding document context is omitted.'};}catch(e){}return fallback();
    }
    if(vendor==='meraki'){
      try{var data=JSON.parse(configurationText(model,redact)),parts=[];function visit(value,path){if(belongs(path)){parts.push(JSON.stringify(value,null,2));return;}if(Array.isArray(value))value.forEach(function(v,i){visit(v,path+'['+i+']');});else if(value&&typeof value==='object')Object.keys(value).forEach(function(k){visit(value[k],path+'/'+k);});}visit(data,'meraki');if(parts.length)return {text:parts.join('\n\n'),note:'Related Dashboard JSON, formatted for readability.'};}catch(e){}return fallback();
    }return fallback();
  }
  function sectionConfigurationText(model,records,redact){
    var selected=new Set(),seenRecords=new Set();
    function collect(record){
      if(!record||seenRecords.has(record))return;seenRecords.add(record);
      sourceFields(model,record).forEach(function(field){selected.add(field);});
      if(!(record.fields||[]).length&&record.relatedRecordId)collect(model.records.find(function(r){return r.id===record.relatedRecordId;}));
    }
    records.forEach(collect);
    var fields=model.entries.filter(function(field){return selected.has(field);});
    var ordered=new Set(fields);selected.forEach(function(field){if(!ordered.has(field))fields.push(field);});
    if(!fields.length)return {text:'',note:'No source fields are available for this section.'};
    var vendor=model.meta.vendorId||'sonicwall',source=model.decodedText||'',keys=new Set(fields.map(function(e){return e.key;}));
    var nativeSource=source&&!/^\s*\{\s*"format"\s*:\s*"firewall-config-studio"/.test(source);
    if(nativeSource&&vendor==='fortigate'&&fields.every(function(e){return Number.isInteger(e.sourceLineStart);})){
      var builder=new Builder(vendor,source),tree=cli(source,builder),nodes=new Set(),lines=configurationText(model,redact).split(/\r?\n/);
      builder.entries.forEach(function(e){if(!keys.has(e.key))return;var n=e._node;while(n&&n.tag!=='config')n=n.parent;if(n)nodes.add(n);});
      function renderCLI(n){
        if(nodes.has(n))return lines.slice(n.sourceLineStart-1,n.sourceLineEnd).join('\n');
        var parts=n.children.map(renderCLI).filter(Boolean);if(!parts.length)return '';
        if(n.tag==='root')return parts.join('\n');
        return lines[n.sourceLineStart-1]+'\n'+parts.join('\n')+'\n'+lines[n.sourceLineEnd-1];
      }
      return {text:renderCLI(tree),note:'Complete FortiOS sections with their config roots, closing commands, and enclosing context. Shared section settings are included.'};
    }
    if(nativeSource&&(vendor==='paloalto'||vendor==='sophos')){
      try{
        var xmlSource=configurationText(model,redact),root=xml(xmlSource),byPath=new Map(),full=new Set();
        allNodes(root,function(n){byPath.set(n.path,n);});
        seenRecords.forEach(function(r){var owned=(r.fields||[]).map(function(e){return byPath.get(e.key.replace(/\/@[^/]+$/,''));}).filter(Boolean);if(!owned.length)return;
          var n=owned[0];while(n.parent&&n.parent.tag!=='#document'&&!owned.every(function(o){return o.path===n.path||o.path.startsWith(n.path+'/');}))n=n.parent;
          if((!n.children.length||n.tag==='entry')&&n.parent&&n.parent.tag!=='#document')n=n.parent;
          full.add(n);
        });
        function renderXML(n){
          if(full.has(n))return xmlSource.slice(n.sourceStart,n.sourceEnd);
          var parts=n.children.map(renderXML).filter(Boolean);if(!parts.length)return '';
          var first=n.children[0],last=n.children[n.children.length-1];
          return xmlSource.slice(n.sourceStart,first.sourceStart)+parts.join('\n')+xmlSource.slice(last.sourceEnd,n.sourceEnd);
        }
        var rendered=renderXML(root);if(rendered)return {text:rendered,note:'Complete selected XML sections with enclosing elements and attributes. Other sections are omitted.'};
      }catch(e){}
    }
    if(nativeSource&&vendor==='meraki'){
      try{
        var data=JSON.parse(configurationText(model,redact)),paths=fields.map(function(e){return e.key;});
        function has(path){return paths.some(function(k){return k===path||k.startsWith(path+'/')||k.startsWith(path+'[');});}
        function prune(value,path){
          if(!has(path))return undefined;
          if(Array.isArray(value))return value;
          if(value&&typeof value==='object'){
            // Retain complete record objects, but keep collection and device wrappers.
            if(Object.keys(value).some(function(k){return value[k]===null||typeof value[k]!=='object';})&&paths.some(function(k){return k.startsWith(path+'/')&&!k.slice(path.length+1).includes('/')&&!k.slice(path.length+1).includes('[');}))return value;
            var out={};Object.keys(value).forEach(function(k){var v=prune(value[k],path+'/'+k);if(v!==undefined)Object.defineProperty(out,k,{value:v,enumerable:true});});return out;
          }return value;
        }
        return {text:JSON.stringify(prune(data,'meraki'),null,2),note:'Complete JSON collections with their original property names and enclosing object structure.'};
      }catch(e){}
    }
    if(nativeSource&&/^(?:aruba-aos|aruba-cx|aruba-instant-on|cisco|arista-eos|huawei-vrp)$/.test(vendor)){
      var lines=configurationText(model,redact).split(/\r?\n/),original=source.split(/\r?\n/),include=new Set();
      fields.forEach(function(e){var m=e.key.match(/^line\[(\d+)\]/);if(!m)return;var index=Number(m[1])-1,start=index;
        // Native switch blocks begin with an unindented command. Keep every
        // subordinate line, including unknown commands and explicit terminators.
        while(start>0&&/^\s/.test(original[start])&&original[start].trim())start--;
        while(start>0&&(!original[start].trim()||/^\s*!/.test(original[start])))start--;
        var end=start+1;
        while(end<original.length&&(/^\s/.test(original[end])||!original[end].trim()||/^\s*[!#;]/.test(original[end])))end++;
        if(end<original.length&&/^(?:exit|exit-address-family|end)\s*$/i.test(original[end]))end++;
        for(var i=start;i<Math.max(end,index+1);i++)include.add(i);
      });
      return {text:Array.from(include).sort(function(a,b){return a-b;}).map(function(i){return lines[i];}).join('\n'),note:'Complete native command blocks, beginning at their root commands and including subordinate settings and available closing commands.'};
    }
    if(nativeSource&&vendor==='juniper'){
      var parsed=junosStatements(source),prefixes=[];
      fields.forEach(function(e){var m=e.key.match(/^junos\/statement\[(\d+)\]/),st=m&&parsed.all[Number(m[1])];if(!st)return;var count=1;if(/^(?:logical-systems|routing-instances|groups)$/.test(st.tokens[0]))count=3;prefixes.push(st.tokens.slice(0,count));});
      var normalized=configurationText(model,true).split(/\r?\n/);
      return {text:parsed.all.map(function(st,i){if(!prefixes.some(function(p){return p.every(function(t,j){return st.tokens[j]===t;});}))return '';return redact!==false?normalized[i]:parsed.setStyle?st.raw:st.operation+' '+st.tokens.map(function(t){return /^[A-Za-z0-9_./:,@+*=-]+$/.test(t)?t:JSON.stringify(t);}).join(' ');}).filter(Boolean).join('\n'),note:'Complete Junos sections as fully qualified set statements, including each section root and logical-system or routing-instance context. Hierarchical input is normalized.'};
    }
    var result=recordConfigurationText(model,{fields:fields},redact);
    result.note=result.note.replace(/for this item/g,'for this section');
    return result;
  }
  function configurationSections(model){
    var groups=new Map(),vendor=model.meta.vendorId||'sonicwall',owners=new Map(model.records.map(function(r){return [r.id,r];})),root='Export metadata';
    function label(command){
      var t=command.trim().replace(/^no\s+/i,''),words=t.split(/\s+/),first=(words[0]||'Metadata').toLowerCase();
      if(/^(?:password|user|username)$/.test(first))return 'Users and local authentication';
      if(first==='aaa')return 'AAA authentication';
      if(/telnet/.test(words.slice(0,2).join(' ')))return 'Telnet';
      if(first==='sflow')return 'sFlow';
      if(first==='interface')return 'Interfaces';if(first==='vlan')return 'VLANs';
      if(first==='ip'||first==='ipv6')return words.slice(0,2).join(' ');
      return first==='exit'||first==='end'?'Export metadata':first;
    }
    model.entries.forEach(function(e){var owner=owners.get(e.recordId),name;
      if(/^(?:aruba-aos|aruba-cx|aruba-instant-on|cisco|arista-eos|huawei-vrp)$/.test(vendor)&&/^line\[/.test(e.key)){
        var t=e.value.trim();if(t&&!/^\s/.test(e.value)&&!/^\s*[!#;]/.test(t))root=label(t);
        name=root;
      }else if(vendor==='fortigate'){
        var matches=Array.from(e.key.matchAll(/\/config\[([^\]]+)\]/g));name=matches.length?matches.map(function(m){try{return decodeURIComponent(m[1]);}catch(err){return m[1];}}).join(' / '):'Export metadata';
      }else if(vendor==='generic'){name=owner?owner.name:'Structured settings';
      }else if(vendor==='paloalto'||vendor==='sophos'){
        name=e.key.replace(/\/@[^/]+$/,'').replace(/\/[^/]+$/,'').replace(/\[[^\]]*\]/g,'').replace(/^\//,'').replace(/\//g,' / ')||'Document settings';try{name=decodeURIComponent(name);}catch(err){}
      }else if(vendor==='meraki'){
        name=e.key.replace(/\/[^/]+$/,'').replace(/\[\d+\]/g,'').replace(/^meraki\/?/,'').replace(/\//g,' / ')||'Export settings';
      }else if(vendor==='juniper'){
        name=e.base==='statement'?'Additional statements':e.base||'Additional statements';
      }else name=owner&&owner.category!=='other'?(owner.summary.topic||owner.family||owner.name):String(e.base||e.key).replace(/_\d+(?:_\d+)?$/,'').replace(/([a-z])([A-Z])/g,'$1 $2').split(/[ _]/)[0]||'Other settings';
      var scope=owner&&owner.scope||'global',id=scope+'|'+name;if(!groups.has(id))groups.set(id,{id:id,name:name,scope:scope,fields:[],recordIds:[]});var section=groups.get(id);section.fields.push(e);if(e.recordId&&!section.recordIds.includes(e.recordId))section.recordIds.push(e.recordId);
    });
    return Array.from(groups.values()).sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true})||a.scope.localeCompare(b.scope);});
  }
  var api={Builder:Builder,address:address,detect:detect,parse:parse,exportJSON:exportJSON,unpack:unpack,configurationText:configurationText,recordConfigurationText:recordConfigurationText,sectionConfigurationText:sectionConfigurationText,configurationSections:configurationSections};C.registerImporters(api);return api;
});

