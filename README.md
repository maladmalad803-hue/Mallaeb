[MALAEB_index_connected.html](https://github.com/user-attachments/files/36731058/MALAEB_index_connected.html)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#08111f">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<meta name="description" content="مَلاعِب — تابع نتائج ومواعيد وتشكيلات كرة القدم في مكان واحد.">
<meta property="og:title" content="MALAEB | مَلاعِب">
<meta property="og:description" content="نتائج مباشرة ومواعيد المباريات وتفاصيل الفرق.">
<title>ملاعب | متابعة كرة القدم</title>
<style>
:root{--bg:#08111f;--panel:#101d30;--panel2:#14243a;--line:#24364e;--text:#f3f7fb;--muted:#9aacc2;--green:#35d07f;--gold:#ffc857;--red:#ff6678}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 80% -10%,#173b42 0,transparent 32%),var(--bg);color:var(--text);font-family:Tahoma,Arial,sans-serif}
button,input,select{font:inherit}button{cursor:pointer}.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:22px}.brand{display:flex;align-items:center;gap:12px}.logo{width:48px;height:48px;border-radius:16px;background:linear-gradient(135deg,#35d07f,#0d8d65);display:grid;place-items:center;font-size:25px;box-shadow:0 8px 25px #1cbb7450}.brand h1{font-size:22px;margin:0}.brand p{margin:4px 0 0;color:var(--muted);font-size:12px}.header-actions{display:flex;gap:9px;flex-wrap:wrap}.btn{border:1px solid var(--line);background:var(--panel);color:var(--text);padding:10px 14px;border-radius:12px}.btn.primary{background:var(--green);color:#052015;border:0;font-weight:bold}
.hero{background:linear-gradient(110deg,#123c37,#10283a 70%);border:1px solid #28604e;border-radius:22px;padding:24px;display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:18px}.hero h2{font-size:26px;margin:0 0 8px}.hero p{color:#c0d4d2;margin:0;line-height:1.7}.hero .ball{font-size:62px;opacity:.9}
.toolbar{display:grid;grid-template-columns:1fr auto auto;gap:10px;margin:18px 0}.search{position:relative}.search input,.toolbar input,.toolbar select,.api-box input{width:100%;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:13px 15px;color:var(--text);outline:none}.search input:focus,.api-box input:focus{border-color:var(--green)}
.tabs{display:flex;gap:8px;overflow:auto;padding-bottom:8px;margin-bottom:14px}.tab{white-space:nowrap;padding:10px 17px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--muted)}.tab.active{background:#1b493d;border-color:#287d5c;color:#8ff0b9}
.section-head{display:flex;justify-content:space-between;align-items:center;margin:18px 0 12px}.section-head h3{margin:0;font-size:18px}.muted{color:var(--muted);font-size:13px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.match{background:linear-gradient(145deg,var(--panel),#0e1a2b);border:1px solid var(--line);border-radius:17px;padding:16px;transition:.2s}.match:hover{border-color:#3b8066;transform:translateY(-2px)}.match-top{display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:12px;margin-bottom:16px}.live{color:#ff7b89;font-weight:bold}.teams{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;gap:8px}.team{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}.team img{width:38px;height:38px;object-fit:contain}.team b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.score{font-size:24px;font-weight:bold;direction:ltr}.score small{font-size:13px;color:var(--muted);font-weight:normal}.match-bottom{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:12px;margin-top:14px;color:var(--muted);font-size:12px}.details{border:0;background:transparent;color:#83e8b1;font-weight:bold}
.empty,.notice{background:var(--panel);border:1px dashed var(--line);border-radius:16px;padding:25px;text-align:center;color:var(--muted);line-height:1.8}.notice{margin-top:15px;text-align:right;border-style:solid}.notice strong{color:var(--gold)}.api-box{background:var(--panel);border:1px solid var(--line);border-radius:17px;padding:16px;margin-top:22px}.api-row{display:grid;grid-template-columns:1fr auto;gap:9px;margin-top:10px}.api-box h3{margin:0 0 6px}.api-box p{color:var(--muted);font-size:12px;line-height:1.7}.status{font-size:12px;color:var(--muted);margin:12px 0}.modal{position:fixed;inset:0;background:#020813d9;display:none;align-items:center;justify-content:center;padding:16px;z-index:5}.modal.show{display:flex}.modal-card{width:min(680px,100%);max-height:85vh;overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:20px}.modal-head{display:flex;justify-content:space-between;align-items:center}.close{background:transparent;border:0;color:var(--text);font-size:25px}.lineup{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lineup-col{background:var(--panel2);padding:13px;border-radius:12px}.lineup-col h4{margin:0 0 10px}.player{padding:7px 0;border-bottom:1px solid var(--line);font-size:13px}.footer{text-align:center;color:#71849b;font-size:12px;padding:25px 0}
@media(max-width:700px){.wrap{padding:14px}.hero{padding:18px}.hero h2{font-size:21px}.hero .ball{font-size:44px}.grid{grid-template-columns:1fr}.toolbar{grid-template-columns:1fr 1fr}.search{grid-column:1/-1}.header-actions .btn{padding:9px}.lineup{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="wrap">
<header>
 <div class="brand"><div class="logo">⚽</div><div><h1>مَلاعِب</h1><p>كل كرة القدم في مكان واحد</p></div></div>
 <div class="header-actions"><button class="btn" id="shareBtn">↗ مشاركة</button><button class="btn" id="installBtn" hidden>＋ تثبيت</button><button class="btn" id="refreshBtn">↻ تحديث</button></div>
</header>
<section class="hero"><div><h2>عِش أجواء المباراة لحظة بلحظة</h2><p>نتائج مباشرة، جدول المباريات، تفاصيل الفرق والتشكيلات.<br>تابع فريقك المفضل أينما كنت.</p></div><div class="ball">⚽</div></section>
<div class="toolbar">
 <div class="search"><input id="searchInput" type="search" placeholder="ابحث عن فريق أو بطولة..."></div>
 <input id="matchDate" type="date" aria-label="تاريخ المباريات">
 <select id="leagueFilter"><option value="">كل البطولات</option></select>
</div>
<div class="tabs">
 <button class="tab active" data-mode="all">الكل</button><button class="tab" data-mode="live">مباشر الآن</button><button class="tab" data-mode="upcoming">قادمة</button><button class="tab" data-mode="finished">منتهية</button>
</div>
<div class="section-head"><h3 id="listTitle">مباريات اليوم</h3><span class="muted" id="matchCount">0 مباراة</span></div>
<div id="matches" class="grid"><div class="empty">جارٍ الاتصال بمصدر المباريات...</div></div>
<div class="notice"><strong>تنبيه:</strong> البيانات المباشرة تعتمد على تغطية مزود الخدمة والبطولة. قد لا تتوفر التشكيلات إلا قبل المباراة بفترة قصيرة، ولا يعني غيابها وجود خطأ في التطبيق.</div>
<div class="status" id="apiStatus" role="status" aria-live="polite">الحالة: جارٍ الاتصال بمصدر المباريات...</div>
<div class="footer">مَلاعِب © 2026 — واجهة أولية قابلة للتطوير</div>
</div>
<div class="modal" id="detailModal"><div class="modal-card"><div class="modal-head"><h3 id="modalTitle">تفاصيل المباراة</h3><button class="close" id="closeModal">×</button></div><div id="modalBody"></div></div></div>
<script>
const API_PROXY='https://mallaeb.maladmalad803.workers.dev';
const $=s=>document.querySelector(s);
let fixtures=[], mode='all', timer=null;
$('#matchDate').value=new Date().toLocaleDateString('en-CA');
function statusText(s){return ({'1H':'الشوط الأول','HT':'استراحة','2H':'الشوط الثاني','ET':'وقت إضافي','P':'ركلات ترجيح','FT':'انتهت','AET':'انتهت بعد إضافي','PEN':'انتهت بركلات الترجيح','NS':'لم تبدأ','LIVE':'مباشر','延期':'مؤجلة','PST':'مؤجلة','CANC':'ألغيت','ABD':'متوقفة'})[s]||s||'—'}
function isLive(f){return ['1H','HT','2H','ET','P','LIVE'].includes(f.fixture.status.short)}
function isFinished(f){return ['FT','AET','PEN'].includes(f.fixture.status.short)}
function esc(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function api(path){
 if(API_PROXY.includes('YOUR-WORKER')) throw Error('مصدر البيانات غير مُعدّ بعد. يجب نشر وسيط Cloudflare Worker ووضع رابطه في إعداد API_PROXY داخل index.html.');
 const r=await fetch(API_PROXY+path,{headers:{'Accept':'application/json'}});
 if(!r.ok)throw Error('HTTP '+r.status);
 const j=await r.json();
 if(j.errors&&Object.keys(j.errors).length)throw Error(JSON.stringify(j.errors));
 return j.response||[];
}
async function loadMatches(){
 $('#apiStatus').textContent='الحالة: جارٍ جلب المباريات...';
 $('#matches').innerHTML='<div class="empty">جارٍ تحميل البيانات...</div>';
 try{
  const date=$('#matchDate').value||new Date().toLocaleDateString('en-CA');
  const [day,live]=await Promise.all([api('/fixtures?date='+date+'&timezone=Africa/Casablanca'),api('/fixtures?live=all&timezone=Africa/Casablanca')]);
  const map=new Map();[...day,...live].forEach(f=>map.set(f.fixture.id,f));fixtures=[...map.values()];
  fillLeagues();render();$('#apiStatus').textContent='الحالة: متصل ✓ — آخر تحديث '+new Date().toLocaleTimeString('ar-MA');
 }catch(e){$('#matches').innerHTML='<div class="empty">تعذر جلب البيانات: '+esc(e.message)+'<br>تحقق من المفتاح والاتصال وحدود الخطة.</div>';$('#apiStatus').textContent='الحالة: فشل الاتصال';}
}
function fillLeagues(){const sel=$('#leagueFilter'),old=sel.value;const leagues=[...new Map(fixtures.map(f=>[f.league.id,{id:f.league.id,name:f.league.name}])).values()];sel.innerHTML='<option value="">كل البطولات</option>'+leagues.map(l=>`<option value="${l.id}">${esc(l.name)}</option>`).join('');sel.value=old}
function render(){
 const q=$('#searchInput').value.trim().toLowerCase(),league=$('#leagueFilter').value;
 let arr=fixtures.filter(f=>(!league||String(f.league.id)===league)&&(!q||[f.teams.home.name,f.teams.away.name,f.league.name].some(x=>x.toLowerCase().includes(q))));
 if(mode==='live')arr=arr.filter(isLive);if(mode==='upcoming')arr=arr.filter(f=>!isLive(f)&&!isFinished(f));if(mode==='finished')arr=arr.filter(isFinished);
 arr.sort((a,b)=>new Date(a.fixture.date)-new Date(b.fixture.date));
 $('#listTitle').textContent=({all:'المباريات',live:'مباريات مباشرة',upcoming:'المباريات القادمة',finished:'المباريات المنتهية'})[mode];
 $('#matchCount').textContent=arr.length+' مباراة';
 if(!arr.length){$('#matches').innerHTML='<div class="empty">لا توجد مباريات مطابقة في هذا التاريخ أو ضمن التغطية المتاحة.</div>';return}
 $('#matches').innerHTML=arr.map(f=>{
 const live=isLive(f),done=isFinished(f),time=new Date(f.fixture.date).toLocaleTimeString('ar-MA',{hour:'2-digit',minute:'2-digit'});
 const score=(f.goals.home??'-')+' : '+(f.goals.away??'-');
 return `<article class="match"><div class="match-top"><span>${esc(f.league.name)} · ${esc(f.league.round||'')}</span><span class="${live?'live':''}">${live?'● ':''}${esc(statusText(f.fixture.status.short))} ${live&&f.fixture.status.elapsed!=null?'· '+f.fixture.status.elapsed+"'":''}</span></div><div class="teams"><div class="team"><img src="${esc(f.teams.home.logo)}" onerror="this.style.visibility='hidden'"><b>${esc(f.teams.home.name)}</b></div><div><div class="score">${live||done?score:'VS'}</div><small>${live||done?'':time}</small></div><div class="team"><img src="${esc(f.teams.away.logo)}" onerror="this.style.visibility='hidden'"><b>${esc(f.teams.away.name)}</b></div></div><div class="match-bottom"><span>${esc(f.fixture.venue?.name||'الملعب غير محدد')}</span><button class="details" onclick="details(${f.fixture.id})">التفاصيل ←</button></div></article>`;
 }).join('');
}
async function details(id){
 const f=fixtures.find(x=>x.fixture.id===id);if(!f)return;
 $('#detailModal').classList.add('show');$('#modalTitle').textContent=f.teams.home.name+' × '+f.teams.away.name;
 $('#modalBody').innerHTML='<p class="muted">جارٍ تحميل التشكيلة والأحداث...</p>';
 try{
  const [lineups,events]=await Promise.all([api('/fixtures/lineups?fixture='+id),api('/fixtures/events?fixture='+id)]);
  let html='<h4>التشكيلة</h4>';
  if(lineups.length)html+='<div class="lineup">'+lineups.map(t=>`<div class="lineup-col"><h4>${esc(t.team.name)} · ${esc(t.formation||'')}</h4>${(t.startXI||[]).map(p=>`<div class="player">${esc(p.player.number)} — ${esc(p.player.name)} <span class="muted">${esc(p.player.pos||'')}</span></div>`).join('')}${(t.substitutes||[]).length?'<p class="muted">الاحتياط</p>'+t.substitutes.map(p=>`<div class="player">${esc(p.player.number)} — ${esc(p.player.name)}</div>`).join(''):''}</div>`).join('')+'</div>';
  else html+='<p class="muted">لم تُعلن التشكيلة أو لا تتوفر ضمن تغطية هذه المباراة.</p>';
  html+='<h4>أحداث المباراة</h4>';
  html+=events.length?events.map(e=>`<div class="player">${esc(e.time.elapsed)}' · ${esc(e.team?.name||'')} — ${esc(e.player?.name||'')} · ${esc(e.detail||e.type)}</div>`).join(''):'<p class="muted">لا توجد أحداث مسجلة بعد.</p>';
  $('#modalBody').innerHTML=html;
 }catch(e){$('#modalBody').innerHTML='<p class="muted">تعذر تحميل التفاصيل: '+esc(e.message)+'</p>'}
}
$('#refreshBtn').onclick=loadMatches;
$('#shareBtn').onclick=async()=>{
 const data={title:'MALAEB | مَلاعِب',text:'تابع كرة القدم والنتائج مع مَلاعِب',url:location.href};
 try{if(navigator.share) await navigator.share(data); else {await navigator.clipboard.writeText(location.href); alert('تم نسخ رابط التطبيق');}}
 catch(e){if(e.name!=='AbortError') alert('رابط التطبيق: '+location.href)}
};
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('#installBtn').hidden=false});
$('#installBtn').onclick=async()=>{if(!installPrompt){alert('من قائمة المتصفح اختر: إضافة إلى الشاشة الرئيسية.');return;}installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('#installBtn').hidden=true};
window.addEventListener('appinstalled',()=>{$('#installBtn').hidden=true});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
$('#searchInput').addEventListener('input',render);$('#leagueFilter').addEventListener('change',render);$('#matchDate').addEventListener('change',loadMatches);
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');mode=b.dataset.mode;render()});
$('#closeModal').onclick=()=>$('#detailModal').classList.remove('show');$('#detailModal').onclick=e=>{if(e.target.id==='detailModal')$('#detailModal').classList.remove('show')};
loadMatches();timer=setInterval(loadMatches,60000);
</script>
</body></html>
