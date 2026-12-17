
// In-app dropdowns (owner request): selects and suggestion lists open a menu drawn in the app's
// own style instead of the native popups, and a suggestion list shows every choice even when the
// box already holds text. Text boxes get a clear button while they hold text.
(function(){
  if(typeof document==='undefined'||!document.addEventListener||typeof MutationObserver==='undefined')return;
  var TEXT={'':1,text:1,search:1,url:1,email:1,tel:1},menu=null,owner=null,items=[],active=-1,clearBtn=null,clearFor=null;
  function topLayer(el){try{if(el.showPopover){el.setAttribute('popover','manual');return true;}}catch(e){}return false;}
  // A modal dialog makes everything outside it inert: the menu and button move into the dialog
  // that holds the box they serve.
  function host(el,near){var h=near&&near.closest&&near.closest('dialog[open]')||document.body;if(el.parentNode!==h){try{if(el.hasAttribute('popover')&&el.matches(':popover-open'))el.hidePopover();}catch(e){}h.appendChild(el);}}
  function show(el){try{if(el.hasAttribute('popover')){if(el.matches(':popover-open'))el.hidePopover();el.showPopover();}}catch(e){}el.hidden=false;}
  function hide(el){try{if(el.hasAttribute('popover')&&el.matches(':popover-open'))el.hidePopover();}catch(e){}el.hidden=true;}
  function fire(el){el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
  function textBox(el){return el&&el.tagName==='INPUT'&&TEXT[(el.getAttribute('type')||'').toLowerCase()]&&!el.matches('[data-no-clear]');}
  function prepare(root){
    var list=root.querySelectorAll?root.querySelectorAll('input[list]'):[];if(root.matches&&root.matches('input[list]'))list=[root].concat(Array.from(list));
    Array.from(list).forEach(function(el){el.dataset.pickList=el.getAttribute('list');el.removeAttribute('list');el.setAttribute('autocomplete','off');el.setAttribute('aria-haspopup','listbox');el.classList.add('pick-combo');});
    var boxes=root.querySelectorAll?Array.from(root.querySelectorAll('input')):[];if(root.tagName==='INPUT')boxes.push(root);
    boxes.forEach(function(el){if(textBox(el))el.classList.add('has-clear');});}
  // Menu
  function ensureMenu(){if(menu)return menu;menu=document.createElement('div');menu.className='pick-menu';menu.setAttribute('role','listbox');menu.hidden=true;topLayer(menu);document.body.appendChild(menu);
    menu.addEventListener('mousedown',function(e){e.preventDefault();});
    menu.addEventListener('click',function(e){var o=e.target.closest('.pick-option');if(o&&!o.classList.contains('disabled'))choose(+o.dataset.index);});
    menu.addEventListener('mousemove',function(e){var o=e.target.closest('.pick-option');if(o)mark(+o.dataset.index,false);});return menu;}
  function choicesFor(el){
    if(el.tagName==='SELECT'){var out=[];Array.from(el.children).forEach(function(c){if(c.tagName==='OPTGROUP'){out.push({group:c.label});Array.from(c.children).forEach(function(o){out.push({value:o.value,label:o.textContent,disabled:o.disabled||c.disabled,selected:o.selected,hidden:o.hidden});});}else if(c.tagName==='OPTION')out.push({value:c.value,label:c.textContent,disabled:c.disabled,selected:c.selected,hidden:c.hidden});});return out.filter(function(x){return !x.hidden;});}
    var dl=document.getElementById(el.dataset.pickList||'');return dl?Array.from(dl.querySelectorAll('option')).map(function(o){return {value:o.value,label:o.value,hint:o.label&&o.label!==o.value?o.label:''};}):[];}
  function open(el,filter){var m=ensureMenu(),all=choicesFor(el),q=(filter||'').trim().toLowerCase();
    var list=q?all.filter(function(x){return x.group==null&&((x.label||'')+' '+(x.hint||'')).toLowerCase().indexOf(q)>=0;}):all;
    if(!list.some(function(x){return x.group==null;})){close();return;}
    owner=el;items=list;m.innerHTML='';var cur=el.tagName==='SELECT'?null:el.value.trim().toLowerCase();active=-1;
    list.forEach(function(x,i){var d=document.createElement('div');if(x.group!=null){d.className='pick-group';d.textContent=x.group;m.appendChild(d);return;}
      d.className='pick-option'+(x.disabled?' disabled':'');d.setAttribute('role','option');d.dataset.index=i;d.textContent=x.label;if(x.hint){var sm=document.createElement('small');sm.textContent=x.hint;d.appendChild(sm);}d.title=x.hint?x.label+' – '+x.hint:x.label;
      var on=el.tagName==='SELECT'?x.selected:(cur&&x.value.toLowerCase()===cur);if(on){d.classList.add('selected');d.setAttribute('aria-selected','true');if(active<0)active=i;}m.appendChild(d);});
    host(m,el);var r=el.getBoundingClientRect();m.style.minWidth=Math.max(160,r.width)+'px';m.style.maxWidth=Math.max(320,r.width)+'px';show(m);
    var below=window.innerHeight-r.bottom-8,above=r.top-8,h=Math.min(m.scrollHeight,300);m.style.left=Math.max(4,Math.min(r.left,window.innerWidth-m.offsetWidth-4))+'px';
    m.style.top=(below>=h||below>=above?r.bottom+4:Math.max(4,r.top-4-Math.min(h,above)))+'px';m.style.maxHeight=Math.max(120,Math.min(300,below>=h||below>=above?below:above))+'px';
    el.setAttribute('aria-expanded','true');el.classList.add('pick-open');if(active>=0)mark(active,true);}
  function close(){if(menu)hide(menu);if(owner){owner.setAttribute('aria-expanded','false');owner.classList.remove('pick-open');}owner=null;items=[];active=-1;}
  function mark(i,scroll){active=i;if(!menu)return;menu.querySelectorAll('.pick-option').forEach(function(o){o.classList.toggle('active',+o.dataset.index===i);});var a=menu.querySelector('.pick-option.active');if(a&&scroll)a.scrollIntoView({block:'nearest'});}
  function step(d){var opts=items.map(function(x,i){return x.group==null&&!x.disabled?i:-1;}).filter(function(i){return i>=0;});if(!opts.length)return;var k=opts.indexOf(active);k=k<0?(d>0?0:opts.length-1):Math.max(0,Math.min(opts.length-1,k+d));mark(opts[k],true);}
  function choose(i){var x=items[i],el=owner;if(!x||x.group!=null||x.disabled||!el)return;close();el.value=x.value;fire(el);el.focus();}
  // Selects and suggestion boxes open the menu.
  document.addEventListener('mousedown',function(e){var el=e.target;if(e.button!==0)return;
    if(el.tagName==='SELECT'&&!el.multiple&&!(el.size>1)&&!el.disabled){e.preventDefault();if(owner===el){close();return;}el.focus();open(el);return;}
    if(el.classList&&el.classList.contains('pick-combo')&&!el.disabled&&!el.readOnly){var r=el.getBoundingClientRect();if(owner===el&&e.clientX>r.right-26){e.preventDefault();close();return;}setTimeout(function(){if(document.activeElement===el)open(el);},0);}},true);
  document.addEventListener('input',function(e){var el=e.target;if(el.classList&&el.classList.contains('pick-combo')&&e.isTrusted)open(el,el.value);if(textBox(el))placeClear(el);},true);
  document.addEventListener('keydown',function(e){var el=e.target;if(!el||!el.tagName)return;var isSel=el.tagName==='SELECT'&&!el.multiple,isCombo=el.classList&&el.classList.contains('pick-combo');if(!isSel&&!isCombo)return;
    if(owner===el){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();step(e.key==='ArrowDown'?1:-1);return;}if(e.key==='Enter'&&active>=0){e.preventDefault();e.stopPropagation();choose(active);return;}if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return;}if(e.key==='Tab'){close();return;}return;}
    if((e.altKey&&e.key==='ArrowDown')||e.key==='F4'||(isSel&&(e.key===' '||e.key==='Enter'))||(isCombo&&e.key==='ArrowDown')){e.preventDefault();open(el);}},true);
  document.addEventListener('focusout',function(e){if(e.target===owner)setTimeout(function(){if(owner&&document.activeElement!==owner)close();},0);if(e.target===clearFor)setTimeout(syncClear,0);},true);
  window.addEventListener('resize',function(){close();syncClear();});
  document.addEventListener('scroll',function(e){if(menu&&e.target===menu)return;close();syncClear();},true);
  // Clear button: one floating button over the right end of the text box being used.
  function ensureClear(){if(clearBtn)return clearBtn;clearBtn=document.createElement('button');clearBtn.type='button';clearBtn.className='input-clear';clearBtn.title='Clear';clearBtn.setAttribute('aria-label','Clear');clearBtn.tabIndex=-1;clearBtn.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6"/></svg>';clearBtn.hidden=true;topLayer(clearBtn);document.body.appendChild(clearBtn);
    clearBtn.addEventListener('mousedown',function(e){e.preventDefault();});
    clearBtn.addEventListener('click',function(){var el=clearFor;if(!el)return;el.value='';fire(el);el.focus();syncClear();});
    clearBtn.addEventListener('mouseleave',function(e){if(e.relatedTarget!==clearFor)setTimeout(syncClear,0);});return clearBtn;}
  function placeClear(el){if(!textBox(el)||el.disabled||el.readOnly||!el.value||!el.isConnected||!el.offsetParent){if(el===clearFor)hideClear();return;}
    var b=ensureClear(),r=el.getBoundingClientRect(),combo=el.classList.contains('pick-combo'),size=Math.min(20,r.height-6);clearFor=el;if(b.parentNode!==(el.closest('dialog[open]')||document.body)){host(b,el);b.hidden=true;}
    b.style.width=b.style.height=size+'px';b.style.left=(r.right-size-(combo?28:5))+'px';b.style.top=(r.top+(r.height-size)/2)+'px';if(b.hidden||b.dataset.for!==String(r.top))show(b);b.dataset.for=String(r.top);}
  function hideClear(){if(clearBtn)hide(clearBtn);clearFor=null;}
  function syncClear(){var el=clearFor;if(!el)return;if(document.activeElement===el||el.matches(':hover')||(clearBtn&&clearBtn.matches(':hover')))placeClear(el);else hideClear();}
  document.addEventListener('focusin',function(e){if(textBox(e.target))placeClear(e.target);},true);
  document.addEventListener('mouseover',function(e){var el=e.target;if(textBox(el))placeClear(el);else if(clearFor&&el!==clearBtn&&!(clearBtn&&clearBtn.contains(el))&&document.activeElement!==clearFor)hideClear();},true);
  // Boxes rendered later get the same treatment.
  prepare(document.body);new MutationObserver(function(rs){rs.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType===1&&n!==menu&&n!==clearBtn)prepare(n);});if(owner&&!owner.isConnected)close();if(clearFor&&!clearFor.isConnected)hideClear();});}).observe(document.body,{childList:true,subtree:true});
})();
