var HIDE_PREMIUM=true;var PLAY_MODE=HIDE_PREMIUM;
try{if(/[?&]src=play(&|$)/.test(location.search)||/^android-app:\/\//.test(document.referrer||''))sessionStorage.setItem('uc_play','1');PLAY_MODE=HIDE_PREMIUM||sessionStorage.getItem('uc_play')==='1';}catch(e){}
if(PLAY_MODE)document.documentElement.classList.add('play-mode');
(function(){
var headerEl=document.getElementById('header');
var pfHeaderEl=document.querySelector('.pf-header');
function syncHeaderH(){
if(headerEl)document.documentElement.style.setProperty('--header-h',headerEl.offsetHeight+'px');
if(pfHeaderEl)document.documentElement.style.setProperty('--pf-header-h',pfHeaderEl.offsetHeight+'px');
}
if(window.ResizeObserver){
if(headerEl)new ResizeObserver(syncHeaderH).observe(headerEl);
if(pfHeaderEl)new ResizeObserver(syncHeaderH).observe(pfHeaderEl);
}
window.addEventListener('resize',syncHeaderH);
document.addEventListener('DOMContentLoaded',syncHeaderH);
syncHeaderH();
})();
(function(){
var wraps=['searchWrap','partsSearchWrap'];
function stuckCheck(){
var h=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'))||64;
wraps.forEach(function(id){
var el=document.getElementById(id);if(!el)return;
el.classList.toggle('is-stuck',el.offsetParent!==null&&el.getBoundingClientRect().top<=h+1&&window.scrollY>40);
});
}
window.addEventListener('scroll',stuckCheck,{passive:true});
window.addEventListener('resize',stuckCheck);
var EX=['Vivo Y21','Oppo A17','Redmi 12','Realme 11','Itel A60','Poco M5'];
var ei=0;
function rotate(){
if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
ei=(ei+1)%EX.length;
['searchInput','partsSearchInput'].forEach(function(id){
var el=document.getElementById(id);
if(!el||el.value||document.activeElement===el)return;
var ph=el.getAttribute('placeholder')||'';
if(!/\(e\.g\. [^)]*\)\s*$/.test(ph))return;
el.classList.add('ph-out');
setTimeout(function(){
el.setAttribute('placeholder',ph.replace(/\(e\.g\. [^)]*\)\s*$/,'(e.g. '+EX[ei]+')'));
el.classList.remove('ph-out');
},350);
});
}
setInterval(rotate,3200);
})();
(function(){
var M={'❌':'cancel|f err','✅':'check_circle|f ok','⚠':'warning|f warn','⏳':'hourglass_top','🗑':'delete','🛡':'shield|f','✏':'edit','✨':'auto_awesome|f gold','🔍':'search','🔎':'search','⭐':'star|f gold','💎':'workspace_premium|f gold','📱':'smartphone','📋':'content_copy','💡':'lightbulb|f gold','📥':'download','👥':'group','📢':'campaign','📣':'campaign','🔥':'local_fire_department|f','➕':'add','👤':'person','🔒':'lock','🎉':'celebration|f gold','✔':'check','✓':'check','⚡':'bolt|f gold','📤':'upload','📊':'bar_chart','❤':'favorite|f err','🔧':'build','🛠':'build','📲':'install_mobile','🔄':'sync','💳':'credit_card','📝':'edit_note','🖼':'image','🟢':'circle|f ok','📈':'trending_up','💬':'chat','📷':'photo_camera','🕐':'schedule','🕒':'schedule','🕘':'schedule','👆':'touch_app','🎁':'redeem','🎯':'target','🚫':'block','😴':'bedtime','💤':'bedtime','📅':'calendar_month','🗂':'folder','🔔':'notifications','🔑':'key','☰':'menu','➤':'send|f','📨':'mail','💾':'save','🖥':'desktop_windows','🔋':'battery_full','🚪':'door_front','🔌':'power','🔘':'radio_button_checked','🎤':'mic','👋':'waving_hand','🧩':'extension','🙈':'visibility_off','👁':'visibility','⬆':'arrow_upward','⬇':'arrow_downward','🧠':'psychology','🚧':'construction','🏷':'sell','🏆':'emoji_events','📡':'sensors','✕':'close'};
var keys=Object.keys(M).join('|');
var RE=new RegExp('('+keys+')\\uFE0F?|\\uFE0F','g');
var TEST=new RegExp(keys+'|\\uFE0F');
var SKIP='SCRIPT,STYLE,TEXTAREA,INPUT,SELECT,NOSCRIPT,CODE,PRE';
function strip(t){return String(t==null?'':t).replace(RE,'').replace(/^\s+/,'');}
function skipEl(el){
while(el&&el.nodeType===1){
if(SKIP.indexOf(el.tagName)>=0||el.isContentEditable||el.classList.contains('noemo'))return true;
el=el.parentNode;
}
return false;
}
function convert(tn){
var t=tn.nodeValue;
if(!t||!TEST.test(t))return;
var par=tn.parentNode;if(!par)return;
if(par.tagName==='OPTION'||par.tagName==='TITLE'){tn.nodeValue=strip(t);return;}
if(skipEl(par))return;
var frag=document.createDocumentFragment(),last=0,m;
RE.lastIndex=0;
while((m=RE.exec(t))){
if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
if(m[1]){
var d=M[m[1]].split('|'),sp=document.createElement('span');
sp.className='emo-ic'+(d[1]?' '+d[1]:'');
sp.setAttribute('data-ic',d[0]);sp.setAttribute('aria-hidden','true');
frag.appendChild(sp);
}
last=m.index+m[0].length;
}
if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
par.replaceChild(frag,tn);
}
function walk(root){
if(!root)return;
if(root.nodeType===3){convert(root);return;}
if(root.nodeType!==1||skipEl(root))return;
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
while((n=w.nextNode()))if(TEST.test(n.nodeValue))list.push(n);
list.forEach(convert);
var els=root.querySelectorAll?root.querySelectorAll('[placeholder],[title],[aria-label],[alt]'):[];
for(var i=0;i<els.length;i++)fixAttrs(els[i]);
if(root.hasAttribute&&(root.hasAttribute('placeholder')||root.hasAttribute('title')||root.hasAttribute('aria-label')))fixAttrs(root);
}
function fixAttrs(el){
['placeholder','title','aria-label','alt'].forEach(function(a){
var v=el.getAttribute&&el.getAttribute(a);
if(v&&TEST.test(v)){var nv=strip(v);if(nv!==v)el.setAttribute(a,nv);}
});
}
var queue=[],scheduled=false;
function flush(){
scheduled=false;
var q=queue;queue=[];
q.forEach(function(n){if(n.isConnected!==false)walk(n);});
}
function enqueue(n){queue.push(n);if(!scheduled){scheduled=true;(window.requestAnimationFrame||setTimeout)(flush);}}
function start(){
walk(document.body);
new MutationObserver(function(muts){
muts.forEach(function(m){
if(m.type==='childList')m.addedNodes.forEach(function(n){if(n.nodeType===1||n.nodeType===3)enqueue(n);});
else if(m.type==='characterData')enqueue(m.target);
else if(m.type==='attributes')fixAttrs(m.target);
});
}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','alt']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
['alert','confirm','prompt'].forEach(function(k){
var o=window[k];if(!o)return;
window[k]=function(msg,def){return o.call(window,strip(msg),def);};
});
window.stripEmoji=strip;
})();
var CMT={key:null,tab:null,gid:null,list:[],name:null,editing:false,busy:false};
var CMT_MAX_PER_GROUP=2,CMT_MAX_LEN=100,CMT_PER_HOUR=5;
function cmtHasLink(t){
var x=String(t||'').toLowerCase();
var y=x.replace(/\s+/g,'').replace(/\(dot\)|\[dot\]|\{dot\}/g,'.');
var tld='(com|in|net|org|co|io|me|app|xyz|info|link|ly|gl|be|tv|shop|store|online|site|live|click|top|biz|cc|pk|us|uk|ai)';
return /(https?:|ftp:|www\.|wa\.me|t\.me|bit\.ly|instagram\.com|youtube\.com|youtu\.be|whatsapp)/.test(y)||new RegExp('[a-z0-9-]\\.'+tld+'(\\/|$|[^a-z0-9])').test(y)||/\bdot\s?(com|in|net|org)\b/.test(x);
}
function cmtAgo(ms){
var d=Math.max(0,(Date.now()-ms)/1000);
if(d<60)return 'now';if(d<3600)return Math.floor(d/60)+'m';if(d<86400)return Math.floor(d/3600)+'h';
if(d<604800)return Math.floor(d/86400)+'d';return Math.floor(d/604800)+'w';
}
function cmtColor(str){
var h=0;for(var i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))%360;
return 'linear-gradient(135deg,hsl('+h+',55%,52%),hsl('+((h+40)%360)+',60%,42%))';
}
function cmtEnsureDom(){
if(document.getElementById('cmtOverlay'))return;
var o=document.createElement('div');o.id='cmtOverlay';o.className='hide';
o.innerHTML='<div id="cmtSheet" role="dialog" aria-label="Comments"><div class="cmt-grab"></div>'+
'<div class="cmt-head"><span>Comments<small id="cmtCountTxt"></small></span><button class="cmt-x" onclick="cmtClose()" aria-label="Close"><span class="material-symbols-rounded">close</span></button></div>'+
'<div class="cmt-list" id="cmtList"></div><div class="cmt-foot" id="cmtFoot"></div></div>';
o.addEventListener('click',function(e){if(e.target===o)cmtClose();});
document.body.appendChild(o);
}
function cmtOpen(tabKey,gid){
if(!S.user){showToast('❌ Please log in to view comments',true);return;}
cmtEnsureDom();
CMT.tab=tabKey;CMT.gid=gid;CMT.key=tabKey+':'+gid;CMT.list=[];CMT.editing=false;
var o=document.getElementById('cmtOverlay');
o.classList.remove('hide');document.body.style.overflow='hidden';
requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('show');});});
document.getElementById('cmtList').innerHTML='<div class="cmt-skel"></div><div class="cmt-skel"></div><div class="cmt-skel"></div>';
cmtRenderFoot();
cmtLoadName().then(cmtRenderFoot);
cmtLoad();
}
function cmtClose(){
var o=document.getElementById('cmtOverlay');if(!o)return;
o.classList.remove('show');document.body.style.overflow='';
setTimeout(function(){o.classList.add('hide');},350);
}
function cmtLoadName(){
var uid=S.user.uid,k='uc_username_'+uid;
try{var c=localStorage.getItem(k);if(c){CMT.name=c;return Promise.resolve(c);}}catch(e){}
if(!db)return Promise.resolve(null);
return db.collection('app_users').doc(uid).get().then(function(d){
var n=d.exists&&d.data().profileName;
if(n)return n;
return db.collection('profiles').doc(uid).get().then(function(o){return o.exists&&o.data().username||null;}).catch(function(){return null;});
}).then(function(n){
CMT.name=n||null;
if(n){try{localStorage.setItem(k,n);}catch(e){}}
return CMT.name;
}).catch(function(){return null;});
}
function cmtLoad(){
if(!db)return;
var key=CMT.key;
db.collection('comments').where('gkey','==',key).get().then(function(snap){
if(CMT.key!==key)return;
CMT.list=snap.docs.map(function(d){var x=d.data();x.id=d.id;return x;}).sort(function(a,b){return (b.tsNum||0)-(a.tsNum||0);});
cmtRenderList();cmtRenderFoot();
}).catch(function(err){
var denied=err&&err.code==='permission-denied';
document.getElementById('cmtList').innerHTML='<div class="cmt-empty"><span class="material-symbols-rounded">'+(denied?'lock':'cloud_off')+'</span>'+(denied?'Comments are not enabled yet.<br>Database permission is missing (Firestore rules).':'Could not load comments.<br>Please try again.')+'</div>';
if(denied)console.warn('Comments: Firestore rules block collection "comments"');
});
}
function cmtMineCount(){return CMT.list.filter(function(c){return c.uid===S.user.uid;}).length;}
function cmtRenderList(){
var el=document.getElementById('cmtList');
document.getElementById('cmtCountTxt').textContent=CMT.list.length?(' · '+CMT.list.length):'';
if(!CMT.list.length){el.innerHTML='<div class="cmt-empty"><span class="material-symbols-rounded">forum</span>No comments yet.<br>Share your experience with this group.</div>';return;}
el.innerHTML=CMT.list.map(function(c,i){
var nm=c.username||'user',canDel=(c.uid===S.user.uid)||isAdmin();
return '<div class="cmt-row" style="animation-delay:'+Math.min(i,8)*30+'ms"><div class="cmt-av" style="background:'+cmtColor(nm)+'">'+escHtml(nm.charAt(0))+'</div>'+
'<div class="cmt-body"><div class="cmt-meta">'+(c.isAdmin?'<span class="cmt-tag">ADMIN</span>':'')+'<b>'+escHtml(nm)+'</b><span class="cmt-t">'+cmtAgo(c.tsNum||0)+'</span></div><div class="cmt-txt">'+escHtml(c.text||'')+'</div></div>'+
(canDel?'<button class="cmt-del" aria-label="Delete comment" onclick="cmtDel(\''+c.id+'\')"><span class="material-symbols-rounded">delete</span></button>':
(cmtReported(c.id)?'<button class="cmt-del cmt-flag done" disabled aria-label="Reported"><span class="material-symbols-rounded">check_circle</span></button>':'<button class="cmt-del cmt-flag" aria-label="Report comment" onclick="cmtReport(\''+c.id+'\')"><span class="material-symbols-rounded">flag</span></button>'))+'</div>';
}).join('');
}
function cmtRenderFoot(){
var f=document.getElementById('cmtFoot');if(!f||!S.user)return;
if(!CMT.name||CMT.editing){
f.innerHTML='<div class="cmt-setup"><h4>'+(CMT.name?'Change your name':'Enter your name')+'</h4><p>Shown with your comments. 3-20 characters.</p></div>'+
'<div class="cmt-compose"><div class="cmt-in"><input id="cmtNameIn" maxlength="20" autocomplete="off" placeholder="Your name" value="'+escHtml(CMT.name||'')+'" oninput="this.value=this.value.replace(/[<>]/g,\'\')"></div><button class="cmt-send" onclick="cmtSaveName()">Save</button></div><div class="cmt-err" id="cmtErr"></div>';
return;
}
var used=cmtMineCount(),left=CMT_MAX_PER_GROUP-used;
f.innerHTML='<div class="cmt-quota"><span>'+(left>0?used+' of '+CMT_MAX_PER_GROUP+' comments used in this group':'You have used both comments in this group')+'</span><a href="#" onclick="cmtEditName();return false">'+escHtml(CMT.name)+' · Edit</a></div>'+
'<div class="cmt-compose"><div class="cmt-av" style="width:34px;height:34px;flex:0 0 34px;font-size:13px;background:'+cmtColor(CMT.name)+'">'+escHtml(CMT.name.charAt(0))+'</div>'+
'<div class="cmt-in"><input id="cmtIn" maxlength="'+CMT_MAX_LEN+'" autocomplete="off" '+(left>0?'':'disabled ')+'placeholder="'+(left>0?'Add a comment...':'Comment limit reached')+'" oninput="cmtOnInput()" onkeydown="if(event.key===\'Enter\')cmtPost()"><span class="cmt-cnt" id="cmtCnt">0/'+CMT_MAX_LEN+'</span></div>'+
'<button class="cmt-send" id="cmtSend" disabled onclick="cmtPost()">Post</button></div><div class="cmt-err" id="cmtErr"></div><div style="font-size:11px;opacity:.7;margin-top:6px;line-height:1.4">Be respectful. No abuse, hate or spam. Use the report button on any comment — reported comments are reviewed and removed.</div>';
}
function cmtErr(m){var e=document.getElementById('cmtErr');if(e)e.textContent=m||'';}
function cmtOnInput(){
var i=document.getElementById('cmtIn'),n=i.value.length;
var c=document.getElementById('cmtCnt');c.textContent=n+'/'+CMT_MAX_LEN;c.classList.toggle('warn',n>=90);
document.getElementById('cmtSend').disabled=!i.value.trim();
cmtErr(cmtHasLink(i.value)?'Links are not allowed in comments.':'');
}
function cmtEditName(){CMT.editing=true;cmtRenderFoot();var i=document.getElementById('cmtNameIn');if(i)i.focus();}
function cmtSaveName(){
var v=(document.getElementById('cmtNameIn').value||'').trim();
var m=cmtValidName(v);if(m){cmtErr(m);return;}
cmtStoreName(S.user.uid,v).then(function(){
CMT.editing=false;cmtRenderFoot();showToast('✅ Name saved');
}).catch(function(err){cmtErr(cmtStoreErr(err));});
}
function cmtBumpCount(delta){
var g=findGroupObj(CMT.tab,CMT.gid);
var n=Math.max(0,((g&&g.commentCount)||0)+delta);
if(g)g.commentCount=n;
var el=document.querySelector('[data-fb="'+CMT.key+'"] .cmt-count');if(el)fbBumpCount(el,n);
try{db.collection(collectionForTab(CMT.tab)).doc(CMT.gid).update({commentCount:firebase.firestore.FieldValue.increment(delta)}).catch(function(){});}catch(e){}
}
function cmtPost(){
if(CMT.busy||!S.user||!CMT.name)return;
var inp=document.getElementById('cmtIn');if(!inp)return;
var text=inp.value.replace(/\s+/g,' ').trim();
if(!text)return;
if(text.length>CMT_MAX_LEN){cmtErr('Maximum '+CMT_MAX_LEN+' characters.');return;}
if(cmtHasLink(text)){cmtErr('Links are not allowed in comments.');return;}
CMT.busy=true;var btn=document.getElementById('cmtSend');btn.disabled=true;btn.textContent='...';
var uid=S.user.uid,now=Date.now(),rateRef=db.collection('commentRate').doc(uid);
function done(){CMT.busy=false;var b=document.getElementById('cmtSend');if(b)b.textContent='Post';}
Promise.all([
db.collection('comments').where('gkey','==',CMT.key).where('uid','==',uid).get(),
rateRef.get()
]).then(function(r){
if(r[0].size>=CMT_MAX_PER_GROUP){cmtErr('You can post only '+CMT_MAX_PER_GROUP+' comments in one group.');cmtLoad();done();return;}
var times=((r[1].exists&&r[1].data().times)||[]).filter(function(t){return now-t<3600000;});
if(times.length>=CMT_PER_HOUR){
var wait=Math.ceil((3600000-(now-Math.min.apply(null,times)))/60000);
cmtErr('Limit reached: '+CMT_PER_HOUR+' comments per hour. Try again in '+wait+' min.');done();return;
}
var doc={gkey:CMT.key,tabKey:CMT.tab,groupId:CMT.gid,uid:uid,username:CMT.name,text:text,tsNum:now,ts:new Date(now).toISOString(),isAdmin:isAdmin()};
return db.collection('comments').add(doc).then(function(ref){
doc.id=ref.id;CMT.list.unshift(doc);
times.push(now);rateRef.set({times:times.slice(-CMT_PER_HOUR)}).catch(function(){});
cmtBumpCount(1);cmtRenderList();cmtRenderFoot();haptic();
var l=document.getElementById('cmtList');if(l)l.scrollTop=0;
done();
});
}).catch(function(err){cmtErr(err&&err.code==='permission-denied'?'Permission denied: Firestore rules for comments are missing.':'Could not post. Please try again.');done();});
}
function cmtDel(id){
if(!confirm('Delete this comment?'))return;
db.collection('comments').doc(id).delete().then(function(){
CMT.list=CMT.list.filter(function(c){return c.id!==id;});
cmtBumpCount(-1);cmtRenderList();cmtRenderFoot();showToast('✅ Comment deleted');
}).catch(function(){showToast('❌ Could not delete comment',true);});
}
function cmtValidName(v){
v=String(v||'').replace(/\s+/g,' ').trim();
if(v.length<3||v.length>20)return 'Name must be 3-20 characters';
if(!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._]*$/u.test(v))return 'Use letters, numbers, spaces, . or _ only';
if(cmtHasLink(v))return 'Name cannot look like a link';
if(!isAdmin()&&/admin|support|universal\s?combo/i.test(v))return 'This name is reserved';
return '';
}
function cmtStoreName(uid,v){
v=String(v||'').replace(/\s+/g,' ').trim();
return db.collection('app_users').doc(uid).set({profileName:v,profileUpdated:new Date().toISOString()},{merge:true}).then(function(){
CMT.name=v;try{localStorage.setItem('uc_username_'+uid,v);}catch(e){}
try{if(auth.currentUser)auth.currentUser.updateProfile({displayName:v}).then(function(){updateUserUI();}).catch(function(){});}catch(e){}
});
}
function cmtStoreErr(err){
if(err&&err.code==='permission-denied')return 'Permission denied. Please log in again.';
return 'Could not save. Check your connection.';
}
function usernamePromptIfNeeded(){
if(!S.user||window._unShown||document.getElementById('unOverlay'))return;
var lv=document.getElementById('loginScreen')||document.getElementById('loginOverlay');
cmtLoadName().then(function(n){
if(n||!S.user||window._unShown)return;
window._unShown=true;
var o=document.createElement('div');o.id='unOverlay';
o.innerHTML='<div id="unCard" role="dialog" aria-label="Choose username"><div class="un-ic"><span class="material-symbols-rounded">alternate_email</span></div>'+
'<h3>What should we call you?</h3><p>Enter your name. It will be shown with your comments and on your profile. You can change it anytime from My Profile.</p>'+
'<div class="un-field"><span class="material-symbols-rounded" style="color:var(--brand);font-size:20px">person</span><input id="unIn" maxlength="20" autocomplete="name" placeholder="Your name" oninput="this.value=this.value.replace(/[<>]/g,\'\')" onkeydown="if(event.key===\'Enter\')unSave()"></div>'+
'<div id="unErr"></div><button id="unSave" onclick="unSave()">Save name</button><button id="unLater" onclick="unClose()">Later</button></div>';
document.body.appendChild(o);
requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('show');});});
setTimeout(function(){var i=document.getElementById('unIn');if(i)i.focus();},350);
});
}
function unClose(){var o=document.getElementById('unOverlay');if(!o)return;o.classList.remove('show');setTimeout(function(){o.remove();},300);}
function unSave(){
var v=(document.getElementById('unIn').value||'').trim(),er=document.getElementById('unErr'),b=document.getElementById('unSave');
var m=cmtValidName(v);if(m){er.textContent=m;return;}
b.disabled=true;b.textContent='Saving...';er.textContent='';
cmtStoreName(S.user.uid,v).then(function(){unClose();showToast('✅ Welcome, '+v+'!');})
.catch(function(err){b.disabled=false;b.textContent='Save name';er.textContent=cmtStoreErr(err);});
}
function openAdminComments(){
if(!isAdmin())return;
if(typeof closeMenu==='function')closeMenu();
openModal('<div class="mhead"><span class="mtitle">💬 Comments</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="adm-intro">Latest 60 comments from all groups. Delete spam or wrong info from here.</div><div id="acList" style="margin-top:8px">Loading...</div>');
Promise.all([db.collection('comments').orderBy('tsNum','desc').limit(60).get(),
db.collection('feedback').where('kind','==','comment_report').limit(200).get().catch(function(){return {docs:[]};})]).then(function(rr){
var snap=rr[0],rep={};rr[1].docs.forEach(function(d){var id=d.data().commentId;if(id)rep[id]=(rep[id]||0)+1;});
var el=document.getElementById('acList');if(!el)return;
if(snap.empty){el.innerHTML='<div class="cmt-empty"><span class="material-symbols-rounded">forum</span>No comments yet.</div>';return;}
el.innerHTML=snap.docs.slice().sort(function(x,y){return (rep[y.id]?1:0)-(rep[x.id]?1:0);}).map(function(d){
var c=d.data(),g=findGroupObj(c.tabKey,c.groupId);
var gn=g?(g.glassName||g.name||g.partName||g.code||'Group'):'Group';
return '<div class="cmt-row" id="ac_'+d.id+'"><div class="cmt-av" style="background:'+cmtColor(c.username||'u')+'">'+escHtml((c.username||'u').charAt(0))+'</div>'+
'<div class="cmt-body"><div class="cmt-meta"><b>'+escHtml(c.username||'user')+'</b><span class="cmt-t">'+cmtAgo(c.tsNum||0)+'</span>'+(rep[d.id]?'<span class="cmt-rep">REPORTED x'+rep[d.id]+'</span>':'')+'</div>'+
'<div class="cmt-txt">'+escHtml(c.text||'')+'</div>'+
'<div class="cmt-t" style="font-size:11px;color:var(--brand);margin-top:3px">in '+escHtml(gn)+' · '+escHtml(String(c.tabKey||'').replace('pf_',''))+'</div></div>'+
'<button class="cmt-del" aria-label="Delete" onclick="acDel(\''+d.id+'\',\''+escHtml(c.tabKey||'')+'\',\''+escHtml(c.groupId||'')+'\')"><span class="material-symbols-rounded">delete</span></button></div>';
}).join('');
}).catch(function(){var el=document.getElementById('acList');if(el)el.innerHTML='<div class="cmt-empty"><span class="material-symbols-rounded">cloud_off</span>Could not load comments.</div>';});
}
function acDel(id,tab,gid){
if(!confirm('Delete this comment?'))return;
db.collection('comments').doc(id).delete().then(function(){
var r=document.getElementById('ac_'+id);if(r)r.remove();
try{var col=collectionForTab(tab);if(col)db.collection(col).doc(gid).update({commentCount:firebase.firestore.FieldValue.increment(-1)}).catch(function(){});}catch(e){}
var g=findGroupObj(tab,gid);if(g&&g.commentCount)g.commentCount--;
showToast('✅ Comment deleted');
}).catch(function(){showToast('❌ Could not delete comment',true);});
}
function pfDate(v){var t=v?new Date(v).getTime():0;return t?new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'';}
function openProfile(){
if(!S.user){if(typeof closeMenu==='function')closeMenu();showLogin();return;}
if(typeof closeMenu==='function')closeMenu();
var u=S.user,nm=CMT.name||u.displayName||u.email.split('@')[0];
var pe=S.premium.premiumExpiry?new Date(S.premium.premiumExpiry).getTime():0,te=S.premium.trialEnd?new Date(S.premium.trialEnd).getTime():0,now=Date.now();
var role=isAdmin()?'Admin':'Dealer',planChip;
if(isAdmin())planChip='<span class="pf2-chip plan"><span class="material-symbols-rounded">verified</span>Full access</span>';
else if(S.premium.staffFree)planChip='<span class="pf2-chip plan"><span class="material-symbols-rounded">workspace_premium</span>Premium (Staff)</span>';
else if(isPremiumActive()&&pe>now)planChip='<span class="pf2-chip plan"><span class="material-symbols-rounded">workspace_premium</span>Premium until '+pfDate(pe)+'</span>';
else if(isPremiumActive()&&te>now)planChip='<span class="pf2-chip plan"><span class="material-symbols-rounded">schedule</span>Free trial ends '+pfDate(te)+'</span>';
else if(isPremiumActive())planChip='<span class="pf2-chip plan"><span class="material-symbols-rounded">workspace_premium</span>Premium</span>';
else planChip='<span class="pf2-chip free"><span class="material-symbols-rounded">lock</span>Free plan</span>';
var likes=Object.keys(S.myVotes||{}).filter(function(k){return S.myVotes[k]==='like';}).length;
var since=u.metadata&&u.metadata.creationTime?new Date(u.metadata.creationTime).toLocaleDateString('en-IN',{month:'short',year:'numeric'}):'-';
openModal('<div class="mhead"><span class="mtitle">My Profile</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="pf2"><div class="pf2-av" id="pf2Av">'+escHtml(nm.charAt(0))+'</div><h2 id="pf2Name">'+escHtml(nm)+'</h2><div class="pf2-mail">'+escHtml(u.email)+'</div>'+
'<div class="pf2-chips"><span class="pf2-chip role">'+role+'</span>'+planChip+'</div>'+
'<div class="pf2-stats"><div class="pf2-stat"><b id="pfStC">-</b><span>Comments</span></div><div class="pf2-stat"><b>'+likes+'</b><span>Likes given</span></div><div class="pf2-stat"><b>'+escHtml(since)+'</b><span>Member since</span></div></div>'+
'<button class="pf2-sw'+(soundOn()?' on':'')+'" aria-pressed="'+(soundOn()?'true':'false')+'" onclick="toggleSound(this)"><span class="material-symbols-rounded" style="font-size:20px;color:var(--brand)">volume_up</span><span class="pf2-sw-l">Like sound</span><span class="pf2-sw-t">'+(soundOn()?'On':'Off')+'</span></button>'+
'<div class="pf2-form">'+
'<div class="fgrp"><label class="flbl">Your name</label><input class="finp" id="pfName" maxlength="20" autocomplete="name" value="'+escHtml(nm)+'" placeholder="Your name"/></div>'+
'<div class="fgrp"><label class="flbl">Shop / business name</label><input class="finp" id="pfShop" maxlength="30" placeholder="e.g. Patel Mobile Accessories"/></div>'+
'<div class="fgrp"><label class="flbl">City</label><input class="finp" id="pfCity" maxlength="24" placeholder="e.g. Surat"/></div>'+
'<div class="fgrp"><label class="flbl">About <span class="pf2-cnt" id="pfBioCnt">0/100</span></label><input class="finp" id="pfBio" maxlength="100" placeholder="A short line about you" oninput="document.getElementById(\'pfBioCnt\').textContent=this.value.length+\'/100\'"/></div>'+
'<div class="pf2-err" id="pfErr"></div><button class="pf2-save" id="pfSave" onclick="saveProfile()">Save changes</button></div>'+
'<button class="pf2-out" onclick="closeModal();doLogout()"><span class="material-symbols-rounded" style="font-size:18px">logout</span>Log out</button><button class="pf2-del" onclick="openDeleteAccount()">Delete my account</button></div>');
if(db){
db.collection('app_users').doc(u.uid).get().then(function(d){
var x=d.exists?d.data():{},set=function(id,v){var e=document.getElementById(id);if(e&&v)e.value=v;};
set('pfShop',x.profileShop);set('pfCity',x.profileCity);set('pfBio',x.profileBio);
if(x.profileName&&!CMT.name){set('pfName',x.profileName);}
var b=document.getElementById('pfBio');if(b)document.getElementById('pfBioCnt').textContent=b.value.length+'/100';
}).catch(function(){});
db.collection('comments').where('uid','==',u.uid).get().then(function(sn){var e=document.getElementById('pfStC');if(e)e.textContent=sn.size;}).catch(function(){var e=document.getElementById('pfStC');if(e)e.textContent='0';});
}
}
function saveProfile(){
var g=function(id){return (document.getElementById(id).value||'').replace(/\s+/g,' ').trim();};
var name=g('pfName'),shop=g('pfShop'),city=g('pfCity'),bio=g('pfBio'),er=document.getElementById('pfErr'),b=document.getElementById('pfSave');
var m=cmtValidName(name);
if(!m&&(cmtHasLink(shop)||cmtHasLink(city)||cmtHasLink(bio)))m='Links are not allowed in profile';
if(m){er.textContent=m;return;}
b.disabled=true;b.textContent='Saving...';er.textContent='';
db.collection('app_users').doc(S.user.uid).set({profileName:name,profileShop:shop,profileCity:city,profileBio:bio,profileUpdated:new Date().toISOString()},{merge:true}).then(function(){
CMT.name=name;try{localStorage.setItem('uc_username_'+S.user.uid,name);}catch(e){}
try{if(auth.currentUser)auth.currentUser.updateProfile({displayName:name}).then(function(){updateUserUI();}).catch(function(){});}catch(e){}
var a=document.getElementById('pf2Av'),n=document.getElementById('pf2Name');if(a)a.textContent=name.charAt(0);if(n)n.textContent=name;
b.disabled=false;b.textContent='Save changes';showToast('✅ Profile updated');
}).catch(function(err){b.disabled=false;b.textContent='Save changes';er.textContent=cmtStoreErr(err);});
}
function fbGroupName(tab,gid){var g=findGroupObj(tab,gid);return g?(g.glassName||g.name||g.partName||g.code||'Group'):'Group';}
function sendFlag(kind,text,extra){
var o={kind:kind,text:text,date:new Date().toISOString(),tab:S.tab,userEmail:S.user?S.user.email:'Anonymous',userName:S.user?(S.user.displayName||S.user.email.split('@')[0]):'Anonymous'};
for(var k in extra)o[k]=extra[k];
return db.collection('feedback').add(o);
}
function showDislikeReason(tabKey,gid){
window._rsDone=window._rsDone||{};
var gk=tabKey+':'+gid;if(window._rsDone[gk]||document.getElementById('rsOverlay')||!S.user)return;
var opts=[['straighten','Glass does not fit'],['search_off','My model is missing'],['rule','Wrong group / wrong models'],['more_horiz','Other issue']];
var o=document.createElement('div');o.id='rsOverlay';
o.innerHTML='<div id="rsSheet"><div class="cmt-grab"></div><h4>What went wrong?</h4><p>'+escHtml(fbGroupName(tabKey,gid))+' · helps us fix the data</p>'+
opts.map(function(x,i){return '<button class="rs-chip" onclick="rsPick('+i+')"><span class="material-symbols-rounded">'+x[0]+'</span>'+x[1]+'</button>';}).join('')+
'<button class="rs-skip" onclick="rsClose()">Skip</button></div>';
o._ctx={tab:tabKey,gid:gid,gk:gk,opts:opts};
o.addEventListener('click',function(e){if(e.target===o)rsClose();});
document.body.appendChild(o);
requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('show');});});
}
function rsClose(){var o=document.getElementById('rsOverlay');if(!o)return;o.classList.remove('show');setTimeout(function(){o.remove();},320);}
function rsPick(i){
var o=document.getElementById('rsOverlay');if(!o)return;var c=o._ctx;
window._rsDone[c.gk]=1;rsClose();
sendFlag('dislike','Dislike on "'+fbGroupName(c.tab,c.gid)+'" ('+String(c.tab).replace('pf_','')+'): '+c.opts[i][1],{gkey:c.gk}).then(function(){showToast('✅ Thanks, we will check this group');}).catch(function(){});
}
function cmtReported(id){try{return (JSON.parse(localStorage.getItem('uc_reported')||'[]')).indexOf(id)>=0;}catch(e){return false;}}
function cmtReport(id){
var c=CMT.list.filter(function(x){return x.id===id;})[0];if(!c||!S.user)return;
if(!confirm('Report this comment to the admin?'))return;
sendFlag('comment_report','Reported comment by "'+(c.username||'user')+'" in "'+fbGroupName(CMT.tab,CMT.gid)+'": '+c.text,{commentId:id,gkey:CMT.key}).then(function(){
try{var a=JSON.parse(localStorage.getItem('uc_reported')||'[]');a.push(id);localStorage.setItem('uc_reported',JSON.stringify(a.slice(-200)));}catch(e){}
cmtRenderList();showToast('✅ Reported. Thank you');
}).catch(function(){showToast('❌ Could not send report',true);});
}
var _uAudio=null;
function soundOn(){try{return localStorage.getItem('uc_sound')!=='off';}catch(e){return true;}}
function playLikeSound(){
if(!soundOn())return;
try{
var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
if(!_uAudio)_uAudio=new AC();
var c=_uAudio;if(c.state==='suspended')c.resume();
var t=c.currentTime,master=c.createGain();master.gain.value=0.22;master.connect(c.destination);
var o0=c.createOscillator(),g0=c.createGain();
o0.type='sine';o0.frequency.setValueAtTime(320,t);o0.frequency.exponentialRampToValueAtTime(760,t+.07);
g0.gain.setValueAtTime(0.0001,t);g0.gain.exponentialRampToValueAtTime(0.9,t+.012);g0.gain.exponentialRampToValueAtTime(0.0001,t+.12);
o0.connect(g0);g0.connect(master);o0.start(t);o0.stop(t+.14);
[[1318.5,.06],[1760,.15]].forEach(function(n){
[['sine',1,.9],['triangle',2,.18]].forEach(function(h){
var o=c.createOscillator(),g=c.createGain();
o.type=h[0];o.frequency.value=n[0]*h[1];
g.gain.setValueAtTime(0.0001,t+n[1]);
g.gain.exponentialRampToValueAtTime(h[2],t+n[1]+.015);
g.gain.exponentialRampToValueAtTime(0.0001,t+n[1]+.42);
o.connect(g);g.connect(master);o.start(t+n[1]);o.stop(t+n[1]+.45);
});
});
}catch(e){}
}
function toggleSound(btn){
var on=!soundOn();
try{localStorage.setItem('uc_sound',on?'on':'off');}catch(e){}
btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on?'true':'false');
btn.querySelector('.pf2-sw-t').textContent=on?'On':'Off';
if(on)playLikeSound();
}
var ADMIN_EMAIL = 'm.k.p.tyoup@gmail.com';
var S={tab:'glass',flat:[],uv:[],display:[],backcover:[],log:[],query:'',editId:null,user:null,role:'staff',premium:{isPremium:false,plan:null,trialEnd:null,premiumExpiry:null,loaded:false,staffFree:false},myVotes:{}};
var COLLECTIONS={flat:'flat_glasses',uv:'uv_glasses',display:'display_glasses',backcover:'backcover_glasses'};
var searchDebounceTimer=null;
var searchTrackTimer=null;
var partsDebounceTimer=null;
var searchSuggestTimer=null;
var partsSuggestTimer=null;
var toastTimer=null;
var db=null,auth=null;
var CLOUDINARY_CLOUD_NAME='ofso0hif';
var CLOUDINARY_UPLOAD_PRESET='geubv1rn';
var splashDone=false,dataLoaded=false;
function resolveCssColor(val){
if(!val||val.indexOf('var(')!==0)return val;
var name=val.slice(4,-1).trim();
var resolved=getComputedStyle(document.documentElement).getPropertyValue(name).trim();
return resolved||'#C9A15E';
}
function getSystemPrefersDark(){return !!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);}
function setTheme(mode,skipSave){
var html=document.documentElement;
html.classList.add('theme-switching');
var resolved=(mode==='dark'||(mode==='system'&&getSystemPrefersDark()))?'dark':'light';
html.setAttribute('data-theme',resolved);
var m=document.querySelector('meta[name="theme-color"]');
if(m)m.setAttribute('content',resolved==='dark'?'#15120D':'#F7F2EA');
if(!skipSave){try{localStorage.setItem('ucTheme',mode);}catch(e){}}
window.__ucThemeMode=mode;
var seg=document.getElementById('themeSeg');
if(seg)[].forEach.call(seg.querySelectorAll('.tseg-btn'),function(b){b.classList.toggle('active',b.getAttribute('data-theme-opt')===mode);});
setTimeout(function(){html.classList.remove('theme-switching');},420);
}
function initTheme(){
var saved='system';
try{saved=localStorage.getItem('ucTheme')||'system';}catch(e){}
setTheme(saved,true);
var seg=document.getElementById('themeSeg');
if(seg)[].forEach.call(seg.querySelectorAll('.tseg-btn'),function(b){
b.addEventListener('click',function(){
setTheme(b.getAttribute('data-theme-opt'));
if(navigator.vibrate)navigator.vibrate(8);
});
});
if(window.matchMedia){
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){
if(window.__ucThemeMode==='system')setTheme('system',true);
});
}
}
var I18N={
en:{
'menu.settings':'Settings','menu.theme':'Theme','menu.language':'Language','menu.shareApp':'Share App',
'menu.requests':'Requests','menu.reqDisplay':'Request Display Update','menu.reqGlass':'Request Glass Update',
'menu.personal':'Personal','menu.favorites':'My Favorites','menu.trending':'Trending Today','menu.exportList':'Export List (CSV)',
'menu.notifications':'Notifications','menu.feedback':'Send Feedback','menu.aboutLegal':'About & Legal',
'menu.logout':'Logout','menu.login':'Login','menu.madeWith':'Made with ❤️',
'splash.tag':'Find Compatible Glass & Spare Parts',
'login.title':'Universal Combo','login.sub':'Create your account or log in','login.divider':'or with email',
'login.signin':'Sign In','login.signup':'Sign Up','login.name':'Your name','login.email':'Email address','login.password':'Password',
'header.sync':'Live Sync Active','tab.glass':'Glass','tab.backcover':'Back Cover',
'search.placeholder':'Search phone model (e.g. Vivo Y21)','search.clear':'Clear',
'quickaccess.title':'Quick Access','pf.title':'Parts Finder','pf.sub':'Display, Frame, Back Door, CC Board, Battery',
'stat.groups':'Groups','stat.models':'Models','stat.categories':'Categories','stat.updated':'Updated',
'addbtn.glass':'Add New Glass Group','offline.text':'No internet — showing cached data',
'nav.home':'Home','nav.parts':'Spare Parts','nav.updates':'Updates',
'pf.header':'Spare Parts','pf.searchph':'Search phone model (e.g. Vivo Y21)',
'updates.header':'Updates','updates.whatsnew':"What's New",'updates.recent':'Recent Updates','updates.version':'Version History','updates.dbinfo':'Database Information','updates.appinfo':'App Info'
},
hi:{
'menu.settings':'सेटिंग्स','menu.theme':'थीम','menu.language':'भाषा','menu.shareApp':'ऐप शेयर करें',
'menu.requests':'रिक्वेस्ट','menu.reqDisplay':'डिस्प्ले अपडेट रिक्वेस्ट','menu.reqGlass':'ग्लास अपडेट रिक्वेस्ट',
'menu.personal':'पर्सनल','menu.favorites':'मेरे पसंदीदा','menu.trending':'आज ट्रेंडिंग','menu.exportList':'लिस्ट एक्सपोर्ट (CSV)',
'menu.notifications':'नोटिफिकेशन','menu.feedback':'फीडबैक भेजें','menu.aboutLegal':'ऐप के बारे में',
'menu.logout':'लॉगआउट','menu.login':'लॉगिन','menu.madeWith':'❤️ के साथ बनाया गया',
'splash.tag':'कम्पैटिबल ग्लास और स्पेयर पार्ट्स ढूंढें',
'login.title':'Universal Combo','login.sub':'अपना अकाउंट बनाएं या लॉगिन करें','login.divider':'या ईमेल से',
'login.signin':'साइन इन','login.signup':'साइन अप','login.name':'आपका नाम','login.email':'ईमेल एड्रेस','login.password':'पासवर्ड',
'header.sync':'लाइव सिंक एक्टिव','tab.glass':'ग्लास','tab.backcover':'बैक कवर',
'search.placeholder':'फ़ोन मॉडल या पार्ट खोजें...','search.clear':'हटाएं',
'quickaccess.title':'क्विक एक्सेस','pf.title':'पार्ट्स फाइंडर','pf.sub':'डिस्प्ले, फ्रेम, बैक डोर, CC बोर्ड, बैटरी',
'stat.groups':'ग्रुप्स','stat.models':'मॉडल्स','stat.categories':'कैटेगरी','stat.updated':'अपडेटेड',
'addbtn.glass':'नया ग्लास जोड़ें','offline.text':'इंटरनेट नहीं है — सेव्ड डेटा दिखाया जा रहा है',
'nav.home':'होम','nav.parts':'स्पेयर पार्ट्स','nav.updates':'अपडेट्स',
'pf.header':'स्पेयर पार्ट्स','pf.searchph':'फोन मॉडल खोजें... Vivo Y21',
'updates.header':'अपडेट्स','updates.whatsnew':'नया क्या है','updates.recent':'हाल की अपडेट्स','updates.version':'वर्शन हिस्ट्री','updates.dbinfo':'डेटाबेस जानकारी','updates.appinfo':'ऐप जानकारी'
}
};
var currentLang='en';
function t(key){return (I18N[currentLang]&&I18N[currentLang][key])||(I18N.en[key])||key;}
function applyLanguage(lang){
currentLang=(lang==='hi')?'hi':'en';
document.documentElement.setAttribute('lang',currentLang==='hi'?'hi':'en');
[].forEach.call(document.querySelectorAll('[data-i18n]'),function(el){
var key=el.getAttribute('data-i18n');
el.textContent=t(key);
});
[].forEach.call(document.querySelectorAll('[data-i18n-ph]'),function(el){
var key=el.getAttribute('data-i18n-ph');
el.setAttribute('placeholder',t(key));
});
try{localStorage.setItem('ucLang',currentLang);}catch(e){}
var seg=document.getElementById('langSeg');
if(seg)[].forEach.call(seg.querySelectorAll('.tseg-btn'),function(b){b.classList.toggle('active',b.getAttribute('data-lang-opt')===currentLang);});
}
function initLanguage(){
var saved='en';
try{saved=localStorage.getItem('ucLang')||'en';}catch(e){}
applyLanguage(saved);
var seg=document.getElementById('langSeg');
if(seg)[].forEach.call(seg.querySelectorAll('.tseg-btn'),function(b){
b.addEventListener('click',function(){
applyLanguage(b.getAttribute('data-lang-opt'));
if(navigator.vibrate)navigator.vibrate(8);
});
});
}
var PART_TYPES=[
{key:'display',label:'Display',icon:'🖥️',col:'parts_display',color:'#C89A4B'},
{key:'battery',label:'Battery',icon:'🔋',col:'parts_battery',color:'#96892C'},
{key:'frame',label:'Frame',icon:'⬜',col:'parts_frame',color:'#B08D6A'},
{key:'backdoor',label:'Back Door',icon:'🚪',col:'parts_backdoor',color:'#96672C'},
{key:'ccboard',label:'CC Board',icon:'🔌',col:'parts_ccboard',color:'#2C9667'},
{key:'middlestrip',label:'Middle Strip',icon:'▭',col:'parts_middlestrip',color:'#7A8C6E'},
{key:'onoff',label:'On/Off Button',icon:'🔘',col:'parts_onoff',color:'#8C6E7A'},
{key:'fingerprint',label:'Fingerprint',icon:'👆',col:'parts_fingerprint',color:'#6E7A8C'}
];
var PF={data:{},query:'',editKey:null,editId:null,loaded:false,ready:false,activeIdx:0,tabsInit:false,currentCategory:PART_TYPES[0].key};
var GQ='';
var CAT_ORDER=['glass','backcover'].concat(PART_TYPES.map(function(t){return t.key;}));
function syncCurrentCategory(){
PF.currentCategory=PART_TYPES[PF.activeIdx].key;
renderPartsAddBtn();
}
PART_TYPES.forEach(function(t){PF.data[t.key]=[];});
var PF_ICONS={
display:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="13" y="4" width="22" height="40" rx="7" stroke="currentColor" stroke-width="2.2"/>'+
'<circle cx="24" cy="10.5" r="1.3" fill="currentColor"/>'+
'<path class="pf-ic-reflect r1" d="M19 22 L25 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'+
'<path class="pf-ic-reflect r2" d="M23.5 26 L29 16.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'+
'</svg>',
frame:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<defs>'+
'<clipPath id="pfFrameClip"><rect x="12" y="4" width="24" height="40" rx="7"/></clipPath>'+
'<linearGradient id="pfFrameGrad" x1="0" y1="0" x2="0" y2="1">'+
'<stop offset="0" stop-color="white" stop-opacity="0"/>'+
'<stop offset=".5" stop-color="white" stop-opacity=".6"/>'+
'<stop offset="1" stop-color="white" stop-opacity="0"/>'+
'</linearGradient>'+
'</defs>'+
'<rect x="12" y="4" width="24" height="40" rx="7" stroke="currentColor" stroke-width="2.2"/>'+
'<line x1="36.4" y1="14" x2="39" y2="14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'+
'<line x1="36.4" y1="20" x2="39" y2="20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'+
'<line x1="9" y1="17" x2="11.6" y2="17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'+
'<g clip-path="url(#pfFrameClip)"><rect class="pf-ic-frame-sweep" x="6" y="-20" width="36" height="16" fill="url(#pfFrameGrad)"/></g>'+
'</svg>',
backdoor:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="10" y="4" width="28" height="40" rx="7" stroke="currentColor" stroke-width="2.2"/>'+
'<circle cx="18.5" cy="13" r="4.1" stroke="currentColor" stroke-width="2.2"/>'+
'<circle cx="18.5" cy="22" r="4.1" stroke="currentColor" stroke-width="2.2"/>'+
'<circle cx="18.5" cy="29.3" r="1.5" stroke="currentColor" stroke-width="1.6"/>'+
'<g class="pf-ic-camlight" style="transform-origin:18.5px 13px;transform-box:view-box">'+
'<path d="M18.5 8.9 A4.1 4.1 0 0 1 22.6 13" stroke="#2D3339" stroke-width="2.2" stroke-linecap="round" fill="none"/>'+
'</g>'+
'<g opacity=".32" fill="currentColor">'+
'<circle cx="28" cy="16" r=".55"/><circle cx="31.4" cy="16" r=".55"/>'+
'<circle cx="28" cy="19.4" r=".55"/><circle cx="31.4" cy="19.4" r=".55"/>'+
'<circle cx="28" cy="22.8" r=".55"/><circle cx="31.4" cy="22.8" r=".55"/>'+
'<circle cx="28" cy="26.2" r=".55"/><circle cx="31.4" cy="26.2" r=".55"/>'+
'</g>'+
'</svg>',
ccboard:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="13" y="5" width="20" height="7" rx="2.2" stroke="currentColor" stroke-width="2.2"/>'+
'<path class="pf-ic-pins" d="M16.5 8.5h13" stroke="var(--brand-2)" stroke-width="1.6" stroke-linecap="round"/>'+
'<path class="pf-ic-ribbon" d="M18 12c0 6 11 7 11 13s-11 7-11 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>'+
'<rect x="13" y="36" width="20" height="7" rx="2.2" stroke="currentColor" stroke-width="2.2"/>'+
'<path class="pf-ic-pins" d="M16.5 39.5h13" stroke="var(--brand-2)" stroke-width="1.6" stroke-linecap="round"/>'+
'</svg>',
battery:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="19" y="6" width="10" height="4.5" rx="1.6" stroke="currentColor" stroke-width="2.2"/>'+
'<rect x="11" y="10" width="26" height="32" rx="7" stroke="currentColor" stroke-width="2.2"/>'+
'<rect class="pf-batt-cell" data-idx="0" x="15.5" y="33" width="17" height="5.4" rx="1.6" fill="var(--success)"/>'+
'<rect class="pf-batt-cell" data-idx="1" x="15.5" y="26.2" width="17" height="5.4" rx="1.6" fill="var(--success)"/>'+
'<rect class="pf-batt-cell" data-idx="2" x="15.5" y="19.4" width="17" height="5.4" rx="1.6" fill="var(--success)"/>'+
'<rect class="pf-batt-cell" data-idx="3" x="15.5" y="12.6" width="17" height="5.4" rx="1.6" fill="var(--success)"/>'+
'</svg>',
middlestrip:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="6" y="18.5" width="36" height="11" rx="5.5" stroke="currentColor" stroke-width="2.2"/>'+
'<line x1="14.5" y1="18.5" x2="14.5" y2="29" stroke="currentColor" stroke-width="1.6" opacity=".55"/>'+
'<line x1="33.5" y1="18.5" x2="33.5" y2="29" stroke="currentColor" stroke-width="1.6" opacity=".55"/>'+
'<circle cx="24" cy="24" r="1.4" fill="currentColor"/>'+
'<line x1="9" y1="24" x2="11.6" y2="24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>'+
'<line x1="36.4" y1="24" x2="39" y2="24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>'+
'</svg>',
onoff:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="17" y="5" width="14" height="38" rx="7" stroke="currentColor" stroke-width="2.2"/>'+
'<line x1="24" y1="14" x2="24" y2="22.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'+
'<path d="M18.7 20.3a6 6 0 1 0 10.6 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>'+
'<line x1="9" y1="16" x2="11.6" y2="16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>'+
'</svg>',
fingerprint:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="8" y="8" width="32" height="32" rx="9" stroke="currentColor" stroke-width="2.2"/>'+
'<path d="M24 15.5c-5.2 0-9.3 4.2-9.3 9.3v3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>'+
'<path d="M24 19.3c-3.1 0-5.6 2.5-5.6 5.6v3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>'+
'<path d="M24 23c-1.6 0-2.8 1.3-2.8 2.9v3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>'+
'<path d="M29.3 17.2c2.3 1.9 3.7 4.8 3.7 7.9v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>'+
'<line x1="24" y1="33.2" x2="24" y2="31.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'+
'</svg>',
glass:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="12" y="4" width="24" height="40" rx="8" stroke="currentColor" stroke-width="2.2"/>'+
'<circle cx="24" cy="10.3" r="1.5" fill="currentColor" opacity=".55"/>'+
'<path d="M17.5 30 L24.5 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".8"/>'+
'<path d="M22.5 33.5 L28 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".4"/>'+
'</svg>',
backcover:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'+
'<rect x="12" y="4" width="24" height="40" rx="8" stroke="currentColor" stroke-width="2.2"/>'+
'<rect x="16.3" y="8.3" width="13" height="13" rx="4" stroke="currentColor" stroke-width="2"/>'+
'<circle cx="20.4" cy="12.2" r="1.9" stroke="currentColor" stroke-width="1.5"/>'+
'<circle cx="25.6" cy="12.2" r="1.9" stroke="currentColor" stroke-width="1.5"/>'+
'<circle cx="20.4" cy="17.1" r="1.9" stroke="currentColor" stroke-width="1.5"/>'+
'<circle cx="25.6" cy="17.4" r="1" fill="currentColor"/>'+
'</svg>'
};
var PF_ANIM_MS={display:600,frame:500,backdoor:800,ccboard:700,battery:350,middlestrip:400,onoff:400,fingerprint:400};
(function initQsIcons(){
['glass','backcover','display','battery','frame','backdoor','ccboard','middlestrip','onoff','fingerprint'].forEach(function(k){
var el=document.getElementById('qsIc-'+k);
if(el&&PF_ICONS[k])el.innerHTML=PF_ICONS[k];
});
})();
function isAdmin(){return S.role==='admin';}
function grpNo(g){if(g.no)return g.no;var i=getList().findIndex(function(x){return x.id===g.id;});return i+1;}
function nextGrpNo(k){var l=(k==='flat'||k==='uv')?S.flat.concat(S.uv):(S[k]||[]),m=0,u=0;l.forEach(function(g){if(g.no>m)m=g.no;else if(!g.no)u=1;});return u?0:m+1;}
function getList(){var l=_getList0();return l.some(function(g){return g.no;})?l.slice().sort(function(a,b){return(a.no||1e9)-(b.no||1e9);}):l;}
function _getList0(){
if(S.tab==='glass'){
S.flat.forEach(function(g){g._type='flat';});
S.uv.forEach(function(g){g._type='uv';});
return S.flat.concat(S.uv);
}
return S[S.tab];
}
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function lsGetJSON(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch(e){return null;}}
function lsSetJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var ADASH_BRANDS=['REALME','VIVO','OPPO','SAMSUNG','REDMI','MOTO','ONEPLUS','XIAOMI','POCO','NOTHING','IQOO','LAVA','INFINIX','TECNO','NOKIA','HONOR'];
function detectSearchBrand(text){
var up=' '+String(text).toUpperCase()+' ';
for(var i=0;i<ADASH_BRANDS.length;i++){if(up.indexOf(' '+ADASH_BRANDS[i])>=0)return ADASH_BRANDS[i];}
return null;
}
function adashDedupe(list){
var last={},out=[];
(list||[]).forEach(function(a){
if(a.type==='search'){
var e=(a.email||'').toLowerCase();
var q=(a.detail||'').toLowerCase().replace(/^searched\s*/,'').replace(/^"|"$/g,'').trim();
var t=new Date(a.ts).getTime()||0;
var L=last[e];
if(L){
var gap=Math.abs(L.t-t);
var related=(L.q.startsWith(q)||q.startsWith(L.q));
if((related&&gap<120000)||(L.q===q&&gap<300000)){L.t=t;return;}
}
last[e]={q:q,t:t};
}
out.push(a);
});
return out;
}
function logActivity(type,detail){
if(!db||!S.user||!S.user.email)return;
db.collection('activity_log').add({type:type,email:S.user.email,detail:detail||'',ts:new Date().toISOString()}).catch(function(){});
}
var US={pend:{},sets:{},tmr:null,uid:null};
function usUid(){return (S.user&&S.user.uid)||US.uid||null;}
function usInc(f,n){
if(!db||!usUid())return;
US.pend[f]=(US.pend[f]||0)+(n||1);
if(!US.tmr)US.tmr=setTimeout(usFlush,30000);
}
function usSet(o){
if(!db||!usUid())return;
for(var k in o)US.sets[k]=o[k];
if(!US.tmr)US.tmr=setTimeout(usFlush,30000);
}
function usFlush(){
clearTimeout(US.tmr);US.tmr=null;
var uid=usUid();
if(!db||!uid)return;
var keys=Object.keys(US.pend),skeys=Object.keys(US.sets);
if(!keys.length&&!skeys.length)return;
var d={};
skeys.forEach(function(k){d[k]=US.sets[k];});
keys.forEach(function(k){d[k]=firebase.firestore.FieldValue.increment(US.pend[k]);});
US.pend={};US.sets={};
d.email=(S.user&&S.user.email)||'';
d.lastSeenTs=new Date().toISOString();
db.collection('user_stats').doc(uid).set(d,{merge:true}).catch(function(){});
}
document.addEventListener('visibilitychange',function(){if(document.hidden)usFlush();});
window.addEventListener('pagehide',usFlush);
function funnelDaily(field,n){
if(!db)return;
var today=new Date().toISOString().slice(0,10);
var d={date:today};d[field]=firebase.firestore.FieldValue.increment(n||1);
db.collection('search_daily').doc(today).set(d,{merge:true}).catch(function(){});
}
var __phT={};
function trackPaywallHit(kind,label){
var t=Date.now();
if(__phT[kind]&&t-__phT[kind]<300000)return;
__phT[kind]=t;
funnelDaily(kind==='limit'?'f_limit':'f_lock');
usInc(kind==='limit'?'limitHits':'lockHits');
usSet({lastHitTs:new Date().toISOString(),lastHitKind:kind==='limit'?'Free search limit':'Locked: '+(label||'category')});
}
function logAdminAction(msg){
if(!db||!S.user||!isAdmin())return;
db.collection('activity_log').add({type:'admin_action',email:S.user.email,detail:String(msg).slice(0,140),ts:new Date().toISOString()}).catch(function(){});
}
function glassTypeLabel(k){return k==='backcover'?'Back Cover':(k==='uv'?'Curved Glass':'Flat Glass');}
function usDeviceLabel(model,platVer){
var ua=navigator.userAgent||'',os='',m;
if(ua.match(/Android\s([\d.]+)/))os='Android '+(platVer||ua.match(/Android\s([\d.]+)/)[1]);
else if((m=ua.match(/iPhone OS ([\d_]+)/)))os='iOS '+m[1].replace(/_/g,'.');
else if(/Windows/.test(ua))os='Windows';
else if(/Mac OS X/.test(ua))os='Mac';
else os='Other';
var br='Browser';
if((m=ua.match(/SamsungBrowser\/(\d+)/)))br='Samsung Browser '+m[1];
else if((m=ua.match(/Firefox\/(\d+)/)))br='Firefox '+m[1];
else if((m=ua.match(/(?:Chrome|CriOS)\/(\d+)/)))br='Chrome '+m[1];
else if(/Safari/.test(ua))br='Safari';
if(!model){m=ua.match(/Android[^;]*;\s*([^;)]+)/);if(m&&m[1].trim().length>1)model=m[1].trim();}
return (model?model+' · ':'')+os+' · '+br;
}
function usSession(user){
if(!db||!user||!user.uid)return;
US.uid=user.uid;
try{if(sessionStorage.getItem('us_sess_'+user.uid))return;sessionStorage.setItem('us_sess_'+user.uid,'1');}catch(e){}
var pwa=false;
try{pwa=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;}catch(e){}
usInc('opens');
usSet({dev:usDeviceLabel('',''),pwa:pwa,scr:(screen.width||0)+'x'+(screen.height||0),lang:navigator.language||'',lastOpenTs:new Date().toISOString()});
try{
if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues){
navigator.userAgentData.getHighEntropyValues(['model','platformVersion']).then(function(v){
var pv=v.platformVersion?String(v.platformVersion).split('.')[0]:'';
if(v.model||pv)usSet({dev:usDeviceLabel(v.model||'',pv)});
}).catch(function(){});
}
}catch(e){}
}
function trackUserSession(user){
if(!db||!user||!user.email)return;
checkStaffFreeStatus(user.email);
usSession(user);
var ref=db.collection('app_users').doc(user.uid);
ref.get().then(function(doc){
var now=new Date().toISOString();
if(!doc.exists){
var trialEnd=new Date(Date.now()+7*24*60*60*1000).toISOString();
var newUserData={email:user.email,joinTs:now,lastActiveTs:now,trialEnd:trialEnd,premiumExpiry:null,plan:'trial'};
ref.set(newUserData);
db.collection('activity_log').add({type:'signup',email:user.email,detail:'New user registered',ts:now}).catch(function(){});
applyPremiumData(newUserData);
} else {
var docData=doc.data();
var updates={lastActiveTs:now,email:user.email};
if(!docData.legacyFreeMonthGranted){
var bonusExpiry=new Date(Date.now()+30*24*60*60*1000).toISOString();
var currentExpiry=docData.premiumExpiry?new Date(docData.premiumExpiry).getTime():0;
if(new Date(bonusExpiry).getTime()>currentExpiry){
updates.premiumExpiry=bonusExpiry;
if(!docData.plan||docData.plan==='trial')updates.plan='legacy_bonus';
}
updates.legacyFreeMonthGranted=true;
db.collection('activity_log').add({type:'legacy_bonus',email:user.email,detail:'Existing user granted 1 month free premium',ts:now}).catch(function(){});
}
ref.update(updates).then(function(){
applyPremiumData(Object.assign({},docData,updates));
}).catch(function(dbErr){
console.error('app_users update failed:',dbErr);
applyPremiumData(docData);
});
}
try{
if(!sessionStorage.getItem('adash_open_logged')){
sessionStorage.setItem('adash_open_logged','1');
db.collection('activity_log').add({type:'open',email:user.email,detail:'Opened app',ts:now}).catch(function(){});
}
}catch(e){}
}).catch(function(){});
}
function applyPremiumData(data){
data=data||{};
S.premium.trialEnd=data.trialEnd||null;
S.premium.premiumExpiry=data.premiumExpiry||null;
S.premium.plan=data.plan||null;
S.premium.loaded=true;
updatePremiumUI();
}
function isPremiumActive(){
if(PLAY_MODE||isAdmin())return true;
if(S.premium.staffFree)return true;
var p=S.premium;
if(!p.loaded)return false;
var now=Date.now();
if(p.trialEnd&&new Date(p.trialEnd).getTime()>now)return true;
if(p.premiumExpiry&&new Date(p.premiumExpiry).getTime()>now)return true;
return false;
}
function trialDaysLeft(){
if(!S.premium.trialEnd)return 0;
var ms=new Date(S.premium.trialEnd).getTime()-Date.now();
return Math.max(0,Math.ceil(ms/(24*60*60*1000)));
}
function isOnTrial(){
var p=S.premium;
if(!p.trialEnd)return false;
var trialActive=new Date(p.trialEnd).getTime()>Date.now();
var paidActive=p.premiumExpiry&&new Date(p.premiumExpiry).getTime()>Date.now();
return trialActive&&!paidActive;
}
var GLASS_FREE_SEARCHES=10;
var lastCountedGlassQuery='';
function todayStr(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function getGlassSearchUsage(){
var u=lsGetJSON('glassSearchUsage');
if(!u||u.date!==todayStr())u={date:todayStr(),count:0};
return u;
}
function glassSearchesLeft(){
if(isAdmin()||isPremiumActive())return Infinity;
return Math.max(0,GLASS_FREE_SEARCHES-getGlassSearchUsage().count);
}
function registerGlassSearch(q){
if(isAdmin()||isPremiumActive())return true;
if(q===lastCountedGlassQuery)return true;
var u=getGlassSearchUsage();
if(u.count>=GLASS_FREE_SEARCHES)return false;
u.count++;lsSetJSON('glassSearchUsage',u);
lastCountedGlassQuery=q;
return true;
}
function glassLimitReachedHtml(){
return '<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">lock</span></div><p class="empty-t">Today\'s '+GLASS_FREE_SEARCHES+' free searches are used up</p>'+
'<p class="empty-s" style="margin-bottom:14px">Free searches renew tomorrow, or go Premium now for unlimited search</p>'+
'<button class="cbtn" style="max-width:220px;margin:0 auto" onclick="openUpgradeModal()">⭐ Upgrade</button></div>';
}
function glassSearchPromptHtml(showQuota){
var quotaHtml='';
if(showQuota&&!isAdmin()&&!isPremiumActive()){
quotaHtml='<p class="empty-s" style="margin-top:8px;color:var(--warning)">🔍 '+glassSearchesLeft()+'/'+GLASS_FREE_SEARCHES+' free searches left today</p>';
}
return '<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">search</span></div><p class="empty-t">Search your model</p>'+
'<p class="empty-s">Type the model name in the search box above</p>'+quotaHtml+'</div>';
}
function categoryLockedBrowseHtml(label){
return '<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">lock</span></div><p class="empty-t">'+label+' is a Premium feature</p>'+
'<p class="empty-s" style="margin-bottom:14px">Free trial has ended — upgrade for full access</p>'+
'<button class="cbtn" style="max-width:220px;margin:0 auto" onclick="openUpgradeModal()">⭐ Upgrade</button></div>';
}
function categoryTeaserHtml(count,label){
trackPaywallHit('lock',label);
return '<div class="empty" style="padding-top:26px">'+
'<div class="empty-ico"><span class="material-symbols-rounded">lock</span></div>'+
'<p class="empty-t">'+count+' '+label+' result'+(count>1?'s':'')+' found!</p>'+
'<p class="empty-s" style="margin-bottom:14px">Unlock Premium to view this</p>'+
'<button class="cbtn" style="max-width:220px;margin:0 auto" onclick="openUpgradeModal()">⭐ Unlock</button></div>';
}
function updatePremiumUI(){
var card=document.getElementById('menuPremiumCard');
var title=document.getElementById('menuPremiumTitle');
var sub=document.getElementById('menuPremiumSub');
var btn=document.getElementById('menuPremiumBtn');
var lockBadge=document.getElementById('exportLockBadge');
var profileBadge=document.getElementById('menuUserPremiumBadge');
var avatar=document.getElementById('menuUserAvatar');
if(!card)return;
if(!S.user){
card.style.cursor='pointer';
card.onclick=openUpgradeModal;
title.textContent='Go Premium';
sub.textContent='Log in to start your 7-day free trial';
btn.classList.remove('hide');btn.textContent='Sign Up →';
if(lockBadge)lockBadge.classList.remove('hide');
if(profileBadge)profileBadge.classList.add('hide');
if(avatar)avatar.classList.remove('is-premium','is-trial');
return;
}
if(isPremiumActive()){
if(S.premium.staffFree){
title.textContent='👥 Free Staff Access';
sub.textContent='Granted by your shop admin — all features unlocked';
btn.classList.add('hide');
card.style.cursor='default';
card.onclick=null;
if(profileBadge){
profileBadge.classList.remove('hide','trial');
profileBadge.innerHTML='<span class="material-symbols-rounded" style="font-size:11px">badge</span>Staff';
}
if(avatar){avatar.classList.remove('is-trial');avatar.classList.add('is-premium');}
} else if(isOnTrial()){
card.style.cursor='pointer';
card.onclick=openUpgradeModal;
title.innerHTML='Free Trial Active<span class="trial-days-chip">'+trialDaysLeft()+' days left</span>';
sub.textContent='All premium features are unlocked — upgrade to keep them active';
btn.classList.remove('hide');btn.textContent='View plans →';
if(profileBadge){
profileBadge.classList.remove('hide');
profileBadge.classList.add('trial');
profileBadge.innerHTML='<span class="material-symbols-rounded" style="font-size:11px">schedule</span>Trial';
}
if(avatar){avatar.classList.remove('is-premium');avatar.classList.add('is-trial');}
} else {
card.style.cursor='pointer';
card.onclick=openUpgradeModal;
title.textContent='⭐ Premium Member';
sub.textContent='All features unlocked — thank you!';
btn.classList.remove('hide');btn.textContent='Manage Plan →';
var pdl=S.premium.premiumExpiry?Math.ceil((new Date(S.premium.premiumExpiry).getTime()-Date.now())/864e5):999;
if(pdl<=7){
title.textContent=pdl<=1?'⏳ Premium expires today or tomorrow':'⏳ Premium expires in '+pdl+' days';
sub.textContent='Renew now so Search, Back Cover and Parts stay unlocked';
btn.textContent='Renew →';
try{
var rk=lsGetJSON('renewToastDay');
if(rk!==todayStr()){lsSetJSON('renewToastDay',todayStr());setTimeout(function(){showToast('⏳ Your premium expires in '+pdl+' days — renew from the Menu');},2500);}
}catch(e){}
}
if(profileBadge){
profileBadge.classList.remove('hide','trial');
profileBadge.innerHTML='<span class="material-symbols-rounded" style="font-size:11px">workspace_premium</span>Premium';
}
if(avatar){avatar.classList.remove('is-trial');avatar.classList.add('is-premium');}
}
if(lockBadge)lockBadge.classList.add('hide');
} else {
card.style.cursor='pointer';
card.onclick=openUpgradeModal;
title.textContent='Go Premium';
sub.textContent='Unlimited search, Back Cover/Parts unlock and Bulk Export';
btn.classList.remove('hide');btn.textContent='Upgrade →';
if(lockBadge)lockBadge.classList.remove('hide');
if(profileBadge)profileBadge.classList.add('hide');
if(avatar)avatar.classList.remove('is-premium','is-trial');
}
}
function openUpgradeModal(){
if(PLAY_MODE)return;
closeMenu();
try{
var __paid=S.premium&&S.premium.premiumExpiry&&new Date(S.premium.premiumExpiry).getTime()>Date.now();
if(!isAdmin()&&!__paid){funnelDaily('f_popup');usInc('popups');}
}catch(e){}
var trialHtml=S.user&&isOnTrial()?'<div class="pw-trial-banner"><span class="material-symbols-rounded">redeem</span>Your free trial is active — '+trialDaysLeft()+' days left</div>':'';
var notLoggedInHtml=!S.user?'<div class="pw-trial-banner" style="background:var(--warning-bg);border-color:var(--brand);color:var(--brand)"><span class="material-symbols-rounded">waving_hand</span>Log in or sign up first — new users get 7 days FREE</div>':'';
openModal(
'<div class="mhead"><span class="mtitle">⭐ Premium Plan</span><button class="mclose" onclick="closeModal()"><span class="material-symbols-rounded" style="font-size:16px">close</span></button></div>'+
'<div class="pw-wrap">'+
'<div class="pw-hero"><div class="pw-hero-ic"><span class="material-symbols-rounded">rocket_launch</span></div><div class="pw-hero-title">Speed up your business</div><div class="pw-hero-sub">Save more time, handle more customers</div></div>'+
notLoggedInHtml+trialHtml+
'<div class="pw-features">'+
'<div class="pw-feat-row"><span class="pw-feat-ic c1 material-symbols-rounded">travel_explore</span><span><b>Unlimited Glass Search</b> — remove the daily limit of 10 free searches</span></div>'+
'<div class="pw-feat-row"><span class="pw-feat-ic c2 material-symbols-rounded">widgets</span><span><b>Back Cover + Spare Parts</b> — full access (Display, Frame, Battery and more)</span></div>'+
'<div class="pw-feat-row"><span class="pw-feat-ic c3 material-symbols-rounded">file_download</span><span><b>Bulk Export</b> — download the full list as Excel/CSV in one tap</span></div>'+
'</div>'+
'<div class="pw-plans">'+
'<div class="pw-plan sel" id="planMonthly" onclick="selectPlan(\'monthly\')">'+
'<span class="pw-plan-ic material-symbols-rounded">calendar_month</span><div class="pw-plan-name">MONTHLY</div><div class="pw-plan-price">₹49<span>/mo</span></div><div class="pw-plan-note">&nbsp;</div>'+
'</div>'+
'<div class="pw-plan" id="planYearly" onclick="selectPlan(\'yearly\')">'+
'<div class="pw-plan-badge">SAVE ₹89</div><span class="pw-plan-ic material-symbols-rounded">workspace_premium</span><div class="pw-plan-name">YEARLY</div><div class="pw-plan-price">₹499<span>/yr</span></div><div class="pw-plan-note">≈ ₹41.6/mo</div>'+
'</div>'+
'</div>'+
'<button class="pw-cta" onclick="startCheckout()"><span class="material-symbols-rounded">lock_open</span>'+(S.user?'Continue':'Log in to Continue')+'</button>'+
'<div class="pw-fine">Cancel anytime. Payments are secured via Razorpay.</div>'+
'</div>'
);
}
var selectedPlan='monthly';
function selectPlan(p){
selectedPlan=p;
document.getElementById('planMonthly').classList.toggle('sel',p==='monthly');
document.getElementById('planYearly').classList.toggle('sel',p==='yearly');
}
var RAZORPAY_WORKER_URL='https://universal-combo-payments.m-k-p-tyoup.workers.dev';
var RAZORPAY_KEY_ID='rzp_live_THoq3uA2byE3uT';
var TESTING_MODE=false;
var NOTIFY_WORKER_URL='https://notify-worker.m-k-p-tyoup.workers.dev';
function showDebugBox(msg){
var old=document.getElementById('debugBoxX');
if(old){
old.firstChild.textContent = old.firstChild.textContent + '\n\n---\n\n' + msg;
return;
}
var box=document.createElement('div');
box.id='debugBoxX';
box.style.cssText='position:fixed;top:10px;left:10px;right:10px;background:#111;color:#0f0;padding:14px;border-radius:10px;z-index:99999;font-size:12px;white-space:pre-wrap;word-break:break-all;max-height:60vh;overflow:auto;border:2px solid #C9A15E;';
var textEl=document.createElement('div');
textEl.textContent=msg;
box.appendChild(textEl);
var closeBtn=document.createElement('button');
closeBtn.textContent='✕ Close';
closeBtn.style.cssText='display:block;margin-top:10px;padding:8px 16px;background:#C9A15E;color:#111;border:none;border-radius:6px;font-weight:bold;';
closeBtn.onclick=function(){box.remove();};
box.appendChild(closeBtn);
document.body.appendChild(box);
}
function startCheckout(){
if(PLAY_MODE)return;
if(!S.user){closeModal();showLogin();return;}
var ctaBtn=document.querySelector('.pw-cta');
if(ctaBtn){ctaBtn.disabled=true;ctaBtn.textContent='Please wait...';}
fetch(RAZORPAY_WORKER_URL+'/create-order',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
plan:selectedPlan,
uid:S.user.uid,
amount: selectedPlan==='yearly' ? 49900 : 4900
})
})
.then(function(res){
return res.text().then(function(txt){
var parsed=null;
try{parsed=JSON.parse(txt);}catch(e){}
return {status:res.status, text:txt, json:parsed};
});
})
.then(function(result){
if(!result.json||!result.json.orderId){
showDebugBox('Status: '+result.status+'\nResponse: '+result.text);
throw new Error('Order creation failed');
}
var order=result.json;
var options={
key:order.keyId||RAZORPAY_KEY_ID,
amount:order.amount,
currency:order.currency,
name:'Universal Combo',
description:(selectedPlan==='yearly'?'Yearly Premium':'Monthly Premium'),
order_id:order.orderId,
prefill:{email:S.user.email||''},
theme:{color:'#C9A15E'},
handler:function(response){
verifyAndActivatePremium(response);
},
modal:{
ondismiss:function(){
funnelDaily('f_paycancel');logActivity('pay_cancel','closed the payment window ('+selectedPlan+')');
if(ctaBtn){ctaBtn.disabled=false;ctaBtn.textContent='Continue';}
}
}
};
var rzp=new Razorpay(options);
rzp.on('payment.failed',function(){
funnelDaily('f_payfail');usInc('payFails');logActivity('pay_fail','payment failed ('+selectedPlan+')');
showToast('❌ Payment failed, please try again',true);
if(ctaBtn){ctaBtn.disabled=false;ctaBtn.textContent='Continue';}
});
rzp.open();
funnelDaily('f_paystart');usInc('payStarts');logActivity('pay_start','started '+selectedPlan+' payment');
})
.catch(function(err){
showDebugBox('CATCH ERROR: '+err.message);
showToast('⚠️ Payment could not start, please try again',true);
if(ctaBtn){ctaBtn.disabled=false;ctaBtn.textContent='Continue';}
});
}
function verifyAndActivatePremium(response){
fetch(RAZORPAY_WORKER_URL+'/verify-payment',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
razorpay_order_id:response.razorpay_order_id,
razorpay_payment_id:response.razorpay_payment_id,
razorpay_signature:response.razorpay_signature
})
})
.then(function(res){return res.json();})
.then(function(result){
if(!result.verified){throw new Error('Verification failed');}
applyPremiumData({trialEnd:S.premium.trialEnd,premiumExpiry:result.premiumExpiry,plan:result.plan});
try{logActivity('purchase','bought '+(result.plan||'premium')+' plan 💎');}catch(e){}
try{funnelDaily('f_paydone');usInc('payDone');var __rv=result.plan==='yearly'?499:(result.plan==='monthly'?49:0);if(__rv>0)funnelDaily('f_rev',__rv);}catch(e){}
closeModal();
showPaySuccessAnim();
})
.catch(function(){
showToast('⚠️ Payment received but verification failed — please contact support',true);
});
}
function handleExportListClick(){
closeMenu();
if(!isPremiumActive()){openUpgradeModal();return;}
exportListCSV();
}
function exportListCSV(){
var items=(getList()||[]).slice();
if(!items.length){showToast('This list has no items yet',true);return;}
var rows=[['Model Name','Type','Notes']];
items.forEach(function(g){
rows.push([g.glassName||g.name||'',tabLabel(g._type||S.tab),(g.note||'').replace(/[\r\n,]+/g,' ')]);
});
var csv=rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"';}).join(',');}).join('\n');
var blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
var url=URL.createObjectURL(blob);
var a=document.createElement('a');
a.href=url;a.download='universal-combo-'+tab+'-list.csv';
document.body.appendChild(a);a.click();document.body.removeChild(a);
URL.revokeObjectURL(url);
showToast('✅ List exported!');
}
var __pendingTrack=null,__pendingTimer=null;
function currentSearchCat(kind){
if(kind==='parts'){var t=PART_TYPES[PF.activeIdx];return t?t.key:'parts';}
return S.tab==='backcover'?'backcover':'glass';
}
function searchCatLabel(cat){
if(cat==='glass')return '🛡️ Glass';
if(cat==='backcover')return '📱 Back Cover';
for(var i=0;i<PART_TYPES.length;i++){if(PART_TYPES[i].key===cat)return PART_TYPES[i].icon+' '+PART_TYPES[i].label;}
return cat;
}
function flushSearchTrack(){
clearTimeout(__pendingTimer);
var p=__pendingTrack;__pendingTrack=null;
if(!p)return;
registerGuestSearch(p.q);
if(p.kind==='parts'){trackSearch(p.q,p.cat);if(PF.lastSearchNotFound)trackNotFoundSearch(p.q,'parts');}
else{saveSearchHistory(p.q);trackSearch(p.q,p.cat);if(S.lastSearchNotFound)trackNotFoundSearch(p.q,S.tab);}
}
function queueSearchTrack(q,kind){
if(__pendingTrack&&__pendingTrack.kind!==kind)flushSearchTrack();
clearTimeout(__pendingTimer);
__pendingTrack={q:q,kind:kind,cat:currentSearchCat(kind)};
__pendingTimer=setTimeout(flushSearchTrack,2000);
}
document.addEventListener('visibilitychange',function(){if(document.hidden)flushSearchTrack();});
var __lastSearchLog={ref:null,q:'',t:0};
function logSearchActivity(q,cat){
if(!db||!S.user||!S.user.email)return;
var ql=q.toLowerCase(),now=Date.now(),detail='searched "'+q+'"'+(cat?' in '+searchCatLabel(cat).replace(/^\S+\s/,''):''),ts=new Date().toISOString();
var L=__lastSearchLog;
function addNew(){
__lastSearchLog={ref:null,q:ql,t:now};
db.collection('activity_log').add({type:'search',email:S.user.email,detail:detail,cat:cat||'',ts:ts}).then(function(ref){if(__lastSearchLog.q===ql)__lastSearchLog.ref=ref;}).catch(function(){});
}
if(L.ref&&now-L.t<20000&&(ql.startsWith(L.q)||L.q.startsWith(ql))){
__lastSearchLog={ref:L.ref,q:ql,t:now};
L.ref.update({detail:detail,cat:cat||'',ts:ts}).catch(addNew);
return;
}
addNew();
}
var __lastTrack={key:'',t:0};
function trackSearch(query,cat){
if(!db||!query||query.trim().length<2)return;
var key=query.trim().toUpperCase();
var nowT=Date.now();
var dedupeKey=key+'|'+(cat||'');
if(__lastTrack.key===dedupeKey&&(nowT-__lastTrack.t)<60000)return; // same search same category already logged -> skip duplicate
__lastTrack={key:dedupeKey,t:nowT};
usInc('searches');if(cat)usInc('c_'+cat);
var brand=detectSearchBrand(key);
var today=new Date().toISOString().slice(0,10);
var docUpdate={
query:query.trim(),
brand:brand,
count:firebase.firestore.FieldValue.increment(1),
lastSearched:new Date().toISOString()
};
docUpdate['d_'+today]=firebase.firestore.FieldValue.increment(1);
if(cat)docUpdate['cat_'+cat]=firebase.firestore.FieldValue.increment(1);
db.collection('search_stats').doc(key).set(docUpdate,{merge:true}).catch(function(){});
var dailyUpdate={date:today,total:firebase.firestore.FieldValue.increment(1)};
if(brand)dailyUpdate['b_'+brand]=firebase.firestore.FieldValue.increment(1);
if(cat)dailyUpdate['c_'+cat]=firebase.firestore.FieldValue.increment(1);
db.collection('search_daily').doc(today).set(dailyUpdate,{merge:true}).catch(function(){});
db.collection('meta').doc('counters').set({totalSearches:firebase.firestore.FieldValue.increment(1)},{merge:true}).catch(function(){});
logSearchActivity(query.trim(),cat);
}
function trackNotFoundSearch(query,source){
if(!db||!query||query.trim().length<2)return;
var key=normStr(query).replace(/ /g,'_')||query.trim().toUpperCase();
var brand=detectSearchBrand(key.replace(/_/g,' '));
var docUpdate={
query:query.trim(),
brand:brand,
source:source||'glass',
count:firebase.firestore.FieldValue.increment(1),
lastSearched:new Date().toISOString()
};
db.collection('not_found_searches').doc(key).set(docUpdate,{merge:true}).catch(function(){});
}
function trackShare(){
if(!db||!S.user||!S.user.email)return;
var today=new Date().toISOString().slice(0,10);
db.collection('share_stats').doc(S.user.uid).set({
email:S.user.email,
count:firebase.firestore.FieldValue.increment(1)
},{merge:true}).catch(function(){});
db.collection('share_daily').doc(today).set({date:today,total:firebase.firestore.FieldValue.increment(1)},{merge:true}).catch(function(){});
db.collection('meta').doc('counters').set({totalShares:firebase.firestore.FieldValue.increment(1)},{merge:true}).catch(function(){});
logActivity('share','shared the app');
}
function escHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function setSyncDot(st){document.getElementById('syncDot').className=st;}
function updateOfflineBar(){
var bar=document.getElementById('offlineBar');
if(navigator.onLine){bar.classList.remove('show');}
else{bar.classList.add('show');}
}
window.addEventListener('online',function(){updateOfflineBar();showToast('✅ Internet is back');pollGlassVersion();if(PF.loaded)pollPartsVersion();});
window.addEventListener('offline',function(){updateOfflineBar();showToast('❌ Internet disconnected',true);});
function haptic(ms){
try{if(navigator.vibrate)navigator.vibrate(ms||12);}catch(e){}
}
function tabLabel(tab){
return {flat:'FLAT',uv:'UV',backcover:'BACK COVER',display:'DISPLAY',glass:'GLASS'}[tab]||String(tab).toUpperCase();
}
function itemLabel(tab){
return tab==='backcover'?'Back Cover':'Glass';
}
function getFavorites(){return lsGetJSON('favGroups')||[];}
function isFavorited(id,tab){return getFavorites().some(function(f){return f.id===id&&f.tab===tab;});}
function toggleFavorite(id,tab,name){
haptic();
var favs=getFavorites();
var idx=favs.findIndex(function(f){return f.id===id&&f.tab===tab;});
var btn=document.getElementById('fav_'+id);
if(idx>=0){
favs.splice(idx,1);
if(btn){btn.classList.remove('active');btn.innerHTML='☆';}
showToast('Removed from Favorites');
} else {
favs.unshift({id:id,tab:tab,name:name});
if(btn){btn.classList.add('active');btn.innerHTML='⭐';}
showToast('⭐ Saved to Favorites');
usInc('favs');
trackCardUsage(id,tab,name);
}
lsSetJSON('favGroups',favs);
renderQuickAccess();
}
function collectionForTab(tabKey){
if(tabKey.indexOf('pf_')===0){
var t=PART_TYPES.find(function(x){return x.key===tabKey.slice(3);});
return t?t.col:null;
}
return COLLECTIONS[tabKey]||null;
}
function findGroupObj(tabKey,groupId){
if(tabKey.indexOf('pf_')===0){
var arr=PF.data?PF.data[tabKey.slice(3)]:null;
return arr?arr.find(function(x){return x.id===groupId;}):null;
}
var arr=S[tabKey];
return arr?arr.find(function(x){return x.id===groupId;}):null;
}
function bumpVersionForTab(tabKey){
if(tabKey.indexOf('pf_')===0)bumpPartsVersion(tabKey.slice(3));
else bumpGlassVersion(tabKey);
}
function refreshCurrentView(tabKey){
if(tabKey.indexOf('pf_')===0){refreshPartsPage(tabKey.slice(3));}
else{renderCards();}
}
function loadMyVotes(uid){
if(!db||!uid)return;
db.collection('votes').where('uid','==',uid).get().then(function(snap){
var m={};
snap.forEach(function(d){var v=d.data();m[v.tabKey+':'+v.groupId]=v.vote;});
S.myVotes=m;
render();
}).catch(function(){});
}
function voteButtonsHtml(tabKey,g){
var mkey=tabKey+':'+g.id;
var mine=S.myVotes[mkey];
var lc=g.likeCount||0,dc=g.dislikeCount||0;
return '<div class="fb-widget" data-fb="'+mkey+'">'+
'<div class="fb-q">Was this match correct?</div>'+
'<div class="fb-row">'+
'<button type="button" class="fbtn helpful'+(mine==='like'?' is-selected':'')+'" aria-pressed="'+(mine==='like'?'true':'false')+'" aria-label="Like" onclick="fbClick(event,\''+tabKey+'\',\''+g.id+'\',\'like\')">'+
'<span class="material-symbols-rounded fbtn-ic">thumb_up</span>'+
'<span class="fbtn-count">'+lc+'</span>'+
'</button>'+
'<button type="button" class="fbtn not-helpful'+(mine==='dislike'?' is-selected':'')+'" aria-pressed="'+(mine==='dislike'?'true':'false')+'" aria-label="Dislike" onclick="fbClick(event,\''+tabKey+'\',\''+g.id+'\',\'dislike\')">'+
'<span class="material-symbols-rounded fbtn-ic">thumb_down</span>'+
'<span class="fbtn-count">'+dc+'</span>'+
'</button>'+
'<button type="button" class="fbtn cmt" aria-label="Comments" onclick="cmtOpen(\''+tabKey+'\',\''+g.id+'\')">'+
'<span class="material-symbols-rounded fbtn-ic">mode_comment</span>'+
'<span class="fbtn-count cmt-count">'+(g.commentCount||0)+'</span>'+
'</button>'+
'</div>'+
'</div>';
}
function fbClick(ev,tabKey,groupId,voteType){
var btn=ev.currentTarget;
if(btn.disabled)return;
var rect=btn.getBoundingClientRect();
var size=Math.max(rect.width,rect.height);
var ripple=document.createElement('span');
ripple.className='fb-ripple';
ripple.style.width=ripple.style.height=size+'px';
var x=(ev.clientX||rect.left+rect.width/2)-rect.left-size/2;
var y=(ev.clientY||rect.top+rect.height/2)-rect.top-size/2;
ripple.style.left=x+'px';ripple.style.top=y+'px';
btn.appendChild(ripple);
setTimeout(function(){ripple.remove();},600);
if(voteType==='like'&&S.user&&!btn.classList.contains('is-selected')){fbBurst(btn);playLikeSound();}
var _dl=voteType==='dislike'&&S.user&&!btn.classList.contains('is-selected');
castVote(tabKey,groupId,voteType);
if(_dl)showToast('Thanks! Tap the comment icon to tell us what was wrong');
}
function fbBurst(btn){
var row=btn.parentNode;if(!row)return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var cx=btn.offsetLeft+19,cy=btn.offsetTop+btn.offsetHeight/2;
var cols=['#3DBE78','#F5B94E','#B88A45','#7CD9A1'];
for(var i=0;i<9;i++){
var a=(Math.PI*2/9)*i+Math.random()*.4,d=26+Math.random()*14;
var sp=document.createElement('span');
sp.className='fb-spark';
sp.style.left=cx+'px';sp.style.top=cy+'px';
sp.style.setProperty('--dx',Math.cos(a)*d+'px');
sp.style.setProperty('--dy',Math.sin(a)*d+'px');
sp.style.setProperty('--c',cols[i%cols.length]);
row.appendChild(sp);
(function(el){setTimeout(function(){el.remove();},700);})(sp);
}
if(navigator.vibrate)navigator.vibrate(14);
}
function fbBumpCount(el,val){
if(!el||el.textContent===String(val))return;
el.textContent=val;
el.classList.remove('fb-bump');void el.offsetWidth;el.classList.add('fb-bump');
}
function updateFeedbackWidget(tabKey,groupId,lc,dc,newVote){
var widget=document.querySelector('[data-fb="'+tabKey+':'+groupId+'"]');
if(!widget)return;
var likeBtn=widget.querySelector('.fbtn.helpful');
var dislikeBtn=widget.querySelector('.fbtn.not-helpful');
widget.querySelectorAll('.fbtn').forEach(function(b){b.disabled=false;});
likeBtn.classList.toggle('is-selected',newVote==='like');
dislikeBtn.classList.toggle('is-selected',newVote==='dislike');
likeBtn.setAttribute('aria-pressed',newVote==='like'?'true':'false');
dislikeBtn.setAttribute('aria-pressed',newVote==='dislike'?'true':'false');
fbBumpCount(likeBtn.querySelector('.fbtn-count'),lc);
fbBumpCount(dislikeBtn.querySelector('.fbtn-count'),dc);
}
function castVote(tabKey,groupId,voteType){
if(!S.user){showToast('❌ Please log in first',true);return;}
if(!db)return;
var uid=S.user.uid;
var col=collectionForTab(tabKey);
if(!col)return;
var mkey=tabKey+':'+groupId;
var widget=document.querySelector('[data-fb="'+mkey+'"]');
if(widget)widget.querySelectorAll('.fbtn.helpful,.fbtn.not-helpful').forEach(function(b){b.disabled=true;});
var voteRef=db.collection('votes').doc(uid+'_'+tabKey+'_'+groupId);
var groupRef=db.collection(col).doc(groupId);
var prevVote=S.myVotes[mkey]||null;
var newVote=(prevVote===voteType)?null:voteType;
haptic();
db.runTransaction(function(tx){
return tx.get(groupRef).then(function(gdoc){
if(!gdoc.exists)throw new Error('no-group');
var data=gdoc.data();
var likeCount=data.likeCount||0,dislikeCount=data.dislikeCount||0;
if(prevVote==='like')likeCount=Math.max(0,likeCount-1);
if(prevVote==='dislike')dislikeCount=Math.max(0,dislikeCount-1);
if(newVote==='like')likeCount++;
if(newVote==='dislike')dislikeCount++;
tx.update(groupRef,{likeCount:likeCount,dislikeCount:dislikeCount});
if(newVote)tx.set(voteRef,{uid:uid,tabKey:tabKey,groupId:groupId,vote:newVote,ts:new Date().toISOString()});
else tx.delete(voteRef);
return{likeCount:likeCount,dislikeCount:dislikeCount};
});
}).then(function(res){
if(newVote)S.myVotes[mkey]=newVote;else delete S.myVotes[mkey];
var g=findGroupObj(tabKey,groupId);
if(g){g.likeCount=res.likeCount;g.dislikeCount=res.dislikeCount;}
bumpVersionForTab(tabKey);
updateFeedbackWidget(tabKey,groupId,res.likeCount,res.dislikeCount,newVote);
if(newVote==='dislike')setTimeout(function(){showDislikeReason(tabKey,groupId);},350);
}).catch(function(){
if(widget)widget.querySelectorAll('.fbtn').forEach(function(b){b.disabled=false;});
showToast('❌ Vote could not be saved, please try again',true);
});
}
function openFavorites(){
closeMenu();
var favs=getFavorites();
var body=!favs.length?
'<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">star</span></div><p style="color:var(--text-2);font-size:14px">No favorites yet — add one using the ☆ button on a card</p></div>':
favs.map(function(f){
return '<div class="fb-card" id="favrow_'+f.tab+'_'+f.id+'">'+
'<div class="fb-card-top"><span class="fb-user">🛡️ '+escHtml(f.name)+'</span>'+
'<span class="fb-tab-badge">'+tabLabel(f.tab)+'</span></div>'+
'<button class="menu-item" style="display:inline-block;width:auto;padding:6px 12px;margin-top:8px;font-size:12px;color:var(--brand)" onclick="jumpToFavorite(\''+f.tab+'\',\''+escHtml(f.name).replace(/'/g,"\\'")+'\');closeModal()">🔎 Open</button> '+
'<button class="menu-item" style="display:inline-block;width:auto;padding:6px 12px;margin-top:8px;font-size:12px;color:var(--danger)" onclick="toggleFavorite(\''+f.id+'\',\''+f.tab+'\',\''+escHtml(f.name).replace(/'/g,"\\'")+'\');document.getElementById(\'favrow_'+f.tab+'_'+f.id+'\').remove()">✕ Remove</button>'+
'</div>';
}).join('');
openModal('<div class="mhead"><span class="mtitle">⭐ My Favorites</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+body);
}
function jumpToFavorite(tab,name){
if(tab==='flat'||tab==='uv'){
switchTab('glass');
} else if(tab==='backcover'){
switchTab(tab);
} else {
S.tab=tab;render();
}
document.getElementById('searchInput').value=name;
S.query=name;renderCards();
}
var TOAST_ICON_MAP=[
['🎉',{ic:'celebration',cls:'success'}],
['⚠️',{ic:'warning',cls:'warn'}],
['❌',{ic:'cancel',cls:'error'}],
['🎁',{ic:'redeem',cls:'info'}]
];
function showToast(msg,err){
var t=document.getElementById('toast');
var ic=err?'cancel':'check_circle',cls=err?'error':'success',text=msg;
for(var i=0;i<TOAST_ICON_MAP.length;i++){
if(msg.indexOf(TOAST_ICON_MAP[i][0])===0){
ic=TOAST_ICON_MAP[i][1].ic;cls=TOAST_ICON_MAP[i][1].cls;
text=msg.slice(TOAST_ICON_MAP[i][0].length).trim();
break;
}
}
t.innerHTML='<span class="toast-ic material-symbols-rounded">'+ic+'</span><span class="toast-txt">'+escHtml(text)+'</span>';
clearTimeout(toastTimer);clearTimeout(window._toastOutTimer);
t.className='';void t.offsetWidth;
var ms=Math.min(4200,Math.max(2200,1400+text.length*35));
t.style.setProperty('--toast-ms',ms+'ms');
t.className='show '+cls;
if(navigator.vibrate)navigator.vibrate(cls==='error'?[12,40,12]:10);
toastTimer=setTimeout(function(){
t.className=t.className+' out';
window._toastOutTimer=setTimeout(function(){t.className='';},300);
},ms);
}
function showPaySuccessAnim(){
var ov=document.getElementById('paySuccessOverlay');
if(!ov)return;
ov.classList.remove('hide');
requestAnimationFrame(function(){ov.classList.add('show');});
if(navigator.vibrate)navigator.vibrate([15,40,15]);
setTimeout(function(){
ov.classList.remove('show');
setTimeout(function(){ov.classList.add('hide');},250);
},2200);
}
var _parseModelsCache=Object.create(null);
function parseModels(models){
if(!models)return[];
var key=Array.isArray(models)?models.join('\u0001'):String(models);
var cached=_parseModelsCache[key];
if(cached!==undefined)return cached;
var arr=Array.isArray(models)?models:[models];
var result=[];
arr.forEach(function(m){
String(m).split(',').forEach(function(seg){
var depth=0,cur='';
for(var i=0;i<seg.length;i++){
var ch=seg.charAt(i);
if(ch==='(')depth++;
else if(ch===')'&&depth>0)depth--;
if(ch==='/'&&depth===0){var t1=cur.trim();if(t1)result.push(t1);cur='';}
else cur+=ch;
}
var t2=cur.trim();if(t2)result.push(t2);
});
});
_parseModelsCache[key]=result;
return result;
}
function splitModelsInput(str){
return parseModels(str);
}
var splashStartTime=Date.now();
var SPLASH_MIN_MS=1000;
var splashStatusTimer=null;
var SPLASH_MESSAGES=['Loading Database...','Syncing Latest Models...','Preparing Universal Glass Data...','Almost Ready...'];
var splashMsgIdx=0;
function spawnSplashParticles(){
var wrap=document.getElementById('splashParticles');
if(!wrap)return;
var n=14;
for(var i=0;i<n;i++){
var p=document.createElement('div');
p.className='sp-particle';
p.style.left=(Math.random()*100)+'%';
p.style.top=(55+Math.random()*35)+'%';
p.style.animationDelay=(Math.random()*6)+'s';
p.style.animationDuration=(5+Math.random()*3)+'s';
wrap.appendChild(p);
}
}
function rotateSplashStatus(){
var el=document.getElementById('splashStatusText');
if(!el)return;
splashStatusTimer=setInterval(function(){
splashMsgIdx=(splashMsgIdx+1)%SPLASH_MESSAGES.length;
el.style.animation='none';void el.offsetWidth;
el.textContent=SPLASH_MESSAGES[splashMsgIdx];
el.style.animation='statusFade 2.5s ease';
},2500);
}
spawnSplashParticles();
rotateSplashStatus();
function hideSplash(cb){
if(splashDone){if(cb)cb();return;}
splashDone=true;
clearInterval(splashStatusTimer);
var sp=document.getElementById('splash');
sp.classList.add('fade-out');
setTimeout(function(){
sp.style.display='none';
if(cb)cb();
},650);
}
window.addEventListener('error',function(e){
var sp=document.getElementById('splash');
if(sp&&!splashDone){
var d=document.createElement('div');
d.style.cssText='position:fixed;bottom:20px;left:10px;right:10px;background:var(--danger-bg);border:1px solid var(--danger);border-radius:10px;padding:12px;color:#F2A9A9;font-size:11px;z-index:99999;word-break:break-word';
d.textContent='JS ERROR: '+e.message+' (line '+e.lineno+')';
document.body.appendChild(d);
}
});
setTimeout(function(){
if(!dataLoaded){
var d=document.createElement('div');
d.style.cssText='position:fixed;bottom:20px;left:10px;right:10px;background:var(--surface-1);border:1px solid var(--brand-2);border-radius:10px;padding:12px;color:var(--text-1);font-size:11px;z-index:99999;word-break:break-word';
d.textContent='DEBUG: firebase='+typeof firebase+' | db='+typeof db+' | auth='+typeof auth+' | dataLoaded='+dataLoaded;
document.body.appendChild(d);
}
},6000);
var currentLoginTab='signin';
function switchLoginTab(tab){
currentLoginTab=tab;
document.getElementById('ltSignin').classList.toggle('active',tab==='signin');
document.getElementById('ltSignup').classList.toggle('active',tab==='signup');
document.getElementById('signupNameWrap').style.display=tab==='signup'?'block':'none';
document.getElementById('loginBtn').textContent=tab==='signin'?'Sign In':'Create Account';
document.getElementById('loginErr').textContent='';
}
var GUEST_FREE_SEARCHES=3;
function getGuestSearchUsage(){
var u=lsGetJSON('guestSearchUsage');
if(!u||typeof u.count!=='number')u={count:0,last:'',t:0};
return u;
}
function guestLimitReached(){return !S.user&&getGuestSearchUsage().count>=GUEST_FREE_SEARCHES;}
function registerGuestSearch(q){
if(S.user)return;
var ql=String(q||'').toLowerCase().trim();if(!ql)return;
var u=getGuestSearchUsage(),now=Date.now();
if(u.count>=GUEST_FREE_SEARCHES){showLogin();return;}
if(u.last&&(ql===u.last||((now-u.t)<20000&&(ql.indexOf(u.last)===0||u.last.indexOf(ql)===0)))){
u.last=ql;u.t=now;lsSetJSON('guestSearchUsage',u);return;
}
u.count++;u.last=ql;u.t=now;lsSetJSON('guestSearchUsage',u);
if(u.count>=GUEST_FREE_SEARCHES){
setTimeout(function(){if(!S.user)showLogin();},1200);
}
}
function showLogin(){
var forced=guestLimitReached();
var closeBtn=document.getElementById('loginClose');
if(closeBtn)closeBtn.style.display=forced?'none':'flex';
var gateNote=document.getElementById('loginGateNote');
if(gateNote){
gateNote.style.display=forced?'block':'none';
if(forced)gateNote.textContent='🔍 You have used your '+GUEST_FREE_SEARCHES+' free searches. Please Login / Sign Up to continue searching.';
}
document.getElementById('loginScreen').classList.add('show');
document.getElementById('loginErr').textContent='';
setTimeout(function(){document.getElementById('loginEmail').focus();},300);
}
function hideLogin(){
document.getElementById('loginScreen').classList.remove('show');
}
function doLogin(){
var email=document.getElementById('loginEmail').value.trim();
var pass=document.getElementById('loginPass').value;
var errEl=document.getElementById('loginErr');
var btn=document.getElementById('loginBtn');
if(!email||!pass){errEl.textContent='❌ Please enter both email and password';return;}
if(currentLoginTab==='signup'&&pass.length<6){errEl.textContent='❌ Password must be at least 6 characters long';return;}
btn.textContent='Please wait...';btn.disabled=true;errEl.textContent='';
if(currentLoginTab==='signup'){
var name=document.getElementById('loginName').value.trim()||email.split('@')[0];
var typedName=document.getElementById('loginName').value.trim();
var unErr=typedName?cmtValidName(typedName):'';
if(unErr){errEl.textContent='❌ '+unErr;btn.textContent='Create Account';btn.disabled=false;return;}
auth.createUserWithEmailAndPassword(email,pass)
.then(function(cred){
return cred.user.updateProfile({displayName:name}).then(function(){
return typedName?cmtStoreName(cred.user.uid,typedName).catch(function(){}):null;
});
})
.then(function(){
btn.textContent='Create Account';btn.disabled=false;hideLogin();
showToast('✅ Account created! Welcome '+name);
})
.catch(function(e){
btn.textContent='Create Account';btn.disabled=false;
var msg='❌ Signup failed';
if(e.code==='auth/email-already-in-use')msg='❌ This email is already registered';
else if(e.code==='auth/invalid-email')msg='❌ Invalid email address';
else if(e.code==='auth/weak-password')msg='❌ Please use a stronger password';
errEl.textContent=msg;
});
} else {
auth.signInWithEmailAndPassword(email,pass)
.then(function(){btn.textContent='Sign In';btn.disabled=false;hideLogin();})
.catch(function(e){
btn.textContent='Sign In';btn.disabled=false;
var msg='❌ Login failed';
if(e.code==='auth/user-not-found'||e.code==='auth/wrong-password'||e.code==='auth/invalid-credential')msg='❌ Incorrect email or password';
else if(e.code==='auth/invalid-email')msg='❌ Invalid email address';
else if(e.code==='auth/too-many-requests')msg='❌ Too many attempts. Please try again later';
errEl.textContent=msg;
});
}
}
function doGoogleLogin(){
var provider=new firebase.auth.GoogleAuthProvider();
auth.signInWithPopup(provider)
.then(function(result){
hideLogin();
showToast('✅ Welcome '+result.user.displayName+'!');
})
.catch(function(e){
var msg='❌ Google login failed';
if(e.code==='auth/popup-closed-by-user')msg='❌ Popup closed, please try again';
else if(e.code==='auth/popup-blocked')msg='❌ Popup blocked, please allow it';
document.getElementById('loginErr').textContent=msg;
showToast(msg,true);
});
}
function openPrivacyPolicy(){
closeMenu();
window.open('https://mkptyoup-debug.github.io/privacy.html','_blank','noopener');
}
function contactSupport(){
closeMenu();
window.location.href='mailto:M.k.p.tyoup@gmail.com?subject=Universal%20Combo%20Support';
}
function openDeleteAccount(){
closeMenu();
if(!S.user||!auth||!auth.currentUser){showLogin();return;}
if(isAdmin()){showToast('❌ The admin account cannot be deleted from here',true);return;}
var u=auth.currentUser;
var isG=(u.providerData||[]).some(function(p){return p.providerId==='google.com';});
openModal('<div class="mhead"><span class="mtitle">🗑️ Delete My Account</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div style="color:var(--text-2);font-size:13.5px;line-height:1.7"><p>Your account, email and activity data will be permanently deleted. This cannot be undone.</p>'+
(isG?'<p style="margin-top:8px">You will be asked to confirm with your Google account.</p>':'<input class="linp" type="password" id="delPass" placeholder="Enter your password to confirm" autocomplete="current-password" style="margin-top:12px"/>')+
'<div id="delErr" style="color:var(--danger);font-size:12.5px;margin-top:8px"></div>'+
'<button class="cbtn" id="delBtn" style="margin-top:14px;width:100%;background:var(--danger);color:#fff;border-color:var(--danger)" onclick="confirmDeleteAccount()">Delete permanently</button></div>');
}
function deleteUserData(uid){
var D=function(r){return r.delete().catch(function(){});};
var jobs=['app_users','share_stats','profiles','user_stats','commentRate'].map(function(c){return D(db.collection(c).doc(uid));});
jobs.push(db.collection('comments').where('uid','==',uid).get().then(function(sn){
return Promise.all(sn.docs.map(function(d){
var x=d.data();
return d.ref.delete().then(function(){
var col=x.tabKey&&collectionForTab(x.tabKey);
if(col&&x.groupId)return db.collection(col).doc(x.groupId).update({commentCount:firebase.firestore.FieldValue.increment(-1)}).catch(function(){});
}).catch(function(){});
}));
}).catch(function(){}));
jobs.push(db.collection('votes').where('uid','==',uid).get().then(function(sn){
return Promise.all(sn.docs.map(function(d){return D(d.ref);}));
}).catch(function(){}));
return Promise.all(jobs);
}
function confirmDeleteAccount(){
var u=auth&&auth.currentUser;if(!u)return;
var errEl=document.getElementById('delErr'),btn=document.getElementById('delBtn'),passEl=document.getElementById('delPass');
function reset(m){btn.disabled=false;btn.textContent='Delete permanently';errEl.textContent=m||'';}
var re;
if(passEl){
if(!passEl.value){reset('❌ Please enter your password');return;}
re=u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,passEl.value));
}else{
re=u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());
}
btn.disabled=true;btn.textContent='Please wait...';errEl.textContent='';
re.then(function(){return deleteUserData(u.uid);}).then(function(){return u.delete();}).then(function(){
S.user=null;S.role='staff';
closeModal();updateUserUI();
showToast('✅ Account deleted');
}).catch(function(e){
var c=e&&e.code||'';
reset('❌ '+((c==='auth/wrong-password'||c==='auth/invalid-credential')?'Wrong password':(c==='auth/popup-closed-by-user'?'Cancelled':(e&&e.message)||'Something went wrong')));
});
}
function doLogout(){
auth.signOut().then(function(){
S.user=null;S.role='staff';
closeMenu();updateUserUI();
showToast('✅ Logged out');
});
}
function updateUserUI(){
var badge=document.getElementById('userBadge');
var menuUserInfo=document.getElementById('menuUserInfo');
var menuLogout=document.getElementById('menuLogout');
var menuLoginBtn=document.getElementById('menuLoginBtn');
var menuAnnounceBtn=document.getElementById('menuAnnounceBtn');if(menuAnnounceBtn)menuAnnounceBtn.remove();
var menuFeedbackBtn=document.getElementById('menuFeedbackBtn');
var menuRequestsBtn=document.getElementById('menuRequestsBtn');
var menuBackupBtn=document.getElementById('menuBackupBtn');
var fab=document.getElementById('floatingAdd');
var addBtn=document.getElementById('addBtn');
var tb=document.getElementById('toolbarWrap');
if(S.user&&isAdmin()){
var name=S.user.displayName||S.user.email.split('@')[0];
badge.textContent=name.charAt(0).toUpperCase();
badge.title=name;
badge.className='admin';
menuUserInfo.classList.remove('hide');
document.getElementById('menuUserName').textContent=name;
document.getElementById('menuUserEmail').textContent=S.user.email;
var avEl=document.getElementById('menuUserAvatar');if(avEl)avEl.textContent=name.charAt(0).toUpperCase();
var roleEl=document.getElementById('menuUserRole');
roleEl.textContent='Admin';roleEl.className='menu-user-role admin';
menuLogout.classList.remove('hide');var _dB=document.getElementById('menuDeleteBtn');if(_dB)_dB.classList.remove('hide');
menuLoginBtn.classList.add('hide');
if(menuAnnounceBtn)menuAnnounceBtn.classList.remove('hide');
var menuAdminDashBtn=document.getElementById('menuAdminDashBtn');if(menuAdminDashBtn)menuAdminDashBtn.classList.remove('hide');
var menuStaffFreeBtn=document.getElementById('menuStaffFreeBtn');if(menuStaffFreeBtn)menuStaffFreeBtn.classList.remove('hide');var _mc=document.getElementById('menuCommentsBtn');if(_mc)_mc.classList.remove('hide');
var menuSendNotifBtn=document.getElementById('menuSendNotifBtn');if(menuSendNotifBtn)menuSendNotifBtn.classList.remove('hide');
menuFeedbackBtn.classList.remove('hide');
menuRequestsBtn.classList.remove('hide');
menuBackupBtn.classList.remove('hide');
var restoreBtn=document.getElementById('menuRestoreBtn');if(restoreBtn)restoreBtn.classList.remove('hide');
var adminDiv=document.getElementById('adminDivider');if(adminDiv)adminDiv.classList.remove('hide');
var adminLbl=document.getElementById('adminSectionLabel');if(adminLbl)adminLbl.classList.remove('hide');
fab.classList.add('show');
addBtn.classList.remove('hide');
var bulkAddBtn=document.getElementById('bulkAddBtn');if(bulkAddBtn)bulkAddBtn.classList.remove('hide');
tb.classList.remove('hide');
document.getElementById('uFeedAddBtn').classList.remove('hide');
document.getElementById('uInfoEditBtn').classList.remove('hide');
checkPendingRequests();
} else if(S.user&&!isAdmin()){
var name2=S.user.displayName||S.user.email.split('@')[0];
badge.textContent=name2.charAt(0).toUpperCase();
badge.title=name2;
badge.className='staff';
menuUserInfo.classList.remove('hide');
document.getElementById('menuUserName').textContent=name2;
document.getElementById('menuUserEmail').textContent=S.user.email;
var avEl2=document.getElementById('menuUserAvatar');if(avEl2)avEl2.textContent=name2.charAt(0).toUpperCase();
var roleEl2=document.getElementById('menuUserRole');
roleEl2.textContent='Dealer';roleEl2.className='menu-user-role staff';
menuLogout.classList.remove('hide');var _dB=document.getElementById('menuDeleteBtn');if(_dB)_dB.classList.remove('hide');
menuLoginBtn.classList.add('hide');
if(menuAnnounceBtn)menuAnnounceBtn.classList.add('hide');
var menuAdminDashBtn2=document.getElementById('menuAdminDashBtn');if(menuAdminDashBtn2)menuAdminDashBtn2.classList.add('hide');
var menuStaffFreeBtn2=document.getElementById('menuStaffFreeBtn');if(menuStaffFreeBtn2)menuStaffFreeBtn2.classList.add('hide');var _mc2=document.getElementById('menuCommentsBtn');if(_mc2)_mc2.classList.add('hide');
var menuSendNotifBtn2=document.getElementById('menuSendNotifBtn');if(menuSendNotifBtn2)menuSendNotifBtn2.classList.add('hide');
menuFeedbackBtn.classList.add('hide');
menuRequestsBtn.classList.add('hide');
menuBackupBtn.classList.add('hide');
var restoreBtn2=document.getElementById('menuRestoreBtn');if(restoreBtn2)restoreBtn2.classList.add('hide');
var adminDiv2=document.getElementById('adminDivider');if(adminDiv2)adminDiv2.classList.add('hide');
var adminLbl2=document.getElementById('adminSectionLabel');if(adminLbl2)adminLbl2.classList.add('hide');
fab.classList.remove('show');
addBtn.classList.add('hide');
var bulkAddBtnH=document.getElementById('bulkAddBtn');if(bulkAddBtnH)bulkAddBtnH.classList.add('hide');
tb.classList.add('hide');
document.getElementById('uFeedAddBtn').classList.add('hide');
document.getElementById('uInfoEditBtn').classList.add('hide');
} else {
badge.innerHTML='<span class="material-symbols-rounded" style="font-size:16px">lock</span>';
badge.title='Login';
badge.className='';
menuUserInfo.classList.add('hide');
menuLogout.classList.add('hide');var _dB2=document.getElementById('menuDeleteBtn');if(_dB2)_dB2.classList.add('hide');
menuLoginBtn.classList.remove('hide');
if(menuAnnounceBtn)menuAnnounceBtn.classList.add('hide');
var menuAdminDashBtn3=document.getElementById('menuAdminDashBtn');if(menuAdminDashBtn3)menuAdminDashBtn3.classList.add('hide');
var menuStaffFreeBtn3=document.getElementById('menuStaffFreeBtn');if(menuStaffFreeBtn3)menuStaffFreeBtn3.classList.add('hide');var _mc3=document.getElementById('menuCommentsBtn');if(_mc3)_mc3.classList.add('hide');
var menuSendNotifBtn3=document.getElementById('menuSendNotifBtn');if(menuSendNotifBtn3)menuSendNotifBtn3.classList.add('hide');
menuFeedbackBtn.classList.add('hide');
menuRequestsBtn.classList.add('hide');
menuBackupBtn.classList.add('hide');
var restoreBtn3=document.getElementById('menuRestoreBtn');if(restoreBtn3)restoreBtn3.classList.add('hide');
var adminDiv3=document.getElementById('adminDivider');if(adminDiv3)adminDiv3.classList.add('hide');
var adminLbl3=document.getElementById('adminSectionLabel');if(adminLbl3)adminLbl3.classList.add('hide');
var avEl3=document.getElementById('menuUserAvatar');if(avEl3)avEl3.textContent='?';
fab.classList.remove('show');
addBtn.classList.add('hide');
var bulkAddBtnH=document.getElementById('bulkAddBtn');if(bulkAddBtnH)bulkAddBtnH.classList.add('hide');
tb.classList.add('hide');
document.getElementById('uFeedAddBtn').classList.add('hide');
document.getElementById('uInfoEditBtn').classList.add('hide');
if(dataLoaded&&guestLimitReached())showLogin();
}
renderCards();
renderUHero();renderUFeed();renderUInfo();
renderPartsAddBtn();
}
var _normCache=Object.create(null);
function normStr(s){
var key=String(s||'');
var cached=_normCache[key];
if(cached!==undefined)return cached;
var out=key.toUpperCase().replace(/[-_]+/g,' ')
.replace(/(^|\s)1\s*\+/g,'$1ONEPLUS ')            // 1+ / 1 + -> ONEPLUS
.replace(/\+/g,' PLUS ')                              // Pro+ -> Pro Plus
.replace(/\bONE\s+PLUS\b/g,'ONEPLUS').replace(/\bREAL\s+ME\b/g,'REALME').replace(/\bRED\s+MI\b/g,'REDMI').replace(/\bI\s+PHONE\b/g,'IPHONE').replace(/\bI\s+QOO\b/g,'IQOO')
.replace(/\bMOTO\b/g,'MOTOROLA')                    // Moto -> Motorola
.replace(/[^A-Z0-9 ]+/g,'').replace(/\s+/g,' ').trim();
_normCache[key]=out;
return out;
}
function escRegex(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function validBoundaryAfter(str,idx,qLen,qLastChar){
var after=str.charAt(idx+qLen);
if(/[0-9]/.test(qLastChar)&&/[0-9]/.test(after))return false;
return true;
}
function _rank1(candidate,query){
var m=normStr(candidate),q=normStr(query);
if(!q)return 5;
if(m===q)return 0;
var qLast=q.charAt(q.length-1);
var mWords=m.split(' ');
if(q.indexOf(' ')<0){
for(var i=0;i<mWords.length;i++){if(mWords[i]===q)return 0;}
for(var i=0;i<mWords.length;i++){
if(mWords[i].indexOf(q)===0&&validBoundaryAfter(mWords[i],0,q.length,qLast))return 1;
}
}
if(m.indexOf(q)===0&&validBoundaryAfter(m,0,q.length,qLast))return 2;
var re=new RegExp('(^|\\s)'+escRegex(q));
var wm=re.exec(m);
if(wm){
var startIdx=wm.index+(wm[1]?wm[1].length:0);
if(validBoundaryAfter(m,startIdx,q.length,qLast))return 3;
}
var _p=m.indexOf(q);
while(_p>=0){
if(validBoundaryAfter(m,_p,q.length,qLast))return 4;
_p=m.indexOf(q,_p+1);
}
return 5;
}
function rankScore(candidate,query){
var best=_rank1(candidate,query);
if(best<=0)return best;
var q=normStr(query);
if(/^MI( |$)/.test(q)){var s2=_rank1(candidate,'REDMI'+q.slice(2));if(s2<best)best=s2;}
if(best===5){
var mc=normStr(candidate).replace(/ /g,''),qc=q.replace(/ /g,'');
if(qc.length>=3){var ix=mc.indexOf(qc);if(ix>=0&&validBoundaryAfter(mc,ix,qc.length,qc.charAt(qc.length-1)))best=4;}
}
return best;
}
function bestGroupScore(g,query){
var cands=parseModels(g.models).slice();
if(g.glassName)cands.push(g.glassName);
if(g.partName)cands.push(g.partName);
var best=5;
cands.forEach(function(c){var s=rankScore(c,query);if(s<best)best=s;});
return best;
}
function groupSortKey(g){
return String(g.glassName||g.partName||(parseModels(g.models)[0])||'');
}
function hlText(text,q){
if(!q)return escHtml(text);
var result='';var i=0;var tu=text.toUpperCase();var qu=q.toUpperCase();
while(i<=text.length){
var idx=tu.indexOf(qu,i);
if(idx<0){result+=escHtml(text.slice(i));break;}
result+=escHtml(text.slice(i,idx))+'<span class="mhl">'+escHtml(text.slice(idx,idx+q.length))+'</span>';
i=idx+q.length;
}
return result;
}
function fuzzySearchModels(list,query){
var items=[];
list.forEach(function(g){
parseModels(g.models).forEach(function(m){items.push({groupId:g.id,model:m});});
});
if(!items.length||typeof Fuse==='undefined')return{};
var fuse=new Fuse(items,{keys:['model'],threshold:0.35,ignoreLocation:true,distance:80});
var results=fuse.search(query);
var best={};
results.forEach(function(r){
var gid=r.item.groupId;
if(!best[gid]||r.score<best[gid].score)best[gid]={score:r.score,matchedModel:r.item.model};
});
return best;
}
var PF_matchCache={q:null,byType:{}};
function getGroupMatches(t,q){
if(PF_matchCache.q!==q){PF_matchCache.q=q;PF_matchCache.byType={};}
if(!(t.key in PF_matchCache.byType)){
PF_matchCache.byType[t.key]=findMatchingGroups(PF.data[t.key]||[],q);
}
return PF_matchCache.byType[t.key];
}
function findMatchingGroups(list,query){
var q=query||'';
var scored=list.map(function(g){return{g:g,score:bestGroupScore(g,q)};}).filter(function(x){return x.score<5;});
if(scored.length){
scored.sort(function(a,b){
if(a.score!==b.score)return a.score-b.score;
return groupSortKey(a.g).localeCompare(groupSortKey(b.g));
});
return{groups:scored.map(function(x){return x.g;}),fuzzy:false,fuzzyMap:null};
}
if(q.length<2)return{groups:[],fuzzy:false,fuzzyMap:null};
var fuzzyMap=fuzzySearchModels(list,q);
var ids=Object.keys(fuzzyMap);
if(!ids.length)return{groups:[],fuzzy:false,fuzzyMap:null};
var groups=ids.map(function(id){return list.find(function(x){return x.id===id;});}).filter(Boolean);
groups.sort(function(a,b){return fuzzyMap[a.id].score-fuzzyMap[b.id].score;});
return{groups:groups,fuzzy:true,fuzzyMap:fuzzyMap};
}
function findMatchesInOtherTypes(q,excludeKey){
var out=[];
for(var i=0;i<PART_TYPES.length;i++){
var t=PART_TYPES[i];
if(t.key===excludeKey)continue;
var groups=PF.data[t.key]||[];
if(!groups.length)continue;
var res=getGroupMatches(t,q);
if(res.groups.length){
out.push({idx:i,key:t.key,label:t.label,color:t.color,count:res.groups.length});
}
}
return out;
}
function jumpToPartsTab(idx){
switchPartsTab(idx);
haptic();
}
var STK={d:{},loaded:false,filter:'order',warned:false,armed:{}};
var STK_KEY='ucStock';
var STK_T={
en:{lbl:'My Shop',in:'In Stock',low:'Low',out:'Out',stIn:'In stock',stLow:'Low · added to order list',stOut:'Added to order list',stUnset:'Mark your stock',
title:'My Shop Stock',qtyLbl:'Order qty',pcs:'pcs',tOrder:'To Order',tIn:'In Stock',tAll:'All',
emptyOrder:'Nothing to order right now.',emptyOrderSub:'Tap Low or Out on any card and it will appear here.',
emptyIn:'No group marked In Stock yet.',emptyAll:'You have not marked any group yet.',emptyAllSub:'Open any card and tap In Stock, Low or Out.',
wa:'Send on WhatsApp',copy:'Copy list',received:'Stock received — mark all In Stock',receivedAsk:'Sure? Tap again to confirm',
clear:'Clear everything',clearAsk:'Sure? Tap again to clear all',open:'Open group',remove:'Remove',
toastIn:'Marked In Stock',toastLow:'Marked Low — added to order list',toastOut:'Marked Out — added to order list',toastClear:'Stock mark removed',
copied:'Order list copied',noItems:'Order list is empty',recvDone:'All items marked In Stock',clearDone:'Stock list cleared',
head:'ORDER LIST',total:'Total',items:'items',more:'more',saveFail:'Could not save stock on this device',grp:'Group',
foot:'Your stock is saved on this phone only.'},
hi:{lbl:'मेरी दुकान',in:'स्टॉक में',low:'कम है',out:'नहीं है',stIn:'स्टॉक में है',stLow:'कम है · ऑर्डर लिस्ट में',stOut:'नहीं है · ऑर्डर लिस्ट में',stUnset:'अपना स्टॉक मार्क करें',
title:'मेरी दुकान का स्टॉक',qtyLbl:'ऑर्डर मात्रा',pcs:'पीस',tOrder:'मंगवाना है',tIn:'स्टॉक में',tAll:'सभी',
emptyOrder:'अभी कुछ मंगवाना नहीं है।',emptyOrderSub:'किसी भी कार्ड पर कम है या नहीं है दबाएँ, वो यहाँ आ जाएगा।',
emptyIn:'अभी कोई ग्रुप स्टॉक में मार्क नहीं है।',emptyAll:'आपने अभी कोई ग्रुप मार्क नहीं किया।',emptyAllSub:'कोई भी कार्ड खोलें और स्टॉक में / कम है / नहीं है दबाएँ।',
wa:'WhatsApp पर भेजें',copy:'लिस्ट कॉपी करें',received:'माल आ गया — सब स्टॉक में करें',receivedAsk:'पक्का? दोबारा दबाएँ',
clear:'सब साफ़ करें',clearAsk:'पक्का? सब हटाने के लिए दोबारा दबाएँ',open:'ग्रुप खोलें',remove:'हटाएँ',
toastIn:'स्टॉक में मार्क किया',toastLow:'कम है — ऑर्डर लिस्ट में जुड़ गया',toastOut:'नहीं है — ऑर्डर लिस्ट में जुड़ गया',toastClear:'स्टॉक मार्क हटाया',
copied:'ऑर्डर लिस्ट कॉपी हो गई',noItems:'ऑर्डर लिस्ट खाली है',recvDone:'सब आइटम स्टॉक में मार्क हो गए',clearDone:'स्टॉक लिस्ट साफ़ हो गई',
head:'ऑर्डर लिस्ट',total:'कुल',items:'आइटम',more:'और',saveFail:'इस फोन में स्टॉक सेव नहीं हो पाया',grp:'ग्रुप',
foot:'आपका स्टॉक सिर्फ़ इसी फोन में सेव रहता है।'}
};
function stkT(k){var l=STK_T[currentLang]||STK_T.en;return l[k]!=null?l[k]:STK_T.en[k];}
function stkLoad(){
if(STK.loaded)return;
var d={};
try{
var raw=localStorage.getItem(STK_KEY);
var p=raw?JSON.parse(raw):{};
if(p&&typeof p==='object'){
Object.keys(p).forEach(function(k){
var e=p[k];
if(e&&(e.s==='in'||e.s==='low'||e.s==='out')&&k.indexOf(':')>0)d[k]=e;
});
}
}catch(e){d={};}
STK.d=d;STK.loaded=true;
}
function stkSave(){
try{localStorage.setItem(STK_KEY,JSON.stringify(STK.d));return true;}
catch(e){
if(!STK.warned){STK.warned=true;showToast(stkT('saveFail'),true);}
return false;
}
}
function stkSplit(key){var i=key.indexOf(':');return {tab:key.slice(0,i),id:key.slice(i+1)};}
function stkGet(tab,id){stkLoad();return STK.d[tab+':'+id]||null;}
function stkNameOf(g){return (g&&(g.glassName||g.partName))||'';}
function stkModelsOf(g){try{var m=parseModels(g.models);return Array.isArray(m)?m:[];}catch(e){return [];}}
function stkTabName(tab){
if(tab.indexOf('pf_')===0){
var t=PART_TYPES.find(function(x){return x.key===tab.slice(3);});
return t?t.label:tab.slice(3).toUpperCase();
}
return tabLabel(tab);
}
function stkGroupNo(tab,g){return (g&&g.groupNo)||0;}
function stkInner(tab,id){
var e=stkGet(tab,id),s=e?e.s:'';
var btns=[['in','check_circle'],['low','warning'],['out','cancel']].map(function(x){
var on=s===x[0];
return '<button type="button" class="stk-b '+x[0]+(on?' on':'')+'" aria-pressed="'+(on?'true':'false')+'" onclick="stkTap(\''+tab+'\',\''+id+'\',\''+x[0]+'\')">'+
'<span class="material-symbols-rounded">'+x[1]+'</span>'+stkT(x[0])+'</button>';
}).join('');
var st=s==='in'?stkT('stIn'):s==='low'?stkT('stLow'):s==='out'?stkT('stOut'):stkT('stUnset');
return '<div class="stk-top"><span class="stk-lbl"><span class="material-symbols-rounded">inventory_2</span>'+stkT('lbl')+'</span>'+
'<span class="stk-st '+(s||'none')+'">'+st+'</span></div><div class="stk-seg">'+btns+'</div>';
}
function stkWidgetHtml(tab,g){
return '<div class="stk-w" data-stk="'+tab+':'+g.id+'">'+stkInner(tab,g.id)+'</div>';
}
function stkSyncKey(key){
var p=stkSplit(key),html=stkInner(p.tab,p.id);
[].forEach.call(document.querySelectorAll('.stk-w'),function(w){
if(w.getAttribute('data-stk')===key)w.innerHTML=html;
});
}
function stkRefreshAll(){
stkLoad();
[].forEach.call(document.querySelectorAll('.stk-w'),function(w){
var k=w.getAttribute('data-stk');if(!k)return;
var p=stkSplit(k);w.innerHTML=stkInner(p.tab,p.id);
});
var lb=document.getElementById('stkMenuLabel');if(lb)lb.textContent=stkT('title');
stkBadge();
if(document.getElementById('stkBody'))stkRenderList();
}
function stkBadge(){
stkLoad();
var n=0;Object.keys(STK.d).forEach(function(k){if(STK.d[k].s!=='in')n++;});
var el=document.getElementById('stkMenuBadge');if(!el)return;
el.textContent=n>99?'99+':String(n);
el.style.display=n?'':'none';
}
function stkTap(tab,id,s){
haptic();stkLoad();
var key=tab+':'+id,cur=STK.d[key];
if(cur&&cur.s===s){
delete STK.d[key];showToast(stkT('toastClear'));
}else{
var g=findGroupObj(tab,id);
var e={s:s,t:Date.now(),q:(cur&&cur.q)||1};
if(g){e.n=stkNameOf(g);e.m=stkModelsOf(g).slice(0,6);}
else if(cur){e.n=cur.n;e.m=cur.m;}
STK.d[key]=e;
showToast(s==='in'?stkT('toastIn'):s==='low'?stkT('toastLow'):stkT('toastOut'));
}
stkSave();stkSyncKey(key);stkBadge();
}
function stkEntries(){
stkLoad();
var out=[],changed=false;
Object.keys(STK.d).forEach(function(key){
var p=stkSplit(key),e=STK.d[key],g=findGroupObj(p.tab,p.id);
if(!g){
var loaded=p.tab.indexOf('pf_')===0
?!!(PF.loaded&&PF.data&&PF.data[p.tab.slice(3)]&&PF.data[p.tab.slice(3)].length)
:!!(S[p.tab]&&S[p.tab].length);
if(loaded){delete STK.d[key];changed=true;return;}
}
out.push({key:key,tab:p.tab,id:p.id,e:e,g:g,
name:g?stkNameOf(g):(e.n||'—'),
models:g?stkModelsOf(g):(e.m||[])});
});
if(changed){stkSave();stkBadge();}
var rank={out:0,low:1,in:2};
out.sort(function(a,b){
return (rank[a.e.s]-rank[b.e.s])||((b.e.t||0)-(a.e.t||0));
});
return out;
}
function stkOpen(filter){
closeMenu();stkLoad();
STK.filter=filter||'order';
openModal('<div class="mhead"><span class="mtitle">📦 '+stkT('title')+'</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div><div id="stkBody"></div>');
stkRenderList();
}
function stkFilter(f){haptic();STK.filter=f;stkRenderList();}
function stkRowHtml(x){
var e=x.e,no=stkGroupNo(x.tab,x.g),k=x.key;
var title=(no?stkT('grp')+' '+no+' · ':'')+escHtml(x.name);
var seg=[['in','check_circle'],['low','warning'],['out','cancel']].map(function(b){
return '<button type="button" class="stk-sb '+b[0]+(e.s===b[0]?' on':'')+'" aria-pressed="'+(e.s===b[0])+'" onclick="stkRowSet(\''+k+'\',\''+b[0]+'\')"><span class="material-symbols-rounded">'+b[1]+'</span>'+stkT(b[0])+'</button>';
}).join('');
var qty=e.s!=='in'?'<div class="stk-qrow"><span class="stk-qlbl">'+stkT('qtyLbl')+'</span><div class="stk-qty"><button type="button" onclick="stkQty(\''+k+'\',-1,this)" aria-label="-">−</button><input class="stk-qi" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" value="'+(e.q||1)+'" aria-label="Quantity" onfocus="this.select()" oninput="this.value=this.value.replace(/[^0-9]/g,\'\')" onchange="stkQtySet(\''+k+'\',this.value,this)" onkeydown="if(event.key===\'Enter\')this.blur()"><button type="button" onclick="stkQty(\''+k+'\',1,this)" aria-label="+">+</button></div></div>':'<span></span>';
var ms=x.models;
return '<div class="stk-row '+e.s+'">'+
'<div class="stk-row-top"><div class="stk-row-name">'+title+'</div><span class="stk-chip">'+escHtml(stkTabName(x.tab))+'</span></div>'+
(ms.length?'<div class="stk-row-models">'+escHtml(ms.slice(0,4).join(', '))+(ms.length>4?' +'+(ms.length-4):'')+'</div>':'')+
'<div class="stk-seg2">'+seg+'</div>'+
'<div class="stk-row-ctl">'+qty+'<div class="stk-mini">'+
'<button type="button" class="stk-ib" aria-label="'+stkT('open')+'" onclick="stkGo(\''+k+'\')"><span class="material-symbols-rounded">search</span></button>'+
'<button type="button" class="stk-ib del" aria-label="'+stkT('remove')+'" onclick="stkRemove(\''+k+'\')"><span class="material-symbols-rounded">delete</span></button></div></div></div>';
}
function stkSumHtml(){
var l=stkEntries().filter(function(x){return x.e.s!=='in';}),p=0;
l.forEach(function(x){p+=x.e.q||1;});
return '<span>'+l.length+' '+stkT('items')+'</span><span><b>'+p+'</b> '+stkT('pcs')+'</span>';
}
function stkSum(){var el=document.getElementById('stkSum');if(el)el.innerHTML=stkSumHtml();}
function stkRenderList(){
var body=document.getElementById('stkBody');if(!body)return;
var all=stkEntries();
var nOrder=all.filter(function(x){return x.e.s!=='in';}).length;
var nIn=all.length-nOrder;
var f=STK.filter;
var list=all.filter(function(x){return f==='all'?true:f==='in'?x.e.s==='in':x.e.s!=='in';});
var pills=[['order',stkT('tOrder'),nOrder],['in',stkT('tIn'),nIn],['all',stkT('tAll'),all.length]].map(function(p){
return '<button type="button" class="stk-pill'+(f===p[0]?' on':'')+'" onclick="stkFilter(\''+p[0]+'\')">'+p[1]+' <b>'+p[2]+'</b></button>';
}).join('');
var html='<div class="stk-pills">'+pills+'</div>';
if(!list.length){
var t1=f==='order'?stkT('emptyOrder'):f==='in'?stkT('emptyIn'):stkT('emptyAll');
var t2=f==='order'?stkT('emptyOrderSub'):f==='all'?stkT('emptyAllSub'):'';
html+='<div class="stk-empty"><div class="stk-empty-ic"><span class="material-symbols-rounded">inventory_2</span></div><p class="stk-empty-t">'+t1+'</p>'+(t2?'<p class="stk-empty-s">'+t2+'</p>':'')+'</div>';
}else{
if(f==='order')html+='<div class="stk-sum" id="stkSum">'+stkSumHtml()+'</div>';
html+='<div class="stk-list">'+list.map(stkRowHtml).join('')+'</div>';
}
if(f==='order'&&nOrder){
html+='<div class="stk-foot"><button type="button" class="stk-fbtn wa" onclick="stkSend()"><span class="material-symbols-rounded">send</span>'+stkT('wa')+'</button>'+
'<button type="button" class="stk-fbtn" onclick="stkCopyOrder()"><span class="material-symbols-rounded">content_copy</span>'+stkT('copy')+'</button></div>'+
'<button type="button" class="stk-fbtn full" id="stkRecvBtn" onclick="stkConfirm(\'stkRecvBtn\',\'receivedAsk\',stkReceived)"><span class="material-symbols-rounded">inventory</span>'+stkT('received')+'</button>';
}
if(f==='all'&&all.length){
html+='<button type="button" class="stk-fbtn full danger" id="stkClearBtn" onclick="stkConfirm(\'stkClearBtn\',\'clearAsk\',stkClearAll)"><span class="material-symbols-rounded">delete_sweep</span>'+stkT('clear')+'</button>';
}
html+='<p class="stk-note">'+stkT('foot')+'</p>';
body.innerHTML=html;
}
function stkRowSet(key,s){
haptic();stkLoad();var e=STK.d[key];if(!e||e.s===s)return;
e.s=s;e.t=Date.now();stkSave();stkSyncKey(key);stkBadge();stkRenderList();
}
function stkClamp(v){v=parseInt(v,10);if(!(v>0))v=1;return Math.min(9999,v);}
function stkQty(key,d,btn){
haptic();stkLoad();var e=STK.d[key];if(!e)return;
e.q=stkClamp((e.q||1)+d);stkSave();
var i=btn&&btn.parentNode?btn.parentNode.querySelector('input'):null;if(i)i.value=e.q;
stkSum();
}
function stkQtySet(key,v,inp){
stkLoad();var e=STK.d[key];if(!e)return;
e.q=stkClamp(v);stkSave();if(inp)inp.value=e.q;stkSum();
}
function stkRemove(key){
haptic();stkLoad();delete STK.d[key];stkSave();stkSyncKey(key);stkBadge();stkRenderList();
}
function stkConfirm(id,textKey,fn){
var b=document.getElementById(id);if(!b)return;
if(STK.armed[id]){clearTimeout(STK.armed[id]);STK.armed[id]=0;fn();return;}
haptic();
b.classList.add('armed');b.setAttribute('data-orig',b.innerHTML);
b.innerHTML='<span class="material-symbols-rounded">touch_app</span>'+stkT(textKey);
STK.armed[id]=setTimeout(function(){
STK.armed[id]=0;var bb=document.getElementById(id);
if(bb&&bb.getAttribute('data-orig')){bb.classList.remove('armed');bb.innerHTML=bb.getAttribute('data-orig');}
},3500);
}
function stkReceived(){
stkLoad();var now=Date.now();
Object.keys(STK.d).forEach(function(k){var e=STK.d[k];if(e.s!=='in'){e.s='in';e.q=1;e.t=now;}});
stkSave();stkRefreshAll();showToast(stkT('recvDone'));
}
function stkClearAll(){
stkLoad();STK.d={};stkSave();stkRefreshAll();showToast(stkT('clearDone'));
}
function stkGo(key){
stkLoad();
var p=stkSplit(key),g=findGroupObj(p.tab,p.id),e=STK.d[key]||{};
var name=g?stkNameOf(g):(e.n||'');if(!name)return;
var nav=document.getElementById('navUpdates');
if(nav&&nav.classList.contains('active'))switchPage('home');
if(p.tab.indexOf('pf_')===0){
var ms=g?stkModelsOf(g):(e.m||[]);
openPartsForModel(ms[0]||name,p.tab.slice(3));
}else{
jumpToFavorite(p.tab,name);
}
closeModal();
}
function stkOrderText(){
var list=stkEntries().filter(function(x){return x.e.s!=='in';});
var d=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
var SUB={flat:'Flat Glass',uv:'UV Glass',display:'Display Glass'};
var GO=['flat','uv','display'];
function sec(x){
if(x.tab.indexOf('pf_')===0){var k=x.tab.slice(3),ix=99;PART_TYPES.forEach(function(t,i){if(t.key===k)ix=i;});return {o:100+ix,h:stkTabName(x.tab).toUpperCase(),s:''};}
if(x.tab==='backcover')return {o:50,h:'BACK COVER',s:''};
var gi=GO.indexOf(x.tab);return {o:gi<0?9:gi,h:'GLASS',s:SUB[x.tab]||stkTabName(x.tab)};
}
list.forEach(function(x){x.sec=sec(x);});
list.sort(function(a,b){
return (a.sec.o-b.sec.o)||String(a.name).localeCompare(String(b.name),undefined,{numeric:true,sensitivity:'base'});
});
var lines=['*ORDER REQUEST*','Date: '+d,'','Hello,','Kindly arrange the following items at the earliest.'],lastH='',lastS='',pcs=0,n=0;
list.forEach(function(x){
if(x.sec.h!==lastH){lines.push('');lines.push('*'+x.sec.h+'*');lastH=x.sec.h;lastS='';}
if(x.sec.s&&x.sec.s!==lastS){lines.push('_'+x.sec.s+'_');lastS=x.sec.s;}
var q=x.e.q||1;pcs+=q;n++;
lines.push(n+'. '+String(x.name).trim()+' - '+q+' pcs');
});
lines.push('');lines.push('------------------------');
lines.push('*Total Items:* '+list.length);
lines.push('*Total Quantity:* '+pcs+' pcs');
lines.push('------------------------');
lines.push('');lines.push('Please confirm availability and delivery time.');lines.push('Thank you.');
return {text:lines.join('\n'),count:list.length};
}
function stkSend(){
haptic();var o=stkOrderText();
if(!o.count){showToast(stkT('noItems'),true);return;}
var w=window.open('https://wa.me/?text='+encodeURIComponent(o.text),'_blank','noopener');
if(!w){stkCopyText(o.text);}
}
function stkCopyOrder(){
haptic();var o=stkOrderText();
if(!o.count){showToast(stkT('noItems'),true);return;}
stkCopyText(o.text);
}
function stkCopyText(text){
function fallback(){
try{
var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');
ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);
ta.select();var ok=document.execCommand('copy');document.body.removeChild(ta);
showToast(ok?stkT('copied'):stkT('saveFail'),!ok);
}catch(e){showToast(stkT('saveFail'),true);}
}
if(navigator.clipboard&&navigator.clipboard.writeText){
navigator.clipboard.writeText(text).then(function(){showToast(stkT('copied'));},fallback);
}else fallback();
}
function stkInjectMenu(){
if(document.getElementById('stkMenuBtn'))return;
var ref=document.querySelector('button.menu-item[onclick="openFavorites()"]');
if(!ref)return;
var b=document.createElement('button');
b.className='menu-item';b.id='stkMenuBtn';b.setAttribute('onclick','stkOpen()');
b.innerHTML='<span class="material-symbols-rounded menu-ic">inventory_2</span><span class="menu-item-label" id="stkMenuLabel"></span><span class="menu-badge" id="stkMenuBadge" style="display:none">0</span>';
ref.parentNode.insertBefore(b,ref.nextSibling);
}
function stkBoot(){try{stkInjectMenu();stkRefreshAll();}catch(e){}}
try{window.addEventListener('storage',function(e){if(e.key===STK_KEY){STK.loaded=false;stkRefreshAll();}});}catch(e){}
window.addEventListener('load',function(){
stkBoot();
if(typeof applyLanguage==='function'&&!applyLanguage.__stk){
var _al=applyLanguage;
window.applyLanguage=function(l){var r=_al.apply(this,arguments);try{stkRefreshAll();}catch(e){}return r;};
window.applyLanguage.__stk=true;
}
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stkBoot);else setTimeout(stkBoot,0);
function render(){renderStats();renderCards();var addBtn=document.getElementById('addBtn');if(addBtn)addBtn.innerHTML='＋ Add New '+itemLabel(S.tab);attachMcSwipe();}
var mcSwipe={startX:0,startY:0,dragging:false,axis:null};
function attachMcSwipe(){
var vp=document.getElementById('cardListViewport');
if(!vp||vp._mcSwipeBound)return;
vp._mcSwipeBound=true;
vp.addEventListener('touchstart',function(e){
var t=e.touches[0];
mcSwipe.startX=t.clientX;mcSwipe.startY=t.clientY;
mcSwipe.dragging=true;mcSwipe.axis=null;
},{passive:true});
vp.addEventListener('touchmove',function(e){
if(!mcSwipe.dragging)return;
var t=e.touches[0];
var dx=t.clientX-mcSwipe.startX,dy=t.clientY-mcSwipe.startY;
if(mcSwipe.axis===null&&(Math.abs(dx)>6||Math.abs(dy)>6)){
mcSwipe.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
}
},{passive:true});
vp.addEventListener('touchend',function(e){
if(!mcSwipe.dragging)return;
mcSwipe.dragging=false;
if(mcSwipe.axis!=='x')return;
var t=e.changedTouches[0];
var dx=t.clientX-mcSwipe.startX;
if(Math.abs(dx)<50)return;
document.getElementById('qsSwipeHint')&&document.getElementById('qsSwipeHint').classList.add('hide');
if(dx<0){
if(S.tab==='glass'){slideToTab('backcover','left');}
else if(S.tab==='backcover'){if(navigator.vibrate)navigator.vibrate(8);selectCategory('display');}
} else {
if(S.tab==='backcover'){slideToTab('glass','right');}
}
},{passive:true});
}
function slideToTab(tab,dir){
var el=document.getElementById('cardList');
if(!el){switchTab(tab);return;}
if(navigator.vibrate)navigator.vibrate(8);
el.classList.add('cl-slide',dir==='left'?'cl-out-left':'cl-out-right');
setTimeout(function(){
switchTab(tab);
el.classList.remove('cl-out-left','cl-out-right');
el.classList.add(dir==='left'?'cl-in-left':'cl-in-right');
requestAnimationFrame(function(){
requestAnimationFrame(function(){
el.classList.remove('cl-in-left','cl-in-right');
});
});
setTimeout(function(){el.classList.remove('cl-slide');},240);
},180);
}
function renderStats(){
var s1=document.getElementById('s1');if(!s1)return;
var all=S.flat.concat(S.uv).concat(S.backcover);
s1.textContent=S.flat.length+S.uv.length+S.backcover.length;
document.getElementById('s2').textContent=all.reduce(function(a,g){return a+parseModels(g.models).length;},0);
document.getElementById('s3').textContent=((S.flat.length||S.uv.length)?1:0)+(S.backcover.length?1:0);
document.getElementById('s4').textContent=S.log.length?S.log[0].date.split(',')[0]:'—';
}
function renderQuickAccess(){
var box=document.getElementById('quickAccess');
if(!box)return;
var tiles=[];
var favs=getFavorites();
if(favs.length){
tiles.push('<div class="qa-tile" onclick="openFavorites()"><div class="qa-icon"><span class="material-symbols-rounded">star</span></div><div class="qa-label">Favorites</div><div class="qa-count">'+favs.length+'</div></div>');
}
var ro=getRecentOpened();
if(ro.length){
tiles.push('<div class="qa-tile" onclick="openRecentlyOpened()"><div class="qa-icon"><span class="material-symbols-rounded">history</span></div><div class="qa-label">Recent</div></div>');
}
var mu=getMostUsed();
if(mu.length){
tiles.push('<div class="qa-tile" onclick="openMostUsed()"><div class="qa-icon"><span class="material-symbols-rounded">local_fire_department</span></div><div class="qa-label">Most Used</div></div>');
}
if(S.log&&S.log.length){
tiles.push('<div class="qa-tile" onclick="openNewlyAdded()"><div class="qa-icon"><span class="material-symbols-rounded">auto_awesome</span></div><div class="qa-label">New</div></div>');
}
if(!tiles.length){box.classList.add('hide');return;}
box.classList.remove('hide');
document.getElementById('qaGrid').innerHTML=tiles.join('');
}
function getRecentOpened(){return lsGetJSON('recentOpened')||[];}
function getMostUsed(){
var mu=lsGetJSON('usageCounts')||{};
return Object.keys(mu).map(function(k){return mu[k];}).sort(function(a,b){return b.count-a.count;}).slice(0,5);
}
function trackCardUsage(id,tab,name){
usInc('cardActions');
var ro=getRecentOpened().filter(function(r){return !(r.id===id&&r.tab===tab);});
ro.unshift({id:id,tab:tab,name:name,ts:Date.now()});
lsSetJSON('recentOpened',ro.slice(0,8));
var mu=lsGetJSON('usageCounts')||{};
var key=tab+'_'+id;
if(!mu[key])mu[key]={id:id,tab:tab,name:name,count:0};
mu[key].count++;mu[key].name=name;
lsSetJSON('usageCounts',mu);
renderQuickAccess();
}
function openRecentlyOpened(){
var items=getRecentOpened();
var body=!items.length?
'<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">schedule</span></div><p style="color:var(--text-2);font-size:14px">No recently opened items yet</p></div>':
items.map(function(f){
return '<div class="fb-card"><div class="fb-card-top"><span class="fb-user">🛡️ '+escHtml(f.name)+'</span>'+
'<span class="fb-tab-badge">'+tabLabel(f.tab)+'</span></div>'+
'<button class="menu-item" style="display:inline-block;width:auto;padding:6px 12px;margin-top:8px;font-size:12px;color:var(--brand)" onclick="jumpToFavorite(\''+f.tab+'\',\''+escHtml(f.name).replace(/'/g,"\\'")+'\');closeModal()">🔎 Open</button></div>';
}).join('');
openModal('<div class="mhead"><span class="mtitle">🕒 Recently Opened</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+body);
}
function openMostUsed(){
var items=getMostUsed();
var body=!items.length?
'<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">local_fire_department</span></div><p style="color:var(--text-2);font-size:14px">No most-used items yet</p></div>':
items.map(function(f){
return '<div class="fb-card"><div class="fb-card-top"><span class="fb-user">🛡️ '+escHtml(f.name)+'</span>'+
'<span class="fb-tab-badge">'+f.count+'x used</span></div>'+
'<button class="menu-item" style="display:inline-block;width:auto;padding:6px 12px;margin-top:8px;font-size:12px;color:var(--brand)" onclick="jumpToFavorite(\''+f.tab+'\',\''+escHtml(f.name).replace(/'/g,"\\'")+'\');closeModal()">🔎 Open</button></div>';
}).join('');
openModal('<div class="mhead"><span class="mtitle">🔥 Most Used</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+body);
}
function openNewlyAdded(){
var body=!S.log.length?
'<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">fiber_new</span></div><p style="color:var(--text-2);font-size:14px">No recent updates</p></div>':
S.log.slice(0,8).map(function(l){
return '<div class="fb-card"><div class="fb-card-top"><span class="fb-user">'+escHtml(l.msg)+'</span>'+
'<span class="fb-date">'+escHtml(l.date)+'</span></div></div>';
}).join('');
openModal('<div class="mhead"><span class="mtitle">🆕 Newly Added</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+body);
}
function renderCards(){
var q=S.query.trim();
var el=document.getElementById('cardList');
var banner=document.getElementById('resultBanner');
if(!q){
banner.style.display='none';
if(S.tab==='glass'&&!isAdmin()){
el.innerHTML=glassSearchPromptHtml(true);
return;
}
if(S.tab==='backcover'&&!isAdmin()){
el.innerHTML=glassSearchPromptHtml(false);
return;
}
var list=getList();
if(!list.length){
if(!dataLoaded){
el.innerHTML='<div class="empty"><div class="empty-ico"><div class="spin" style="margin:0 auto 10px"></div></div><p class="empty-t">Loading data...</p><p class="empty-s">Please wait a moment</p></div>';
} else {
el.innerHTML='<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">inventory_2</span></div><p class="empty-t">No '+itemLabel(S.tab)+' yet</p><p class="empty-s">'+(isAdmin()?'Tap the + button below to add '+itemLabel(S.tab):'No '+itemLabel(S.tab)+' added yet')+'</p></div>';
}
return;
}
var _lim=S.cardLimit||60;
el.innerHTML=list.slice(0,_lim).map(function(g,idx){
return buildCard(g,[],parseModels(g.models),false,false,idx,'');
}).join('')+moreBtnHtml(list.length,_lim);
return;
}
if(S.tab==='glass'&&q.length>=2&&!registerGlassSearch(q)){
trackPaywallHit('limit');
banner.style.display='none';
el.innerHTML=glassLimitReachedHtml();
return;
}
var res=findMatchingGroups(getList(),q);
var isFuzzy=res.fuzzy;
var fuzzyMap=res.fuzzyMap||{};
var list=res.groups;
S.lastSearchNotFound=!list.length;
banner.style.display='block';
if(isFuzzy){
banner.className='fuzzy';
document.getElementById('rbLabel').style.color='var(--warning)';
document.getElementById('rbLabel').innerHTML='🔎 '+list.length+' Similar Match'+(list.length>1?'es':'')+' (spelling slightly different)';
} else if(list.length){
banner.className='found';
document.getElementById('rbLabel').style.color='var(--success)';
document.getElementById('rbLabel').innerHTML='✅ '+list.length+' Glass'+(list.length>1?' Groups':' Group')+' Found';
} else {
banner.className='notfound';
document.getElementById('rbLabel').style.color='var(--danger)';
document.getElementById('rbLabel').innerHTML='❌ No match found';
}
var quotaSuffix='';
if(S.tab==='glass'&&!isAdmin()&&!isPremiumActive()){
quotaSuffix=' <span style="color:var(--text-2);font-size:11px">('+glassSearchesLeft()+'/'+GLASS_FREE_SEARCHES+' free searches today)</span>';
}
document.getElementById('rbQuery').innerHTML='Model: <strong style="color:var(--brand-2)">'+escHtml(q)+'</strong>'+quotaSuffix;
document.getElementById('resultClear').style.color=isFuzzy?'var(--warning)':(list.length?'var(--success)':'var(--danger)');
if(!list.length){
var crossHit=findInPartsAcrossTypes(q);
if(crossHit){
el.innerHTML='<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">build</span></div><p class="empty-t">Not found in Glass</p><p class="empty-s" style="margin-bottom:14px">"'+escHtml(q)+'" found in Spare Parts — '+escHtml(crossHit.label)+'</p>'+
'<button class="cbtn" style="max-width:220px;margin:0 auto" onclick="openPartsForModel(\''+escHtml(q).replace(/'/g,"\\'")+'\',\''+crossHit.typeKey+'\')">🔧 Open in Spare Parts</button></div>';
return;
}
el.innerHTML='<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">search_off</span></div><p class="empty-t">Model Not Found</p><p class="empty-s" style="margin-bottom:14px">Try another model name</p>'+
'<button class="cbtn" style="max-width:220px;margin:0 auto" onclick="openRequestForm(\'glass\',\''+escHtml(q).replace(/'/g,"\\'")+'\')">➕ Request Update</button></div>';
return;
}
if(S.tab==='backcover'&&!isAdmin()&&!isPremiumActive()){
el.innerHTML=categoryTeaserHtml(list.length,'Back Cover');
return;
}
var _lim2=S.cardLimit||60;
el.innerHTML=jumpRowHtml(list,isFuzzy)+list.slice(0,_lim2).map(function(g,idx){
var mlist=parseModels(g.models);
var matched,other;
if(isFuzzy){
var fm=fuzzyMap[g.id];
matched=fm?[fm.matchedModel]:[];
other=mlist.filter(function(m){return !matched.includes(m);});
} else {
matched=mlist.filter(function(m){return rankScore(m,q)<5;});
other=mlist.filter(function(m){return rankScore(m,q)>=5;});
}
return buildCard(g,matched,other,true,isFuzzy,idx,q);
}).join('')+moreBtnHtml(list.length,_lim2);
}
function moreBtnHtml(total,lim){
if(total<=lim)return '';
return '<button class="cbtn" style="margin:8px auto 16px;max-width:260px" onclick="S.cardLimit=(S.cardLimit||60)+60;renderCards()">Show more ('+(total-lim)+' left)</button>';
}
function confidenceOptions(val){
val=val||'100';
return '<option value="100"'+(val==='100'?' selected':'')+'>✅ 100% Sure</option>'+
'<option value="75"'+(val==='75'?' selected':'')+'>⚠️ 75% Sure</option>'+
'<option value="check"'+(val==='check'?' selected':'')+'>🔍 Please Check Before Fitting</option>';
}
function confidenceBadge(conf){
if(conf==='75')return '<span class="bgy">⚠️ 75% Sure</span>';
if(conf==='check')return '<span class="bgy" style="background:var(--danger-bg);border-color:#B08D6A60;color:#965A2C">🔍 Check Before Fitting</span>';
return '<span class="bgg">✅ 100% Sure</span>';
}
var expandedCards={};
function buildCard(g,matched,other,hasSearch,isFuzzy,idx,q){
var mlist=parseModels(g.models);
var matchSection='';
if(!isFuzzy&&hasSearch&&matched.length){
var pmExact=matched.some(function(m){return rankScore(m,q)===0;});
var pmSure=!g.confidence||g.confidence==='100';
var pmPerfect=pmExact&&pmSure;
matchSection='<div class="pm-box'+(pmPerfect?'':' pm-soft')+'">'+
'<div class="pm-head"><svg class="pm-check" viewBox="0 0 52 52" aria-hidden="true"><circle class="pm-c" cx="26" cy="26" r="23"/><path class="pm-t" d="M15 27l8 8 14-16"/></svg>'+
'<div><div class="pm-label">'+(pmPerfect?'100% PERFECT MATCH':(pmExact?'MATCH FOUND · VERIFY BEFORE FITTING':'COMPATIBLE MODEL'+(matched.length>1?'S':'')))+'</div>'+
'</div></div>'+
'<div class="pm-models">'+matched.map(function(m,i){return '<span class="pm-chip" style="animation-delay:'+(0.3+i*0.07)+'s">'+escHtml(m)+'</span>';}).join('')+'</div></div>';
} else if(hasSearch&&matched.length){
matchSection='<div class="match-section'+(isFuzzy?' fuzzy':'')+'">'+
'<div class="match-section-title">'+(isFuzzy?'<span class="material-symbols-rounded" style="font-size:13px;vertical-align:-2px">manage_search</span> Similar Match':'<span class="material-symbols-rounded" style="font-size:13px;vertical-align:-2px;font-variation-settings:\'FILL\' 1">check_circle</span> Matched ('+matched.length+')')+'</div>'+
(!isFuzzy&&matched.length<=3?'<div style="font-size:15px;font-weight:800;color:var(--success);margin:2px 0 9px;line-height:1.35">✔ '+matched.map(escHtml).join(', ')+' — fits this glass</div>':'')+
'<div class="match-tags">'+matched.map(function(m){
return isFuzzy?'<span class="match-tag fuzzy">'+escHtml(m)+'</span>':
'<span class="match-tag">'+hlText(m,q)+'</span>';
}).join('')+'</div></div>';
}
var CHIP_LIMIT=(hasSearch&&matched.length&&!isFuzzy)?6:15;
var isExpanded=!!expandedCards[g.id];
var needsToggle=other.length>CHIP_LIMIT;
var otherTags='';
if(other.length){
otherTags=(hasSearch&&matched.length&&!isFuzzy?'<div style="font-size:11.5px;font-weight:700;color:var(--text-2);margin:12px 0 6px">Also compatible with these models</div>':'')+
'<div class="all-models'+(needsToggle&&!isExpanded?' collapsed':'')+'" id="chips_'+g.id+'">'+
other.map(function(m){return '<span class="mtag">'+escHtml(m)+'</span>';}).join('')+'</div>';
if(needsToggle){
otherTags+=chipToggleHtml(isExpanded,other.length,'toggleChips(\''+g.id+'\')','chipBtn_'+g.id,'');
}
}
var adm=isAdmin()?'<div class="cadmin"><button class="ibtn" onclick="openEditModal(\''+g.id+'\')" aria-label="Edit"><span class="material-symbols-rounded" style="font-size:15px">edit</span></button><button class="ibtn" onclick="confirmDelete(\''+g.id+'\')" aria-label="Delete"><span class="material-symbols-rounded" style="font-size:15px">delete</span></button></div>':'';
var delay=Math.min(idx*0.05,0.4);
var cardClass=(isFuzzy?'fuzzy-card':(hasSearch&&matched.length?'match-card':''))+(S.tab==='glass'?(g._type==='uv'?' c-uv':' c-flat'):'');
var noteHtml=g.note?'<div style="font-size:11.5px;color:var(--text-2);margin-top:8px;line-height:1.5;background:rgba(52,42,34,.03);border:1px solid rgba(52,42,34,.06);border-radius:8px;padding:8px 10px">📝 '+escHtml(g.note)+'</div>':'';
var favTab=g._type||S.tab;
var isUv=g._type==='uv',typeBadge='',tyTag=S.tab==='glass'?'<div class="ty-tag '+(isUv?'ty-uv':'ty-flat')+'">'+(isUv?'◐ CURVED GLASS':'▭ FLAT GLASS')+'</div>':'';
var sm=!isFuzzy&&hasSearch&&matched.length;
var headHtml='<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px'+(sm?';margin-top:14px':'')+'">'+
'<div style="flex:1"><div class="cname'+(sm?' cname-sm':'')+'">'+('<span style="display:inline-block;font-size:10.5px;font-weight:800;color:var(--brand-2);background:rgba(154,110,59,.12);border-radius:7px;padding:1px 7px;margin-right:6px;vertical-align:middle">Group GRPNUM</span>'.replace('GRPNUM',grpNo(g)))+'🛡️ '+escHtml(g.glassName)+'</div>'+
'<div class="cbadges">'+typeBadge+
(isFuzzy?'<span class="bgy">🔎 Similar Match</span>':(sm?((!g.confidence||g.confidence==='100')?'<span class="bgg">✓ Verified</span>':''):(!g.confidence||g.confidence==='100'?'<span class="bgg">✓ Verified · '+mlist.length+' Models</span>':'<span class="bg">'+mlist.length+' Models</span>')))+
((g.confidence&&g.confidence!=='100')?confidenceBadge(g.confidence):'')+
'</div></div>'+adm+'</div>';
return '<div class="card '+cardClass+'" id="gc'+idx+'" style="animation-delay:'+delay+'s">'+
'<div class="card-accent"></div><div class="card-inner">'+tyTag+
(sm?matchSection+headHtml:headHtml+matchSection)+otherTags+noteHtml+
'<div class="cbtns">'+(isAdmin()?'<button class="cbtn" onclick="copyList(\''+g.id+'\')"><span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">content_copy</span> Copy Group</button>':'')+
(isAdmin()?'<button class="cbtn" onclick="shareResult(\''+g.id+'\')"><span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">ios_share</span> Share</button>':'')+'<button class="cbtn more-btn" onclick="toggleMore(this)"><span class="material-symbols-rounded ct-ic">expand_more</span> More</button></div>'+
'<div class="card-more">'+stkWidgetHtml(favTab,g)+voteButtonsHtml(favTab,g)+'</div>'+
'</div></div>';
}
function toggleChips(id){
expandedCards[id]=!expandedCards[id];
var wrap=document.getElementById('chips_'+id);
var btn=document.getElementById('chipBtn_'+id);
if(!wrap||!btn)return;
haptic();
var count=wrap.children.length;
if(expandedCards[id])wrap.classList.remove('collapsed');else wrap.classList.add('collapsed');
chipToggleSet(btn,expandedCards[id],count);
if(expandedCards[id])chipsPop(wrap);
}
function toggleMore(b){var m=b.parentNode.nextElementSibling;if(!m)return;haptic();m.classList.toggle('open');b.classList.toggle('open');}
function jumpCard(i){var e=document.getElementById('gc'+i);if(!e)return;haptic();e.scrollIntoView({behavior:'smooth',block:'start'});}
function jumpRowHtml(list,isFuzzy){
if(S.tab!=='glass'||isFuzzy||list.length<2)return '';
return '<div class="jump-row">'+list.slice(0,8).map(function(g,i){var uv=g._type==='uv';return '<button class="jchip '+(uv?'ty-uv':'ty-flat')+'" style="animation-delay:'+(i*.06)+'s" onclick="jumpCard('+i+')"><b>'+(uv?'CURVED':'FLAT')+'</b>'+escHtml(g.glassName)+'</button>';}).join('')+'</div>';
}
function shareResult(id){
var g=getList().find(function(x){return x.id===id;});if(!g)return;
var mlist=parseModels(g.models);
var text='🛡️ '+g.glassName+'\n📱 Compatible Models ('+mlist.length+'):\n'+mlist.join(', ');
haptic();
trackCardUsage(g.id,g._type||S.tab,g.glassName);
if(navigator.share){navigator.share({title:g.glassName,text:text}).catch(function(){});}
else{navigator.clipboard.writeText(text);showToast('✅ Copied! Share manually');}
}
function openPartsForModel(model,typeKey){
selectCategory(typeKey||PART_TYPES[PF.activeIdx].key);
setTimeout(function(){
var inp=document.getElementById('partsSearchInput');
if(inp){inp.value=model;PF.query=model;onPartsSearch();}
},320);
}
var voiceRecognition=null;
var voiceListeningBtnId=null;
var voiceSilenceTimer=null;
var voiceSessionTimer=null;
var voiceAccumulated='';
var voiceIntentionalStop=false;
var VOICE_SILENCE_MS=3500;
var VOICE_MAX_SESSION_MS=45000;
function getVoiceRecognition(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)return null;
var rec=new SR();
rec.continuous=true;
rec.interimResults=true;
rec.lang='en-IN';
rec.maxAlternatives=4;
return rec;
}
var NUMBER_WORDS={
'zero':0,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,
'ten':10,'eleven':11,'twelve':12,'thirteen':13,'fourteen':14,'fifteen':15,'sixteen':16,
'seventeen':17,'eighteen':18,'nineteen':19,'twenty':20,'thirty':30,'forty':40,'fifty':50,
'sixty':60,'seventy':70,'eighty':80,'ninety':90,'hundred':100
};
function convertSpokenNumbers(text){
var words=text.split(' ');
var out=[];
for(var i=0;i<words.length;i++){
var w=words[i].toLowerCase().replace(/[^a-z]/g,'');
if(NUMBER_WORDS.hasOwnProperty(w)){
var val=NUMBER_WORDS[w];
var j=i+1;
while(j<words.length){
var w2=words[j].toLowerCase().replace(/[^a-z]/g,'');
if(!NUMBER_WORDS.hasOwnProperty(w2))break;
var val2=NUMBER_WORDS[w2];
if(w2==='hundred'){val=val*100;j++;}
else if(val>=20&&val<100&&val2<10){val=val+val2;j++;break;}
else break;
}
out.push(String(val));
i=j-1;
} else {
out.push(words[i]);
}
}
return out.join(' ');
}
var BRAND_CORRECTIONS={
'wevo':'VIVO','vevo':'VIVO','vivoo':'VIVO','vivo':'VIVO',
'opo':'OPPO','opoo':'OPPO','oppo':'OPPO',
'real me':'REALME','realmi':'REALME','realme':'REALME',
'red me':'REDMI','redmy':'REDMI','redmi':'REDMI',
'one plus':'ONEPLUS','oneplus':'ONEPLUS','1 plus':'ONEPLUS',
'motorola':'MOTO','moto':'MOTO',
'sam sung':'SAMSUNG','samsang':'SAMSUNG','samsung':'SAMSUNG',
'shaomi':'XIAOMI','xiomi':'XIAOMI','xiaomi':'XIAOMI',
'poko':'POCO','poco':'POCO',
'nathing':'NOTHING','nothing':'NOTHING',
'ivoo':'IQOO','iqoo':'IQOO',
'lava':'LAVA','infinix':'INFINIX','tecno':'TECNO','nokia':'NOKIA','honor':'HONOR'
};
function correctBrandNames(text){
var t=' '+text.toLowerCase()+' ';
Object.keys(BRAND_CORRECTIONS).forEach(function(k){
if(k.indexOf(' ')>=0){
var re=new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi');
t=t.replace(re,' '+BRAND_CORRECTIONS[k]+' ');
}
});
var words=t.split(' ').filter(Boolean);
words=words.map(function(w){
var lw=w.toLowerCase();
return BRAND_CORRECTIONS.hasOwnProperty(lw)?BRAND_CORRECTIONS[lw]:w;
});
return words.join(' ');
}
function cleanVoiceTranscript(text){
var cleaned=' '+text.trim()+' ';
var fillers=[
'glass finder','universal combo','universal','combo','parts finder',
'search for','search','show me','show','find me','find','looking for',
'karo','dikhao','batao','dhundo','dhundho','chahiye','please',
'tempered glass','tempered','glass','mobile','phone','model number','model',
'mera','mujhe','ka','ki','ke','hai','bhai','hua','wala','wale'
];
fillers.forEach(function(w){
var re=new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi');
cleaned=cleaned.replace(re,' ');
});
cleaned=cleaned.replace(/\bdouble\s+(\w)/gi,'$1$1');
cleaned=cleaned.replace(/\btriple\s+(\w)/gi,'$1$1$1');
cleaned=correctBrandNames(cleaned);
cleaned=convertSpokenNumbers(cleaned);     // "fifty three" jaisa bola gaya word ko "53" banao
cleaned=cleaned.replace(/\b([A-Za-z])\s+(\d+)/g,'$1$2'); // "Y 20" -> "Y20" (letter+number jodo)
cleaned=cleaned.replace(/\s+/g,' ').trim();
cleaned=collapseRepeatedPhrases(cleaned);
return cleaned;
}
function collapseRepeatedPhrases(text){
var words=text.split(' ').filter(Boolean);
var i=0;
while(i<words.length){
var collapsed=false;
for(var len=Math.min(4,Math.floor((words.length-i)/2));len>=1;len--){
var a=words.slice(i,i+len).join(' ').toLowerCase();
var b=words.slice(i+len,i+2*len).join(' ').toLowerCase();
if(a&&a===b){
words.splice(i+len,len);
collapsed=true;
break;
}
}
if(!collapsed)i++;
}
return words.join(' ');
}
function fixVoiceModelLetter(text){
var tokens=String(text||'').trim().split(/\s+/);
var last=tokens[tokens.length-1];
if(!/^\d{2,3}$/.test(last))return text;
var pool=[];
try{pool=pool.concat(getAllModelsForTab());}catch(e){}
try{PART_TYPES.forEach(function(t){(PF.data[t.key]||[]).forEach(function(g){pool=pool.concat(parseModels(g.models));});});}catch(e){}
if(!pool.length)return text;
var plain=new RegExp('(^|\\s)'+last+'$','i');
var bases={};
for(var i=0;i<pool.length;i++){
var raw=String(pool[i]).trim();
if(plain.test(raw))return text; // "Redmi 12" / "Note 12" jaisa number-only model maujood hai
var mm=/^([A-Z]{1,2})(\d{2,3})([A-Z]{0,2})$/.exec(raw.toUpperCase().replace(/[^A-Z0-9]/g,''));
if(mm&&mm[2]===last)bases[mm[1]+mm[2]]=1;
}
var keys=Object.keys(bases);
if(keys.length!==1)return text;
tokens[tokens.length-1]=keys[0];
return tokens.join(' ');
}
function pickBestVoiceAlternative(resultItem){
if(resultItem.length<=1)return resultItem[0].transcript;
var pool=[];
try{
pool=pool.concat(getAllModelsForTab());
}catch(e){}
try{
PART_TYPES.forEach(function(t){(PF.data[t.key]||[]).forEach(function(g){pool=pool.concat(parseModels(g.models));});});
}catch(e){}
if(!pool.length)return resultItem[0].transcript;
for(var i=0;i<resultItem.length;i++){
var cand=cleanVoiceTranscript(resultItem[i].transcript).toUpperCase().replace(/[^A-Z0-9]/g,'');
if(!cand)continue;
for(var j=0;j<pool.length;j++){
var poolClean=pool[j].toUpperCase().replace(/[^A-Z0-9]/g,'');
if(poolClean.indexOf(cand)>=0||cand.indexOf(poolClean)>=0){
return resultItem[i].transcript;
}
}
}
return resultItem[0].transcript;
}
function startVoiceSearch(inputId,triggerFn){
var btnId=inputId==='searchInput'?'voiceBtn':'partsVoiceBtn';
var btn=document.getElementById(btnId);
if(voiceRecognition&&voiceListeningBtnId===btnId){
voiceIntentionalStop=true;
clearTimeout(voiceSilenceTimer);clearTimeout(voiceSessionTimer);
try{voiceRecognition.stop();}catch(e){}
return;
}
if(!('SpeechRecognition' in window)&&!('webkitSpeechRecognition' in window)){
showToast('❌ This browser does not support voice search',true);
return;
}
if(voiceRecognition){try{voiceRecognition.stop();}catch(e){}}
clearTimeout(voiceSilenceTimer);clearTimeout(voiceSessionTimer);
voiceAccumulated='';
voiceIntentionalStop=false;
var input=document.getElementById(inputId);
var gotAnySpeech=false;
var noSpeechRetries=0;
var voiceSessionDeadline=Date.now()+VOICE_MAX_SESSION_MS;
var lastInterim='';       // jo abhi tak "final" nahi hua par sunayi de raha hai (aakhri adhoora word)
var lastFinalIndex=-1;
function resetSilenceTimer(){
clearTimeout(voiceSilenceTimer);
voiceSilenceTimer=setTimeout(function(){
if(lastInterim){
voiceAccumulated=(voiceAccumulated+' '+lastInterim).trim();
lastInterim='';
}
voiceIntentionalStop=true;
if(voiceRecognition)try{voiceRecognition.stop();}catch(e){}
},VOICE_SILENCE_MS);
}
function updateInputFromBuffer(interim){
var full=(voiceAccumulated+' '+(interim||'')).trim();
var cleaned=cleanVoiceTranscript(full);
input.value=cleaned||full;
if(typeof triggerFn==='function')triggerFn();
}
function finalizeAsEnded(){
if(btn)btn.classList.remove('listening');
voiceListeningBtnId=null;voiceRecognition=null;
clearTimeout(voiceSessionTimer);
if(typeof triggerFn==='function')triggerFn();
}
function attachHandlers(rec){
rec.onstart=function(){
if(btn)btn.classList.add('listening');
if(!gotAnySpeech)showToast('🎤 Listening, please speak...');
resetSilenceTimer();
};
rec.onresult=function(event){
gotAnySpeech=true;
var interim='';
for(var i=event.resultIndex;i<event.results.length;i++){
if(event.results[i].isFinal){
if(i>lastFinalIndex){
var bestText=fixVoiceModelLetter(pickBestVoiceAlternative(event.results[i]));
voiceAccumulated=(voiceAccumulated+' '+bestText).trim();
lastFinalIndex=i;
}
} else {
interim+=event.results[i][0].transcript;
}
}
lastInterim=interim;
updateInputFromBuffer(interim);
resetSilenceTimer();
};
rec.onerror=function(event){
clearTimeout(voiceSilenceTimer);
if(event.error==='no-speech'){
if(gotAnySpeech||noSpeechRetries<2){
noSpeechRetries++;
return;
}
voiceIntentionalStop=true;
showToast('❌ Did not catch that, please try again',true);
return;
}
if(event.error==='not-allowed'||event.error==='service-not-allowed'){
voiceIntentionalStop=true;
showToast('❌ Mic permission required',true);
return;
}
if(event.error==='aborted'){return;}
if(!gotAnySpeech){
voiceIntentionalStop=true;
showToast('❌ Voice search me error aaya',true);
}
};
rec.onend=function(){
clearTimeout(voiceSilenceTimer);
if(voiceIntentionalStop||Date.now()>=voiceSessionDeadline){
finalizeAsEnded();
return;
}
if(lastInterim){
voiceAccumulated=(voiceAccumulated+' '+lastInterim).trim();
lastInterim='';
}
lastFinalIndex=-1;
try{
voiceRecognition=getVoiceRecognition();
if(!voiceRecognition){finalizeAsEnded();return;}
attachHandlers(voiceRecognition);
voiceRecognition.start();
}catch(e){
finalizeAsEnded();
}
};
}
voiceRecognition=getVoiceRecognition();
if(!voiceRecognition){showToast('❌ Voice search not available',true);return;}
voiceListeningBtnId=btnId;
voiceSessionTimer=setTimeout(function(){
voiceIntentionalStop=true;
if(voiceRecognition)try{voiceRecognition.stop();}catch(e){}
},VOICE_MAX_SESSION_MS);
attachHandlers(voiceRecognition);
try{
voiceRecognition.start();
}catch(e){
showToast('❌ Mic could not start',true);
}
}
function switchTab(t){
S.tab=t;S.query=GQ;
document.getElementById('searchInput').value=GQ;
document.getElementById('searchClear').style.display=GQ?'block':'none';
updateCatBarActive(t);
render();
}
function selectCategory(key){
var isPartCat=PART_TYPES.some(function(t){return t.key===key;});
document.getElementById('mainContent').classList.toggle('hide',isPartCat);
document.getElementById('partsScreen').classList.toggle('show',isPartCat);
if(!isPartCat){
switchTab(key);
} else {
var idx=-1;
for(var i=0;i<PART_TYPES.length;i++){if(PART_TYPES[i].key===key){idx=i;break;}}
if(idx<0)return;
if(!PF.loaded){showPartsSkeleton();loadPartsData();}
renderPartsAddBtn();
PF.query=GQ;
var psInput=document.getElementById('partsSearchInput');
if(psInput)psInput.value=GQ;
if(PF.tabsInit)switchPartsTab(idx);
else PF.activeIdx=idx;
updateCatBarActive(key);
renderPartsCards();
}
lsSet('lastCategory',key);
lsSet('lastPage',isPartCat?'parts':'home');
}
function updateCatBarActive(key){
var chips=document.querySelectorAll('.qs-tile');
for(var i=0;i<chips.length;i++){
var isActive=chips[i].getAttribute('data-cat')===key;
chips[i].classList.toggle('active',isActive);
if(isActive){var _sc=chips[i].parentNode;if(_sc&&_sc.scrollTo){var _cr=chips[i].getBoundingClientRect(),_sr=_sc.getBoundingClientRect();_sc.scrollTo({left:Math.max(0,_sc.scrollLeft+(_cr.left-_sr.left)-(_sc.clientWidth-_cr.width)/2),behavior:'smooth'});}}
}
}
function findInPartsAcrossTypes(q){
if(!q||q.length<2)return null;
var qu=q.toUpperCase();
for(var i=0;i<PART_TYPES.length;i++){
var t=PART_TYPES[i];
var groups=PF.data[t.key]||[];
for(var j=0;j<groups.length;j++){
var g=groups[j];
if(g.partName&&g.partName.toUpperCase().indexOf(qu)>=0){
return{label:t.label+' — '+g.partName,typeKey:t.key,groupId:g.id};
}
var ms=parseModels(g.models);
for(var k=0;k<ms.length;k++){
if(ms[k].toUpperCase().indexOf(qu)>=0){
return{label:t.label+' compatible model',typeKey:t.key,groupId:g.id};
}
}
}
}
return null;
}
function getAllModelsForTab(){
var out=[];getList().forEach(function(g){parseModels(g.models).forEach(function(m){out.push(m);});});
return out;
}
function uniqueMatches(all,q){
var counts={};
all.forEach(function(m){
var mu=m.toUpperCase();
counts[mu]=(counts[mu]||0)+1;
});
var seen={};var scored=[];
all.forEach(function(m){
var mu=m.toUpperCase();
if(seen[mu])return;
var s=rankScore(m,q);
if(s<5){seen[mu]=1;scored.push({m:m,score:s,count:counts[mu]});}
});
scored.sort(function(a,b){return a.score-b.score||a.m.localeCompare(b.m);});
return scored.slice(0,6).map(function(x){return {m:x.m,count:x.count};});
}
var SUGGEST_CAP=4;
function suggestRowHtml(it,onPick,query){
var m=it.m,count=it.count;
var countHtml=count?'<span class="suggest-count">'+count+' combo'+(count>1?'s':'')+' found</span>':'';
return '<div class="suggest-item" onmousedown="'+onPick+'(\''+m.replace(/'/g,"\\'")+'\')"><span class="suggest-ic material-symbols-rounded">search</span><span class="suggest-txt">'+hlText(m,query)+'</span>'+countHtml+'</div>';
}
function showSuggestions(boxId,items,onPick,query){
var box=document.getElementById(boxId);
if(!items.length){box.classList.add('hide');box.classList.remove('expanded');box.innerHTML='';return;}
box._fullItems=items;box._onPick=onPick;box._query=query;
var shown=items.slice(0,SUGGEST_CAP);
var html=shown.map(function(it){return suggestRowHtml(it,onPick,query);}).join('');
if(items.length>SUGGEST_CAP){
html+='<div class="suggest-viewall" onmousedown="expandSuggestions(\''+boxId+'\')">View all '+items.length+' models →</div>';
}
box.innerHTML=html;
box.classList.remove('expanded');
box.classList.remove('hide');
}
function expandSuggestions(boxId){
var box=document.getElementById(boxId);
var items=box._fullItems;
if(!items)return;
box.innerHTML=items.map(function(it){return suggestRowHtml(it,box._onPick,box._query);}).join('');
box.classList.add('expanded');
}
function pickGlassSuggestion(m){
document.getElementById('searchInput').value=m;
document.getElementById('searchSuggest').classList.add('hide');
document.getElementById('searchClear').style.display='block';
S.query=m;renderCards();
}
function onSearch(){
var v=document.getElementById('searchInput').value;
GQ=v;
document.getElementById('searchClear').style.display=v?'block':'none';
var qq=v.trim();
clearTimeout(searchSuggestTimer);
if(qq.length>=2){
searchSuggestTimer=setTimeout(function(){
showSuggestions('searchSuggest',uniqueMatches(getAllModelsForTab(),qq),'pickGlassSuggestion',qq);
},25);
} else if(qq.length===0){
showSearchHistory();
} else {
document.getElementById('searchSuggest').classList.add('hide');
}
clearTimeout(searchDebounceTimer);
searchDebounceTimer=setTimeout(function(){
window.__searchT0=performance.now();
S.query=v;S.cardLimit=60;renderCards();
if(qq.length>=2){haptic();}
},220);
if(qq.length>=2){queueSearchTrack(qq,'glass');}
else{clearTimeout(__pendingTimer);__pendingTrack=null;}
}
function getSearchHistory(){return lsGetJSON('searchHistory')||[];}
function saveSearchHistory(q){
var ql=q.toLowerCase();
var h=getSearchHistory().filter(function(x){var xl=x.toLowerCase();return xl!==ql&&!ql.startsWith(xl);});
h.unshift(q);
h=h.slice(0,10);
lsSetJSON('searchHistory',h);
}
function clearSearchHistoryFn(){
lsSetJSON('searchHistory',[]);
document.getElementById('searchSuggest').classList.add('hide');
}
function pickHistoryItem(q){
document.getElementById('searchInput').value=q;
document.getElementById('searchClear').style.display='block';
document.getElementById('searchSuggest').classList.add('hide');
S.query=q;renderCards();
}
function showSearchHistory(){
var input=document.getElementById('searchInput');
if(input.value.trim())return;
var h=getSearchHistory().filter(function(x,i,arr){
var xl=x.toLowerCase();
return !arr.some(function(y,j){return j<i&&y.toLowerCase().startsWith(xl);});
});
var box=document.getElementById('searchSuggest');
if(!h.length){box.classList.add('hide');box.innerHTML='';return;}
box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 16px 6px"><span style="font-size:10px;font-weight:800;color:var(--brand);letter-spacing:.08em;text-transform:uppercase">Recent Searches</span>'+
'<button onmousedown="clearSearchHistoryFn()" style="background:none;border:none;color:var(--text-2);font-size:10.5px;font-weight:700">Clear</button></div>'+
h.map(function(q){
return '<div class="suggest-item" onmousedown="pickHistoryItem(\''+q.replace(/'/g,"\\'")+'\')"><span class="suggest-ic">🕐</span><span>'+escHtml(q)+'</span></div>';
}).join('');
box.classList.remove('hide');
}
function clearSearch(){
clearTimeout(searchDebounceTimer);
flushSearchTrack();
S.query='';GQ='';
document.getElementById('searchInput').value='';
document.getElementById('searchClear').style.display='none';
render();
}
function copyList(id){
var g=getList().find(function(x){return x.id===id;});if(!g)return;
var mlist=parseModels(g.models);
navigator.clipboard.writeText('🛡️ '+g.glassName+'\n📱 Compatible Models ('+mlist.length+'):\n'+mlist.join(', '));
haptic();
showToast('📋 Group Copied Successfully');
var targetKey=g._type||S.tab;
trackCardUsage(g.id,targetKey,g.glassName);
db.collection(COLLECTIONS[targetKey]).doc(id).update({shares:firebase.firestore.FieldValue.increment(1)}).catch(function(){});
}
function openAddModal(){S.editId=null;openModal(glassFormHtml(null));}
function openEditModal(id){S.editId=id;var g=getList().find(function(x){return x.id===id;});openModal(glassFormHtml(g));}
function openBulkModal(){
var iLbl=itemLabel(S.tab);
var typeField=S.tab==='glass'?
'<div class="fgrp"><label class="flbl">Glass Type (for all lines)</label>'+
'<select class="finp" id="gBulkType"><option value="flat">▭ Flat Glass</option><option value="uv">◐ Curved Glass</option></select></div>':'';
openModal('<div class="mhead"><span class="mtitle">📋 Bulk Add '+iLbl+'</span>'+
'<button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
typeField+
'<div class="fgrp"><label class="flbl">One line = one '+iLbl+' Group</label>'+
'<textarea class="finp" id="gBulkText" rows="10" placeholder="Name | model1, model2, model3 | 100\n9D Matte | Samsung A14, Vivo Y20 | 100\nUV Curved 6D | Redmi Note 12, Redmi 12 | 75"></textarea>'+
'<div class="fhint">💡 Format: Name | Models (comma separated) | Confidence (100 / 75 / check). One group per line.</div></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bsave" onclick="submitGlassBulk()">Add All</button></div>');
}
function submitGlassBulk(){
if(!db){showToast('❌ Not connected',true);return;}
var typeSel=document.getElementById('gBulkType');
var targetKey=typeSel?typeSel.value:S.tab;
var lines=document.getElementById('gBulkText').value.split('\n').map(function(l){return l.trim();}).filter(Boolean);
if(!lines.length){showToast('❌ Please enter data!',true);return;}
var batch=db.batch();var newDocs=[];var _n=nextGrpNo(targetKey);
lines.forEach(function(line){
var parts=line.split('|').map(function(p){return p.trim();});
var name=parts[0]||'';var models=splitModelsInput(parts[1]||'');
var conf=(parts[2]||'100').trim();if(['100','75','check'].indexOf(conf)===-1)conf='100';
if(!name||!models.length)return;
var id=db.collection(COLLECTIONS[targetKey]).doc().id;
var doc={id:id,glassName:name,models:models,confidence:conf,note:''},dd={glassName:name,models:models,confidence:conf,note:''};if(_n){doc.no=dd.no=_n++;}
batch.set(db.collection(COLLECTIONS[targetKey]).doc(id),dd);
newDocs.push(doc);
});
if(!newDocs.length){showToast('❌ No valid lines found',true);return;}
batch.commit().then(function(){
closeModal();showToast('✅ '+newDocs.length+' '+itemLabel(S.tab)+' Groups Added!');
S[targetKey]=(S[targetKey]||[]).concat(newDocs);
render();bumpGlassVersion(targetKey);renderQuickAccess();renderStats();
logRecentUpdate('✨ '+itemLabel(S.tab)+': '+newDocs.length+' bulk added');
}).catch(function(e){showToast('❌ '+e.message,true);});
}
function glassFormHtml(g){
var typeField='';
if(S.tab==='glass'){
if(g){
var curType=g._type||'flat';
typeField='<div class="fgrp"><label class="flbl">Glass Type</label>'+
'<div style="padding:10px 12px;background:rgba(52,42,34,.03);border:1px solid rgba(52,42,34,.06);border-radius:10px;font-size:13px;color:var(--text-2)">'+
(curType==='uv'?'◐ Curved Glass':'▭ Flat Glass')+
'</div><div class="fhint">💡 To change the type, delete this entry and add a new one.</div></div>';
} else {
typeField='<div class="fgrp"><label class="flbl">Glass Type</label>'+
'<select class="finp" id="gType">'+
'<option value="flat">▭ Flat Glass</option>'+
'<option value="uv">◐ Curved Glass</option>'+
'</select></div>';
}
}
var iLbl=itemLabel(S.tab);
return '<div class="mhead"><span class="mtitle">'+(g?'✏️ Edit '+iLbl:'➕ Add New '+iLbl)+'</span>'+
'<button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">'+iLbl+' Name</label>'+
'<input class="finp" id="gName" value="'+(g?escHtml(g.glassName):'')+'" placeholder="e.g. 9D Matte Glass..."/></div>'+
typeField+
'<div class="fgrp"><label class="flbl">Compatible Models</label>'+
'<textarea class="finp" id="gModels" rows="6" placeholder="Samsung A14, Vivo Y20, Redmi 9A...">'+(g?parseModels(g.models).join(', '):'')+'</textarea>'+
'<div class="fhint">💡 Separate with commas.</div></div>'+
'<div class="fgrp"><label class="flbl">Fitment Confidence</label>'+
'<select class="finp" id="gConfidence">'+confidenceOptions(g?g.confidence:null)+'</select></div>'+
'<div class="fgrp"><label class="flbl">Note (Optional)</label>'+
'<textarea class="finp" id="gNote" rows="2" placeholder="e.g. Universal fit, camera cutout may differ slightly...">'+(g&&g.note?escHtml(g.note):'')+'</textarea></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bsave" onclick="submitGlass()">Save '+iLbl+'</button></div>';
}
function findDuplicateModels(newModels,targetKey,excludeId){
var normNew=newModels.map(function(m){return m.trim().toUpperCase();});
var conflicts=[];
var list=S[targetKey]||[];
list.forEach(function(g){
if(excludeId&&g.id===excludeId)return;
var existingModels=parseModels(g.models).map(function(m){return m.trim().toUpperCase();});
normNew.forEach(function(nm){
if(existingModels.indexOf(nm)>=0)conflicts.push({model:nm,existingName:g.glassName});
});
});
return conflicts;
}
function submitGlass(){
var name=document.getElementById('gName').value.trim();
var models=splitModelsInput(document.getElementById('gModels').value);
var confidence=document.getElementById('gConfidence').value;
var note=document.getElementById('gNote').value.trim();
if(!name||!models.length){showToast('❌ Please fill in both name and models!',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
var isEdit=!!S.editId;
var targetKey;
if(isEdit){
var existing=getList().find(function(x){return x.id===S.editId;});
targetKey=(existing&&existing._type)||S.tab;
} else {
var typeSel=document.getElementById('gType');
targetKey=typeSel?typeSel.value:S.tab;
}
var dupes=findDuplicateModels(models,targetKey,isEdit?S.editId:null);
if(dupes.length){
showGlassDuplicateWarning(dupes,{name:name,models:models,confidence:confidence,note:note,targetKey:targetKey,isEdit:isEdit});
return;
}
proceedSaveGlass(name,models,confidence,note,targetKey,isEdit);
}
function showGlassDuplicateWarning(dupes,pending){
window.__pendingGlassSave=pending;
var rows=dupes.slice(0,10).map(function(d){
return '<div class="adash-row"><span class="adash-row-main">'+escHtml(d.model)+'</span><span class="adash-row-sub">in '+escHtml(d.existingName)+'</span></div>';
}).join('');
var more=dupes.length>10?'<div class="adash-empty">+'+(dupes.length-10)+' more</div>':'';
openModal('<div class="mhead"><span class="mtitle">⚠️ Duplicate Models Found</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<p style="color:var(--text-2);font-size:12.5px;margin-bottom:10px">These models already exist in another group. Saving anyway may cause confusing search results.</p>'+
rows+more+
'<div class="brow" style="margin-top:14px"><button class="bcancel" onclick="closeModal()">Cancel</button><button class="bsave" style="background:var(--danger)" onclick="confirmSaveGlassAnyway()">Save Anyway</button></div>');
}
function confirmSaveGlassAnyway(){
var p=window.__pendingGlassSave;
if(!p)return;
proceedSaveGlass(p.name,p.models,p.confidence,p.note,p.targetKey,p.isEdit);
window.__pendingGlassSave=null;
}
function proceedSaveGlass(name,models,confidence,note,targetKey,isEdit){
var id=S.editId||db.collection(COLLECTIONS[targetKey]).doc().id;
var newDoc={id:id,glassName:name,models:models,confidence:confidence,note:note};
var idx=S[targetKey].findIndex(function(x){return x.id===id;});
var prevDoc=idx>=0?Object.assign({},S[targetKey][idx]):null;
var savedEditId=S.editId;
newDoc.no=(prevDoc&&prevDoc.no)||nextGrpNo(targetKey);
if(idx>=0)S[targetKey][idx]=newDoc;else S[targetKey].push(newDoc);
render();closeModal();showToast(isEdit?'✅ Updated!':'✅ Added!');S.editId=null;
setSyncDot('syncing');
db.collection(COLLECTIONS[targetKey]).doc(id).set(Object.assign({glassName:name,models:models,confidence:confidence,note:note},newDoc.no?{no:newDoc.no}:{})).then(function(){
logAdminAction((isEdit?'✏️ ':'✨ ')+glassTypeLabel(targetKey)+': '+name+(isEdit?' updated':' added'));
var entry={msg:(isEdit?'✏️ ':'✨ ')+name+(isEdit?' updated':' added'),date:new Date().toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})};
S.log=[entry].concat(S.log).slice(0,20);
db.collection('meta').doc('log').set({entries:S.log});
bumpMetaVersion('log');renderQuickAccess();renderStats();
bumpGlassVersion(targetKey);
autoResolveRequests(models.concat([name]));
setSyncDot('ok');
}).catch(function(e){
var idx2=S[targetKey].findIndex(function(x){return x.id===id;});
if(prevDoc){if(idx2>=0)S[targetKey][idx2]=prevDoc;}
else if(idx2>=0){S[targetKey].splice(idx2,1);}
render();setSyncDot('err');S.editId=savedEditId;
showToast('❌ Save failed, please try again: '+e.message,true);
});
}
function confirmDelete(id){
openModal('<div class="mhead"><span class="mtitle">🗑️ Delete?</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<p style="color:var(--text-2);margin-bottom:20px;font-size:14px">This glass group will be permanently deleted.</p>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bdel" onclick="doDelete(\''+id+'\')">Delete</button></div>');
}
function doDelete(id){
if(!db)return;
var g=getList().find(function(x){return x.id===id;});setSyncDot('syncing');
var targetKey=(g&&g._type)||S.tab;
db.collection(COLLECTIONS[targetKey]).doc(id).delete().then(function(){
if(g)logAdminAction('🗑️ '+glassTypeLabel(targetKey)+': '+g.glassName+' removed');
if(g){var entry={msg:'🗑️ '+g.glassName+' removed',date:new Date().toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})};
S.log=[entry].concat(S.log).slice(0,20);
db.collection('meta').doc('log').set({entries:S.log});
bumpMetaVersion('log');renderQuickAccess();renderStats();}
S[targetKey]=S[targetKey].filter(function(x){return x.id!==id;});
bumpGlassVersion(targetKey);render();
setSyncDot('ok');closeModal();showToast('✅ Deleted');
}).catch(function(){setSyncDot('err');});
}
function openCodeModal(){
var list=getList();
openModal('<div class="mhead"><span class="mtitle">📋 Data Export</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<textarea id="codeTA" style="width:100%;height:220px;background:var(--bg);border:1px solid var(--border-def);border-radius:11px;color:var(--brand);font-size:11px;font-family:monospace;padding:13px;box-sizing:border-box;resize:vertical;outline:none">'+JSON.stringify(list,null,2)+'</textarea>'+
'<div class="brow"><button class="bcancel" onclick="copyCode()">📋 Copy</button>'+
'<button class="bsave" onclick="importCode()">📥 Import</button></div>');
}
function copyCode(){navigator.clipboard.writeText(document.getElementById('codeTA').value);showToast('✅ Copied!');}
async function importCode(){
try{
var data=JSON.parse(document.getElementById('codeTA').value);
if(!Array.isArray(data))throw new Error('An array is required');
if(!db){showToast('❌ Not connected',true);return;}
if(!isAdmin()){showToast('❌ Only admin can import',true);return;}
var total=data.length;
if(!total){showToast('❌ Empty',true);return;}
setSyncDot('syncing');
var BATCH_SIZE=25,TIMEOUT_MS=20000;
var failCount=0,okCount=0,firstErr='',touchedKeys={};
function withTimeout(p){
return Promise.race([p,new Promise(function(_,rej){
setTimeout(function(){rej(new Error('Timeout — network slow'));},TIMEOUT_MS);
})]);
}
for(var i=0;i<total;i+=BATCH_SIZE){
var batch=data.slice(i,i+BATCH_SIZE);
showToast('⏳ '+Math.min(i+BATCH_SIZE,total)+'/'+total+' importing...');
var results=await Promise.all(batch.map(function(g){
var targetKey=g._type||S.tab;
var col=COLLECTIONS[targetKey];
if(!col)return Promise.resolve({ok:false,err:'Unknown type: '+targetKey});
touchedKeys[targetKey]=true;
var docId=g.id||db.collection(col).doc().id;
return withTimeout(db.collection(col).doc(docId).set(Object.assign({glassName:g.glassName,models:g.models,confidence:g.confidence||'100',note:g.note||''},g.no?{no:g.no}:{})))
.then(function(){return{ok:true};})
.catch(function(e){return{ok:false,err:e.message||String(e)};});
}));
results.forEach(function(r){
if(r.ok)okCount++;else{failCount++;if(!firstErr)firstErr=r.err;}
});
}
var keys=Object.keys(touchedKeys);
await Promise.all(keys.map(function(k){
return db.collection(COLLECTIONS[k]).get().then(function(snap){
S[k]=snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
bumpGlassVersion(k);
});
}));
render();
if(okCount>0)logAdminAction('📥 Glass import: '+okCount+' items'+(failCount?' ('+failCount+' failed)':''));
if(failCount===total){
setSyncDot('err');
showToast('❌ Import fail: '+(firstErr||'Permission/network error'),true);
} else if(failCount>0){
setSyncDot('err');
showToast('⚠️ '+okCount+'/'+total+' import hui, '+failCount+' fail ('+firstErr+')',true);
} else {
setSyncDot('ok');showToast('✅ Imported!');closeModal();
}
}catch(e){setSyncDot('err');showToast('❌ '+e.message,true);}
}
var __modalTimer=null;
function openModal(html){
clearTimeout(__modalTimer);
var bg=document.getElementById('modalBg'),box=document.getElementById('modalBox');
box.innerHTML=html;
box.style.transform='';box.style.transition='';
bg.classList.remove('closing');
bg.classList.add('show');
box.scrollTop=0;
}
function closeModal(){
var bg=document.getElementById('modalBg');
if(!bg.classList.contains('show')||bg.classList.contains('closing'))return;
bg.classList.add('closing');
clearTimeout(__modalTimer);
__modalTimer=setTimeout(function(){
bg.classList.remove('show','closing');
var b=document.getElementById('modalBox');b.style.transform='';b.style.transition='';
},300);
}
function openPartsScreen(){
document.getElementById('mainContent').classList.add('hide');
document.getElementById('partsScreen').classList.add('show');
if(!PF.loaded){showPartsSkeleton();loadPartsData();}
renderPartsAddBtn();
}
function closePartsScreen(){document.getElementById('partsScreen').classList.remove('show');}
var U={hero:null,feed:[],info:null,changelog:[],loaded:false};
function openUpdatesScreen(){
document.getElementById('updatesScreen').classList.add('show');
if(!U.loaded)loadUpdatesData();else{renderUHero();renderUFeed();renderUInfo();renderUVer();}
renderUDbInfo();
}
function closeUpdatesScreen(){document.getElementById('updatesScreen').classList.remove('show');}
function loadUpdatesData(){
if(!db)return;U.loaded=true;
db.collection('meta').doc('updatesHero').get().then(function(s){
U.hero=s.exists?s.data():null;renderUHero();
},function(){renderUHero();});
db.collection('meta').doc('updatesFeed').get().then(function(s){
U.feed=(s.exists&&s.data().items)||[];renderUFeed();
},function(){renderUFeed();});
db.collection('meta').doc('appInfo').get().then(function(s){
U.info=s.exists?s.data():null;renderUInfo();
},function(){renderUInfo();});
db.collection('meta').doc('changelog').get().then(function(s){
U.changelog=(s.exists&&s.data().items)||[];renderUVer();
},function(){renderUVer();});
}
function renderUDbInfo(){
var all=S.flat.concat(S.uv);
document.getElementById('u1').textContent=all.reduce(function(a,g){return a+parseModels(g.models).length;},0);
document.getElementById('u2').textContent=S.flat.length+S.uv.length;
var partsTotal=0;PART_TYPES.forEach(function(t){partsTotal+=(PF.data[t.key]||[]).length;});
document.getElementById('u3').textContent=partsTotal;
document.getElementById('u4').textContent=S.log.length?S.log[0].date:'—';
renderUCatStats();
}
function renderUCatStats(){
var wrap=document.getElementById('uCatWrap');
if(!wrap)return;
var lastDate=S.log.length?S.log[0].date.split(',')[0]:'—';
var cats=[];
var glassGroups=S.flat.concat(S.uv);
cats.push({icon:'💎',name:'Glass',groups:glassGroups.length,models:glassGroups.reduce(function(a,g){return a+parseModels(g.models).length;},0)});
cats.push({icon:'🧩',name:'Back Cover',groups:S.backcover.length,models:S.backcover.reduce(function(a,g){return a+parseModels(g.models).length;},0)});
PART_TYPES.forEach(function(t){
var arr=PF.data[t.key]||[];
cats.push({icon:t.icon,name:t.label,groups:arr.length,models:arr.reduce(function(a,g){return a+parseModels(g.models).length;},0)});
});
wrap.innerHTML=cats.map(function(c){
return '<div class="ucat-card"><div class="ucat-ic">'+c.icon+'</div><div class="ucat-body">'+
'<div class="ucat-name">'+c.name+'</div>'+
'<div class="ucat-stats">'+
'<span class="ucat-stat">Groups: <b>'+c.groups+'</b></span>'+
'<span class="ucat-stat">Models: <b>'+c.models+'</b></span>'+
'<span class="ucat-stat">Updated: <b>'+lastDate+'</b></span>'+
'</div></div></div>';
}).join('');
}
function renderUHero(){
var wrap=document.getElementById('uHeroWrap');
if(!U.hero||U.hero.hidden){
wrap.innerHTML=isAdmin()?
'<button id="uHeroAddBtn" onclick="openUHeroModal()" style="width:100%;padding:14px;background:linear-gradient(135deg,#C9A15E14,#C9A15E08);border:1px dashed #C9A15E4a;border-radius:13px;color:var(--brand);font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px">＋ Add Announcement</button>':
'<div class="uempty">No announcements right now</div>';
return;
}
var h=U.hero;
var adm=isAdmin()?'<div class="cadmin" style="position:absolute;top:12px;right:12px"><button class="ibtn" onclick="openUHeroModal()" aria-label="Edit">✏️</button><button class="ibtn" onclick="hideUHero()" aria-label="Hide">🙈</button><button class="ibtn" onclick="deleteUHero()" aria-label="Delete">🗑️</button></div>':'';
wrap.innerHTML='<div class="uhero">'+
'<div class="uhero-ico">'+escHtml(h.icon||'📢')+'</div>'+
'<div class="uhero-body"><div class="uhero-title">'+escHtml(h.title||'')+'</div><div class="uhero-desc">'+escHtml(h.desc||'')+'</div></div>'+
adm+'</div>';
}
function openUHeroModal(){
var h=U.hero||{};
openModal('<div class="mhead"><span class="mtitle">📢 What\'s New Card</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">Icon (emoji)</label><input class="finp" id="uhIcon" value="'+escHtml(h.icon||'📢')+'" placeholder="📢"/></div>'+
'<div class="fgrp"><label class="flbl">Title</label><input class="finp" id="uhTitle" value="'+escHtml(h.title||'')+'" placeholder="e.g. New Glass Group Added"/></div>'+
'<div class="fgrp"><label class="flbl">Description</label><textarea class="finp" id="uhDesc" rows="3" placeholder="e.g. Reno 16 Series is now supported.">'+escHtml(h.desc||'')+'</textarea></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button><button class="bsave" onclick="submitUHero()">Save</button></div>');
}
function submitUHero(){
var icon=document.getElementById('uhIcon').value.trim()||'📢';
var title=document.getElementById('uhTitle').value.trim();
var desc=document.getElementById('uhDesc').value.trim();
if(!title){showToast('❌ Please enter a title!',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
U.hero={icon:icon,title:title,desc:desc,hidden:false};
db.collection('meta').doc('updatesHero').set(U.hero).then(function(){
showToast('✅ Announcement saved');closeModal();renderUHero();
},function(){showToast('❌ Save failed',true);});
}
function hideUHero(){
if(!U.hero)return;U.hero.hidden=true;
db.collection('meta').doc('updatesHero').set(U.hero).then(function(){renderUHero();showToast('Hidden');});
}
function deleteUHero(){
if(!confirm('Delete this announcement?'))return;
U.hero=null;
db.collection('meta').doc('updatesHero').delete().then(function(){renderUHero();showToast('🗑️ Deleted');});
}
function renderUFeed(){
var wrap=document.getElementById('uFeedWrap');
var visible=U.feed.filter(function(it){return !it.hidden;});
visible.sort(function(a,b){
var pa=a.pinned?1:0,pb=b.pinned?1:0;
if(pa!==pb)return pb-pa;
return(b.ts||0)-(a.ts||0);
});
if(!visible.length){
wrap.innerHTML='<div class="uempty">'+(isAdmin()?'Tap the + button below to add an update':'No recent updates')+'</div>';
return;
}
wrap.innerHTML=visible.map(function(it){
var adm=isAdmin()?'<div class="cadmin"><button class="ibtn" onclick="openUFeedModal(\''+it.id+'\')" aria-label="Edit">✏️</button><button class="ibtn" onclick="deleteUFeedItem(\''+it.id+'\')" aria-label="Delete">🗑️</button></div>':'';
return '<div class="card"><div class="uupd-ico">'+escHtml(it.icon||'✔')+'</div>'+
'<div style="flex:1;min-width:0"><div class="uupd-title">'+escHtml(it.title||'')+'</div>'+
(it.desc?'<div class="uupd-desc">'+escHtml(it.desc)+'</div>':'')+
'<div class="uupd-date">'+escHtml(it.date||'')+'</div></div>'+adm+'</div>';
}).join('');
}
function openStaffFreeModal(){
if(!isAdmin())return;
openModal('<div class="mhead"><span class="mtitle">👥 Manage Free Staff</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="adm-intro">People added here get <b>full premium access for free</b> when they log in with this email (for your own staff/helpers). Remove an email to take access back.</div>'+
'<div class="fgrp"><label class="flbl">Staff Email</label><input class="finp" id="sfEmailInput" type="email" placeholder="employee@example.com" onkeydown="if(event.key===\'Enter\')addStaffFreeEmail()"/></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Close</button><button class="bsave" onclick="addStaffFreeEmail()">Add</button></div>'+
'<div class="adash-hdr" style="margin-top:16px">⭐ Free access list <span id="sfCount"></span></div><div id="sfList" style="margin-top:6px">Loading...</div>');
loadStaffFreeList();
}
function loadStaffFreeList(){
var wrap=document.getElementById('sfList');
if(!db){if(wrap)wrap.innerHTML='<div class="adash-empty">❌ Not connected</div>';return;}
db.collection('staff_whitelist').get().then(function(snap){
var wrap=document.getElementById('sfList');
if(!wrap)return;
if(snap.empty){wrap.innerHTML='<div class="adash-empty">No free staff added yet</div>';return;}
var rows=[];var sc=document.getElementById('sfCount');if(sc)sc.textContent='('+snap.size+')';
snap.forEach(function(doc){
var d=doc.data();
rows.push('<div class="adash-row"><span class="adash-row-main">'+escHtml(d.email||doc.id)+'<div class="adash-row-hint">Added '+(d.addedTs?adashTimeAgo(d.addedTs):'—')+'</div></span><button class="ibtn" onclick="removeStaffFreeEmail(\''+doc.id+'\')" aria-label="Delete">🗑️</button></div>');
});
wrap.innerHTML=rows.join('');
},function(e){
var wrap=document.getElementById('sfList');
if(wrap)wrap.innerHTML='<div class="adash-empty">❌ Could not load: '+escHtml(e.message||'')+'</div>';
showToast('❌ Load failed: '+e.message,true);
});
}
function addStaffFreeEmail(){
var input=document.getElementById('sfEmailInput');
var email=(input.value||'').trim().toLowerCase();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showToast('❌ Please enter a valid email',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
db.collection('staff_whitelist').doc(email).set({email:email,addedTs:new Date().toISOString(),addedBy:S.user?S.user.email:''}).then(function(){
showToast('✅ Added');
logAdminAction('⭐ Free access given: '+email);
input.value='';
loadStaffFreeList();
},function(e){showToast('❌ Save failed: '+e.message,true);});
}
function removeStaffFreeEmail(id){
if(!db)return;
if(!confirm('Remove free access for '+id+'?'))return;
db.collection('staff_whitelist').doc(id).delete().then(function(){
showToast('🗑️ Removed');
logAdminAction('⭐ Free access removed: '+id);
loadStaffFreeList();
},function(e){showToast('❌ Save failed: '+e.message,true);});
}
function checkStaffFreeStatus(email){
if(!db||!email)return;
db.collection('staff_whitelist').doc(email.toLowerCase().trim()).get().then(function(doc){
S.premium.staffFree=doc.exists;
updatePremiumUI();
}).catch(function(){});
}
var SN={aud:'all',tokens:null,users:null,focus:'snTitle'};
var SN_TPL=[
['🆕 New models','New models added! 📱','We just added new screen guards & parts. Open the app and check now.'],
['💎 Premium offer','Go Premium — ₹49/month 💎','Unlimited searches, all parts unlocked. Upgrade today.'],
['🔄 App update','App updated ✨','A new version is live with improvements. Refresh the app to get it.'],
['🎉 Festival','Festival Offer 🎉','Special offer for our dealers this week. Open the app to know more.']
];
var SN_EMO=['📱','🔥','✨','🎉','💎','🆕','⚡','✅'];
function openSendNotifModal(){
if(!isAdmin())return;
SN.aud='all';SN.tokens=null;SN.focus='snTitle';
var hist=lsGetJSON('sn_hist')||[];
openModal('<div class="mhead"><span class="mtitle">📣 Send Notification</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="adm-intro">Push message to users\' phones. Write short and clear — best results come with 1 clear benefit and 1 action.</div>'+
'<div class="adash-hdr">⚡ Quick templates</div><div class="adash-filters">'+SN_TPL.map(function(t,i){return '<button class="adash-chip" onclick="snTpl('+i+')">'+t[0]+'</button>';}).join('')+'</div>'+
'<div class="adash-hdr" style="margin-top:6px">🎯 Send to</div><div class="adash-filters" id="snAud">'+
'<button class="adash-chip active" data-a="all" onclick="snAudience(\'all\')">All users</button>'+
'<button class="adash-chip" data-a="premium" onclick="snAudience(\'premium\')">Premium only</button>'+
'<button class="adash-chip" data-a="free" onclick="snAudience(\'free\')">Free / Trial</button></div>'+
'<div class="adash-note" id="snDeviceCount" style="margin-bottom:12px">Counting devices...</div>'+
'<div class="fgrp"><label class="flbl">Title</label><input class="finp" id="snTitle" maxlength="60" placeholder="e.g. New models added! 📱" oninput="snPreview()" onfocus="SN.focus=\'snTitle\'"/><div class="adm-cnt" id="snTc">0/60</div></div>'+
'<div class="fgrp"><label class="flbl">Message</label><textarea class="finp" id="snBody" rows="3" maxlength="160" placeholder="Short message..." oninput="snPreview()" onfocus="SN.focus=\'snBody\'"></textarea><div class="adm-cnt" id="snBc">0/160</div></div>'+
'<div class="adash-filters">'+SN_EMO.map(function(e){return '<button class="adash-chip" onclick="snEmoji(\''+e+'\')">'+e+'</button>';}).join('')+'</div>'+
'<div class="adash-hdr">👁️ Preview</div><div class="adm-prev"><div class="adm-prev-t" id="snPt">Title</div><div class="adm-prev-b" id="snPb">Your message will appear here</div></div>'+
'<div class="adash-note" id="snTip" style="margin-bottom:10px"></div>'+
(hist.length?'<div class="adash-hdr">🕘 Recently sent (tap to reuse)</div>'+hist.map(function(h,i){return '<div class="adash-row clickable" onclick="snReuse('+i+')"><span class="adash-row-main">'+escHtml(h.t)+'<div class="adash-row-hint">'+escHtml(h.a)+' · '+h.n+' devices · '+adashTimeAgo(h.ts)+'</div></span></div>';}).join(''):'')+
'<div class="brow"><button class="bcancel" id="snTestBtn" onclick="sendPushNotification(true)">Test on my phone</button><button class="bsave" id="snSendBtn" onclick="sendPushNotification()">Send</button></div>');
snLoad();
}
function snLoad(){
var jobs=[db.collection('fcm_tokens').get().catch(function(){return null;})];
if(SN.users)jobs.push(Promise.resolve(SN.users));else jobs.push(db.collection('app_users').get().then(function(s){var m={};s.forEach(function(d){var v=d.data();if(v.email)m[v.email.toLowerCase()]=v;});return m;}).catch(function(){return {};}));
Promise.all(jobs).then(function(r){
SN.users=r[1];SN.tokens=[];
if(r[0])r[0].forEach(function(d){var v=d.data();SN.tokens.push({id:d.id,email:(v.email||'').toLowerCase()});});
snCount();
});
}
function snPaid(email){var u=SN.users&&SN.users[email];return !!(u&&u.premiumExpiry&&new Date(u.premiumExpiry).getTime()>Date.now());}
function snTargets(){
var t=SN.tokens||[];
if(SN.aud==='premium')return t.filter(function(x){return snPaid(x.email);});
if(SN.aud==='free')return t.filter(function(x){return !snPaid(x.email);});
return t;
}
function snCount(){
var el=document.getElementById('snDeviceCount');if(!el)return;
el.innerHTML='📲 <b>'+snTargets().length+'</b> device'+(snTargets().length===1?'':'s')+' will receive this ('+(SN.tokens||[]).length+' registered in total)';
}
function snAudience(a){
SN.aud=a;
document.querySelectorAll('#snAud .adash-chip').forEach(function(c){c.classList.toggle('active',c.getAttribute('data-a')===a);});
snCount();
}
function snTpl(i){document.getElementById('snTitle').value=SN_TPL[i][1];document.getElementById('snBody').value=SN_TPL[i][2];snPreview();}
function snEmoji(e){var f=document.getElementById(SN.focus)||document.getElementById('snTitle');if(f.value.length+e.length<=f.maxLength){f.value+=e;snPreview();}}
function snReuse(i){var h=(lsGetJSON('sn_hist')||[])[i];if(!h)return;document.getElementById('snTitle').value=h.t;document.getElementById('snBody').value=h.m;snPreview();}
function snPreview(){
var t=document.getElementById('snTitle').value,m=document.getElementById('snBody').value;
document.getElementById('snTc').textContent=t.length+'/60';document.getElementById('snBc').textContent=m.length+'/160';
document.getElementById('snPt').textContent=t||'Title';document.getElementById('snPb').textContent=m||'Your message will appear here';
var tip=document.getElementById('snTip'),w=[];
if(t&&t.length>40)w.push('Title is long — it may get cut on some phones.');
if(m&&m.length<25)w.push('Message is very short — add what the user gets.');
if(t&&!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(t+m))w.push('Tip: one emoji improves open rate.');
if(tip)tip.textContent=w.length?('💡 '+w.join(' ')):'';
}
function sendPushNotification(testOnly){
var title=(document.getElementById('snTitle').value||'').trim();
var msg=(document.getElementById('snBody').value||'').trim();
if(!title||!msg){showToast('❌ Please enter title and message',true);return;}
if(!NOTIFY_WORKER_URL||NOTIFY_WORKER_URL.indexOf('your-')>=0){showToast('❌ Notify worker not configured yet',true);return;}
var me=(S.user&&S.user.email||'').toLowerCase();
var list=testOnly?(SN.tokens||[]).filter(function(x){return x.email===me;}):snTargets();
if(!list.length){showToast(testOnly?'❌ No registered device found for your account':'❌ No devices in this audience',true);return;}
var audLbl={all:'All users',premium:'Premium only',free:'Free / Trial'}[SN.aud];
if(!testOnly&&!confirm('Send to '+list.length+' device(s) — '+audLbl+'?\n\n'+title+'\n'+msg))return;
var btn=document.getElementById('snSendBtn'),tb=document.getElementById('snTestBtn');
function setBusy(x,txt){if(btn){btn.disabled=x;btn.textContent=txt||'Send';}if(tb)tb.disabled=x;}
setBusy(true,'Sending...');
S.user.getIdToken().then(function(idToken){
var tokens=list.map(function(x){return x.id;});
var CH=40,chunks=[];
for(var i=0;i<tokens.length;i+=CH)chunks.push(tokens.slice(i,i+CH));
var tot={sent:0,failed:0,invalid:[]},errMsg='';
function next(idx){
if(idx>=chunks.length)return Promise.resolve();
setBusy(true,'Sending '+(idx+1)+'/'+chunks.length+'...');
return fetch(NOTIFY_WORKER_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:idToken,title:title,message:msg,tokens:chunks[idx]})})
.then(function(res){return res.json();}).then(function(r){
if(r.error){errMsg=r.error;return;}
tot.sent+=r.sent||0;tot.failed+=r.failed||0;
if(r.invalidTokens)tot.invalid=tot.invalid.concat(r.invalidTokens);
return next(idx+1);
});
}
next(0).then(function(){
setBusy(false);
tot.invalid.forEach(function(t){db.collection('fcm_tokens').doc(t).delete().catch(function(){});});
if(errMsg){showToast((tot.sent?'⚠️ Sent '+tot.sent+', but ':'❌ ')+errMsg,true);return;}
if(testOnly){showToast('✅ Test sent to your phone');return;}
var h=lsGetJSON('sn_hist')||[];h.unshift({t:title,m:msg,a:audLbl,n:tot.sent,ts:new Date().toISOString()});lsSet('sn_hist',JSON.stringify(h.slice(0,5)));
logAdminAction('📣 Notification sent: "'+title+'" → '+tot.sent+' device(s) ('+audLbl+')');
showToast('✅ Delivered to '+tot.sent+' device(s)'+(tot.failed?' · '+tot.failed+' failed':''));
closeModal();
}).catch(function(e){setBusy(false);showToast('❌ Send failed: '+e.message,true);});
}).catch(function(e){setBusy(false);showToast('❌ Auth error: '+e.message,true);});
}
function openUFeedModal(id){
var it=id?U.feed.find(function(x){return x.id===id;}):null;
openModal('<div class="mhead"><span class="mtitle">'+(it?'✏️ Edit Update':'➕ Add Update')+'</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">Icon (emoji)</label><input class="finp" id="ufIcon" value="'+escHtml(it?it.icon:'✔')+'" placeholder="✔"/></div>'+
'<div class="fgrp"><label class="flbl">Title</label><input class="finp" id="ufTitle" value="'+escHtml(it?it.title:'')+'" placeholder="e.g. Added Vivo V60"/></div>'+
'<div class="fgrp"><label class="flbl">Short Description (optional)</label><textarea class="finp" id="ufDesc" rows="2" placeholder="Short details...">'+escHtml(it&&it.desc?it.desc:'')+'</textarea></div>'+
'<input type="hidden" id="ufId" value="'+(it?it.id:'')+'"/>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button><button class="bsave" onclick="submitUFeed()">Save</button></div>');
}
function submitUFeed(){
var title=document.getElementById('ufTitle').value.trim();
var icon=document.getElementById('ufIcon').value.trim()||'✔';
var desc=document.getElementById('ufDesc').value.trim();
var id=document.getElementById('ufId').value;
if(!title){showToast('❌ Please enter a title!',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
var now=new Date();
var dateStr=now.toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
if(id){
var it=U.feed.find(function(x){return x.id===id;});
it.title=title;it.icon=icon;it.desc=desc;
} else {
U.feed.unshift({id:'u'+Date.now(),icon:icon,title:title,desc:desc,date:dateStr,ts:now.getTime(),hidden:false});
}
U.feed=U.feed.slice(0,50);
db.collection('meta').doc('updatesFeed').set({items:U.feed}).then(function(){
showToast('✅ Saved');closeModal();renderUFeed();
},function(){showToast('❌ Save failed',true);});
}
function deleteUFeedItem(id){
if(!confirm('Delete this update?'))return;
U.feed=U.feed.filter(function(x){return x.id!==id;});
db.collection('meta').doc('updatesFeed').set({items:U.feed}).then(function(){renderUFeed();showToast('🗑️ Deleted');});
}
function renderUVer(){
var wrap=document.getElementById('uVerWrap');
var btn=document.getElementById('uVerAddBtn');
if(btn)btn.classList.toggle('hide',!isAdmin());
var list=(U.changelog||[]).slice(0,5);
if(!list.length){
wrap.innerHTML='<div class="uempty">'+(isAdmin()?'Tap the + button below to add a version':'No version history yet')+'</div>';
return;
}
wrap.innerHTML=list.map(function(v){
var adm=isAdmin()?'<div class="cadmin"><button class="ibtn" onclick="openUVerModal(\''+v.id+'\')" aria-label="Edit">✏️</button><button class="ibtn" onclick="deleteUVer(\''+v.id+'\')" aria-label="Delete">🗑️</button></div>':'';
var lines=(v.notes||[]).map(function(n){return '<div style="font-size:12px;color:var(--text-2);margin-top:3px">✓ '+escHtml(n)+'</div>';}).join('');
return '<div class="card" style="padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:center">'+
'<div class="uupd-title">Version '+escHtml(v.version||'')+'</div>'+adm+'</div>'+lines+
'<div class="uupd-date">'+escHtml(v.date||'')+'</div></div>';
}).join('');
}
function openUVerModal(id){
var v=id?U.changelog.find(function(x){return x.id===id;}):null;
openModal('<div class="mhead"><span class="mtitle">'+(v?'✏️ Edit Version':'➕ Add Version')+'</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">Version (e.g. 2.1.0)</label><input class="finp" id="uvVersion" value="'+escHtml(v?v.version:'')+'" placeholder="2.1.0"/></div>'+
'<div class="fgrp"><label class="flbl">Changes (one per line)</label><textarea class="finp" id="uvNotes" rows="5" placeholder="Added 32 Models\nAdded 5 Glass Groups\nImproved Search Speed">'+escHtml(v&&v.notes?v.notes.join('\n'):'')+'</textarea></div>'+
'<input type="hidden" id="uvId" value="'+(v?v.id:'')+'"/>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button><button class="bsave" onclick="submitUVer()">Save</button></div>');
}
function submitUVer(){
var version=document.getElementById('uvVersion').value.trim();
var notes=document.getElementById('uvNotes').value.split('\n').map(function(s){return s.trim();}).filter(Boolean);
var id=document.getElementById('uvId').value;
if(!version){showToast('❌ Please enter a version number!',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
var dateStr=new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
if(id){
var v=U.changelog.find(function(x){return x.id===id;});
v.version=version;v.notes=notes;
} else {
U.changelog.unshift({id:'v'+Date.now(),version:version,notes:notes,date:dateStr});
}
U.changelog=U.changelog.slice(0,20);
db.collection('meta').doc('changelog').set({items:U.changelog}).then(function(){
showToast('✅ Saved');closeModal();renderUVer();
},function(){showToast('❌ Save failed',true);});
}
function deleteUVer(id){
if(!confirm('Delete this version entry?'))return;
U.changelog=U.changelog.filter(function(x){return x.id!==id;});
db.collection('meta').doc('changelog').set({items:U.changelog}).then(function(){renderUVer();showToast('🗑️ Deleted');});
}
function renderUInfo(){
var wrap=document.getElementById('uInfoWrap');
if(!U.info){
wrap.innerHTML='<div class="uempty">'+(isAdmin()?'Tap the edit button below to add info':'App info coming soon')+'</div>';
return;
}
var i=U.info;
var changes=(i.changes||[]).map(function(c){return '<div class="uinfo-change">• '+escHtml(c)+'</div>';}).join('');
wrap.innerHTML='<div class="uinfo-card"><div class="uinfo-ver">Version '+escHtml(i.version||'')+'</div>'+
changes+(i.tip?'<div class="uinfo-tip">💡 Tip: '+escHtml(i.tip)+'</div>':'')+'</div>';
}
function openUInfoModal(){
var i=U.info||{};
openModal('<div class="mhead"><span class="mtitle">ℹ️ App Info</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">Version</label><input class="finp" id="uiVersion" value="'+escHtml(i.version||'')+'" placeholder="e.g. 2.4"/></div>'+
'<div class="fgrp"><label class="flbl">Latest Changes (one per line)</label><textarea class="finp" id="uiChanges" rows="4" placeholder="Faster Search'+'\n'+'Added Spare Parts">'+escHtml((i.changes||[]).join('\n'))+'</textarea></div>'+
'<div class="fgrp"><label class="flbl">Useful Tip</label><textarea class="finp" id="uiTip" rows="2" placeholder="You can also search using Battery Code.">'+escHtml(i.tip||'')+'</textarea></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button><button class="bsave" onclick="submitUInfo()">Save</button></div>');
}
function submitUInfo(){
var version=document.getElementById('uiVersion').value.trim();
var changesRaw=document.getElementById('uiChanges').value;
var tip=document.getElementById('uiTip').value.trim();
var changes=changesRaw.split('\n').map(function(c){return c.trim();}).filter(Boolean);
if(!version){showToast('❌ Please enter a version!',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
U.info={version:version,changes:changes,tip:tip};
db.collection('meta').doc('appInfo').set(U.info).then(function(){
showToast('✅ App info saved');closeModal();renderUInfo();
},function(){showToast('❌ Save failed',true);});
}
var homeScrollPos=0;
function ripple(btn,evt){
var r=document.createElement('span');r.className='bnav-ripple';
var rect=btn.getBoundingClientRect();
var size=Math.max(rect.width,rect.height);
var x=(evt&&evt.clientX?evt.clientX-rect.left:rect.width/2)-size/2;
var y=(evt&&evt.clientY?evt.clientY-rect.top:rect.height/2)-size/2;
r.style.width=r.style.height=size+'px';r.style.left=x+'px';r.style.top=y+'px';
btn.appendChild(r);setTimeout(function(){r.remove();},500);
}
function switchPage(page,btnEl,evt){
if(btnEl)ripple(btnEl,evt||window.event);
haptic();
lsSet('lastPage',page);
document.getElementById('navHome').classList.toggle('active',page==='home');
document.getElementById('navUpdates').classList.toggle('active',page==='updates');
var homeEl=document.getElementById('body');
var updatesEl=document.getElementById('updatesScreen');
var aboutEl=document.getElementById('aboutSeo');
if(page==='updates'){
homeScrollPos=window.scrollY;
homeEl.classList.add('hide');
if(aboutEl)aboutEl.classList.add('hide');
openUpdatesScreen();
updatesEl.classList.add('page-anim');
window.scrollTo(0,0);
} else {
closeUpdatesScreen();
homeEl.classList.remove('hide');
if(aboutEl)aboutEl.classList.remove('hide');
homeEl.classList.remove('page-anim');void homeEl.offsetWidth;homeEl.classList.add('page-anim');
window.scrollTo(0,homeScrollPos);
}
}
function showPartsSkeleton(){
var track=document.getElementById('pfSwipeTrack');
if(!track)return;
var card='<div class="pf-skel-card"><div class="pf-skel-ic"></div><div class="pf-skel-lines"><div class="pf-skel-ln w70"></div><div class="pf-skel-ln w45"></div></div></div>';
track.innerHTML='<div class="pf-skel-wrap">'+
'<div class="pf-skel-shield">🛡️</div>'+
'<div class="pf-skel-txt">Loading spare parts…</div>'+
card+card+card+card+card+
'</div>';
}
function loadPartsData(){
if(!db)return;PF.loaded=true;
var hasFullCache=PART_TYPES.every(function(t){return !!lsGetJSON('pc_'+t.key);});
if(hasFullCache){
PART_TYPES.forEach(function(t){PF.data[t.key]=lsGetJSON('pc_'+t.key)||[];});
PF.ready=true;invalidatePartsModelsCache();renderPartsCards();
}
db.collection('meta').doc('partsVersion').get().then(function(vSnap){
var versions=vSnap.exists?vSnap.data():{};
var pending=PART_TYPES.length;
PART_TYPES.forEach(function(t){
var remoteV=versions[t.key]||0;
var localV=lsGet('pv_'+t.key);
var cached=lsGetJSON('pc_'+t.key);
if(cached&&localV&&Number(localV)===Number(remoteV)){
PF.data[t.key]=cached;done();
} else {
db.collection(t.col).get().then(function(snap){
PF.data[t.key]=snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
lsSetJSON('pc_'+t.key,PF.data[t.key]);lsSet('pv_'+t.key,String(remoteV));
PF_matchCache.q=null;PF_matchCache.byType={};
done();
},function(){
setTimeout(function(){
db.collection(t.col).get().then(function(snap2){
PF.data[t.key]=snap2.docs.map(function(d){return Object.assign({id:d.id},d.data());});
lsSetJSON('pc_'+t.key,PF.data[t.key]);lsSet('pv_'+t.key,String(remoteV));
PF_matchCache.q=null;PF_matchCache.byType={};
renderPartsCards();
}).catch(function(){});
},3000);
done();
});
}
});
function done(){pending--;if(pending===0){PF.ready=true;invalidatePartsModelsCache();renderPartsCards();}}
},function(){
setTimeout(loadPartsData,4000);
});
}
function bumpPartsVersion(typeKey){
var v={};v[typeKey]=Date.now();
PF_matchCache.q=null;PF_matchCache.byType={};
db.collection('meta').doc('partsVersion').set(v,{merge:true}).catch(function(e){
console.error('bumpPartsVersion write failed:',e);
showToast('⚠️ Sync warning: change was saved but the version update failed. Reload to confirm.',true);
});
lsSet('pv_'+typeKey,String(v[typeKey]));
lsSetJSON('pc_'+typeKey,PF.data[typeKey]);
}
function pollPartsVersion(){
if(!db||!PF.loaded)return;
db.collection('meta').doc('partsVersion').get().then(function(vSnap){
var versions=vSnap.exists?vSnap.data():{};
PART_TYPES.forEach(function(t){
var remoteV=versions[t.key]||0;
var localV=lsGet('pv_'+t.key);
if(!localV||Number(localV)!==Number(remoteV)){
db.collection(t.col).get().then(function(snap){
PF.data[t.key]=snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
lsSetJSON('pc_'+t.key,PF.data[t.key]);lsSet('pv_'+t.key,String(remoteV));
PF_matchCache.q=null;PF_matchCache.byType={};
invalidatePartsModelsCache();
renderPartsCards();
});
}
});
});
}
setInterval(pollPartsVersion,120000);
function renderPartsAddBtn(){
var btn=document.getElementById('partsAddBtn');
var bulkBtn=document.getElementById('partsBulkBtn');
var codeBtn=document.getElementById('partsCodeBtn');
if(isAdmin()){btn.classList.remove('hide');if(bulkBtn)bulkBtn.classList.remove('hide');if(codeBtn)codeBtn.classList.remove('hide');}
else{btn.classList.add('hide');if(bulkBtn)bulkBtn.classList.add('hide');if(codeBtn)codeBtn.classList.add('hide');}
var t=PART_TYPES.find(function(x){return x.key===PF.currentCategory;})||PART_TYPES[PF.activeIdx];
if(t){btn.textContent='＋ Add '+t.label+' Group';if(bulkBtn)bulkBtn.innerHTML='<span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">playlist_add</span> Bulk Add '+t.label;}
var delBtn=document.getElementById('partsDelAllBtn');if(delBtn){if(isAdmin()){delBtn.classList.remove('hide');if(t)delBtn.innerHTML='<span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">delete_sweep</span> Delete All '+t.label;}else delBtn.classList.add('hide');}
applyPartsAdminState();
}
var PF_allModelsCache=null;
function invalidatePartsModelsCache(){PF_allModelsCache=null;}
function getAllPartsModels(){
if(PF_allModelsCache)return PF_allModelsCache;
var out=[];PART_TYPES.forEach(function(t){(PF.data[t.key]||[]).forEach(function(g){parseModels(g.models).forEach(function(m){out.push(m);});});});
PF_allModelsCache=out;
return out;
}
function pickPartsSuggestion(m){
document.getElementById('partsSearchInput').value=m;
document.getElementById('partsSearchSuggest').classList.add('hide');
PF.query=m;renderPartsCards();
}
function onPartsSearch(){
var v=document.getElementById('partsSearchInput').value;
GQ=v;
var qq=v.trim();
clearTimeout(partsSuggestTimer);
if(qq.length>=2){
partsSuggestTimer=setTimeout(function(){
showSuggestions('partsSearchSuggest',uniqueMatches(getAllPartsModels(),qq),'pickPartsSuggestion',qq);
},25);
} else {
document.getElementById('partsSearchSuggest').classList.add('hide');
}
clearTimeout(partsDebounceTimer);
partsDebounceTimer=setTimeout(function(){
PF.query=v;renderPartsCards();
if(qq.length>=2){queueSearchTrack(qq,'parts');}
},150);
}
var pfDeferTimer=null;
function renderPartsCards(){
initPartsTabs();
var q=PF.query.trim();
var activeT=PART_TYPES[PF.activeIdx];
var activePage=document.getElementById('pfPage-'+activeT.key);
if(activePage)activePage.innerHTML=renderPartsPageHtml(activeT,q);
if(q.length>=2){
PF.lastSearchNotFound=!PART_TYPES.some(function(t){return getGroupMatches(t,q).groups.length>0;});
}
clearTimeout(pfDeferTimer);
pfDeferTimer=setTimeout(function(){
PART_TYPES.forEach(function(t){
if(t.key===activeT.key)return;
var page=document.getElementById('pfPage-'+t.key);
if(page)page.innerHTML=renderPartsPageHtml(t,q);
});
},30);
}
function refreshPartsPage(typeKey){
invalidatePartsModelsCache();
initPartsTabs();
var page=document.getElementById('pfPage-'+typeKey);
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
if(page&&t)page.innerHTML=renderPartsPageHtml(t,PF.query.trim());
}
function renderPartsPageHtml(t,q){
var groups=PF.data[t.key]||[];
if(!q){
if(!isAdmin()){
return '<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">search</span></div>'+
'<p class="empty-t">Search model</p>'+
'<p class="empty-s">Type a model like Y20, A14, Redmi 9A above</p></div>';
}
if(!groups.length&&!PF.ready){
return '<div class="skel-wrap"><div class="skel-card"></div><div class="skel-card"></div><div class="skel-card"></div></div>';
}
if(!groups.length){
return '<div class="empty"><div class="empty-ico">'+t.icon+'</div>'+
'<p class="empty-t">No '+t.label+' groups yet</p>'+
'<p class="empty-s">Tap the + button above to add a group</p></div>';
}
return '<div class="pf-type-count-row"><span class="pf-type-count">'+groups.length+' group'+(groups.length>1?'s':'')+'</span></div>'+
groups.map(function(g,idx){return buildGroupCard(g,t,idx);}).join('');
}
var res=getGroupMatches(t,q);
if(!res.groups.length){
if(!PF.ready)return '<div class="skel-wrap"><div class="skel-card"></div><div class="skel-card"></div></div>';
var elsewhere=findMatchesInOtherTypes(q,t.key);
var crossHtml='';
if(elsewhere.length){
crossHtml='<div class="pf-cross-wrap">'+elsewhere.map(function(e){
return '<button class="pf-cross-hint" style="--tc:'+e.color+'" onclick="jumpToPartsTab('+e.idx+')">'+
'<span>✅ '+e.count+' match found in <b>'+e.label+'</b></span>'+
'<span class="pf-cross-arrow">→</span></button>';
}).join('')+'</div>';
}
return '<div class="empty"><div class="empty-ico"><span class="material-symbols-rounded">search_off</span></div>'+
'<p class="empty-t">No '+t.label+' found</p>'+
'<p class="empty-s">"'+escHtml(q)+'" not added yet in '+t.label+'</p>'+
crossHtml+'</div>';
}
if(!isAdmin()&&!isPremiumActive()){
return categoryTeaserHtml(res.groups.length,t.label);
}
var qu=q.toUpperCase();
return res.groups.map(function(g){return buildResultCard(g,t,q,qu,res);}).join('');
}
function compressImageFile(file){
return new Promise(function(resolve,reject){
var img=new Image();
var reader=new FileReader();
reader.onload=function(e){img.src=e.target.result;};
reader.onerror=reject;
img.onload=function(){
var maxSide=1920;
var w=img.width,h=img.height;
if(w>h&&w>maxSide){h=Math.round(h*(maxSide/w));w=maxSide;}
else if(h>=w&&h>maxSide){w=Math.round(w*(maxSide/h));h=maxSide;}
var canvas=document.createElement('canvas');
canvas.width=w;canvas.height=h;
canvas.getContext('2d').drawImage(img,0,0,w,h);
canvas.toBlob(function(blob){
if(!blob){reject(new Error('Compress failed'));return;}
resolve(blob);
},'image/jpeg',0.85);
};
img.onerror=reject;
reader.readAsDataURL(file);
});
}
function pfImages(g){
var arr=[];
if(g.imageUrl)arr.push(g.imageUrl);
if(g.imageUrl2)arr.push(g.imageUrl2);
return arr;
}
function pfThumbHtml(g,typeKey){
var imgs=pfImages(g);
if(!imgs.length)return '';
var slides=imgs.map(function(url,i){
return '<img src="'+url+'" loading="lazy" onclick="openImageViewerFor(\''+typeKey+'\',\''+g.id+'\','+i+')">';
}).join('');
return '<div class="pf-card-imgwrap">'+
'<div class="pf-card-imgtrack">'+slides+'</div>'+
(imgs.length>1?'<span class="pf-card-swipehint">⇄ Swipe for Image 2</span>':'')+
'<span class="pf-card-zoomhint">🔍</span>'+
'</div>';
}
function openImageViewerFor(typeKey,groupId,startIdx){
var g=(PF.data[typeKey]||[]).find(function(x){return x.id===groupId;});
if(!g)return;
openImageViewer(pfImages(g),g.partName,startIdx||0);
}
function pfImgSlotHtml(g,slot){
var url=slot===1?g.imageUrl:g.imageUrl2;
var preview=url?'<img id="pfImgPreview'+slot+'" class="pf-imgslot-preview" src="'+url+'">':
'<div id="pfImgPreview'+slot+'" class="pf-imgslot-preview" style="border:1px dashed var(--border-def);display:flex;align-items:center;justify-content:center;color:var(--brand-text);font-size:12px">No image yet</div>';
var removeBtn=url?'<button class="bcancel" style="color:var(--danger)" onclick="removePartsGroupImage(\''+slot+'\')">🗑️ Remove</button>':'';
return '<div class="pf-imgslot">'+
'<div class="pf-imgslot-title">🖼️ Image '+slot+'</div>'+
preview+
'<div class="brow" style="margin-top:0;margin-bottom:10px">'+
'<button type="button" class="bcancel" onclick="document.getElementById(\'pfImgCamera'+slot+'\').click()">📷 Camera</button>'+
'<button type="button" class="bcancel" onclick="document.getElementById(\'pfImgGallery'+slot+'\').click()">🖼️ Gallery</button>'+
'</div>'+
'<input type="file" accept="image/*" capture="environment" id="pfImgCamera'+slot+'" class="hide" onchange="handlePfImgFileSelect(this,'+slot+')">'+
'<input type="file" accept="image/*" id="pfImgGallery'+slot+'" class="hide" onchange="handlePfImgFileSelect(this,'+slot+')">'+
'<div class="fhint" id="pfImgStatus'+slot+'" style="margin-bottom:8px">💡 Full HD sharp rahegi, auto-optimized for fast loading.</div>'+
'<div class="brow">'+removeBtn+'<button class="bsave" onclick="uploadPartsGroupImage('+slot+',this)">⬆️ Upload</button></div>'+
'</div>';
}
function openPartsImageModal(typeKey,groupId){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var g=(PF.data[typeKey]||[]).find(function(x){return x.id===groupId;});
if(!t||!g)return;
PF._imgCtx={typeKey:typeKey,groupId:groupId};
openModal('<div class="mhead"><span class="mtitle">🖼️ '+escHtml(g.partName)+' Images</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fhint" style="margin-bottom:12px">You can add up to two photos, for example "Front" and "Back", or two angles.</div>'+
pfImgSlotHtml(g,1)+
pfImgSlotHtml(g,2)
);
PF._pendingImgFile1=null;PF._pendingImgFile2=null;
}
function handlePfImgFileSelect(input,slot){
var file=input&&input.files&&input.files[0];
if(!file)return;
PF['_pendingImgFile'+slot]=file;
var statusEl=document.getElementById('pfImgStatus'+slot);
if(statusEl)statusEl.textContent='✅ Photo selected: '+file.name;
var blobUrl=URL.createObjectURL(file);
var prev=document.getElementById('pfImgPreview'+slot);
if(prev&&prev.tagName==='IMG'){
if(prev.dataset.blobUrl)URL.revokeObjectURL(prev.dataset.blobUrl);
prev.src=blobUrl;prev.dataset.blobUrl=blobUrl;
} else if(prev){
prev.outerHTML='<img id="pfImgPreview'+slot+'" class="pf-imgslot-preview" src="'+blobUrl+'" data-blob-url="'+blobUrl+'">';
}
}
function uploadPartsGroupImage(slot,btnEl){
var ctx=PF._imgCtx;
if(!ctx){showToast('❌ Something went wrong (context missing) — close the popup and open it again',true);return;}
if(PF._uploadInProgress){showToast('⏳ An upload is already in progress, please wait',true);return;}
var typeKey=ctx.typeKey,groupId=ctx.groupId;
var statusEl=document.getElementById('pfImgStatus'+slot);
var file=PF['_pendingImgFile'+slot];
if(!file){showToast('❌ Please select a photo first (Camera or Gallery)',true);return;}
if(CLOUDINARY_CLOUD_NAME==='YOUR_CLOUD_NAME'){showToast('❌ Cloudinary setup is not complete yet',true);return;}
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var field=slot===1?'imageUrl':'imageUrl2';
var publicId='parts_images/'+typeKey+'/'+groupId+(slot===2?'_2':'')+'_'+Date.now();
PF._uploadInProgress=true;
var uploadBtn=btnEl;
if(uploadBtn){uploadBtn.disabled=true;uploadBtn.style.opacity='0.6';}
if(statusEl)statusEl.textContent='⏳ Uploading...';
var timeoutMs=30000;
var timedOut=false;
var timeoutId=setTimeout(function(){
timedOut=true;
finishUpload(new Error('Timeout — network is very slow, please try again'));
},timeoutMs);
function finishUpload(err,url){
if(timeoutId)clearTimeout(timeoutId);
if(finishUpload._done)return;
finishUpload._done=true;
PF._uploadInProgress=false;
if(uploadBtn){uploadBtn.disabled=false;uploadBtn.style.opacity='';}
if(err){
if(statusEl)statusEl.textContent='';
showToast('❌ Upload failed: '+err.message,true);
return;
}
var idx=PF.data[typeKey].findIndex(function(x){return x.id===groupId;});
if(idx>=0)PF.data[typeKey][idx][field]=url;
bumpPartsVersion(typeKey);
PF['_pendingImgFile'+slot]=null;
closeModal();showToast('✅ Image saved!');
refreshPartsPage(typeKey);
}
compressImageFile(file).catch(function(){return file;}).then(function(blobOrFile){
if(timedOut)return;
var fd=new FormData();
fd.append('file',blobOrFile,groupId+(slot===2?'_2':'')+'.jpg');
fd.append('upload_preset',CLOUDINARY_UPLOAD_PRESET);
fd.append('public_id',publicId);
return fetch('https://api.cloudinary.com/v1_1/'+CLOUDINARY_CLOUD_NAME+'/image/upload',{method:'POST',body:fd});
}).then(function(res){if(timedOut)return;return res.json();}).then(function(data){
if(timedOut)return;
if(!data.secure_url)throw new Error(data.error&&data.error.message?data.error.message:'Upload failed');
var url=data.secure_url.replace('/image/upload/','/image/upload/f_auto,q_auto/')+'?v='+Date.now();
var payload={};payload[field]=url;
return db.collection(t.col).doc(groupId).update(payload).then(function(){return url;});
}).then(function(url){
if(timedOut||!url)return;
finishUpload(null,url);
}).catch(function(e){
if(timedOut)return;
finishUpload(e);
});
}
function removePartsGroupImage(slot){
var ctx=PF._imgCtx;if(!ctx)return;
var typeKey=ctx.typeKey,groupId=ctx.groupId;
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var field=slot===1?'imageUrl':'imageUrl2';
var payload={};payload[field]=firebase.firestore.FieldValue.delete();
db.collection(t.col).doc(groupId).update(payload).then(function(){
var idx=PF.data[typeKey].findIndex(function(x){return x.id===groupId;});
if(idx>=0)delete PF.data[typeKey][idx][field];
return db.collection(t.col).doc(groupId).get().then(function(freshDoc){
var idx2=PF.data[typeKey].findIndex(function(x){return x.id===groupId;});
if(idx2>=0&&freshDoc.exists)PF.data[typeKey][idx2]=Object.assign({id:groupId},freshDoc.data());
else if(idx2>=0&&!freshDoc.exists)PF.data[typeKey].splice(idx2,1);
});
}).then(function(){
bumpPartsVersion(typeKey);
closeModal();showToast('✅ Image removed');
refreshPartsPage(typeKey);
}).catch(function(e){showToast('❌ '+e.message,true);});
}
var IV={images:[],idx:0,label:'',zoomed:false};
function openImageViewer(images,label,startIdx){
if(!images||!images.length)return;
IV.images=images;IV.label=label||'';IV.idx=startIdx||0;IV.zoomed=false;IVZ.scale=1;IVZ.tx=0;IVZ.ty=0;
ivRender();
document.getElementById('imgViewerBg').classList.add('show');
if(navigator.vibrate)navigator.vibrate(6);
}
function closeImageViewer(){
document.getElementById('imgViewerBg').classList.remove('show');
IV.zoomed=false;IVZ.scale=1;IVZ.tx=0;IVZ.ty=0;
}
function ivRender(){
var stage=document.getElementById('ivStage');
stage.style.transform='translateX(-'+(IV.idx*100)+'%)';
stage.innerHTML=IV.images.map(function(u){
return '<div class="iv-slide"><img src="'+u+'" class="iv-img" draggable="false"></div>';
}).join('');
var multi=IV.images.length>1;
document.getElementById('ivCaption').textContent=IV.label+(multi?' — Image '+(IV.idx+1)+' of '+IV.images.length:'')+' · double-tap to zoom';
document.getElementById('ivDots').innerHTML=multi?IV.images.map(function(_,i){return '<span class="iv-dot'+(i===IV.idx?' active':'')+'"></span>';}).join(''):'';
document.getElementById('ivPrevBtn').style.display=(multi&&IV.idx>0)?'flex':'none';
document.getElementById('ivNextBtn').style.display=(multi&&IV.idx<IV.images.length-1)?'flex':'none';
}
function ivNav(dir){
var n=IV.idx+dir;
if(n<0||n>=IV.images.length)return;
IV.idx=n;IV.zoomed=false;IVZ.scale=1;IVZ.tx=0;IVZ.ty=0;
ivRender();
if(navigator.vibrate)navigator.vibrate(6);
}
var IVZ={scale:1,tx:0,ty:0};
function ivApplyZoom(img){
if(!img)return;
img.style.transform='translate('+IVZ.tx+'px,'+IVZ.ty+'px) scale('+IVZ.scale+')';
img.style.cursor=IVZ.scale>1?'grab':'zoom-in';
}
function ivClampPan(img){
if(!img)return;
var rect=img.parentElement.getBoundingClientRect();
var maxX=Math.max(0,(rect.width*(IVZ.scale-1))/2);
var maxY=Math.max(0,(rect.height*(IVZ.scale-1))/2);
IVZ.tx=Math.max(-maxX,Math.min(maxX,IVZ.tx));
IVZ.ty=Math.max(-maxY,Math.min(maxY,IVZ.ty));
}
function ivToggleZoomImg(img){
IVZ.scale=IVZ.scale>1?1:2.2;
IVZ.tx=0;IVZ.ty=0;
IV.zoomed=IVZ.scale>1;
ivApplyZoom(img);
if(navigator.vibrate)navigator.vibrate(10);
}
function bindIvSwipe(){
var stage=document.getElementById('ivStage');
if(!stage)return;
var sx=0,sy=0,dx=0,dy=0,dragging=false,moved=false,lastTapT=0,lastTapImg=null;
var panning=false,panStartX=0,panStartY=0,panBaseTx=0,panBaseTy=0;
var pinching=false,pinchStartDist=0,pinchStartScale=1;
function dist(t0,t1){var ddx=t1.clientX-t0.clientX,ddy=t1.clientY-t0.clientY;return Math.sqrt(ddx*ddx+ddy*ddy);}
stage.addEventListener('touchstart',function(e){
if(e.touches.length===2){
pinching=true;dragging=false;panning=false;
pinchStartDist=dist(e.touches[0],e.touches[1]);
pinchStartScale=IVZ.scale;
stage.style.transition='none';
return;
}
sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;dy=0;moved=false;
var img=e.target.closest?e.target.closest('.iv-img'):null;
if(IVZ.scale>1&&img){
panning=true;panStartX=sx;panStartY=sy;panBaseTx=IVZ.tx;panBaseTy=IVZ.ty;
dragging=false;
}else{
dragging=IV.images.length>1&&IVZ.scale<=1;
panning=false;
}
stage.style.transition='none';
},{passive:true});
stage.addEventListener('touchmove',function(e){
if(pinching&&e.touches.length===2){
e.preventDefault();
var newDist=dist(e.touches[0],e.touches[1]);
var scale=pinchStartScale*(newDist/pinchStartDist);
IVZ.scale=Math.max(1,Math.min(4,scale));
var img=stage.querySelector('.iv-slide:nth-child('+(IV.idx+1)+') .iv-img');
ivClampPan(img);ivApplyZoom(img);
IV.zoomed=IVZ.scale>1;
return;
}
if(panning){
e.preventDefault();
var pdx=e.touches[0].clientX-panStartX,pdy=e.touches[0].clientY-panStartY;
IVZ.tx=panBaseTx+pdx;IVZ.ty=panBaseTy+pdy;
var img2=e.target.closest?e.target.closest('.iv-img'):null;
ivClampPan(img2);ivApplyZoom(img2);
return;
}
dx=e.touches[0].clientX-sx;dy=e.touches[0].clientY-sy;
if(Math.abs(dx)>8||Math.abs(dy)>8)moved=true;
if(dragging&&Math.abs(dx)>Math.abs(dy)){
e.preventDefault();
stage.style.transform='translateX(calc(-'+(IV.idx*100)+'% + '+dx+'px))';
}
},{passive:false});
stage.addEventListener('touchend',function(e){
stage.style.transition='';
if(pinching){
pinching=false;
if(IVZ.scale<=1.05){IVZ.scale=1;IVZ.tx=0;IVZ.ty=0;IV.zoomed=false;
var img=stage.querySelector('.iv-slide:nth-child('+(IV.idx+1)+') .iv-img');ivApplyZoom(img);}
return;
}
if(panning){panning=false;return;}
if(dragging&&moved&&Math.abs(dx)>Math.abs(dy)){
if(dx<-60&&IV.idx<IV.images.length-1){dragging=false;ivNav(1);return;}
if(dx>60&&IV.idx>0){dragging=false;ivNav(-1);return;}
stage.style.transform='translateX(-'+(IV.idx*100)+'%)';
}
dragging=false;
if(!moved){
var img3=e.target.closest?e.target.closest('.iv-img'):null;
var now=Date.now();
if(img3&&lastTapImg===img3&&(now-lastTapT)<320){
e.preventDefault();
ivToggleZoomImg(img3);
lastTapT=0;lastTapImg=null;
}else{
lastTapT=now;lastTapImg=img3;
}
}
});
stage.addEventListener('dblclick',function(e){
var img=e.target.closest?e.target.closest('.iv-img'):null;
if(img)ivToggleZoomImg(img);
});
}
function copyPartsList(typeKey,id){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var g=(PF.data[typeKey]||[]).find(function(x){return x.id===id;});if(!g||!t)return;
var mlist=parseModels(g.models);
navigator.clipboard.writeText('🔧 '+t.label+': '+g.partName+'\n📱 Compatible Models ('+mlist.length+'):\n'+mlist.join(', '));
haptic();
showToast('📋 Group Copied Successfully');
}
function sharePartsResult(typeKey,id){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var g=(PF.data[typeKey]||[]).find(function(x){return x.id===id;});if(!g||!t)return;
var mlist=parseModels(g.models);
var text='🔧 '+t.label+': '+g.partName+'\n📱 Compatible Models ('+mlist.length+'):\n'+mlist.join(', ');
haptic();
if(navigator.share){navigator.share({title:g.partName,text:text}).catch(function(){});}
else{navigator.clipboard.writeText(text);showToast('✅ Copied! Share manually');}
}
function buildGroupCard(g,t,idx){
var mlist=parseModels(g.models);
var delay=Math.min((idx||0)*0.05,0.4);
var noteHtml=g.note?'<div style="font-size:11px;color:var(--text-2);margin-top:8px;line-height:1.5;background:rgba(52,42,34,.03);border:1px solid rgba(52,42,34,.06);border-radius:8px;padding:7px 9px">📝 '+escHtml(g.note)+'</div>':'';
return '<div class="pf-group-card" style="border-left:3px solid '+t.color+'44;animation-delay:'+delay+'s">'+
'<div class="pf-group-top">'+
'<div class="pf-group-left">'+
'<div class="pf-group-dot" style="background:'+t.color+';box-shadow:0 0 8px '+t.color+'88"></div>'+
'<span class="pf-group-name">'+escHtml(g.partName)+'</span>'+
'</div>'+
'<div class="pf-group-actions">'+
(isAdmin()?'<button class="pf-action-btn img" onclick="openPartsImageModal(\''+t.key+'\',\''+g.id+'\')" title="'+(pfImages(g).length?'Change Images':'Add Image')+'">'+(pfImages(g).length?'<span class="material-symbols-rounded" style="font-size:15px">image</span>':'<span class="material-symbols-rounded" style="font-size:15px">add_a_photo</span>')+'</button>':'')+
'<button class="pf-action-btn edit" onclick="openPartsEditModal(\''+t.key+'\',\''+g.id+'\')" title="Edit" aria-label="Edit"><span class="material-symbols-rounded" style="font-size:15px">edit</span></button>'+
'<button class="pf-action-btn del" onclick="confirmPartsDelete(\''+t.key+'\',\''+g.id+'\')" title="Delete" aria-label="Delete"><span class="material-symbols-rounded" style="font-size:15px">delete</span></button>'+
'</div>'+
'</div>'+
'<div class="pf-models-count">'+mlist.length+' compatible model'+(mlist.length>1?'s':'')+'</div>'+
buildModelChipsHtml(mlist.map(function(m){return '<span class="pf-model-chip">'+escHtml(m)+'</span>';}).join(''),mlist.length,g.id)+
pfThumbHtml(g,t.key)+
'<div style="margin-bottom:8px">'+((!g.confidence||g.confidence==='100')?'<span class="bgg">✓ Verified · '+mlist.length+' Models</span>':confidenceBadge(g.confidence))+(g.panel==='OLED'?' <span class="bgy">OLED</span>':(t.key==='display'?' <span class="bg">TFT</span>':''))+(g.curve==='curved'?' <span class="bgy">Curved</span>':'')+(g.curve==='quadcurve'?' <span class="bgy">Quad Curve</span>':'')+'</div>'+
noteHtml+
(isAdmin()?'<div class="cbtns"><button class="cbtn" onclick="copyPartsList(\''+t.key+'\',\''+g.id+'\')"><span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">content_copy</span> Copy Group</button><button class="cbtn" onclick="sharePartsResult(\''+t.key+'\',\''+g.id+'\')"><span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">ios_share</span> Share</button></div>':'')+
stkWidgetHtml('pf_'+t.key,g)+voteButtonsHtml('pf_'+t.key,g)+
'</div>';
}
var PF_expandedCards={};
function chipToggleHtml(open,count,onclick,id,style){
return '<button class="chip-toggle'+(open?' open':'')+'" onclick="'+onclick+'" id="'+id+'"'+(style?' style="'+style+'"':'')+' aria-expanded="'+(open?'true':'false')+'">'+
'<span class="ct-label">'+(open?'Show less':'Show all models')+'</span><span class="ct-count">'+count+'</span><span class="material-symbols-rounded ct-ic">expand_more</span></button>';
}
function chipsPop(wrap){
if(!wrap)return;var k=wrap.children;
for(var i=0;i<k.length&&i<40;i++)k[i].style.animationDelay=(i*22)+'ms';
wrap.classList.add('chips-pop');setTimeout(function(){wrap.classList.remove('chips-pop');},1100);
}
document.addEventListener('pointerdown',function(e){
var b=e.target.closest?e.target.closest('.chip-toggle'):null;if(!b)return;
var r=b.getBoundingClientRect();
b.style.setProperty('--rx',((e.clientX-r.left)/r.width*100)+'%');b.style.setProperty('--ry',((e.clientY-r.top)/r.height*100)+'%');
b.classList.remove('rip');void b.offsetWidth;b.classList.add('rip');
},{passive:true});
function chipToggleSet(btn,open,count){
btn.classList.toggle('open',!!open);btn.setAttribute('aria-expanded',open?'true':'false');
var l=btn.querySelector('.ct-label'),c=btn.querySelector('.ct-count');
if(l)l.textContent=open?'Show less':'Show all models';if(c)c.textContent=count;
}
function buildModelChipsHtml(tagsHtml,count,groupId){
var CHIP_LIMIT=15;
if(count<=CHIP_LIMIT)return '<div class="pf-models-wrap" style="margin-bottom:10px">'+tagsHtml+'</div>';
var isExpanded=!!PF_expandedCards[groupId];
var html='<div class="pf-models-wrap all-models'+(isExpanded?'':' collapsed')+'" id="pfchips_'+groupId+'" style="margin-bottom:6px">'+tagsHtml+'</div>';
html+=chipToggleHtml(isExpanded,count,'togglePfChips(\''+groupId+'\')','pfChipBtn_'+groupId,'margin-bottom:10px');
return html;
}
function togglePfChips(id){
PF_expandedCards[id]=!PF_expandedCards[id];
var wrap=document.getElementById('pfchips_'+id);
var btn=document.getElementById('pfChipBtn_'+id);
if(!wrap||!btn)return;
haptic();
var count=wrap.children.length;
if(PF_expandedCards[id])wrap.classList.remove('collapsed');else wrap.classList.add('collapsed');
chipToggleSet(btn,PF_expandedCards[id],count);
if(PF_expandedCards[id])chipsPop(wrap);
}
function pmBoxHtml(g,matched,q,noun){
var exact=matched.some(function(m){return rankScore(m,q)===0;});
var sure=!g.confidence||g.confidence==='100';
var perfect=exact&&sure;
return '<div class="pm-box'+(perfect?'':' pm-soft')+'">'+
'<div class="pm-head"><svg class="pm-check" viewBox="0 0 52 52" aria-hidden="true"><circle class="pm-c" cx="26" cy="26" r="23"/><path class="pm-t" d="M15 27l8 8 14-16"/></svg>'+
'<div><div class="pm-label">'+(perfect?'100% PERFECT MATCH':(exact?'MATCH FOUND · VERIFY BEFORE FITTING':'COMPATIBLE MODEL'+(matched.length>1?'S':'')))+'</div>'+
'<div class="pm-sub">This '+escHtml(noun)+' fits your model</div></div></div>'+
'<div class="pm-models">'+matched.map(function(m,i){return '<span class="pm-chip" style="animation-delay:'+(0.3+i*0.07)+'s">'+escHtml(m)+'</span>';}).join('')+'</div></div>';
}
function buildResultCard(g,t,q,qu,res){
var mlist=parseModels(g.models);
var isFuzzy=res.fuzzy;
var matchedModel=isFuzzy&&res.fuzzyMap[g.id]?res.fuzzyMap[g.id].matchedModel:null;
var pmList=isFuzzy?[]:mlist.filter(function(m){return rankScore(m,q)<5;});
var chipModels=(pmList.length&&!isFuzzy)?mlist.filter(function(m){return rankScore(m,q)>=5;}):mlist;
var tagsHtml=chipModels.map(function(m){
var isMatch=isFuzzy?(m===matchedModel):(rankScore(m,q)<5);
return isMatch?
'<span class="match-tag'+(isFuzzy?' fuzzy':'')+'">'+(isFuzzy?escHtml(m):hlText(m,q))+'</span>':
'<span class="pf-model-chip">'+escHtml(m)+'</span>';
}).join('');
var adm=isAdmin()?
'<div class="pf-result-actions">'+
'<button class="pf-action-btn img" onclick="openPartsImageModal(\''+t.key+'\',\''+g.id+'\')" title="'+(pfImages(g).length?'Change Images':'Add Image')+'">'+(pfImages(g).length?'<span class="material-symbols-rounded" style="font-size:15px">image</span>':'<span class="material-symbols-rounded" style="font-size:15px">add_a_photo</span>')+'</button>'+
'<button class="pf-action-btn edit" onclick="openPartsEditModal(\''+t.key+'\',\''+g.id+'\')" title="Edit" aria-label="Edit"><span class="material-symbols-rounded" style="font-size:15px">edit</span></button>'+
'<button class="pf-action-btn del" onclick="confirmPartsDelete(\''+t.key+'\',\''+g.id+'\')" title="Delete" aria-label="Delete"><span class="material-symbols-rounded" style="font-size:15px">delete</span></button>'+
'</div>':'';
var noteHtml=g.note?'<div style="font-size:11px;color:var(--text-2);margin-top:10px;line-height:1.5;background:rgba(52,42,34,.03);border:1px solid rgba(52,42,34,.06);border-radius:8px;padding:7px 9px">📝 '+escHtml(g.note)+'</div>':'';
return '<div class="pf-result-card" style="border-color:'+t.color+'33">'+
'<div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,'+t.color+',transparent)"></div>'+
'<div class="pf-result-top">'+
'<div class="pf-result-titlewrap">'+
'<div class="pf-result-type-icon" style="background:'+t.color+'14;border:1px solid '+t.color+'33;color:'+t.color+'">'+(PF_ICONS[t.key]||'')+'</div>'+
'<div>'+
'<div class="pf-result-name">'+escHtml(g.partName)+(isFuzzy?' <span class="pf-fuzzy-tag">similar</span>':'')+'</div>'+
'<div class="pf-result-meta"><span style="color:'+t.color+';font-weight:700">'+t.label+'</span> · '+mlist.length+' model'+(mlist.length>1?'s':'')+' compatible</div>'+
'</div>'+
'</div>'+
adm+
'</div>'+
(pmList.length?pmBoxHtml(g,pmList,q,t.label)+(chipModels.length?'<div style="font-size:11.5px;font-weight:700;color:var(--text-2);margin:12px 0 6px">Also compatible with these models</div>':''):'')+
(chipModels.length?buildModelChipsHtml(tagsHtml,chipModels.length,g.id):'')+
pfThumbHtml(g,t.key)+
'<div style="margin-bottom:10px">'+((!g.confidence||g.confidence==='100')?'<span class="bgg">✓ Verified · '+mlist.length+' Models</span>':confidenceBadge(g.confidence))+(g.panel==='OLED'?' <span class="bgy">OLED</span>':(t.key==='display'?' <span class="bg">TFT</span>':''))+(g.curve==='curved'?' <span class="bgy">Curved</span>':'')+(g.curve==='quadcurve'?' <span class="bgy">Quad Curve</span>':'')+'</div>'+
noteHtml+
(isAdmin()?'<div class="cbtns"><button class="cbtn" onclick="copyPartsList(\''+t.key+'\',\''+g.id+'\')"><span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">content_copy</span> Copy Group</button><button class="cbtn" onclick="sharePartsResult(\''+t.key+'\',\''+g.id+'\')"><span class="material-symbols-rounded" style="font-size:1.15em;vertical-align:-3px">ios_share</span> Share</button></div>':'')+
stkWidgetHtml('pf_'+t.key,g)+voteButtonsHtml('pf_'+t.key,g)+
'</div>';
}
function initPartsTabs(){
if(PF.tabsInit)return;
PF.tabsInit=true;
var tabBar=document.getElementById('pfTabBar');
tabBar.innerHTML=PART_TYPES.map(function(t,i){
return '<button class="pf-tab" style="--tc:'+t.color+';animation-delay:'+(i*70)+'ms" onclick="switchPartsTab('+i+')">'+
'<span class="pf-tab-ic-wrap">'+(PF_ICONS[t.key]||'')+'</span>'+
'<span class="pf-tab-lbl">'+t.label+'</span>'+
'</button>';
}).join('');
var n=PART_TYPES.length;
var track=document.getElementById('pfSwipeTrack');
track.style.width=(n*100)+'%';
track.innerHTML=PART_TYPES.map(function(t){
return '<div class="pf-swipe-page" style="width:'+(100/n)+'%" id="pfPage-'+t.key+'"></div>';
}).join('');
attachSwipeHandlers();
moveSwipeTrack(false);
syncCurrentCategory();
requestAnimationFrame(function(){updateActiveTabVisual(false);});
}
function switchPartsTab(idx){
if(idx===PF.activeIdx)return;
PF.activeIdx=idx;
syncCurrentCategory();
moveSwipeTrack(true);
updateActiveTabVisual(true);
}
function moveSwipeTrack(animate){
var track=document.getElementById('pfSwipeTrack');
if(!track)return;
var n=PART_TYPES.length;
track.classList.toggle('dragging',!animate);
track.style.transition=animate?'transform .38s cubic-bezier(.22,1,.36,1)':'none';
track.style.transform='translateX(-'+(PF.activeIdx*(100/n))+'%)';
}
function updateActiveTabVisual(animate){
var _ps=document.getElementById('partsScreen');
if(_ps&&_ps.classList.contains('show'))updateCatBarActive(PART_TYPES[PF.activeIdx].key);
var tabBar=document.getElementById('pfTabBar');
if(!tabBar)return;
var tabs=tabBar.querySelectorAll('.pf-tab');
for(var i=0;i<tabs.length;i++)tabs[i].classList.toggle('active',i===PF.activeIdx);
var el=tabs[PF.activeIdx];
if(!el)return;
if(animate){
var target=el.offsetLeft-(tabBar.clientWidth-el.clientWidth)/2;
target=Math.max(0,Math.min(target,tabBar.scrollWidth-tabBar.clientWidth));
tabBar.scrollTo({left:target,behavior:'smooth'});
}
if(!animate)return;
var key=PART_TYPES[PF.activeIdx].key;
el.classList.remove('pulse');
void el.offsetWidth;
el.classList.add('pulse');
var animClass='anim-'+key;
el.classList.remove(animClass);
void el.offsetWidth;
el.classList.add(animClass);
clearTimeout(el._pfAnimTimer);
var dur=PF_ANIM_MS[key]||500;
el._pfAnimTimer=setTimeout(function(){el.classList.remove(animClass);},dur+60);
if(navigator.vibrate)navigator.vibrate(10);
}
var pfSwipe={startX:0,startY:0,dragging:false,deltaX:0,axis:null};
function attachSwipeHandlers(){
var viewport=document.getElementById('pfSwipeViewport');
if(!viewport||viewport._swipeBound)return;
viewport._swipeBound=true;
viewport.addEventListener('touchstart',onPfSwipeStart,{passive:true});
viewport.addEventListener('touchmove',onPfSwipeMove,{passive:false});
viewport.addEventListener('touchend',onPfSwipeEnd,{passive:true});
viewport.addEventListener('touchcancel',onPfSwipeEnd,{passive:true});
}
function onPfSwipeStart(e){
var t=e.touches[0];
pfSwipe.startX=t.clientX;pfSwipe.startY=t.clientY;
pfSwipe.dragging=true;pfSwipe.deltaX=0;pfSwipe.axis=null;
var track=document.getElementById('pfSwipeTrack');
if(track)track.style.transition='none';
}
function onPfSwipeMove(e){
if(!pfSwipe.dragging)return;
var t=e.touches[0];
var dx=t.clientX-pfSwipe.startX,dy=t.clientY-pfSwipe.startY;
if(pfSwipe.axis===null&&(Math.abs(dx)>6||Math.abs(dy)>6)){
pfSwipe.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
}
if(pfSwipe.axis==='y')return;
e.preventDefault();
pfSwipe.deltaX=dx;
var n=PART_TYPES.length;
var viewport=document.getElementById('pfSwipeViewport');
var vw=viewport?viewport.offsetWidth:1;
var deltaPercent=(dx/vw)*(100/n);
var basePercent=-(PF.activeIdx*(100/n));
var atStart=PF.activeIdx===0&&dx>0;
var atEnd=PF.activeIdx===n-1&&dx<0;
var resist=(atStart||atEnd)?0.32:1;
var track=document.getElementById('pfSwipeTrack');
if(track)track.style.transform='translateX('+(basePercent+deltaPercent*resist)+'%)';
}
function onPfSwipeEnd(){
if(!pfSwipe.dragging)return;
pfSwipe.dragging=false;
var n=PART_TYPES.length;
var viewport=document.getElementById('pfSwipeViewport');
var vw=viewport?viewport.offsetWidth:1;
var threshold=vw*0.16;
if(pfSwipe.axis==='x'){
if(pfSwipe.deltaX<=-threshold&&PF.activeIdx<n-1)PF.activeIdx++;
else if(pfSwipe.deltaX>=threshold&&PF.activeIdx>0)PF.activeIdx--;
else if(pfSwipe.deltaX>=threshold&&PF.activeIdx===0){
pfSwipe.deltaX=0;pfSwipe.axis=null;
document.getElementById('qsSwipeHint')&&document.getElementById('qsSwipeHint').classList.add('hide');
selectCategory('backcover');
return;
}
}
syncCurrentCategory();
moveSwipeTrack(true);
updateActiveTabVisual(true);
pfSwipe.deltaX=0;pfSwipe.axis=null;
}
function partsFormHtml(typeKey,it){
var typeSelectHtml;
if(typeKey){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
typeSelectHtml='<div class="fgrp"><label class="flbl">Part Type</label>'+
'<div style="padding:12px 14px;background:var(--surface-1);border:1px solid var(--border-def);border-radius:11px;color:'+t.color+';font-weight:700">'+t.icon+' '+t.label+'</div></div>';
} else {
typeSelectHtml='<div class="fgrp"><label class="flbl">Part Type</label>'+
'<select class="finp" id="pf_typeSelect" onchange="togglePanelWrap()">'+
PART_TYPES.map(function(t){return '<option value="'+t.key+'">'+t.icon+' '+t.label+'</option>';}).join('')+
'</select></div>';
}
return '<div class="mhead"><span class="mtitle">'+(it?'✏️ Edit Part Group':'➕ Add Part Group')+'</span>'+
'<button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
typeSelectHtml+
'<div class="fgrp"><label class="flbl">Part Name / Code</label>'+
'<input class="finp" id="pf_partName" value="'+(it?escHtml(it.partName):'')+'" placeholder="e.g. Y20 Display, 4966 Battery"/></div>'+
'<div class="fgrp"><label class="flbl">Compatible Phone Models</label>'+
'<textarea class="finp" id="pf_models" rows="6" placeholder="Vivo Y20, Vivo Y33s, Vivo Y12...">'+(it?parseModels(it.models).join(', '):'')+'</textarea>'+
'<div class="fhint">💡 Separate with commas.</div></div>'+
'<div class="fgrp" id="pf_panelWrap"'+(typeKey&&typeKey!=='display'?' style="display:none"':'')+'><label class="flbl">Panel Type (Display only)</label>'+
'<select class="finp" id="pf_panel"><option value="TFT"'+(it&&it.panel==='OLED'?'':' selected')+'>TFT</option><option value="OLED"'+(it&&it.panel==='OLED'?' selected':'')+'>OLED</option></select></div>'+
'<div class="fgrp" id="pf_curveWrap"'+(typeKey&&typeKey!=='display'?' style="display:none"':'')+'><label class="flbl">Curve Type (Display only, optional)</label>'+
'<select class="finp" id="pf_curve"><option value=""'+(!it||!it.curve?' selected':'')+'>Normal</option><option value="curved"'+(it&&it.curve==='curved'?' selected':'')+'>Curved</option><option value="quadcurve"'+(it&&it.curve==='quadcurve'?' selected':'')+'>Quad Curve</option></select></div>'+
'<div class="fgrp"><label class="flbl">Fitment Confidence</label>'+
'<select class="finp" id="pf_confidence">'+confidenceOptions(it?it.confidence:null)+'</select></div>'+
'<div class="fgrp"><label class="flbl">Note (Optional)</label>'+
'<textarea class="finp" id="pf_note" rows="2" placeholder="e.g. Universal fit, check connector position...">'+(it&&it.note?escHtml(it.note):'')+'</textarea></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bsave" onclick="submitParts()">Save</button></div>';
}
function findDuplicatePartModels(newModels,typeKey,excludeId){
var normNew=newModels.map(function(m){return m.trim().toUpperCase();});
var conflicts=[];
var list=PF.data[typeKey]||[];
list.forEach(function(g){
if(excludeId&&g.id===excludeId)return;
var existingModels=parseModels(g.models).map(function(m){return m.trim().toUpperCase();});
normNew.forEach(function(nm){
if(existingModels.indexOf(nm)>=0)conflicts.push({model:nm,existingName:g.partName});
});
});
return conflicts;
}
function submitParts(){
var typeKey=PF.editKey||PF.currentCategory||(document.getElementById('pf_typeSelect')?document.getElementById('pf_typeSelect').value:null);
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var partName=document.getElementById('pf_partName').value.trim();
var models=splitModelsInput(document.getElementById('pf_models').value);
var confidence=document.getElementById('pf_confidence').value;
var note=document.getElementById('pf_note').value.trim();
var panelEl=document.getElementById('pf_panel');
var panel=(typeKey==='display'&&panelEl)?panelEl.value:'';
var curveEl=document.getElementById('pf_curve');
var curve=(typeKey==='display'&&curveEl)?curveEl.value:'';
if(!t||!partName||!models.length){showToast('❌ Please fill in all fields!',true);return;}
if(!db){showToast('❌ No connection',true);return;}
var dupes=findDuplicatePartModels(models,typeKey,PF.editId);
if(dupes.length){
showPartsDuplicateWarning(dupes,{typeKey:typeKey,partName:partName,models:models,confidence:confidence,note:note,panel:panel,curve:curve});
return;
}
proceedSaveParts(typeKey,partName,models,confidence,note,panel,curve);
}
function showPartsDuplicateWarning(dupes,pending){
window.__pendingPartsSave=pending;
var rows=dupes.slice(0,10).map(function(d){
return '<div class="adash-row"><span class="adash-row-main">'+escHtml(d.model)+'</span><span class="adash-row-sub">in '+escHtml(d.existingName)+'</span></div>';
}).join('');
var more=dupes.length>10?'<div class="adash-empty">+'+(dupes.length-10)+' more</div>':'';
openModal('<div class="mhead"><span class="mtitle">⚠️ Duplicate Models Found</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<p style="color:var(--text-2);font-size:12.5px;margin-bottom:10px">These models already exist in another group. Saving anyway may cause confusing search results.</p>'+
rows+more+
'<div class="brow" style="margin-top:14px"><button class="bcancel" onclick="closeModal()">Cancel</button><button class="bsave" style="background:var(--danger)" onclick="confirmSavePartsAnyway()">Save Anyway</button></div>');
}
function confirmSavePartsAnyway(){
var p=window.__pendingPartsSave;
if(!p)return;
proceedSaveParts(p.typeKey,p.partName,p.models,p.confidence,p.note,p.panel,p.curve);
window.__pendingPartsSave=null;
}
function proceedSaveParts(typeKey,partName,models,confidence,note,panel,curve){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var id=PF.editId||db.collection(t.col).doc().id;var isEdit=!!PF.editId;
var existing=(PF.data[typeKey]||[]).find(function(x){return x.id===id;});
var imageUrl=existing?existing.imageUrl:undefined;
var imageUrl2=existing?existing.imageUrl2:undefined;
var newDoc={id:id,partName:partName,models:models,confidence:confidence,note:note,panel:panel,curve:curve};
if(imageUrl)newDoc.imageUrl=imageUrl;
if(imageUrl2)newDoc.imageUrl2=imageUrl2;
var idx=PF.data[typeKey].findIndex(function(x){return x.id===id;});
var prevDoc=idx>=0?Object.assign({},PF.data[typeKey][idx]):null;
var savedEditKey=PF.editKey,savedEditId=PF.editId;
if(idx>=0)PF.data[typeKey][idx]=newDoc;else PF.data[typeKey].push(newDoc);
closeModal();showToast(isEdit?'✅ Updated!':'✅ Part Group Added!');
refreshPartsPage(typeKey);
PF.editKey=null;PF.editId=null;
var payload={partName:partName,models:models,confidence:confidence,note:note,panel:panel,curve:curve};
if(imageUrl)payload.imageUrl=imageUrl;
if(imageUrl2)payload.imageUrl2=imageUrl2;
db.collection(t.col).doc(id).set(payload).then(function(){
bumpPartsVersion(typeKey);
logRecentUpdate((isEdit?'✏️ ':'✨ ')+t.label+': '+partName+(isEdit?' updated':' added'));
}).catch(function(e){
var idx2=PF.data[typeKey].findIndex(function(x){return x.id===id;});
if(prevDoc){if(idx2>=0)PF.data[typeKey][idx2]=prevDoc;}
else if(idx2>=0){PF.data[typeKey].splice(idx2,1);}
refreshPartsPage(typeKey);
showToast('❌ Save failed, please try again: '+e.message,true);
PF.editKey=savedEditKey;PF.editId=savedEditId;
});
}
function togglePanelWrap(){
var sel=document.getElementById('pf_typeSelect');
var wrap=document.getElementById('pf_panelWrap');
var cwrap=document.getElementById('pf_curveWrap');
if(!sel)return;
var show=sel.value==='display'?'':'none';
if(wrap)wrap.style.display=show;
if(cwrap)cwrap.style.display=show;
}
function openPartsAddModal(){PF.editKey=null;PF.editId=null;openModal(partsFormHtml(PF.currentCategory,null));}
function openPartsBulkModal(){
var t=PART_TYPES.find(function(x){return x.key===PF.currentCategory;})||PART_TYPES[PF.activeIdx];
openModal('<div class="mhead"><span class="mtitle">📋 Bulk Add '+t.label+'</span>'+
'<button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">One line = one Part Group</label>'+
'<textarea class="finp" id="pf_bulkText" rows="10" placeholder="PartName | model1, model2, model3 | 100\nY20 Battery | Vivo Y20, Vivo Y20G | 100\nY33 Display | Vivo Y33, Vivo Y33s | 75"></textarea>'+
'<div class="fhint">💡 Format: Part Name | Models (comma separated) | Confidence (100 / 75 / check). One part per line.</div></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bsave" onclick="submitPartsBulk(\''+t.key+'\')">Add All</button></div>');
}
function submitPartsBulk(typeKey){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
if(!t||!db){showToast('❌ No connection',true);return;}
var lines=document.getElementById('pf_bulkText').value.split('\n').map(function(l){return l.trim();}).filter(Boolean);
if(!lines.length){showToast('❌ Please enter data!',true);return;}
var batch=db.batch();var newDocs=[];
lines.forEach(function(line){
var parts=line.split('|').map(function(p){return p.trim();});
var partName=parts[0]||'';var models=splitModelsInput(parts[1]||'');
var conf=(parts[2]||'100').trim();if(['100','75','check'].indexOf(conf)===-1)conf='100';
if(!partName||!models.length)return;
var id=db.collection(t.col).doc().id;
var doc={id:id,partName:partName,models:models,confidence:conf,note:'',panel:'',curve:''};
batch.set(db.collection(t.col).doc(id),{partName:partName,models:models,confidence:conf,note:'',panel:'',curve:''});
newDocs.push(doc);
});
if(!newDocs.length){showToast('❌ No valid lines found',true);return;}
batch.commit().then(function(){
closeModal();showToast('✅ '+newDocs.length+' Part Groups Added!');
PF.data[typeKey]=(PF.data[typeKey]||[]).concat(newDocs);
bumpPartsVersion(typeKey);refreshPartsPage(typeKey);
logRecentUpdate('✨ '+t.label+': '+newDocs.length+' bulk added');
}).catch(function(e){showToast('❌ '+e.message,true);});
}
function openPartsCodeModal(){
var t=PART_TYPES.find(function(x){return x.key===PF.currentCategory;})||PART_TYPES[PF.activeIdx];
var list=PF.data[t.key]||[];
openModal('<div class="mhead"><span class="mtitle">📋 '+t.label+' Data Export</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<textarea id="pfCodeTA" style="width:100%;height:220px;background:var(--bg);border:1px solid var(--border-def);border-radius:11px;color:var(--brand);font-size:11px;font-family:monospace;padding:13px;box-sizing:border-box;resize:vertical;outline:none">'+JSON.stringify(list,null,2)+'</textarea>'+
'<div class="brow"><button class="bcancel" onclick="copyPartsCode()">📋 Copy</button>'+
'<button class="bsave" onclick="importPartsCode(\''+t.key+'\')">📥 Import</button></div>');
}
function copyPartsCode(){navigator.clipboard.writeText(document.getElementById('pfCodeTA').value);showToast('✅ Copied!');}
async function importPartsCode(typeKey){
try{
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
var data=JSON.parse(document.getElementById('pfCodeTA').value);
if(!Array.isArray(data))throw new Error('An array is required');
if(!db||!t){showToast('❌ Not connected',true);return;}
if(!isAdmin()){showToast('❌ Only admin can import',true);return;}
var total=data.length;
if(!total){showToast('❌ Empty',true);return;}
setSyncDot('syncing');
var BATCH_SIZE=25,TIMEOUT_MS=20000;
var failCount=0,okCount=0,firstErr='';
function withTimeout(p){
return Promise.race([p,new Promise(function(_,rej){
setTimeout(function(){rej(new Error('Timeout — network slow'));},TIMEOUT_MS);
})]);
}
for(var i=0;i<total;i+=BATCH_SIZE){
var batch=data.slice(i,i+BATCH_SIZE);
showToast('⏳ '+Math.min(i+BATCH_SIZE,total)+'/'+total+' importing...');
var results=await Promise.all(batch.map(function(it){
var docId=it.id||db.collection(t.col).doc().id;
var importPayload={partName:it.partName,models:it.models,confidence:it.confidence||'100',note:it.note||'',panel:it.panel||'',curve:it.curve||''};
if(it.imageUrl)importPayload.imageUrl=it.imageUrl;
if(it.imageUrl2)importPayload.imageUrl2=it.imageUrl2;
return withTimeout(db.collection(t.col).doc(docId).set(importPayload))
.then(function(){return{ok:true};})
.catch(function(e){return{ok:false,err:e.message||String(e)};});
}));
results.forEach(function(r){
if(r.ok)okCount++;else{failCount++;if(!firstErr)firstErr=r.err;}
});
}
var snap=await db.collection(t.col).get();
PF.data[typeKey]=snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
bumpPartsVersion(typeKey);refreshPartsPage(typeKey);
if(okCount>0)logAdminAction('📥 '+t.label+' import: '+okCount+' items'+(failCount?' ('+failCount+' failed)':''));
if(failCount===total){
setSyncDot('err');
showToast('❌ Import fail: '+(firstErr||'Permission/network error'),true);
} else if(failCount>0){
setSyncDot('err');
showToast('⚠️ '+okCount+'/'+total+' import hui, '+failCount+' fail ('+firstErr+')',true);
} else {
setSyncDot('ok');showToast('✅ Imported!');closeModal();
}
}catch(e){setSyncDot('err');showToast('❌ '+e.message,true);}
}
function openPartsEditModal(typeKey,id){
PF.editKey=typeKey;PF.editId=id;
var it=(PF.data[typeKey]||[]).find(function(x){return x.id===id;});
openModal(partsFormHtml(typeKey,it));
}
function confirmPartsDelete(typeKey,id){
openModal('<div class="mhead"><span class="mtitle">🗑️ Delete?</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<p style="color:var(--text-2);margin-bottom:20px;font-size:14px">This part group will be permanently deleted.</p>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bdel" onclick="doPartsDelete(\''+typeKey+'\',\''+id+'\')">Delete</button></div>');
}
function doPartsDelete(typeKey,id){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
if(!db||!t)return;
var g=(PF.data[typeKey]||[]).find(function(x){return x.id===id;});
db.collection(t.col).doc(id).delete().then(function(){
PF.data[typeKey]=PF.data[typeKey].filter(function(x){return x.id!==id;});
invalidatePartsModelsCache();
bumpPartsVersion(typeKey);renderPartsCards();
if(g)logRecentUpdate('🗑️ '+t.label+': '+g.partName+' removed');
closeModal();showToast('✅ Deleted');
});
}
var PF_adminOpen=false;
function togglePartsAdmin(){PF_adminOpen=!PF_adminOpen;applyPartsAdminState();}
function applyPartsAdminState(){
var p=document.getElementById('partsAdminPanel'),b=document.getElementById('partsAdminToggle');
if(!p||!b)return;var adm=isAdmin();
b.classList.toggle('hide',!adm);p.classList.toggle('hide',!(adm&&PF_adminOpen));
b.innerHTML='<span class="material-symbols-rounded" style="font-size:1.15em">settings</span> Admin '+(PF_adminOpen?'▴':'▾');
}
var PF_DELALL_PASS='MKP@2026';
function openPartsDeleteAll(){
if(!isAdmin())return;
var t=PART_TYPES.find(function(x){return x.key===PF.currentCategory;})||PART_TYPES[PF.activeIdx];
if(!t)return;
var n=(PF.data[t.key]||[]).length;
openModal('<div class="mhead"><span class="mtitle">🗑️ Delete All '+t.label+'</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<p style="color:var(--text-2);margin-bottom:14px;font-size:14px">'+n+' part groups will be deleted. This cannot be undone.</p>'+
'<div class="fgrp"><label class="flbl">Password</label><input class="finp" id="pf_delAllPass" type="password" autocomplete="off" placeholder="Enter password"/></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bdel" id="pf_delAllBtn" onclick="doPartsDeleteAll(\''+t.key+'\')">Delete All</button></div>');
}
function doPartsDeleteAll(typeKey){
var t=PART_TYPES.find(function(x){return x.key===typeKey;});
if(!t||!db||!isAdmin())return;
var inp=document.getElementById('pf_delAllPass');
if(!inp||inp.value!==PF_DELALL_PASS){showToast('❌ Incorrect password',true);return;}
var btn=document.getElementById('pf_delAllBtn');
if(btn){btn.disabled=true;btn.textContent='Deleting...';}
db.collection(t.col).get().then(function(snap){
var docs=snap.docs;var total=docs.length;
if(!total){closeModal();showToast('ℹ️ Already empty');return;}
var chunks=[];for(var i=0;i<docs.length;i+=400)chunks.push(docs.slice(i,i+400));
return chunks.reduce(function(p,ch){return p.then(function(){var b=db.batch();ch.forEach(function(d){b.delete(d.ref);});return b.commit();});},Promise.resolve()).then(function(){
PF.data[typeKey]=[];invalidatePartsModelsCache();bumpPartsVersion(typeKey);renderPartsCards();
logRecentUpdate('🗑️ '+t.label+': all '+total+' groups removed');
closeModal();showToast('✅ '+total+' deleted');
});
}).catch(function(e){
console.error(e);showToast('❌ Delete failed: '+((e&&e.message)||e),true);
if(btn){btn.disabled=false;btn.textContent='Delete All';}
});
}
function logRecentUpdate(msg){
logAdminAction(msg);
var entry={msg:msg,date:new Date().toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})};
S.log=[entry].concat(S.log).slice(0,20);
if(db)db.collection('meta').doc('log').set({entries:S.log});
bumpMetaVersion('log');renderQuickAccess();renderStats();
}
function openMenu(){
haptic();
clearTimeout(window.__menuT);
var ov=document.getElementById('menuOverlay'),panel=document.getElementById('menuPanel');
ov.classList.add('show');panel.classList.add('show');
requestAnimationFrame(function(){ov.classList.add('in');});
var tn=document.getElementById('menuTestNotifBtn');if(tn)tn.classList.toggle('hide',!isAdmin());
var items=panel.querySelectorAll('.menu-item:not(.hide),.menu-section-label:not(.hide)');
items.forEach(function(el,i){el.style.animationDelay=(i*28)+'ms';});
panel.classList.remove('anim-in');void panel.offsetWidth;panel.classList.add('anim-in');
}
function closeMenu(){
var ov=document.getElementById('menuOverlay'),panel=document.getElementById('menuPanel');
ov.classList.remove('in');
panel.classList.remove('show','anim-in');
clearTimeout(window.__menuT);
window.__menuT=setTimeout(function(){if(!panel.classList.contains('show'))ov.classList.remove('show');},400);
}
function shareApp(){
var d={title:'Universal Combo',text:'Universal Combo - instantly find the right tempered glass for your phone model!',url:'https://mkptyoup-debug.github.io/'};
if(navigator.share)navigator.share(d).catch(function(){});
else{navigator.clipboard.writeText(d.text+' '+d.url);showToast('✅ Link copied!');}
trackShare();
closeMenu();
}
var ADASH={raw:null,filter:'7d',pfilter:'30d',tab:'overview',t:0};
function openAdminDashboard(force){
closeMenu();
if(!isAdmin()){showToast('❌ Access denied',true);return;}
if(!db){showToast('❌ No connection',true);return;}
openModal('<div class="mhead"><span class="mtitle">🛡️ Admin Dashboard</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div id="adminDashContent" class="adash-wrap">'+
'<div class="adash-skel"></div><div class="adash-skel"></div><div class="adash-skel"></div><div class="adash-skel"></div>'+
'</div>');
if(!force&&ADASH.raw&&ADASH.t&&Date.now()-ADASH.t<120000){adashRender();return;}
var fbSeen=lsGet('fb_lastSeen')||new Date(Date.now()-7*864e5).toISOString();
var reqSeen=lsGet('req_lastSeen')||new Date(Date.now()-7*864e5).toISOString();
var rulesErr=false;
function rd(p,label){return p.catch(function(e){console.error(label+' read failed:',e);if(label.indexOf('user_stats')===0)rulesErr=true;return null;});}
Promise.all([
db.collection('app_users').get().catch(function(e){console.error('app_users read failed:',e);return null;}),
db.collection('search_stats').orderBy('count','desc').limit(10).get().catch(function(e){console.error('search_stats read failed:',e);return null;}),
db.collection('not_found_searches').orderBy('count','desc').limit(30).get().catch(function(e){console.error('not_found_searches read failed:',e);return null;}),
db.collection('share_stats').orderBy('count','desc').limit(20).get().catch(function(e){console.error('share_stats read failed:',e);return null;}),
db.collection('search_daily').orderBy('date','desc').limit(30).get().catch(function(e){console.error('search_daily read failed:',e);return null;}),
db.collection('share_daily').orderBy('date','desc').limit(30).get().catch(function(e){console.error('share_daily read failed:',e);return null;}),
db.collection('activity_log').orderBy('ts','desc').limit(100).get().catch(function(e){console.error('activity_log read failed:',e);return null;}),
db.collection('meta').doc('counters').get().catch(function(e){return null;}),
rd(db.collection('activity_log').where('type','==','admin_action').limit(60).get(),'admin_log'),
rd(db.collection('user_stats').where('limitHits','>',0).limit(40).get(),'user_stats limit'),
rd(db.collection('user_stats').where('payStarts','>',0).limit(40).get(),'user_stats pay'),
rd(db.collection('user_stats').orderBy('searches','desc').limit(8).get(),'user_stats top'),
rd(db.collection('feedback').where('date','>',fbSeen).limit(30).get(),'feedback'),
rd(db.collection('update_requests').where('date','>',reqSeen).limit(30).get(),'requests')
]).then(function(r){
var users=[];if(r[0])r[0].forEach(function(d){var v=d.data();v.id=d.id;users.push(v);});
var searchTop=[];if(r[1])r[1].forEach(function(d){var v=d.data();v.id=d.id;searchTop.push(v);});
var notFoundTop=[];if(r[2])r[2].forEach(function(d){var v=d.data();v.id=d.id;notFoundTop.push(v);});
var shares=[];if(r[3])r[3].forEach(function(d){var v=d.data();v.id=d.id;shares.push(v);});
var searchDaily=[];if(r[4])r[4].forEach(function(d){searchDaily.push(d.data());});
var shareDaily=[];if(r[5])r[5].forEach(function(d){shareDaily.push(d.data());});
var activity=[];if(r[6])r[6].forEach(function(d){var v=d.data();v.id=d.id;activity.push(v);});
var counters=(r[7]&&r[7].exists)?r[7].data():{};
function toList(s){var out=[];if(s)s.forEach(function(d){var v=d.data();v.id=d.id;out.push(v);});return out;}
ADASH.raw={users:users,searchTop:searchTop,notFoundTop:notFoundTop,shares:shares,searchDaily:searchDaily,shareDaily:shareDaily,activity:activity,counters:counters,
adminLog:toList(r[8]),limitUsers:toList(r[9]),payUsers:toList(r[10]),topUsers:toList(r[11]),
extra:{newFeedback:r[12]?r[12].size:0,newRequests:r[13]?r[13].size:0,rulesErr:rulesErr}};
ADASH.t=Date.now();
adashCleanup();
adashRender();
});
}
function adashCleanup(){
if(!db||!isAdmin())return;
var day=new Date().toISOString().slice(0,10);
if(lsGet('adash_clean')===day)return;
lsSet('adash_clean',day);
var c45=new Date(Date.now()-45*864e5).toISOString(),c90=new Date(Date.now()-90*864e5).toISOString();
db.collection('activity_log').where('ts','<',c45).limit(300).get().then(function(snap){
if(snap.empty)return;
var batch=db.batch(),n=0;
snap.forEach(function(d){
var v=d.data();
if(v.type==='purchase')return;
if(v.type==='admin_action'&&(v.ts||'')>=c90)return;
batch.delete(d.ref);n++;
});
if(n)batch.commit().catch(function(){});
}).catch(function(){});
}
function adashRefresh(){ADASH.raw=null;openAdminDashboard(true);}
function adashSetFilter(f,scope){if(scope==='p')ADASH.pfilter=f;else ADASH.filter=f;adashRender();}
function adashSetTab(t){ADASH.tab=t;adashRender();}
function adashExportUsers(){
var users=(ADASH.raw&&ADASH.raw.users)||[];
if(!users.length){showToast('No user data to export',true);return;}
var now=Date.now();
function fd(t){return t?new Date(t).toISOString().slice(0,10):'';}
var rows=[['Email','Status','Plan','Joined','Last Active','Trial End','Premium Expiry','Payment ID']];
users.forEach(function(u){
var paid=u.premiumExpiry&&new Date(u.premiumExpiry).getTime()>now;
var st=paid?'Premium Active':(u.plan&&u.plan!=='trial'&&u.premiumExpiry?'Premium Expired':(u.trialEnd&&new Date(u.trialEnd).getTime()>now?'On Trial':'Trial Ended'));
rows.push([u.email||'',st,u.plan||'',fd(u.joinTs),fd(u.lastActiveTs),fd(u.trialEnd),fd(u.premiumExpiry),u.lastPaymentId||'']);
});
var csv=rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"';}).join(',');}).join('\n');
var blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});
var url=URL.createObjectURL(blob);
var a=document.createElement('a');a.href=url;a.download='universal-combo-users.csv';
document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
showToast('✅ Users list downloaded');
}
function adashUserSearch(v){
v=(v||'').toLowerCase().trim();
document.querySelectorAll('#adminDashContent .adash-usersec .adash-row,#adminDashContent .adash-usersec .adash-prow').forEach(function(row){
var em=(row.getAttribute('data-email')||'').toLowerCase();
row.style.display=(!v||em.indexOf(v)>=0)?'':'none';
});
}
function adashDismissMissing(id){
if(!confirm('Remove this from the Missing list? (use for typos / junk searches)'))return;
db.collection('not_found_searches').doc(id).delete().then(function(){
var el=document.getElementById('nf_'+id);if(el)el.remove();
showToast('🗑️ Removed from Missing list');
}).catch(function(e){showToast('❌ '+e.message,true);});
}
function adashQuickAddMissing(query,src){
closeModal();
if(src==='parts'){
setTimeout(function(){
PF.editKey=null;PF.editId=null;
openModal(partsFormHtml(null,null));
var f=document.getElementById('pf_models');
if(f)f.value=query;
showToast('✏️ Pick part type & add details for: '+query);
},250);
return;
}
setTimeout(function(){
S.tab=(src==='display'||src==='backcover')?src:'glass';
openAddModal();
var f=document.getElementById('gModels');
if(f)f.value=query;
showToast('✏️ Add details for: '+query);
},250);
}
function adashDateStr(offsetDays){var d=new Date();d.setDate(d.getDate()-offsetDays);return d.toISOString().slice(0,10);}
function adashDayList(n){var out=[];for(var i=n-1;i>=0;i--)out.push(adashDateStr(i));return out;}
function adashPct(cur,prev){
if(!prev&&!cur)return {v:0,dir:'flat'};
if(!prev)return {v:100,dir:'up'};
var d=((cur-prev)/prev)*100;
return {v:Math.round(Math.abs(d)),dir:d>0.5?'up':(d<-0.5?'down':'flat')};
}
function adashGrowthBadge(g){
if(!g||g.dir==='flat')return '<span class="adash-card-growth flat">–</span>';
return '<span class="adash-card-growth '+g.dir+'">'+(g.dir==='up'?'▲':'▼')+' '+g.v+'%</span>';
}
function adashTimeAgo(ts){
if(!ts)return '—';
var diff=(Date.now()-new Date(ts).getTime())/1000;
if(diff<60)return 'just now';
if(diff<3600)return Math.floor(diff/60)+'m ago';
if(diff<86400)return Math.floor(diff/3600)+'h ago';
if(diff<604800)return Math.floor(diff/86400)+'d ago';
return new Date(ts).toLocaleDateString('en-IN',{day:'2-digit',month:'short'});
}
function adashDailyMap(list){var m={};list.forEach(function(d){if(d&&d.date)m[d.date]=d;});return m;}
function adashSec(ic,title,desc){
return '<div class="adash-sec"><div class="adash-sec-t">'+ic+' '+title+'</div>'+(desc?'<div class="adash-sec-d">'+desc+'</div>':'')+'</div>';
}
function adashNote(t){return '<div class="adash-note">'+t+'</div>';}
function adashMini(boxes){
return '<div class="adash-mini">'+boxes.map(function(b){
return '<div class="adash-mini-box"><div class="adash-mini-val">'+b[0]+'</div><div class="adash-mini-lbl">'+b[1]+'</div></div>';
}).join('')+'</div>';
}
function adashChips(list,cur,scope){
return '<div class="adash-filters">'+list.map(function(f){
return '<button class="adash-chip'+(cur===f[0]?' active':'')+'" onclick="adashSetFilter(\''+f[0]+'\''+(scope?',\''+scope+'\'':'')+')">'+f[1]+'</button>';
}).join('')+'</div>';
}
function adashDateTime(ts){return ts?new Date(ts).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';}
function adashUserBadge(u){
if(u.email&&u.email.toLowerCase().trim()===ADMIN_EMAIL.toLowerCase().trim())return '<span class="udet-badge admin">Admin</span>';
return udetPlanBadge(u);
}
function adashUserRow(u,right){
return '<div class="adash-row clickable" data-email="'+escHtml(u.email||'')+'" onclick="openUserDetail(\''+u.id+'\')"><span class="adash-row-main">'+escHtml(u.email||u.id||'—')+'</span>'+adashUserBadge(u)+'<span class="adash-row-sub">'+right+'</span></div>';
}
function adashProgress(name,count,pct,sub){
return '<div class="adash-progress-row"><div class="adash-progress-top"><span class="adash-progress-name">'+name+'</span><span class="adash-progress-count">'+count+'</span></div>'+
'<div class="adash-progress-bar"><div class="adash-progress-fill" style="width:'+pct+'%"></div></div>'+(sub?'<div class="adash-progress-sub">'+sub+'</div>':'')+'</div>';
}
function adashRender(){
var el=document.getElementById('adminDashContent');
if(!el||!ADASH.raw)return;
var raw=ADASH.raw,users=raw.users,searchTop=raw.searchTop,notFoundTop=raw.notFoundTop||[],shares=raw.shares;
var adminLog=(raw.adminLog||[]).slice().sort(function(a,b){return (b.ts||'').localeCompare(a.ts||'');});
var limitUsers=raw.limitUsers||[],payUsers=raw.payUsers||[],topUsers=raw.topUsers||[],xtra=raw.extra||{};
var now=Date.now();
var todayStr=adashDateStr(0),yestStr=adashDateStr(1);
var last7=adashDayList(7),last30=adashDayList(30);
var sdMap=adashDailyMap(raw.searchDaily),shdMap=adashDailyMap(raw.shareDaily);
var tdoc=sdMap[todayStr]||{};
var rulesHint='⚠️ Permission denied for user_stats — add the user_stats rule in Firestore (see setup steps).';
var totalUsers=users.length;
var joinedToday=users.filter(function(u){return u.joinTs&&u.joinTs.slice(0,10)===todayStr;}).length;
var joinedYest=users.filter(function(u){return u.joinTs&&u.joinTs.slice(0,10)===yestStr;}).length;
var joinedWeek=users.filter(function(u){return u.joinTs&&last7.indexOf(u.joinTs.slice(0,10))>=0;}).length;
var joinedPrevWeek=users.filter(function(u){var d=u.joinTs&&u.joinTs.slice(0,10);return d&&d<last7[0]&&d>=adashDateStr(13);}).length;
var activeToday=users.filter(function(u){return u.lastActiveTs&&u.lastActiveTs.slice(0,10)===todayStr;}).length;
var activeWeek=users.filter(function(u){return u.lastActiveTs&&last7.indexOf(u.lastActiveTs.slice(0,10))>=0;}).length;
var searchesToday=(sdMap[todayStr]&&sdMap[todayStr].total)||0;
var searchesYest=(sdMap[yestStr]&&sdMap[yestStr].total)||0;
var totalSearches=raw.counters.totalSearches!=null?raw.counters.totalSearches:searchTop.reduce(function(s,d){return s+(d.count||0);},0);
var sharesToday=(shdMap[todayStr]&&shdMap[todayStr].total)||0;
var totalShares=raw.counters.totalShares!=null?raw.counters.totalShares:shares.reduce(function(s,d){return s+(d.count||0);},0);
var gJoinedToday=adashPct(joinedToday,joinedYest),gSearchToday=adashPct(searchesToday,searchesYest),gJoinedWeek=adashPct(joinedWeek,joinedPrevWeek);
var planLbl={monthly:'Monthly',yearly:'Yearly',test:'Test'};
var planPrice={monthly:49,yearly:499};
var paidUsersAll=users.filter(function(u){return u.plan&&u.plan!=='trial'&&u.premiumExpiry;});
var paidActiveCount=paidUsersAll.filter(function(u){return new Date(u.premiumExpiry).getTime()>now;}).length;
var paidUsersSorted=paidUsersAll.slice().sort(function(a,b){return (b.purchaseTs||b.premiumExpiry||'').localeCompare(a.purchaseTs||a.premiumExpiry||'');});
function isPaidActive(u){return u.premiumExpiry&&new Date(u.premiumExpiry).getTime()>now;}
function premDaysLeft(u){return Math.ceil((new Date(u.premiumExpiry).getTime()-now)/864e5);}
function premRow(u){
var d=premDaysLeft(u),isAct=d>0;
var left=isAct?(d+' day'+(d>1?'s':'')+' left'):('Expired '+Math.abs(d)+' day'+(Math.abs(d)>1?'s':'')+' ago');
var col=!isAct?'var(--danger)':(d<=7?'#D97706':'var(--text-2)');
return '<div class="adash-prow clickable" data-email="'+escHtml(u.email||'')+'" onclick="openUserDetail(\''+u.id+'\')"><div class="adash-prow-top"><span class="adash-prow-email">'+escHtml(u.email||u.id||'—')+'</span>'+
'<span class="adash-prow-badge '+(isAct?'active':'expired')+'">'+(planLbl[u.plan]||escHtml(u.plan||'—'))+(isAct?'':' · Expired')+'</span></div>'+
'<div class="adash-prow-grid">'+
'<div><b>Purchased:</b> '+adashDateTime(u.purchaseTs)+'</div>'+
'<div><b>Expires:</b> '+adashDateTime(u.premiumExpiry)+'</div>'+
'<div style="color:'+col+';font-weight:700">⏳ '+left+'</div>'+
'<div><b>Payment ID:</b> '+escHtml(u.lastPaymentId||'—')+'</div>'+
'</div></div>';
}
var realPaid=paidUsersSorted.filter(function(u){return u.plan!=='test';});
var premActiveList=realPaid.filter(function(u){return premDaysLeft(u)>0;});
var premExpiredCount=realPaid.length-premActiveList.length;
var premSoonList=premActiveList.filter(function(u){return premDaysLeft(u)<=7;}).sort(function(a,b){return premDaysLeft(a)-premDaysLeft(b);});
var premRevenue=realPaid.reduce(function(sum,u){return sum+(planPrice[u.plan]||0);},0);
var recentSearchBy={};(raw.activity||[]).forEach(function(a){if(a.type==='search'&&a.email){var k=a.email.toLowerCase();recentSearchBy[k]=(recentSearchBy[k]||0)+1;}});
function leadRow(u,lbl){
var sc=recentSearchBy[(u.email||'').toLowerCase()]||0;
return '<div class="adash-row clickable" onclick="openUserDetail(\''+u.id+'\')"><span class="adash-row-main">'+escHtml(u.email||'—')+
'<div class="adash-row-hint">'+lbl+(sc?' · 🔍 '+sc+' recent searches':'')+' · last active '+adashTimeAgo(u.lastActiveTs)+'</div></span></div>';
}
var trialEndingSoon=users.filter(function(u){if(isPaidActive(u)||!u.trialEnd)return false;var t=new Date(u.trialEnd).getTime();return t>now&&t-now<=3*864e5;})
.sort(function(a,b){return (b.lastActiveTs||'').localeCompare(a.lastActiveTs||'');}).slice(0,15);
var trialLapsed=users.filter(function(u){if(isPaidActive(u)||(u.plan&&u.plan!=='trial'&&u.premiumExpiry)||!u.trialEnd)return false;var t=new Date(u.trialEnd).getTime();return t<=now&&now-t<=14*864e5;})
.sort(function(a,b){return (b.lastActiveTs||'').localeCompare(a.lastActiveTs||'');}).slice(0,15);
var premLatestHtml=realPaid.length?realPaid.slice(0,3).map(premRow).join(''):'<div class="adash-empty">No premium purchases yet</div>';
var pf=ADASH.pfilter||'30d';
var fDays=pf==='today'?[todayStr]:(pf==='7d'?last7:last30);
var fLabel=pf==='today'?'Today':(pf==='7d'?'Last 7 days':'Last 30 days');
function fSum(k){return fDays.reduce(function(s,d){return s+((sdMap[d]&&sdMap[d][k])||0);},0);}
var fLimit=fSum('f_limit'),fLock=fSum('f_lock'),fPop=fSum('f_popup'),fStart=fSum('f_paystart'),fDone=fSum('f_paydone'),fFail=fSum('f_payfail'),fCancel=fSum('f_paycancel'),fRev=fSum('f_rev');
function fPct(a,b){return b?Math.round(a/b*100)+'%':'—';}
var fSteps=[['🔒','Hit free limit / locked section',fLimit+fLock],['👆','Opened Premium popup',fPop],['💳','Started payment',fStart],['✅','Completed payment',fDone]];
var fMax=Math.max.apply(null,fSteps.map(function(s){return s[2];}).concat([1]));
var funnelRowsHtml=fSteps.map(function(s,i){
var conv=i>=2?' <span class="adash-conv">'+fPct(s[2],fSteps[i-1][2])+' of previous step</span>':'';
return adashProgress(s[0]+' '+s[1]+conv,s[2],Math.round(s[2]/fMax*100));
}).join('');
var paidSet={};users.forEach(function(u){if(isPaidActive(u))paidSet[u.id]=1;});
function usLeadRow(s,sub){
return '<div class="adash-row clickable" onclick="openUserDetail(\''+s.id+'\')"><span class="adash-row-main">'+escHtml(s.email||s.id)+
'<div class="adash-row-hint">'+sub+'</div></span><span class="adash-row-sub">'+adashTimeAgo(s.lastHitTs||s.lastSeenTs)+'</span></div>';
}
var leadEmpty='<div class="adash-empty">'+(xtra.rulesErr?rulesHint:'Nobody yet — this fills up as users open the updated app')+'</div>';
var limitLeads=limitUsers.filter(function(s){return !paidSet[s.id];}).sort(function(a,b){return (b.lastHitTs||'').localeCompare(a.lastHitTs||'');}).slice(0,15);
var payNot=payUsers.filter(function(s){return !paidSet[s.id]&&(s.payStarts||0)>(s.payDone||0);}).sort(function(a,b){return (b.lastSeenTs||'').localeCompare(a.lastSeenTs||'');}).slice(0,15);
var catKeys=['glass','backcover'].concat(PART_TYPES.map(function(t){return t.key;}));
function catSum(days,k){return days.reduce(function(sum,d){return sum+((sdMap[d]&&sdMap[d]['c_'+k])||0);},0);}
var catRows=catKeys.map(function(k){return {k:k,today:catSum([todayStr],k),w:catSum(last7,k),m:catSum(last30,k)};})
.filter(function(r){return r.m>0;}).sort(function(a,b){return (b.w-a.w)||(b.m-a.m);});
var catMax=catRows.reduce(function(mx,r){return Math.max(mx,r.m);},0)||1;
var catHtml=catRows.length?catRows.map(function(r){
return adashProgress(searchCatLabel(r.k),r.m,Math.round((r.m/catMax)*100),'Today <b>'+r.today+'</b> · 7 days <b>'+r.w+'</b> · 30 days <b>'+r.m+'</b>');
}).join(''):'<div class="adash-empty">No category data yet — it builds up as new searches are tracked</div>';
var top10Html=searchTop.length?searchTop.map(function(s,i){
var p=searchTop[0].count?Math.round((s.count/searchTop[0].count)*100):0;
return adashProgress('#'+(i+1)+' '+escHtml(s.query||s.id),s.count||0,p);
}).join(''):'<div class="adash-empty">No search data yet</div>';
var notFoundHtml=notFoundTop.length?notFoundTop.map(function(s){
var q=escHtml(s.query||s.id),qa=q.replace(/'/g,"\\'"),src=s.source||'glass';
var hot=(s.count||0)>=5?'<span class="adm-new" style="margin:0 0 0 6px">HOT</span>':'';
return '<div class="adash-row" id="nf_'+escHtml(s.id)+'"><span class="adash-row-main">'+q+hot+'<div class="adash-row-hint">'+escHtml(searchCatLabel(src))+' · last '+adashTimeAgo(s.lastSearched)+'</div></span>'+
'<span class="adash-row-badge" style="background:var(--danger);color:#fff;margin-right:6px">'+(s.count||0)+'×</span>'+
'<span class="adash-row-add" onclick="adashQuickAddMissing(\''+qa+'\',\''+escHtml(src)+'\')">+ Add</span>'+
'<span class="adash-row-add" style="margin-left:6px;background:transparent;color:var(--text-2);border:1px solid var(--border-hair)" onclick="adashDismissMissing(\''+escHtml(s.id)+'\')" title="Not a real model — remove">✕</span></div>';
}).join(''):'<div class="adash-empty">No missing models tracked yet — great!</div>';
var trendToday=searchTop.map(function(s){return {q:s.query||s.id,c:s['d_'+todayStr]||0,doc:s};}).filter(function(x){return x.c>0;}).sort(function(a,b){return b.c-a.c;});
var trendWeek=searchTop.map(function(s){var c=last7.reduce(function(sum,d){return sum+(s['d_'+d]||0);},0);return {q:s.query||s.id,c:c};}).filter(function(x){return x.c>0;}).sort(function(a,b){return b.c-a.c;});
function trendListHtml(list,emptyMsg){
return list.length?list.slice(0,5).map(function(x,i){
return '<div class="adash-row"><span class="adash-row-main">#'+(i+1)+' '+escHtml(x.q)+'</span><span class="adash-row-badge">'+x.c+'</span></div>';
}).join(''):'<div class="adash-empty">'+emptyMsg+'</div>';
}
var brandTotals={};
searchTop.forEach(function(s){var b=s.brand||'OTHER';brandTotals[b]=(brandTotals[b]||0)+(s.count||0);});
var brandList=Object.keys(brandTotals).filter(function(b){return b!=='OTHER';}).map(function(b){return {name:b,count:brandTotals[b]};}).sort(function(a,b){return b.count-a.count;});
var brandSum=brandList.reduce(function(s,b){return s+b.count;},0)||1;
var brandHtml=brandList.length?brandList.slice(0,6).map(function(b){
var p=Math.round((b.count/brandSum)*100);
return '<div class="adash-brand-card"><div class="adash-brand-top"><span class="adash-brand-name">'+b.name+'</span><span class="adash-brand-pct">'+p+'%</span></div>'+
'<div class="adash-progress-bar"><div class="adash-progress-fill" style="width:'+p+'%"></div></div></div>';
}).join(''):'<div class="adash-empty">Brand data builds up as new searches are tracked</div>';
var newUsers=users.slice().sort(function(a,b){return (b.joinTs||'').localeCompare(a.joinTs||'');}).slice(0,10);
var lastActive=users.slice().sort(function(a,b){return (b.lastActiveTs||'').localeCompare(a.lastActiveTs||'');});
var mostActive=lastActive.slice(0,8);
var oldUsers=users.filter(function(u){return u.joinTs&&u.joinTs.slice(0,10)<last7[0];});
var returningWeek=oldUsers.filter(function(u){return u.lastActiveTs&&last7.indexOf(u.lastActiveTs.slice(0,10))>=0;}).length;
var retentionPct=oldUsers.length?Math.round((returningWeek/oldUsers.length)*100):0;
var avgSearchesPerUser=totalUsers?(totalSearches/totalUsers).toFixed(1):'0';
var fourteenAgo=adashDateStr(14);
var inactiveList=lastActive.filter(function(u){return (!u.lastActiveTs||u.lastActiveTs.slice(0,10)<fourteenAgo);});
var inactiveUsers=inactiveList.length;
var actIco={search:'🔍',share:'📤',signup:'🆕',open:'📲',purchase:'💎',pay_start:'💳',pay_fail:'⚠️',pay_cancel:'↩️',admin_action:'🛠️'};
var actVerb={share:'shared the app',signup:'joined the app',open:'opened the app'};
var detailTypes={search:1,purchase:1,pay_start:1,pay_fail:1,pay_cancel:1,admin_action:1};
var feedList=adashDedupe(raw.activity).slice(0,30);
var feedHtml=feedList.length?feedList.map(function(a){
var verb=(detailTypes[a.type]&&a.detail)?escHtml(a.detail):(actVerb[a.type]||escHtml(a.detail||'did something'));
return '<div class="adash-feed-item"><span class="adash-feed-dot">'+(actIco[a.type]||'🟢')+'</span>'+
'<div class="adash-feed-main"><div class="adash-feed-txt"><b>'+escHtml((a.email||'user').split('@')[0])+'</b> '+verb+'</div>'+
'<div class="adash-feed-email">'+escHtml(a.email||'')+'</div></div>'+
'<div class="adash-feed-time">'+adashTimeAgo(a.ts)+'</div></div>';
}).join(''):'<div class="adash-empty">No activity yet — it appears here as users use the app</div>';
var insights=[];
if(trendToday.length){
var topToday=trendToday[0];
var g=adashPct(topToday.c,(topToday.doc&&topToday.doc['d_'+yestStr])||0);
if(g.dir==='up')insights.push({ic:'🔥',txt:'<b>'+escHtml(topToday.q)+'</b> searches are up '+g.v+'% today.'});
}
if(brandList.length)insights.push({ic:'📈',txt:'<b>'+brandList[0].name+'</b> is the most searched brand ('+Math.round((brandList[0].count/brandSum)*100)+'% of top searches).'});
if(oldUsers.length)insights.push({ic:'⚡',txt:retentionPct+'% of older users came back in the last 7 days.'});
if(gJoinedWeek.dir!=='flat')insights.push({ic:'👥',txt:'New signups are '+gJoinedWeek.dir+' '+gJoinedWeek.v+'% compared to last week.'});
if(!insights.length)insights.push({ic:'✨',txt:'Insights will appear here once more usage data is tracked.'});
var insightsHtml=insights.map(function(x){return '<div class="adash-insight"><span class="adash-insight-ico">'+x.ic+'</span><span class="adash-insight-txt">'+x.txt+'</span></div>';}).join('');
var adminToday=adminLog.filter(function(a){return a.ts&&a.ts.slice(0,10)===todayStr;}).length;
var alAdd=0,alEdit=0,alDel=0;
adminLog.forEach(function(a){var d=a.detail||'';if(d.indexOf('🗑')===0)alDel++;else if(d.indexOf('✏')===0)alEdit++;else if(d.indexOf('✨')===0||d.indexOf('📥')===0)alAdd++;});
var sumItems=[];
function sAdd(ic,txt,go,warn){sumItems.push({ic:ic,txt:txt,go:go,warn:warn});}
sAdd('🆕','<b>'+joinedToday+'</b> new user'+(joinedToday===1?'':'s')+' today'+(joinedYest?' (yesterday '+joinedYest+')':''),"adashSetTab('users')");
sAdd('🔍','<b>'+searchesToday+'</b> search'+(searchesToday===1?'':'es')+' today'+(searchesYest?' (yesterday '+searchesYest+')':''),"adashSetTab('search')");
if(premSoonList.length)sAdd('💎','<b>'+premSoonList.length+'</b> premium plan'+(premSoonList.length===1?'':'s')+' expiring within 7 days',"adashSetTab('premium')",true);
if(trialEndingSoon.length)sAdd('🔥','<b>'+trialEndingSoon.length+'</b> trial'+(trialEndingSoon.length===1?'':'s')+' ending within 3 days — a good time to follow up',"adashSetTab('premium')",true);
if(trialLapsed.length)sAdd('💤','<b>'+trialLapsed.length+'</b> trial'+(trialLapsed.length===1?'':'s')+' ended without upgrading (last 14 days)',"adashSetTab('premium')");
var tStart=tdoc.f_paystart||0,tDone=tdoc.f_paydone||0,tRev=tdoc.f_rev||0;
if(tStart)sAdd('💳','<b>'+tStart+'</b> payment'+(tStart===1?'':'s')+' started today, <b>'+tDone+'</b> completed'+(tRev?' · ₹'+tRev:''),"adashSetTab('premium')",tStart>tDone);
var tHits=(tdoc.f_limit||0)+(tdoc.f_lock||0);
if(tHits)sAdd('🔒','Users hit the free limit or a locked section <b>'+tHits+'</b> time'+(tHits===1?'':'s')+' today',"adashSetTab('premium')");
if(notFoundTop.length)sAdd('🚫','<b>'+notFoundTop.length+'</b> missing model'+(notFoundTop.length===1?'':'s')+' — most searched: <b>'+escHtml(notFoundTop[0].query||notFoundTop[0].id)+'</b> ('+(notFoundTop[0].count||0)+'×)',"adashSetTab('search')",true);
if(xtra.newFeedback)sAdd('💬','<b>'+xtra.newFeedback+(xtra.newFeedback>=30?'+':'')+'</b> new feedback',"openFeedbackDashboard()");
if(xtra.newRequests)sAdd('📥','<b>'+xtra.newRequests+(xtra.newRequests>=30?'+':'')+'</b> new update request'+(xtra.newRequests===1?'':'s'),"openRequestsDashboard()");
if(adminToday)sAdd('🛠️','You made <b>'+adminToday+'</b> change'+(adminToday===1?'':'s')+' today',"adashSetTab('adminlog')");
if(inactiveUsers)sAdd('😴','<b>'+inactiveUsers+'</b> user'+(inactiveUsers===1?'':'s')+' inactive for 14+ days',"adashSetTab('users')");
if(xtra.rulesErr)sAdd('⚠️','user_stats rule missing — per-user data and funnel lists are unavailable',"adashSetTab('premium')",true);
var sumHtml=adashSec('🧠','Today at a Glance','What needs your attention right now. Tap any line to open the details.')+
'<div class="adash-sum">'+sumItems.map(function(x){
return '<div class="adash-sum-item'+(x.warn?' warn':'')+'" onclick="'+x.go+'"><span class="adash-sum-ic">'+x.ic+'</span><span class="adash-sum-txt">'+x.txt+'</span><span class="adash-sum-go">›</span></div>';
}).join('')+'</div>'+
'<div class="adash-updated">Updated '+adashTimeAgo(new Date(ADASH.t||Date.now()).toISOString())+' · <span onclick="adashRefresh()">🔄 Refresh</span></div>';
function cardsOf(list){
return '<div class="adash-cards">'+list.map(function(c){
return '<div class="adash-card"><div class="adash-card-top"><div class="adash-card-ico">'+c.ic+'</div>'+(c.g?adashGrowthBadge(c.g):'')+'</div>'+
'<div class="adash-card-val">'+c.val+'</div><div class="adash-card-lbl">'+c.lbl+'</div><div class="adash-card-hint">'+c.hint+'</div></div>';
}).join('')+'</div>';
}
var userCards=cardsOf([
{ic:'👥',val:totalUsers,lbl:'Total Users',hint:'All registered accounts'},
{ic:'💎',val:paidActiveCount,lbl:'Active Premium',hint:'Paid plans running now'},
{ic:'🟢',val:activeToday,lbl:'Active Today',hint:'Opened the app today'},
{ic:'📅',val:activeWeek,lbl:'Active This Week',hint:'Last 7 days'},
{ic:'🆕',val:joinedToday,lbl:'New Today',g:gJoinedToday,hint:'vs yesterday'},
{ic:'📈',val:joinedWeek,lbl:'New This Week',g:gJoinedWeek,hint:'vs previous week'}
]);
var usageCards=cardsOf([
{ic:'⚡',val:searchesToday,lbl:'Searches Today',g:gSearchToday,hint:'vs yesterday'},
{ic:'🔍',val:totalSearches,lbl:'Total Searches',hint:'Since tracking began'},
{ic:'📤',val:totalShares,lbl:'App Shares',hint:'Times the app was shared'}
]);
var chartDays=ADASH.filter==='30d'?last30:last7;
var chartVals=chartDays.map(function(d){return (sdMap[d]&&sdMap[d].total)||0;});
var chartLabels=chartDays.map(function(d){return d.slice(5);});
var shareChartVals=chartDays.map(function(d){return (shdMap[d]&&shdMap[d].total)||0;});
var tabs=[['overview','📊','Overview'],['premium','💎','Premium'],['search','🔍','Search'],['users','👤','Users'],['shares','📤','Shares'],['adminlog','🛠️','Admin Log']];
var html='<div class="adash-tabs">'+tabs.map(function(t){
return '<button class="adash-tab'+(ADASH.tab===t[0]?' active':'')+'" onclick="adashSetTab(\''+t[0]+'\')">'+t[1]+' '+t[2]+'</button>';
}).join('')+'<button class="adash-tab" onclick="adashRefresh()" aria-label="Refresh">🔄</button></div>';
function tabOpen(k,extra){return '<div class="adash-tabsec'+(extra||'')+(ADASH.tab===k?' active':'')+'" data-tab="'+k+'">';}
html+=tabOpen('overview');
html+=sumHtml;
html+=adashSec('👥','Users & Premium','How many people use the app and how many are paying.')+userCards;
html+=adashSec('⚡','Usage','Search and sharing activity.')+usageCards;
html+=adashSec('📈','Search Trend','Daily searches over the selected period.')+adashChips([['7d','7 Days'],['30d','30 Days']],ADASH.filter==='30d'?'30d':'7d')+
'<div class="adash-chart-box"><canvas id="adashSearchChart" height="130"></canvas></div>';
html+=adashSec('✨','Insights','Automatic observations from your data.')+insightsHtml;
html+=adashSec('💎','Latest Premium Buyers','Your 3 most recent paying users.')+premLatestHtml;
html+=adashSec('🟢','Live Activity','The latest actions by users and by you (searches from the same user are merged).')+feedHtml;
html+='</div>';
html+=tabOpen('premium');
html+=adashSec('💎','Premium Overview','Paying users and estimated revenue (each user\'s latest purchase; test plans are excluded).')+
adashMini([[premActiveList.length,'Active'],[premExpiredCount,'Expired'],[premSoonList.length,'Expiring in 7 days'],['₹'+premRevenue,'Est. Revenue']])+
'<button class="adash-action" onclick="adashExportUsers()">⬇️ Download all users (CSV)</button>';
html+=adashSec('🔥','Follow-up Leads','Users who are most likely to upgrade — contact them first.');
html+='<div class="adash-sub">Trial ending in 3 days ('+trialEndingSoon.length+')</div>'+
(trialEndingSoon.length?trialEndingSoon.map(function(u){var d=Math.max(1,Math.ceil((new Date(u.trialEnd).getTime()-now)/864e5));return leadRow(u,'⏳ '+d+' day'+(d>1?'s':'')+' left');}).join(''):'<div class="adash-empty">None right now</div>');
html+='<div class="adash-sub">Trial ended, not upgraded — last 14 days ('+trialLapsed.length+')</div>'+
(trialLapsed.length?trialLapsed.map(function(u){return leadRow(u,'Trial ended '+adashTimeAgo(u.trialEnd));}).join(''):'<div class="adash-empty">None right now</div>');
if(premSoonList.length)html+='<div class="adash-sub">Premium expiring soon ('+premSoonList.length+')</div>'+premSoonList.map(premRow).join('');
html+=adashSec('🎯','Premium Funnel — '+fLabel,'Shows where users drop off on the way to buying Premium.')+adashChips([['today','Today'],['7d','7 Days'],['30d','30 Days']],pf,'p')+
'<div class="adash-chart-box" style="padding:14px 14px 4px">'+funnelRowsHtml+'</div>'+
adashMini([[fFail,'Payments failed'],[fCancel,'Payments cancelled'],['₹'+fRev,'Revenue (tracked)'],[fPct(fDone,fPop),'Popup → Paid']])+
adashNote('Funnel data starts building once users open the updated app. Revenue counts only payments completed inside the app.');
html+=adashSec('🚧','Users Who Got Stuck','Hit a limit or lock, or started paying but did not finish.');
html+='<div class="adash-sub">Hit free limit / locked section ('+limitLeads.length+')</div>'+
(limitLeads.length?limitLeads.map(function(s){return usLeadRow(s,'🔒 '+(s.limitHits||0)+' limit · '+(s.lockHits||0)+' lock · '+escHtml(s.lastHitKind||''));}).join(''):leadEmpty);
html+='<div class="adash-sub">Started payment, did not complete ('+payNot.length+')</div>'+
(payNot.length?payNot.map(function(s){return usLeadRow(s,'💳 '+(s.payStarts||0)+' tries · '+(s.payFails||0)+' failed');}).join(''):leadEmpty);
html+=adashSec('🆕','Latest Purchases')+premLatestHtml;
html+=adashSec('📋','All Premium Users ('+realPaid.length+')','Tap a user to see the full profile.')+(realPaid.length?realPaid.map(premRow).join(''):'<div class="adash-empty">No premium purchases yet</div>');
html+='</div>';
html+=tabOpen('search');
html+=adashSec('🗂️','Searches by Category','Where users search the most (last 30 days).')+catHtml;
html+=adashSec('🔍','Most Searched Models','Top 10 models of all time.')+top10Html;
html+=adashSec('🚫','Missing Models','Users searched these but nothing was found. HOT = searched 5+ times. Tap + Add to create the entry, or ✕ to remove junk searches.')+notFoundHtml;
html+=adashSec('🔥','Trending Today','Most searched among the top models today.')+trendListHtml(trendToday,'No searches yet today');
html+=adashSec('📅','Trending This Week','Most searched among the top models in the last 7 days.')+trendListHtml(trendWeek,'No searches tracked this week');
html+=adashSec('🏷️','Brand Share','Share of each brand among the top searched models.')+'<div class="adash-brand-grid">'+brandHtml+'</div>';
html+='</div>';
html+=tabOpen('users',' adash-usersec');
html+='<div class="adash-search-box"><span class="material-symbols-rounded">search</span><input placeholder="Search users by email..." oninput="adashUserSearch(this.value)"/></div>';
html+=adashSec('❤️','User Health','How well users stay engaged.')+
adashMini([[retentionPct+'%','Retention (7 days)'],[avgSearchesPerUser,'Avg searches per user'],[returningWeek,'Returning this week'],[inactiveUsers,'Inactive 14+ days']])+
adashNote('Retention = share of users who joined before this week and were active again in the last 7 days.');
html+=(topUsers.length?adashSec('⭐','Most Active Users','Top users by number of searches.'):adashSec('🕒','Recently Active Users','Who used the app most recently. Top-by-searches appears once the updated app collects data.'))+
(topUsers.length?topUsers.map(function(u){
return '<div class="adash-row clickable" data-email="'+escHtml(u.email||'')+'" onclick="openUserDetail(\''+u.id+'\')"><span class="adash-row-main">'+escHtml(u.email||u.id)+'</span><span class="adash-row-sub">'+(u.searches||0)+' searches · '+(u.opens||0)+' opens</span></div>';
}).join(''):(mostActive.length?mostActive.map(function(u){return adashUserRow(u,adashTimeAgo(u.lastActiveTs));}).join(''):'<div class="adash-empty">No data</div>'));
html+=adashSec('🆕','Newly Joined','The 10 most recent signups.')+(newUsers.length?newUsers.map(function(u){return adashUserRow(u,adashTimeAgo(u.joinTs));}).join(''):'<div class="adash-empty">No users found</div>');
html+=adashSec('😴','Inactive Users (14+ days)','Users who stopped coming back — a message from you may bring them back.')+
(inactiveList.length?inactiveList.slice(0,10).map(function(u){return adashUserRow(u,'seen '+adashTimeAgo(u.lastActiveTs));}).join('')+(inactiveList.length>10?adashNote('Showing 10 of '+inactiveList.length+'. Use search above or download the CSV from the Premium tab.'):''):'<div class="adash-empty">Everyone has been active recently 🎉</div>');
html+=adashSec('💎','Premium Users ('+paidUsersAll.length+')','All users who have bought a plan.')+(paidUsersSorted.length?paidUsersSorted.map(premRow).join(''):'<div class="adash-empty">No premium purchases yet</div>');
html+='</div>';
html+=tabOpen('shares');
html+=adashSec('📤','App Shares','How often users share the app with others — free marketing.')+
adashMini([[totalShares,'Total shares'],[sharesToday,'Shares today'],[totalUsers?(totalShares/totalUsers).toFixed(1):'0','Avg shares per user'],[shares.length>=20?'20+':shares.length,'Users who shared']])+
'<div class="adash-chart-box" style="margin-top:2px"><canvas id="adashShareChart" height="110"></canvas></div>'+
adashNote('Chart shows daily shares for the period chosen in Overview.');
html+=adashSec('🏆','Top Sharers','Your best promoters. Tap to see their profile.')+(shares.slice(0,8).length?shares.slice(0,8).map(function(s){
return '<div class="adash-row clickable" data-email="'+escHtml(s.email||'')+'" onclick="openUserDetail(\''+s.id+'\')"><span class="adash-row-main">'+escHtml(s.email||'—')+'</span><span class="adash-row-badge">'+(s.count||0)+'×</span></div>';
}).join(''):'<div class="adash-empty">No share data yet</div>');
html+='</div>';
html+=tabOpen('adminlog');
html+=adashSec('🛠️','Admin Action Log','A record of every change you make: add, edit, delete, import and free-access updates.')+
adashMini([[adminToday,'Changes today'],[alAdd,'Added / imported'],[alEdit,'Edited'],[alDel,'Deleted']])+
adashNote('Counts cover the latest 60 changes. Older than 90 days is removed automatically.')+
(adminLog.length?adminLog.map(function(a){
var when=a.ts?new Date(a.ts).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
return '<div class="adash-row"><span class="adash-row-main" style="white-space:normal">'+escHtml(a.detail||'—')+'</span><span class="adash-row-sub">'+when+'</span></div>';
}).join(''):'<div class="adash-empty">No changes recorded yet — every add, edit, delete and import will show up here</div>');
html+='</div>';
el.innerHTML=html;
adashDrawChart('adashSearchChart',chartVals,chartLabels,'var(--brand)');
adashDrawChart('adashShareChart',shareChartVals,chartLabels,'var(--brand)');
}
function udetInitial(email){return (email||'?').trim().charAt(0).toUpperCase();}
function udetPlanBadge(u){
var isActive=u.premiumExpiry&&new Date(u.premiumExpiry).getTime()>Date.now();
if(isActive)return '<span class="udet-badge active">'+(({monthly:'Monthly',yearly:'Yearly',test:'Test'})[u.plan]||'Premium')+'</span>';
if(u.plan&&u.plan!=='trial')return '<span class="udet-badge expired">Expired</span>';
return '<span class="udet-badge trial">Trial</span>';
}
function openUserDetail(uid){
if(!isAdmin()||!db)return;
var u=(ADASH.raw&&ADASH.raw.users||[]).find(function(x){return x.id===uid;});
if(!u){showToast('❌ User not found',true);return;}
var isAdminUser=u.email&&u.email.toLowerCase().trim()===ADMIN_EMAIL.toLowerCase().trim();
openModal('<div class="mhead"><span class="mtitle">👤 User Profile</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="udet-hdr"><div class="udet-avatar">'+udetInitial(u.email)+'</div>'+
'<div style="flex:1;min-width:0"><div class="udet-email">'+escHtml(u.email||'—')+'</div><div class="udet-uid">'+escHtml(uid)+'</div></div>'+
(isAdminUser?'<span class="udet-badge admin">Admin</span>':udetPlanBadge(u))+
'</div>'+
'<div id="udetContent"><div class="udet-skel"></div><div class="udet-skel"></div><div class="udet-skel"></div></div>');
var udetErr=null,usErr2=null;
Promise.all([
db.collection('activity_log').where('email','==',u.email).limit(200).get().catch(function(e){udetErr=e;console.error('activity_log query failed:',e);return null;}),
db.collection('share_stats').doc(uid).get().catch(function(){return null;}),
db.collection('activity_log').where('email','==',u.email).where('type','==','search').limit(500).get().catch(function(e){console.error('search log query failed:',e);return null;}),
db.collection('user_stats').doc(uid).get().catch(function(e){usErr2=e;console.error('user_stats read failed:',e);return null;})
]).then(function(r){
var el=document.getElementById('udetContent');
if(!el)return;
var logs=[];if(r[0])r[0].forEach(function(d){logs.push(d.data());});
if(!logs.length&&ADASH.raw&&ADASH.raw.activity&&u.email){
var uEmail=u.email.trim().toLowerCase();
logs=ADASH.raw.activity.filter(function(l){return l.email&&l.email.trim().toLowerCase()===uEmail;});
}
if(r[2]){var seenTs={};logs.forEach(function(l){seenTs[l.ts+'|'+l.type]=1;});r[2].forEach(function(d){var v=d.data();if(!seenTs[v.ts+'|'+v.type])logs.push(v);});}
logs.sort(function(a,b){return (b.ts||'').localeCompare(a.ts||'');});
var searches=adashDedupe(logs.filter(function(l){return l.type==='search';}));
var shareDoc=(r[1]&&r[1].exists)?r[1].data():null;
var planLbl={monthly:'Monthly',yearly:'Yearly',test:'Test'};
var html='';
html+='<div class="adash-mini">'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+searches.length+'</div><div class="adash-mini-lbl">Searches (recent)</div></div>'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+(shareDoc?(shareDoc.count||0):0)+'</div><div class="adash-mini-lbl">App Shares</div></div>'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+adashTimeAgo(u.joinTs)+'</div><div class="adash-mini-lbl">Joined</div></div>'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+adashTimeAgo(u.lastActiveTs)+'</div><div class="adash-mini-lbl">Last Active</div></div>'+
'</div>';
html+='<div class="adash-hdr">💎 Plan Details</div><div class="adash-prow">'+
'<div class="adash-prow-grid" style="grid-template-columns:1fr 1fr">'+
'<div><b>Plan:</b> '+(planLbl[u.plan]||escHtml(u.plan||'Trial'))+'</div>'+
'<div><b>Purchased:</b> '+(u.purchaseTs?new Date(u.purchaseTs).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—')+'</div>'+
'<div><b>Expires:</b> '+(u.premiumExpiry?new Date(u.premiumExpiry).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—')+'</div>'+
'<div><b>Payment ID:</b> '+escHtml(u.lastPaymentId||'—')+'</div>'+
'</div></div>';
var us=(r[3]&&r[3].exists)?r[3].data():null;
if(us){
var ucats=['glass','backcover'].concat(PART_TYPES.map(function(t){return t.key;}));
var crow=ucats.map(function(k){return {k:k,c:us['c_'+k]||0};}).filter(function(x){return x.c>0;}).sort(function(a,b){return b.c-a.c;});
var cmax=crow.length?crow[0].c:1;
html+='<div class="adash-hdr">📊 Deep Record</div><div class="adash-mini">'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+(us.opens||0)+'</div><div class="adash-mini-lbl">App Opens</div></div>'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+(us.searches||0)+'</div><div class="adash-mini-lbl">Total Searches</div></div>'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+(us.favs||0)+'</div><div class="adash-mini-lbl">Favorites Saved</div></div>'+
'<div class="adash-mini-box"><div class="adash-mini-val">'+((us.limitHits||0)+(us.lockHits||0))+'</div><div class="adash-mini-lbl">Paywall Hits</div></div>'+
'</div>';
if(crow.length){
html+='<div class="adash-hdr">🗂️ Searches by Category</div>'+crow.map(function(x){
return '<div class="adash-progress-row"><div class="adash-progress-top"><span class="adash-progress-name">'+searchCatLabel(x.k)+'</span><span class="adash-progress-count">'+x.c+'</span></div>'+
'<div class="adash-progress-bar"><div class="adash-progress-fill" style="width:'+Math.round(x.c/cmax*100)+'%"></div></div></div>';
}).join('');
}
html+='<div class="adash-hdr">📱 Device</div><div class="adash-prow"><div class="adash-prow-grid" style="grid-template-columns:1fr 1fr">'+
'<div style="grid-column:1/-1"><b>Device:</b> '+escHtml(us.dev||'—')+'</div>'+
'<div><b>Installed app:</b> '+(us.pwa?'Yes (PWA)':'No (browser)')+'</div>'+
'<div><b>Screen:</b> '+escHtml(us.scr||'—')+'</div>'+
'<div><b>Language:</b> '+escHtml(us.lang||'—')+'</div>'+
'<div><b>Last seen:</b> '+adashTimeAgo(us.lastSeenTs)+'</div>'+
'<div><b>Card actions:</b> '+(us.cardActions||0)+'</div>'+
'</div></div>';
html+='<div class="adash-hdr">🔒 Paywall & Payments</div><div class="adash-prow"><div class="adash-prow-grid" style="grid-template-columns:1fr 1fr">'+
'<div><b>Popup opened:</b> '+(us.popups||0)+'</div>'+
'<div><b>Limit hits:</b> '+(us.limitHits||0)+'</div>'+
'<div><b>Lock hits:</b> '+(us.lockHits||0)+'</div>'+
'<div><b>Payments started:</b> '+(us.payStarts||0)+'</div>'+
'<div><b>Failed:</b> '+(us.payFails||0)+'</div>'+
'<div><b>Completed:</b> '+(us.payDone||0)+'</div>'+
(us.lastHitKind?'<div style="grid-column:1/-1"><b>Last hit:</b> '+escHtml(us.lastHitKind)+' · '+adashTimeAgo(us.lastHitTs)+'</div>':'')+
'</div></div>';
} else {
html+='<div class="adash-hdr">📊 Deep Record</div><div class="adash-empty">'+(usErr2?'⚠️ Could not read — add the <b>user_stats</b> rule in Firestore':'Detailed data for this user will appear once they open the updated app')+'</div>';
}
var searchEmptyMsg=udetErr?('<div class="adash-empty">⚠️ Could not load: '+escHtml(udetErr.message||String(udetErr))+'</div>'):'<div class="adash-empty">No searches tracked yet</div>';
html+='<div class="adash-hdr">🔍 Recent Searches</div>'+(searches.length?searches.slice(0,20).map(function(s){
return '<div class="adash-row"><span class="adash-row-main">'+escHtml((s.detail||'').replace(/^searched\s*/i,''))+'</span><span class="adash-row-sub">'+adashTimeAgo(s.ts)+'</span></div>';
}).join(''):searchEmptyMsg);
var otherLogs=logs.filter(function(l){return l.type!=='search';}).slice(0,15);
html+='<div class="adash-hdr">🕘 Activity Timeline</div>'+(otherLogs.length?otherLogs.map(function(l){
var lbl={signup:'🆕 Joined the app',open:'📲 Opened the app',share:'📤 Shared the app',legacy_bonus:'🎁 Legacy bonus granted'}[l.type]||escHtml(l.detail||l.type);
return '<div class="adash-row"><span class="adash-row-main">'+lbl+'</span><span class="adash-row-sub">'+adashTimeAgo(l.ts)+'</span></div>';
}).join(''):'<div class="adash-empty">No other activity tracked</div>');
el.innerHTML=html;
});
}
function resolveCssColor(val){
if(!val||val.indexOf('var(')!==0)return val;
var name=val.slice(4,-1).trim();
var resolved=getComputedStyle(document.documentElement).getPropertyValue(name).trim();
return resolved||'#C9A15E';
}
function adashDrawChart(canvasId,values,labels,color){
color=resolveCssColor(color);
var textColor=resolveCssColor('var(--text-2)');
var cv=document.getElementById(canvasId);
if(!cv)return;
var dpr=window.devicePixelRatio||1;
var w=cv.clientWidth||300,h=cv.height||130;
cv.width=w*dpr;cv.height=h*dpr;
var ctx=cv.getContext('2d');
ctx.scale(dpr,dpr);
ctx.clearRect(0,0,w,h);
var max=Math.max.apply(null,values.concat([1]));
var padL=8,padR=8,padT=10,padB=20;
var plotW=w-padL-padR,plotH=h-padT-padB;
var stepX=values.length>1?plotW/(values.length-1):0;
function xy(i){var x=padL+i*stepX;var y=padT+plotH-(values[i]/max)*plotH;return [x,y];}
var grad=ctx.createLinearGradient(0,padT,0,padT+plotH);
grad.addColorStop(0,color+'55');grad.addColorStop(1,color+'02');
ctx.beginPath();
values.forEach(function(v,i){var p=xy(i);if(i===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);});
ctx.lineTo(padL+(values.length-1)*stepX,padT+plotH);ctx.lineTo(padL,padT+plotH);ctx.closePath();
ctx.fillStyle=grad;ctx.fill();
ctx.beginPath();
values.forEach(function(v,i){var p=xy(i);if(i===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);});
ctx.strokeStyle=color;ctx.lineWidth=2;ctx.lineJoin='round';ctx.stroke();
values.forEach(function(v,i){var p=xy(i);ctx.beginPath();ctx.arc(p[0],p[1],2.2,0,7);ctx.fillStyle=color;ctx.fill();});
ctx.fillStyle=textColor;ctx.font='9px Segoe UI';ctx.textAlign='center';
[0,Math.floor((values.length-1)/2),values.length-1].forEach(function(i){
if(i<0||i>=labels.length)return;
var p=xy(i);ctx.fillText(labels[i],p[0],h-6);
});
}
function openFeedbackDashboard(){
closeMenu();
if(!db){showToast('❌ No connection',true);return;}
var fbPrev=lsGet('fb_lastSeen')||'';
lsSet('fb_lastSeen',new Date().toISOString());
openModal('<div class="mhead"><span class="mtitle">💬 Feedback Dashboard</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div id="fbDashContent"><div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">hourglass_top</span></div><p style="color:var(--text-2)">Loading...</p></div></div>');
db.collection('feedback').orderBy('date','desc').limit(50).get().then(function(snap){
var el=document.getElementById('fbDashContent');
if(!el)return;
if(snap.empty){
el.innerHTML='<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">forum</span></div><p style="color:var(--text-2);font-size:14px">No feedback yet</p></div>';
return;
}
var fbNew=0;snap.forEach(function(doc){if((doc.data().date||'')>fbPrev)fbNew++;});
var html='<div class="adm-intro">Messages sent by users from the app menu. Newest first.</div><div class="adm-stats"><div class="adm-stat"><b>'+snap.size+'</b><span>Total</span></div><div class="adm-stat"><b>'+fbNew+'</b><span>New</span></div></div>';
snap.forEach(function(doc){
var d=doc.data();
var date=d.date?new Date(d.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
var user=d.userEmail||d.userName||'Anonymous';
html+='<div class="fb-card">'+
'<div class="fb-card-top">'+
'<span class="fb-user">👤 '+escHtml(user)+((d.date||'')>fbPrev?'<span class="adm-new">NEW</span>':'')+'</span>'+
'<span class="fb-date">'+date+'</span>'+
'</div>'+
'<div class="fb-text">'+escHtml(d.text)+'</div>'+
(d.tab?'<span class="fb-tab-badge">Tab: '+escHtml(d.tab)+'</span>':'')+
'</div>';
});
el.innerHTML=html;
}).catch(function(e){
var el=document.getElementById('fbDashContent');
if(el)el.innerHTML='<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">error</span></div><p style="color:var(--danger);font-size:13px">Error: '+escHtml(e.message)+'</p></div>';
});
}
function openFeedback(){
closeMenu();
openModal('<div class="mhead"><span class="mtitle">💬 Feedback</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">Your Feedback</label>'+
'<textarea class="finp" id="fbText" rows="5" placeholder="Any suggestion or request..."></textarea></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bsave" onclick="sendFeedback()">Send</button></div>');
}
function sendFeedback(){
var text=document.getElementById('fbText').value.trim();
if(!text){showToast('❌ Please write something',true);return;}
db.collection('feedback').add({
text:text,
date:new Date().toISOString(),
tab:S.tab,
userEmail:S.user?S.user.email:'Anonymous',
userName:S.user?(S.user.displayName||S.user.email.split('@')[0]):'Anonymous'
}).then(function(){
closeModal();showToast('✅ Feedback sent!');
});
}
function openRequestsDashboard(){
closeMenu();
if(!db){showToast('❌ No connection',true);return;}
var reqPrev=lsGet('req_lastSeen')||'';
lsSet('req_lastSeen',new Date().toISOString());
document.getElementById('menuDot').classList.remove('show');
openModal('<div class="mhead"><span class="mtitle">📥 Update Requests</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div id="reqDashContent"><div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">hourglass_top</span></div><p style="color:var(--text-2)">Loading...</p></div></div>');
db.collection('update_requests').orderBy('date','desc').limit(50).get().then(function(snap){
var el=document.getElementById('reqDashContent');
if(!el)return;
if(snap.empty){
el.innerHTML='<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">move_to_inbox</span></div><p style="color:var(--text-2);font-size:14px">No requests yet</p></div>';
return;
}
var reqNew=0;snap.forEach(function(doc){if((doc.data().date||'')>reqPrev)reqNew++;});
var html='<div class="adm-intro">Users asked for these models. <b>Add &amp; Clear</b> opens the add form with the model name filled in and removes the request. <b>Reject</b> just removes it.</div><div class="adm-stats"><div class="adm-stat"><b>'+snap.size+'</b><span>Pending</span></div><div class="adm-stat"><b>'+reqNew+'</b><span>New</span></div></div>';
snap.forEach(function(doc){
var d=doc.data();
var date=d.date?new Date(d.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
var user=d.userEmail||d.userName||'Anonymous';
html+='<div class="fb-card" id="req_'+doc.id+'" data-model="'+escHtml(d.model||'')+'" data-type="'+escHtml(d.type||'glass')+'">'+
'<div class="fb-card-top">'+
'<span class="fb-user">👤 '+escHtml(user)+((d.date||'')>reqPrev?'<span class="adm-new">NEW</span>':'')+'</span>'+
'<span class="fb-date">'+date+'</span>'+
'</div>'+
'<div class="fb-text"><b>'+escHtml(d.model)+'</b>'+(d.details?'<br>'+escHtml(d.details):'')+'</div>'+
'<span class="fb-tab-badge">'+(d.type==='display'?'Display':'Glass')+'</span>'+
(d.count>1?' <span class="fb-tab-badge" style="background:#C9A15E22;color:var(--brand)">×'+d.count+' requested</span>':'')+'<br>'+
'<div class="adm-acts"><button class="adm-btn ok" onclick="acceptRequest(\''+doc.id+'\')">＋ Add &amp; Clear</button><button class="adm-btn no" onclick="resolveRequest(\''+doc.id+'\')">Reject</button></div>'+
'</div>';
});
el.innerHTML=html;
}).catch(function(e){
var el=document.getElementById('reqDashContent');
if(el)el.innerHTML='<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">error</span></div><p style="color:var(--danger);font-size:13px">Error: '+escHtml(e.message)+'</p></div>';
});
}
function acceptRequest(id){
var el=document.getElementById('req_'+id);
var model=el?el.getAttribute('data-model'):'',type=el?el.getAttribute('data-type'):'glass';
db.collection('update_requests').doc(id).delete().then(function(){
closeModal();
setTimeout(function(){
S.tab=(type==='display')?'display':'glass';
openAddModal();
var f=document.getElementById('gModels');if(f)f.value=model;
showToast('✏️ Add details for: '+model);
},250);
}).catch(function(e){showToast('❌ '+e.message,true);});
}
function resolveRequest(id){
if(!confirm('Reject and remove this request?'))return;
db.collection('update_requests').doc(id).delete().then(function(){
var el=document.getElementById('req_'+id);
if(el)el.remove();
showToast('✅ Request cleared');
});
}
function autoResolveRequests(modelsAdded){
if(!db||!modelsAdded||!modelsAdded.length)return;
var up=modelsAdded.map(function(m){return m.toUpperCase();});
db.collection('update_requests').get().then(function(snap){
snap.forEach(function(doc){
var rm=(doc.data().model||'').toUpperCase();
if(up.some(function(m){return m.indexOf(rm)>=0||rm.indexOf(m)>=0;})){
db.collection('update_requests').doc(doc.id).delete().catch(function(){});
}
});
}).catch(function(){});
}
function exportBackup(){
closeMenu();
if(!db){showToast('❌ No connection',true);return;}
showToast('⏳ Creating backup...');
var cols=['flat_glasses','uv_glasses','display_glasses','backcover_glasses','parts_display','parts_battery','parts_frame','parts_backdoor','parts_ccboard','parts_middlestrip','parts_onoff','parts_fingerprint'];
Promise.all(cols.map(function(c){
return db.collection(c).get().then(function(snap){
return snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
});
})).then(function(results){
var out={exportedAt:new Date().toISOString()};
cols.forEach(function(c,i){out[c]=results[i];});
var blob=new Blob([JSON.stringify(out,null,2)],{type:'application/json'});
var url=URL.createObjectURL(blob);
var a=document.createElement('a');
a.href=url;a.download='glassfinder-backup-'+new Date().toISOString().slice(0,10)+'.json';
a.click();URL.revokeObjectURL(url);
showToast('✅ Backup downloaded!');
}).catch(function(e){showToast('❌ '+e.message,true);});
}
function restoreBackup(evt){
closeMenu();
var file=evt.target.files&&evt.target.files[0];
if(!file)return;
if(!db){showToast('❌ No connection',true);evt.target.value='';return;}
if(!confirm('This will restore data from the backup file and may overwrite existing data. Continue?')){evt.target.value='';return;}
var reader=new FileReader();
reader.onload=function(e){
var data;
try{data=JSON.parse(e.target.result);}catch(err){showToast('❌ Invalid backup file',true);evt.target.value='';return;}
var cols=['flat_glasses','uv_glasses','display_glasses','backcover_glasses','parts_display','parts_battery','parts_frame','parts_backdoor','parts_ccboard','parts_middlestrip','parts_onoff','parts_fingerprint'];
showToast('⏳ Restoring...');
var batch=db.batch();
var count=0;
cols.forEach(function(c){
var rows=data[c];
if(!Array.isArray(rows))return;
rows.forEach(function(row){
var id=row.id;var payload=Object.assign({},row);delete payload.id;
var ref=id?db.collection(c).doc(String(id)):db.collection(c).doc();
batch.set(ref,payload,{merge:true});
count++;
});
});
if(count===0){showToast('❌ No data found in backup file',true);evt.target.value='';return;}
batch.commit().then(function(){
showToast('✅ Restore complete! ('+count+' records)');
evt.target.value='';
pollGlassVersion();
}).catch(function(err){showToast('❌ '+err.message,true);evt.target.value='';});
};
reader.readAsText(file);
}
function openRequestForm(type,prefill){
closeMenu();
var title=type==='display'?'➕ Request Display Update':'📱 Request Glass Update';
var modelLbl=type==='display'?'Phone Model':'Phone Model / Glass Name';
openModal('<div class="mhead"><span class="mtitle">'+title+'</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div class="fgrp"><label class="flbl">'+modelLbl+'</label>'+
'<input class="finp" id="reqModel" value="'+escHtml(prefill||'')+'" placeholder="e.g. Redmi Note 12"/></div>'+
'<div class="fgrp"><label class="flbl">Details</label>'+
'<textarea class="finp" id="reqDetails" rows="4" placeholder="Tell us what update you need..."></textarea></div>'+
'<div class="brow"><button class="bcancel" onclick="closeModal()">Cancel</button>'+
'<button class="bsave" onclick="sendUpdateRequest(\''+type+'\')">Send</button></div>');
}
function sendUpdateRequest(type){
var model=document.getElementById('reqModel').value.trim();
var details=document.getElementById('reqDetails').value.trim();
if(!model){showToast('❌ Please enter a model',true);return;}
if(!db){showToast('❌ Not connected',true);return;}
var mu=model.toUpperCase();
db.collection('update_requests').where('type','==',type).get().then(function(snap){
var dup=null;
snap.forEach(function(d){if((d.data().model||'').toUpperCase()===mu)dup=d;});
if(dup){
db.collection('update_requests').doc(dup.id).update({count:firebase.firestore.FieldValue.increment(1),date:new Date().toISOString()})
.then(function(){closeModal();showToast('✅ Request sent! (already requested, count increased)');});
} else {
db.collection('update_requests').add({
type:type,model:model,details:details,count:1,status:'pending',
date:new Date().toISOString(),
userEmail:S.user?S.user.email:'Anonymous',
userName:S.user?(S.user.displayName||S.user.email.split('@')[0]):'Anonymous'
}).then(function(){closeModal();showToast('✅ Request sent!');});
}
}).catch(function(e){showToast('❌ '+e.message,true);});
}
function openTrending(){
closeMenu();
if(!db){showToast('❌ No connection',true);return;}
openModal('<div class="mhead"><span class="mtitle">⭐ Trending Today</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div id="trendContent"><div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">hourglass_top</span></div><p style="color:var(--text-2)">Loading...</p></div></div>');
var cols=['flat_glasses','uv_glasses','display_glasses','backcover_glasses'];
Promise.all(cols.map(function(c){
return db.collection(c).orderBy('shares','desc').limit(5).get().catch(function(){return {docs:[]};});
})).then(function(snaps){
var el=document.getElementById('trendContent');
if(!el)return;
var items=[];
snaps.forEach(function(snap){
(snap.docs||[]).forEach(function(doc){
var d=doc.data();
if(d.shares>0)items.push({name:d.glassName,shares:d.shares});
});
});
items.sort(function(a,b){return b.shares-a.shares;});
items=items.slice(0,10);
if(!items.length){
el.innerHTML='<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">star</span></div><p style="color:var(--text-2);font-size:14px">No trending items yet — once people use "Share List", they will start showing up here</p></div>';
return;
}
var html='';
items.forEach(function(it,i){
html+='<div class="fb-card"><div class="fb-card-top">'+
'<span class="fb-user">🛡️ '+escHtml(it.name)+'</span>'+
'<span class="fb-date">#'+(i+1)+'</span></div>'+
'<span class="fb-tab-badge">📋 '+it.shares+' shares</span></div>';
});
el.innerHTML=html;
}).catch(function(e){
var el=document.getElementById('trendContent');
if(el)el.innerHTML='<div class="fb-empty"><div class="fb-empty-ico"><span class="material-symbols-rounded">error</span></div><p style="color:var(--danger);font-size:13px">Error: '+escHtml(e.message)+'</p></div>';
});
}
function openAboutLegal(){
closeMenu();
openModal('<div class="mhead"><span class="mtitle">ℹ️ About &amp; Legal</span><button class="mclose" onclick="closeModal()" aria-label="Close">✕</button></div>'+
'<div style="color:var(--text-2);font-size:13.5px;line-height:1.7">'+
'<p><b style="color:var(--brand)">Glass Finder</b> — Mobile parts &amp; glass catalog lookup app.</p>'+
'<p style="margin-top:10px;color:var(--text-2)">This app gives you compatibility information for mobile display, glass, and parts. Data is updated regularly.</p>'+
'<p style="margin-top:10px"><a href="https://mkptyoup-debug.github.io/privacy.html" target="_blank" rel="noopener" style="color:var(--brand)">Privacy Policy</a> · <a href="mailto:M.k.p.tyoup@gmail.com" style="color:var(--brand)">M.k.p.tyoup@gmail.com</a></p>'+
'<p style="margin-top:10px;color:var(--text-2);font-size:12px">To delete your account and data: Menu → Delete My Account, or email us.</p>'+
'<p style="margin-top:10px;color:var(--text-2);font-size:12px">© '+new Date().getFullYear()+' Glass Finder. All rights reserved.</p>'+
'</div>');
}
var VAPID_KEY="BBPTMUmA0spBWVPtnYhpRHJjjuePdcsit9bs9yWgOST7Cf6aqAK0YEb2DhCfAf-TmDyO9_oSpSWzK9iEba61MDU";
var notifMessaging=null;
function setupNotifications(){
closeMenu();
if(!('serviceWorker' in navigator)||!('Notification' in window)){showToast('❌ Not supported',true);return;}
if(Notification.permission==='denied'){showToast('❌ Blocked',true);return;}
Notification.requestPermission().then(function(p){if(p!=='granted'){showToast('❌ Permission denied',true);return;}registerForPush();});
}
function testNotification(){
closeMenu();
if(!('Notification' in window)||!('serviceWorker' in navigator)){showToast('❌ This browser does not support notifications',true);return;}
if(Notification.permission!=='granted'){showToast('❌ Please turn on Notifications and tap Allow first',true);return;}
navigator.serviceWorker.ready.then(function(reg){
return reg.showNotification('Universal Combo',{body:'Test notification ✅ If you can see this, your phone settings are correct',icon:'icon-192-1.png'});
}).then(function(){
showToast('✅ Test sent — check your notification panel');
}).catch(function(e){showToast('❌ '+(e&&e.message?e.message:e),true);});
}
function registerForPush(silent){
navigator.serviceWorker.ready.then(function(reg){
try{
if(!notifMessaging){
notifMessaging=firebase.messaging();
notifMessaging.onMessage(function(payload){
var n=(payload&&payload.notification)||{};
showToast('🔔 '+(n.title||'Universal Combo')+(n.body?' — '+n.body:''));
});
}
notifMessaging.getToken({vapidKey:VAPID_KEY,serviceWorkerRegistration:reg}).then(function(token){
if(!token)return;
return db.collection('fcm_tokens').doc(token).set({token:token,createdAt:new Date().toISOString(),uid:S.user?S.user.uid:'',email:S.user?S.user.email:''},{merge:true}).then(function(){
if(!silent)showToast('✅ Notifications ON!');
setNotifSwitch(true);
});
}).catch(function(e){
if(!silent)showToast('❌ Notification setup failed: '+(e&&e.message?e.message:e),true);
else console.warn('push register failed',e);
});
}catch(e){if(!silent)showToast('❌ '+e.message,true);}
});
}
var NOTIF_PROMPT_GAP_MS=7*24*60*60*1000;
function maybeShowNotifPrompt(){
if(!('Notification' in window)||!('serviceWorker' in navigator))return;
if(Notification.permission!=='default')return;
var last=localStorage.getItem('ucNotifPromptTs');
if(last&&(Date.now()-parseInt(last,10))<NOTIF_PROMPT_GAP_MS)return;
setTimeout(function(){
if(Notification.permission!=='default')return;
var sheet=document.getElementById('notifPromptSheet');
var bd=document.getElementById('notifPromptBackdrop');
if(!sheet||!bd)return;
localStorage.setItem('ucNotifPromptTs',String(Date.now()));
bd.classList.add('show');
sheet.classList.add('show');
},2500);
}
function hideNotifPromptSheet(){
var sheet=document.getElementById('notifPromptSheet');
var bd=document.getElementById('notifPromptBackdrop');
if(sheet)sheet.classList.remove('show');
if(bd)bd.classList.remove('show');
}
function dismissNotifPrompt(){hideNotifPromptSheet();}
function acceptNotifPrompt(){
setupNotifications();
setTimeout(hideNotifPromptSheet,150);
}
function setNotifSwitch(on){
var toggle=document.getElementById('notifToggle');
var label=document.getElementById('notifLabel');
var icon=document.getElementById('notifIcon');
if(toggle)toggle.checked=!!on;
if(label)label.textContent=on?'Notifications ON':'Notifications';
if(icon)icon.textContent=on?'notifications_active':'notifications';
}
function checkNotifStatus(){
if('Notification' in window&&Notification.permission==='granted'){
setNotifSwitch(true);
registerForPush(true);
}
}
firebase.initializeApp({
apiKey:"AIzaSyC_OXACPuxzAerOWiQ6O1BZBL0Du8Axdtg",
authDomain:"glass-finder-pro.firebaseapp.com",
projectId:"glass-finder-pro",
storageBucket:"glass-finder-pro.firebasestorage.app",
messagingSenderId:"1082015655381",
appId:"1:1082015655381:web:cf24bbc2d7442b10a6c95c"
});
db=firebase.firestore();
auth=firebase.auth();
var authReady=false,uiReady=false;
auth.onAuthStateChanged(function(user){
authReady=true;
if(user){
S.user=user;
S.role=user.email.toLowerCase().trim()===ADMIN_EMAIL.toLowerCase().trim()?'admin':'staff';
hideLogin();
if('Notification' in window&&'serviceWorker' in navigator&&Notification.permission==='granted')setTimeout(function(){registerForPush(true);},1500);
updateUserUI();
trackUserSession(user);
loadMyVotes(user.uid);
maybeShowNotifPrompt();
setTimeout(function(){usernamePromptIfNeeded();},3500);
} else {
usFlush();US.uid=null;
S.user=null;S.role='staff';S.myVotes={};
S.premium={isPremium:false,plan:null,trialEnd:null,premiumExpiry:null,loaded:false,staffFree:false};
updateUserUI();
updatePremiumUI();
}
maybeShowLogin();
});
function maybeShowLogin(){
if(uiReady&&authReady&&!S.user&&guestLimitReached())showLogin();
}
function markLoaded(){
if(dataLoaded)return;dataLoaded=true;
document.getElementById('loading').classList.add('hide');
var elapsed=Date.now()-splashStartTime;
var wait=Math.max(0,SPLASH_MIN_MS-elapsed);
setTimeout(function(){
hideSplash(function(){
uiReady=true;
maybeShowLogin();
restoreLastPageAndScroll();
});
},wait);
}
function currentActivePage(){
if(!document.getElementById('partsScreen').classList.contains('hide'))return 'parts';
if(!document.getElementById('updatesScreen').classList.contains('hide'))return 'updates';
return 'home';
}
var scrollSaveTimer=null;
window.addEventListener('scroll',function(){
if(scrollSaveTimer)return;
scrollSaveTimer=setTimeout(function(){
scrollSaveTimer=null;
lsSet('scrollPos_'+currentActivePage(),String(window.scrollY));
},250);
},{passive:true});
document.addEventListener('visibilitychange',function(){
if(document.visibilityState==='hidden'){
lsSet('scrollPos_'+currentActivePage(),String(window.scrollY));
}
});
function restoreLastPageAndScroll(){
var lastPage=lsGet('lastPage');
function scrollToSaved(page){
var y=Number(lsGet('scrollPos_'+page)||0);
if(y>0){
setTimeout(function(){window.scrollTo(0,y);},120);
}
}
if(lastPage==='parts'){
selectCategory(lsGet('lastCategory')||PART_TYPES[0].key);
scrollToSaved('parts');
} else if(lastPage==='updates'){
switchPage('updates',null);
scrollToSaved('updates');
} else {
var lc=lsGet('lastCategory');
selectCategory((lc==='backcover')?'backcover':'glass');
scrollToSaved('home');
}
}
var GLASS_TABS=[{key:'flat',col:'flat_glasses'},{key:'uv',col:'uv_glasses'},{key:'display',col:'display_glasses'},{key:'backcover',col:'backcover_glasses'}];
function loadGlassData(){
var hasFullCache=GLASS_TABS.every(function(t){return !!lsGetJSON('gc_'+t.key);});
if(!hasFullCache&&!navigator.onLine){
showToast('📡 First-time setup needs internet once — after that the app works fully offline',true);
}
if(hasFullCache){
GLASS_TABS.forEach(function(t){S[t.key]=lsGetJSON('gc_'+t.key)||[];});
var cachedLog=lsGetJSON('gc_log');if(cachedLog)S.log=cachedLog;
render();renderQuickAccess();
setSyncDot('ok');markLoaded();
}
db.collection('meta').doc('dataVersion').get().then(function(vSnap){
var versions=vSnap.exists?vSnap.data():{};
var pending=GLASS_TABS.length;
GLASS_TABS.forEach(function(t){
var remoteV=versions[t.key]||0;
var localV=lsGet('gv_'+t.key);
var cached=lsGetJSON('gc_'+t.key);
if(cached&&localV&&Number(localV)===Number(remoteV)){
S[t.key]=cached;done();
} else {
db.collection(t.col).get().then(function(snap){
S[t.key]=snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
lsSetJSON('gc_'+t.key,S[t.key]);lsSet('gv_'+t.key,String(remoteV));
done();
},function(){
setTimeout(function(){
db.collection(t.col).get().then(function(snap2){
S[t.key]=snap2.docs.map(function(d){return Object.assign({id:d.id},d.data());});
lsSetJSON('gc_'+t.key,S[t.key]);lsSet('gv_'+t.key,String(remoteV));
render();
}).catch(function(){});
},3000);
done();
});
}
});
syncLogAndAnnounce(versions);
function done(){pending--;if(pending===0){render();setSyncDot('ok');markLoaded();}}
},function(){
setSyncDot('err');markLoaded();
setTimeout(loadGlassData,4000);
});
}
function bumpGlassVersion(tabKey){
var v={};v[tabKey]=Date.now();
db.collection('meta').doc('dataVersion').set(v,{merge:true});
lsSet('gv_'+tabKey,String(v[tabKey]));
lsSetJSON('gc_'+tabKey,S[tabKey]);
}
function checkPendingRequests(){
if(!db||!isAdmin())return;
var lastSeen=lsGet('req_lastSeen')||'1970-01-01';
db.collection('update_requests').where('date','>',lastSeen).limit(1).get().then(function(snap){
document.getElementById('menuDot').classList.toggle('show',!snap.empty);
}).catch(function(){});
}
function bumpMetaVersion(key){
var v={};v[key]=Date.now();
db.collection('meta').doc('dataVersion').set(v,{merge:true});
lsSet('gv_'+key,String(v[key]));
}
function syncLogAndAnnounce(versions){
var tasks=[
{key:'log',doc:'log',apply:function(d){S.log=(d&&d.entries)||[];renderQuickAccess();renderStats();}}
];
tasks.forEach(function(t){
var remoteV=versions[t.key]||0;
var localV=lsGet('gv_'+t.key);
var cached=lsGetJSON('gc_'+t.key);
if(cached&&localV&&Number(localV)===Number(remoteV)){
t.apply(cached);
} else {
db.collection('meta').doc(t.doc).get().then(function(snap){
var d=snap.exists?snap.data():null;
if(d){lsSetJSON('gc_'+t.key,d);lsSet('gv_'+t.key,String(remoteV));}
t.apply(d);
});
}
});
}
function pollGlassVersion(){
if(!db||!dataLoaded)return;
db.collection('meta').doc('dataVersion').get().then(function(vSnap){
var versions=vSnap.exists?vSnap.data():{};
GLASS_TABS.forEach(function(t){
var remoteV=versions[t.key]||0;
var localV=lsGet('gv_'+t.key);
if(!localV||Number(localV)!==Number(remoteV)){
db.collection(t.col).get().then(function(snap){
S[t.key]=snap.docs.map(function(d){return Object.assign({id:d.id},d.data());});
lsSetJSON('gc_'+t.key,S[t.key]);lsSet('gv_'+t.key,String(remoteV));
render();
});
}
});
syncLogAndAnnounce(versions);
checkPendingRequests();
});
}
initTheme();
initLanguage();
bindIvSwipe();
setInterval(pollGlassVersion,120000);
loadGlassData();
document.addEventListener('visibilitychange',function(){
if(document.visibilityState==='visible'&&db){
var isEmpty=GLASS_TABS.some(function(t){return !S[t.key]||!S[t.key].length;});
if(isEmpty)loadGlassData();else pollGlassVersion();
if(PF.loaded){
var isPartsEmpty=PART_TYPES.some(function(t){return !PF.data[t.key]||!PF.data[t.key].length;});
if(isPartsEmpty)loadPartsData();else pollPartsVersion();
}
}
});
setTimeout(function(){if(!PF.loaded)loadPartsData();},1500);
updateOfflineBar();
setTimeout(function(){markLoaded();},2500);