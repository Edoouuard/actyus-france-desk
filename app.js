// ===== Données & stockage =====
const KEY='actyus-fr-v1';
const STAGES=['Sourcing','Premier call','Analyse','Term sheet','Comité','Signé','Perdu'];
const STAGE_COL=['#c9c3b6','#9bb3c9','#5f86ad','#b4532a','#7a5a12','#1f5c4a','#a63d3d'];
const TYPES={vc:'VC',pret:'Prêteur',banque:'Banque',inv:'Investisseur',inter:'Intermédiaire'};
const TOPVC=['Partech','Elaia','Serena','Frst','Kima Ventures','Daphni','Alven','Breega','ISAI','Eurazeo','XAnge','Newfund','360 Capital','Founders Future','General Catalyst','Galion.exe','Educapital','Ring Capital','Bpifrance','C4 Ventures','Axeleo Capital','Hi Inov','Vsquared Ventures','Redalpine'];
const iso=d=>d.toISOString().slice(0,10);
const TODAY=new Date();TODAY.setHours(0,0,0,0);
const addD=n=>{const d=new Date(TODAY);d.setDate(d.getDate()+n);return iso(d)};
const uid=()=>Math.random().toString(36).slice(2,9);

function seed(){
  const vc=(org,focus,note)=>({id:uid(),type:'vc',org,name:'',role:'Partner seed / Série A',email:'',focus,last:'',next:'Identifier le partner et proposer un café',nextDate:'',notes:note,prio:TOPVC.includes(org)?'A':'B'});
  const contacts=[
    vc('Frst','Seed, B2B & deeptech','Lead du seed d\'Orasio (16 M€, mai 2025).'),
    vc('Kima Ventures','Pre-seed / seed, très actif','Présent sur Tamtam, Arlequin AI, Dialog, Lucis, Pletor.'),
    vc('Alven','Seed / Série A','Lead du seed d\'Altrove (oct. 2025).'),
    vc('Galion.exe','Seed B2B','Lead du seed de Dialog (nov. 2025).'),
    vc('Educapital','Edtech / future of work','Lead de MuchBetter.ai (nov. 2025).'),
    vc('Partech','Seed à growth',''),vc('Elaia','Seed deeptech / B2B',''),vc('Serena','Seed / Série A',''),
    vc('Daphni','Seed / Série A',''),vc('Breega','Seed / Série A',''),vc('ISAI','Seed / Série A',''),
    vc('XAnge','Seed / Série A',''),vc('Newfund','Seed',''),vc('360 Capital','Seed / Série A deeptech',''),
    vc('Founders Future','Seed',''),vc('Eurazeo','Seed à growth','Co-lead du seed de Gradium (déc. 2025).'),
    {id:uid(),type:'banque',org:'Bpifrance',name:'',role:'Prêts innovation / amorçage',email:'',focus:'Co-financement non dilutif',last:'',next:'Comprendre le cumul prêt d\'amorçage + venture debt',nextDate:addD(7),notes:'Partenaire naturel : souvent présent dans les tours seed.',prio:'A'},
    {id:uid(),type:'banque',org:'HSBC Innovation Banking',name:'',role:'Banque tech',email:'',focus:'Venture debt bancaire',last:'',next:'Cartographier leur positionnement seed / A',nextDate:'',notes:'Concurrent / co-prêteur possible.',prio:'B'},
    {id:uid(),type:'pret',org:'Kreos Capital',name:'',role:'Venture debt',email:'',focus:'Série A et +',last:'',next:'Benchmark des conditions',nextDate:'',notes:'Plutôt growth : espace à prendre en seed.',prio:'B'},
    {id:uid(),type:'pret',org:'Claret Capital',name:'',role:'Venture debt',email:'',focus:'Growth',last:'',next:'',nextDate:'',notes:'',prio:'C'},
    {id:uid(),type:'inter',org:'Angelsquare',name:'',role:'Levée de fonds',email:'',focus:'Mandats seed / A',last:'',next:'Présenter Actyus comme brique dette de leurs mandats',nextDate:addD(3),notes:'Ancien réseau : neuf mandats suivis.',prio:'A'},
    {id:uid(),type:'inv',org:'Flashpoint',name:'',role:'Late seed / Série A',email:'',focus:'B2B software',last:'',next:'Point co-investissement dette + equity',nextDate:addD(10),notes:'Réseau de scouting existant.',prio:'A'},
  ];
  const deals=[
    {id:uid(),company:'Exemple — SaaS B2B',round:'Série A',lead:'',equity:8,debt:2,stage:'Sourcing',next:'Remplacer par un vrai dossier',nextDate:addD(1),notes:'Dossier exemple, à supprimer.'}
  ];
  const S=(name,sector,stage,date,amt,inv,src)=>({id:uid(),name,sector,stage,date,amt,inv,src,status:'À qualifier'});
  const startups=[
    S('Orasio','Défense / IA vidéo','Seed','2025-05-14',16,'Frst, Global Founders Capital, Expeditions Fund','https://seedtable.com/companies/orasio/funding-rounds/seed-2025-05'),
    S('Tamtam','Salestech / IA','Seed','2025-05-15',3,'Varsity, Kima Ventures','https://seedtable.com/companies/tamtam/funding-rounds/seed-2025-05'),
    S('Arlequin AI','IA / désinformation','Seed','2025-06-15',4.4,'Vsquared Ventures, 10x Founders, Kima Ventures','https://seedtable.com/companies/arlequin-ai/funding-rounds/seed-2025-06'),
    S('DejaBlue','Recharge VE','Seed','2025-06-15',5.2,'Redalpine, Zeno Ventures, Bpifrance','https://app.dealroom.co/news/feed/dejablue-raises-5-2m-for-ev-charging'),
    S('Pletor','IA marketing','Pre-seed','2025-06-15',2,'Atlantic Labs, Kima Ventures','https://seedtable.com/companies/pletor/funding-rounds/seed-2025-06'),
    S('Ordalie','Legaltech / IA','Seed','2025-06-15',1.8,'SISTA, Inovexus, Seeder Fund','https://www.insights-french-tech.com/levees/2025-06'),
    S('Delpha','SaaS B2B','Seed','2025-06-15',1.7,'50 Partners','https://www.insights-french-tech.com/startup/delpha'),
    S('Galink','Cybersécurité','Seed','2025-06-15',1.6,'Auriga Cyber Ventures, OPRTRS club','https://www.insights-french-tech.com/levees/2025-06'),
    S('Tandem','IA / agents in-app','Seed','2025-07-09',3.2,'Tribe Capital','https://www.eu-startups.com/2025/07/french-ai-assistant-tandem-raises-e3-2-million-to-help-users-get-things-done/'),
    S('Altrove','Deeptech matériaux','Seed','2025-10-15',9.2,'Alven, Bpifrance Digital Venture, Contrarian Ventures','https://alven.co/news/altrove-raises-10-million-to-turn-ai-predicted-materials-into-industrial-reality'),
    S('Skyld','Cybersécurité','Seed','2025-10-15',1.5,'Auriga Cyber Ventures, BNP Paribas Développement','https://www.insights-french-tech.com/levees/2025'),
    S('Dialog','IA e-commerce','Seed','2025-11-14',3.7,'Galion.exe, Kima Ventures','https://www.eu-startups.com/2025/11/with-300k-add-to-cart-events-paris-based-dialog-secures-e3-7-million-round-to-scale-its-ai-shopping-agent/'),
    S('MuchBetter.ai','IA formation commerciale','Seed','2025-11-15',4,'Educapital, Astorya VC, Antler','https://app.fundz.net/fundings/muchbetter-ai-funding-round-dafadc'),
    S('Annette','Medtech / obésité','Seed','2025-12-04',2,'Redstone, Ring Capital, AFI Ventures','https://app.fundz.net/fundings/annette-funding-round-54edb1'),
    S('Lucis','Santé préventive','Seed','2025-12-10',7.2,'General Catalyst, Y Combinator, Kima Ventures','https://www.eu-startups.com/2025/12/french-preventive-healthcare-startup-lucis-raises-e7-2-million-from-general-catalyst-y-combinator-others/'),
  ];
  const tasks=[
    {id:uid(),t:'Définir la thèse France : critères seed / A, tickets 250 k€–5 M€, co-financement avec le tour',d:addD(0),done:false},
    {id:uid(),t:'Lister 30 partners VC seed / A à rencontrer en janvier',d:addD(2),done:false},
    {id:uid(),t:'Préparer le one-pager Actyus France (en anglais)',d:addD(4),done:false},
    {id:uid(),t:'Qualifier les 5 start-up les mieux notées du radar',d:addD(5),done:false},
  ];
  const goals={meetings:12,deals:4,ts:1};
  return {contacts,deals,startups,tasks,goals,sim:null,pf:null};
}
let DB=JSON.parse(localStorage.getItem(KEY)||'null')||seed();
const save=()=>localStorage.setItem(KEY,JSON.stringify(DB));
save();

// ===== Utilitaires =====
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const eur=(v,d=1)=>(v==null||isNaN(v))?'—':v.toLocaleString('fr-FR',{maximumFractionDigits:d})+' M€';
const pct=(v,d=1)=>(v==null||isNaN(v))?'—':(v*100).toLocaleString('fr-FR',{maximumFractionDigits:d})+' %';
const fdate=s=>s?new Date(s).toLocaleDateString('fr-FR',{day:'2-digit',month:'short'}):'';
const monthsSince=s=>(TODAY-new Date(s))/(30.44*864e5);
let charts=[];const killCharts=()=>{charts.forEach(c=>c.destroy());charts=[]};
let view='home';
function go(v){view=v;document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));killCharts();R[v]();window.scrollTo(0,0)}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.v));

function modal(html,onSave){$('#mbody').innerHTML=html+`<div class="bar" style="margin:16px 0 0;justify-content:flex-end"><button class="btn sec" id="mx">Annuler</button>${onSave?'<button class="btn" id="ms">Enregistrer</button>':''}</div>`;$('#modal').hidden=false;$('#mx').onclick=()=>$('#modal').hidden=true;if(onSave)$('#ms').onclick=()=>{onSave();$('#modal').hidden=true;save();go(view)}}
const fval=id=>document.getElementById(id).value;

// ===== Radar : scoring =====
function radarScore(s){
  const m=monthsSince(s.date);
  const peak=s.stage==='Série A'?24:18;
  let t=Math.max(0,60*Math.exp(-((m-peak)**2)/(2*6**2)));
  let a=(s.amt>=1.5&&s.amt<=12)?20:(s.amt>12?10:5);
  const v=TOPVC.some(x=>(s.inv||'').toLowerCase().includes(x.toLowerCase()))?20:5;
  return Math.round(t+a+v);
}
const nextWindow=s=>{const d=new Date(s.date);d.setMonth(d.getMonth()+(s.stage==='Série A'?24:18));return d};

// ===== Accueil =====
const R={};
R.home=()=>{
  const active=DB.deals.filter(d=>!['Signé','Perdu'].includes(d.stage));
  const pipe=active.reduce((a,d)=>a+(+d.debt||0),0);
  const ts=DB.deals.filter(d=>['Term sheet','Comité'].includes(d.stage)).length;
  const signed=DB.deals.filter(d=>d.stage==='Signé').reduce((a,d)=>a+(+d.debt||0),0);
  // tâches auto + manuelles
  const auto=[...DB.contacts.filter(c=>c.nextDate&&c.next).map(c=>({src:'Contact',t:`${c.org}${c.name?' · '+c.name:''} — ${c.next}`,d:c.nextDate})),
    ...DB.deals.filter(d=>d.nextDate&&d.next&&!['Signé','Perdu'].includes(d.stage)).map(d=>({src:'Dossier',t:`${d.company} — ${d.next}`,d:d.nextDate}))];
  const due=[...DB.tasks.filter(t=>!t.done).map(t=>({...t,src:'Tâche'})),...auto].sort((a,b)=>a.d.localeCompare(b.d));
  const todayISO=iso(TODAY);
  const late=due.filter(x=>x.d<todayISO).length, today=due.filter(x=>x.d===todayISO).length;
  const hot=[...DB.startups].map(s=>({...s,sc:radarScore(s)})).sort((a,b)=>b.sc-a.sc).slice(0,5);
  const vcA=DB.contacts.filter(c=>c.type==='vc'&&c.prio==='A'&&!c.last).slice(0,5);
  const byStage=STAGES.map(s=>DB.deals.filter(d=>d.stage===s).length);
  const tot=byStage.reduce((a,b)=>a+b,0)||1;
  const g=DB.goals;const met=DB.contacts.filter(c=>c.last&&(TODAY-new Date(c.last))/864e5<=30).length;
  $('#main').innerHTML=`
  <h1>Bonjour Edouard</h1>
  <p class="sub">${TODAY.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · ${today} action(s) aujourd'hui${late?`, <b class="bad">${late} en retard</b>`:''}</p>
  <div class="grid g4">
    <div class="panel kpi"><div class="l">Dossiers actifs</div><div class="v">${active.length}</div><div class="d">${ts} en term sheet / comité</div></div>
    <div class="panel kpi"><div class="l">Dette en pipeline</div><div class="v">${eur(pipe)}</div><div class="d">Signé : ${eur(signed)}</div></div>
    <div class="panel kpi"><div class="l">Contacts vus (30 j)</div><div class="v">${met}<span style="font-size:14px;color:var(--mute)"> / ${g.meetings}</span></div><div class="d">Objectif mensuel de rendez-vous</div></div>
    <div class="panel kpi"><div class="l">Réseau</div><div class="v">${DB.contacts.length}</div><div class="d">${DB.contacts.filter(c=>c.type==='vc').length} VC · ${DB.startups.length} start-up au radar</div></div>
  </div>
  <div class="grid g2" style="margin-top:16px">
    <div class="panel"><div class="bar" style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">À faire</h2><button class="btn sm" id="addT">+ Tâche</button></div>
      <div id="tl">${due.slice(0,12).map(x=>`<div class="task">${x.src==='Tâche'?`<input type="checkbox" data-t="${x.id}">`:`<span class="tag">${x.src}</span>`}<span>${esc(x.t)}</span><span class="when ${x.d<todayISO?'late':''}">${x.d===todayISO?'Aujourd\'hui':fdate(x.d)}</span></div>`).join('')||'<p class="note">Rien de prévu. Ajoutez une tâche ou une prochaine action dans le CRM.</p>'}</div></div>
    <div class="panel"><h2>Pipeline par étape</h2>
      <div class="stagebar">${byStage.map((n,i)=>n?`<div style="width:${n/tot*100}%;background:${STAGE_COL[i]}"></div>`:'').join('')}</div>
      <div class="legend">${STAGES.map((s,i)=>`<span><i style="background:${STAGE_COL[i]}"></i>${s} ${byStage[i]}</span>`).join('')}</div>
      <h2 style="margin-top:20px">Radar : à approcher en priorité</h2>
      <table>${hot.map(s=>`<tr><td><b>${esc(s.name)}</b><br><small style="color:var(--mute)">${esc(s.sector)}</small></td><td class="num">${eur(s.amt)}<br><small style="color:var(--mute)">${s.stage} · ${fdate(s.date)} ${new Date(s.date).getFullYear()}</small></td><td><span class="tag ${s.sc>=70?'hot':'warm'}">${s.sc}</span></td></tr>`).join('')}</table>
      <button class="lnk" onclick="go('radar')" style="margin-top:8px">Voir tout le radar →</button>
    </div>
  </div>
  <div class="grid g2" style="margin-top:16px">
    <div class="panel"><h2>VC prioritaires jamais rencontrés</h2>
      ${vcA.map(c=>`<div class="task"><span><b>${esc(c.org)}</b> <small style="color:var(--mute)">${esc(c.focus)}</small></span><span class="when">${esc(c.next||'')}</span></div>`).join('')||'<p class="note">Tous les VC prioritaires ont été rencontrés.</p>'}
    </div>
    <div class="panel"><h2>Objectifs du mois</h2>
      <div class="form">
        <label>Rendez-vous<input type="number" id="gm" value="${g.meetings}"></label>
        <label>Nouveaux dossiers<input type="number" id="gd" value="${g.deals}"></label>
        <label>Term sheets<input type="number" id="gt" value="${g.ts}"></label>
      </div>
      <p class="note">Règle du bureau : chaque dossier doit avoir un VC lead identifié et un tour equity en cours. Pas de bridge.</p>
    </div>
  </div>`;
  document.querySelectorAll('[data-t]').forEach(c=>c.onchange=()=>{DB.tasks.find(t=>t.id===c.dataset.t).done=true;save();R.home()});
  ['gm','gd','gt'].forEach((id,i)=>$('#'+id).onchange=e=>{DB.goals[['meetings','deals','ts'][i]]=+e.target.value;save();R.home()});
  $('#addT').onclick=()=>modal(`<h2>Nouvelle tâche</h2><div class="form"><label class="full">Tâche<input id="tt"></label><label>Échéance<input type="date" id="td" value="${todayISO}"></label></div>`,()=>DB.tasks.push({id:uid(),t:fval('tt'),d:fval('td'),done:false}));
};

// ===== CRM contacts =====
let crmF={q:'',type:'',sort:'org'};
R.crm=()=>{
  let L=DB.contacts.filter(c=>(!crmF.type||c.type===crmF.type)&&(JSON.stringify(c).toLowerCase().includes(crmF.q.toLowerCase())));
  L.sort((a,b)=>String(a[crmF.sort]||'~').localeCompare(String(b[crmF.sort]||'~')));
  $('#main').innerHTML=`<h1>Contacts</h1><p class="sub">VC, prêteurs, banques, investisseurs et intermédiaires. Les prochaines actions datées remontent sur l'accueil.</p>
  <div class="bar"><input id="q" placeholder="Rechercher…" value="${esc(crmF.q)}" style="flex:1;max-width:320px">
  <select id="ty"><option value="">Tous les types</option>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${crmF.type===k?'selected':''}>${v}</option>`).join('')}</select>
  <button class="btn" id="add">+ Contact</button></div>
  <div class="panel tw"><table><thead><tr>${[['org','Organisation'],['name','Personne'],['type','Type'],['prio','Prio'],['focus','Focus'],['last','Dernier échange'],['nextDate','Prochaine action']].map(([k,l])=>`<th data-s="${k}">${l}${crmF.sort===k?' ↓':''}</th>`).join('')}<th></th></tr></thead>
  <tbody>${L.map(c=>`<tr><td><b>${esc(c.org)}</b>${typeof FICHES!=="undefined"&&FICHES[c.org]?`<br><button class="lnk" onclick="fiF.q=${esc(JSON.stringify(c.org))};go('fiches')">Fiche →</button>`:""}</td><td>${esc(c.name)}<br><small style="color:var(--mute)">${esc(c.role)}</small></td><td><span class="tag ${c.type}">${TYPES[c.type]}</span></td><td class="num">${c.prio}</td><td>${esc(c.focus)}</td><td class="num">${fdate(c.last)}</td><td>${esc(c.next)}${c.nextDate?`<br><small class="num ${c.nextDate<iso(TODAY)?'bad':''}">${fdate(c.nextDate)}</small>`:''}</td><td style="white-space:nowrap"><button class="lnk" data-e="${c.id}">Modifier</button> · <button class="lnk" data-m="${c.id}">Vu aujourd'hui</button></td></tr>`).join('')}</tbody></table></div>`;
  $('#q').oninput=e=>{crmF.q=e.target.value;R.crm();const q=$('#q');q.focus();q.setSelectionRange(q.value.length,q.value.length)};
  $('#ty').onchange=e=>{crmF.type=e.target.value;R.crm()};
  document.querySelectorAll('th[data-s]').forEach(t=>t.onclick=()=>{crmF.sort=t.dataset.s;R.crm()});
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{DB.contacts.find(c=>c.id===b.dataset.m).last=iso(TODAY);save();R.crm()});
  document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>editContact(DB.contacts.find(c=>c.id===b.dataset.e)));
  $('#add').onclick=()=>editContact(null);
};
function editContact(c){
  const n=!c;c=c||{id:uid(),type:'vc',org:'',name:'',role:'',email:'',focus:'',last:'',next:'',nextDate:'',notes:'',prio:'B'};
  modal(`<h2>${n?'Nouveau contact':esc(c.org)}</h2><div class="form">
  <label>Organisation<input id="c_org" value="${esc(c.org)}"></label>
  <label>Type<select id="c_type">${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${c.type===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <label>Personne<input id="c_name" value="${esc(c.name)}"></label><label>Rôle<input id="c_role" value="${esc(c.role)}"></label>
  <label>E-mail / LinkedIn<input id="c_email" value="${esc(c.email)}"></label><label>Priorité<select id="c_prio">${['A','B','C'].map(p=>`<option ${c.prio===p?'selected':''}>${p}</option>`).join('')}</select></label>
  <label>Focus<input id="c_focus" value="${esc(c.focus)}"></label><label>Dernier échange<input type="date" id="c_last" value="${c.last}"></label>
  <label>Prochaine action<input id="c_next" value="${esc(c.next)}"></label><label>Date<input type="date" id="c_nextDate" value="${c.nextDate}"></label>
  <label class="full">Notes<textarea id="c_notes">${esc(c.notes)}</textarea></label></div>
  ${n?'':'<button class="lnk bad" id="del" style="margin-top:10px">Supprimer ce contact</button>'}`,()=>{
    ['org','type','name','role','email','prio','focus','last','next','nextDate','notes'].forEach(k=>c[k]=fval('c_'+k));if(n)DB.contacts.push(c)});
  if(!n)$('#del').onclick=()=>{DB.contacts=DB.contacts.filter(x=>x.id!==c.id);save();$('#modal').hidden=true;go('crm')};
}

// ===== Dossiers (kanban) =====
R.deals=()=>{
  $('#main').innerHTML=`<h1>Dossiers</h1><p class="sub">Chaque dossier = un tour equity en cours + une ligne de dette Actyus placée au closing. Glissez les cartes entre les étapes.</p>
  <div class="bar"><button class="btn" id="add">+ Dossier</button><span class="note" style="margin:0">Dette totale en cours : <b class="num">${eur(DB.deals.filter(d=>!['Signé','Perdu'].includes(d.stage)).reduce((a,d)=>a+(+d.debt||0),0))}</b></span></div>
  <div class="kanban">${STAGES.map((s,i)=>{const L=DB.deals.filter(d=>d.stage===s);return `<div class="col" data-st="${s}"><h3><span><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${STAGE_COL[i]};margin-right:6px"></i>${s}</span><span class="num">${L.length}</span></h3>
  ${L.map(d=>`<div class="dcard" draggable="true" data-d="${d.id}"><b>${esc(d.company)}</b><small>${esc(d.round)} · lead ${esc(d.lead||'à identifier')}</small><div class="num" style="margin-top:6px;font-size:12px">Equity ${eur(+d.equity)} · Dette <b>${eur(+d.debt)}</b></div>${d.next?`<small>→ ${esc(d.next)} ${fdate(d.nextDate)}</small>`:''}</div>`).join('')}</div>`}).join('')}</div>`;
  document.querySelectorAll('.dcard').forEach(c=>{c.ondragstart=e=>e.dataTransfer.setData('id',c.dataset.d);c.onclick=()=>editDeal(DB.deals.find(d=>d.id===c.dataset.d))});
  document.querySelectorAll('.col').forEach(col=>{col.ondragover=e=>{e.preventDefault();col.classList.add('drop')};col.ondragleave=()=>col.classList.remove('drop');col.ondrop=e=>{DB.deals.find(d=>d.id===e.dataTransfer.getData('id')).stage=col.dataset.st;save();R.deals()}});
  $('#add').onclick=()=>editDeal(null);
};
function editDeal(d,pre){
  const n=!d;d=d||Object.assign({id:uid(),company:'',round:'Seed',lead:'',equity:'',debt:'',stage:'Sourcing',next:'',nextDate:'',notes:''},pre||{});
  const warn=+d.debt&&+d.equity&&(+d.debt/+d.equity>0.5);
  modal(`<h2>${n?'Nouveau dossier':esc(d.company)}</h2><div class="form">
  <label>Start-up<input id="d_company" value="${esc(d.company)}"></label>
  <label>Tour<select id="d_round">${['Seed','Série A'].map(r=>`<option ${d.round===r?'selected':''}>${r}</option>`).join('')}</select></label>
  <label>VC lead du tour<input id="d_lead" value="${esc(d.lead)}"></label>
  <label>Étape<select id="d_stage">${STAGES.map(s=>`<option ${d.stage===s?'selected':''}>${s}</option>`).join('')}</select></label>
  <label>Tour equity (M€)<input type="number" step="0.1" id="d_equity" value="${d.equity}"></label>
  <label>Dette Actyus (M€, 0,25–5)<input type="number" step="0.05" id="d_debt" value="${d.debt}"></label>
  <label>Prochaine action<input id="d_next" value="${esc(d.next)}"></label><label>Date<input type="date" id="d_nextDate" value="${d.nextDate}"></label>
  <label class="full">Notes (KPI, burn, ARR, cap table…)<textarea id="d_notes">${esc(d.notes)}</textarea></label></div>
  ${warn?'<p class="note bad">Attention : dette supérieure à 50 % du tour equity.</p>':''}
  <p class="note">Ticket Actyus : 250 k€ à 5 M€, au closing du tour, aux côtés des VC.</p>
  ${n?'':'<button class="lnk" id="simd">Simuler ce dossier →</button> · <button class="lnk bad" id="del">Supprimer</button>'}`,()=>{
    ['company','round','lead','stage','equity','debt','next','nextDate','notes'].forEach(k=>d[k]=fval('d_'+k));
    const dv=+d.debt; if(dv&&(dv<0.25||dv>5)) d.notes=(d.notes||'')+(d.notes?'\n':'')+'[Hors ticket 0,25–5 M€]';
    if(n)DB.deals.push(d)});
  if(!n){$('#del').onclick=()=>{DB.deals=DB.deals.filter(x=>x.id!==d.id);save();$('#modal').hidden=true;go('deals')};
    $('#simd').onclick=()=>{$('#modal').hidden=true;DB.sim=Object.assign(simDefaults(),DB.sim||{},{E:+d.equity||5,D:+d.debt||1,name:d.company});save();go('sim')}}
}

// ===== Radar =====
let radTab='st';
R.radar=()=>{
  const L=DB.startups.map(s=>({...s,sc:radarScore(s),m:monthsSince(s.date),w:nextWindow(s)})).sort((a,b)=>b.sc-a.sc);
  // VC à appeler : comptés par présence dans le radar
  const cnt={};L.forEach(s=>(s.inv||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(v=>{cnt[v]=cnt[v]||{n:0,co:[],sc:0};cnt[v].n++;cnt[v].co.push(s.name);cnt[v].sc+=s.sc}));
  const vcs=Object.entries(cnt).sort((a,b)=>b[1].sc-a[1].sc);
  $('#main').innerHTML=`<h1>Radar</h1><p class="sub">Start-up françaises dont la prochaine levée approche (score = temps écoulé depuis le dernier tour, taille du tour, qualité des VC), et VC à appeler pour entrer dans leurs tours.</p>
  <div class="tabs"><button data-tab="st" class="${radTab==='st'?'on':''}">Start-up (${L.length})</button><button data-tab="vc" class="${radTab==='vc'?'on':''}">VC à appeler (${vcs.length})</button></div>
  <div id="rb"></div>`;
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{radTab=b.dataset.tab;R.radar()});
  if(radTab==='st'){
    $('#rb').innerHTML=`<div class="bar"><button class="btn" id="add">+ Start-up</button><span class="note" style="margin:0">Fenêtre estimée : dernier seed + 18 mois, dernière Série A + 24 mois. Données amorcées depuis des levées 2025 publiques, à vérifier.</span></div>
    <div class="panel tw"><table><thead><tr><th>Score</th><th>Start-up</th><th>Dernier tour</th><th>Il y a</th><th>Fenêtre estimée</th><th>Investisseurs</th><th>Statut</th><th></th></tr></thead><tbody>
    ${L.map(s=>`<tr><td><span class="score"><i style="width:${s.sc*.5}px"></i><b class="num">${s.sc}</b></span></td><td><b>${esc(s.name)}</b><br><small style="color:var(--mute)">${esc(s.sector)}</small></td><td class="num">${s.stage}<br>${eur(+s.amt)} · ${fdate(s.date)} ${new Date(s.date).getFullYear()}</td><td class="num">${Math.round(s.m)} mois</td><td class="num ${s.w<TODAY?'bad':''}">${s.w.toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}</td><td style="max-width:240px">${esc(s.inv)}</td>
    <td><select data-st="${s.id}">${['À qualifier','Contacté','En discussion','Pas maintenant','Écarté'].map(o=>`<option ${s.status===o?'selected':''}>${o}</option>`).join('')}</select></td>
    <td style="white-space:nowrap"><button class="lnk" data-cv="${s.id}">→ Dossier</button>${s.src?` · <a class="lnk" href="${esc(s.src)}" target="_blank" rel="noopener">Source</a>`:''} · <button class="lnk" data-ed="${s.id}">Modifier</button></td></tr>`).join('')}</tbody></table></div>`;
    document.querySelectorAll('[data-st]').forEach(x=>x.onchange=()=>{DB.startups.find(s=>s.id===x.dataset.st).status=x.value;save()});
    document.querySelectorAll('[data-cv]').forEach(x=>x.onclick=()=>{const s=DB.startups.find(q=>q.id===x.dataset.cv);editDeal(null,{company:s.name,round:s.stage==='Seed'||s.stage==='Pre-seed'?'Série A':'Série A',lead:(s.inv||'').split(',')[0],notes:`Dernier tour : ${s.stage} ${s.amt} M€ (${s.date}) — ${s.inv}`,next:'Appeler le lead du dernier tour',nextDate:addD(2)});view='deals'});
    document.querySelectorAll('[data-ed]').forEach(x=>x.onclick=()=>editStartup(DB.startups.find(s=>s.id===x.dataset.ed)));
    $('#add').onclick=()=>editStartup(null);
  } else {
    const inCrm=o=>DB.contacts.find(c=>c.org.toLowerCase()===o.toLowerCase());
    $('#rb').innerHTML=`<p class="note" style="margin-top:0">Classement par score cumulé des start-up du radar qu'ils détiennent : ce sont eux qui structureront les prochains tours.</p>
    <div class="panel tw"><table><thead><tr><th>VC</th><th>Score cumulé</th><th>Participations au radar</th><th>CRM</th><th></th></tr></thead><tbody>
    ${vcs.map(([v,o])=>{const c=inCrm(v);return `<tr><td><b>${esc(v)}</b>${TOPVC.includes(v)?' <span class="tag inv">Prioritaire</span>':''}</td><td class="num">${o.sc}</td><td>${o.co.map(esc).join(', ')}</td><td>${c?`<span class="tag vc">${c.last?'Vu le '+fdate(c.last):'À rencontrer'}</span>`:'<span class="tag">Absent</span>'}</td><td>${c?'':`<button class="lnk" data-addvc="${esc(v)}">+ Ajouter au CRM</button>`}</td></tr>`}).join('')}</tbody></table></div>`;
    document.querySelectorAll('[data-addvc]').forEach(b=>b.onclick=()=>{const v=b.dataset.addvc;DB.contacts.push({id:uid(),type:'vc',org:v,name:'',role:'Partner',email:'',focus:'',last:'',next:`Présenter Actyus : dette au closing des tours de ${cnt[v].co.join(', ')}`,nextDate:addD(3),notes:'',prio:'A'});save();R.radar()});
  }
};
function editStartup(s){
  const n=!s;s=s||{id:uid(),name:'',sector:'',stage:'Seed',date:iso(TODAY),amt:'',inv:'',src:'',status:'À qualifier'};
  modal(`<h2>${n?'Nouvelle start-up':esc(s.name)}</h2><div class="form">
  <label>Nom<input id="s_name" value="${esc(s.name)}"></label><label>Secteur<input id="s_sector" value="${esc(s.sector)}"></label>
  <label>Dernier tour<select id="s_stage">${['Pre-seed','Seed','Série A'].map(r=>`<option ${s.stage===r?'selected':''}>${r}</option>`).join('')}</select></label>
  <label>Date<input type="date" id="s_date" value="${s.date}"></label><label>Montant (M€)<input type="number" step="0.1" id="s_amt" value="${s.amt}"></label>
  <label>Source (URL)<input id="s_src" value="${esc(s.src)}"></label><label class="full">Investisseurs (séparés par des virgules)<input id="s_inv" value="${esc(s.inv)}"></label></div>
  ${n?'':'<button class="lnk bad" id="del">Supprimer</button>'}`,()=>{['name','sector','stage','date','amt','src','inv'].forEach(k=>s[k]=fval('s_'+k));s.amt=+s.amt;if(n)DB.startups.push(s)});
  if(!n)$('#del').onclick=()=>{DB.startups=DB.startups.filter(x=>x.id!==s.id);save();$('#modal').hidden=true;go('radar')};
}

// ===== Finance =====
function irrMonthly(cf){let lo=-0.3,hi=0.5;const npv=r=>cf.reduce((a,c,i)=>a+c/Math.pow(1+r,i),0);if(npv(lo)*npv(hi)>0)return NaN;for(let k=0;k<200;k++){const m=(lo+hi)/2;(npv(m)>0)?lo=m:hi=m}return (lo+hi)/2}
const annual=r=>Math.pow(1+r,12)-1;
function schedule(D,rate,io,term){const out=[];let bal=D;const amort=term>io?D/(term-io):0;for(let m=1;m<=term;m++){const int=bal*rate/12;const p=m>io?Math.min(amort,bal):0;out.push({m,int,p,bal});bal-=p}return out}
const simDefaults=()=>({name:'',C:1.5,B:0.35,P:20,E:6,D:1.5,f0:0.7,rate:0.11,io:12,term:36,fee:0.015,w:0.10,X:150,H:5});
const SL=[['C','Trésorerie actuelle (M€)',0,20,0.1],['B','Burn mensuel (M€)',0.05,3,0.05],['P','Pré-money (M€)',2,200,1],['E','Tour equity (M€)',0.5,40,0.5],['D','Dette Actyus (M€)',0.25,5,0.05],['f0','Fondateurs avant le tour',0.2,1,0.01,1],['rate','Taux d\'intérêt annuel',0.06,0.18,0.0025,1],['io','Différé (mois, intérêts seuls)',0,24,1],['term','Durée totale (mois)',18,60,1],['fee','Frais d\'arrangement',0,0.04,0.0025,1],['w','Couverture BSA (% de la dette)',0,0.3,0.01,1],['X','Valeur de sortie (M€)',10,2000,10],['H','Horizon de sortie (ans)',2,10,1]];
function runway(cash,B,sched){let m=0;while(cash>0&&m<120){const s=sched?sched[m]:null;cash-=B+(s?s.int+s.p:0);if(cash>=0)m++;else break}return m}
R.sim=()=>{
  const S=DB.sim=Object.assign(simDefaults(),DB.sim||{});save();
  $('#main').innerHTML=`<h1>Simulation de financement${S.name?' — '+esc(S.name):''}</h1><p class="sub">Tour equity seul, tour equity + dette Actyus au closing, ou tour equity agrandi pour la même trésorerie.</p>
  <div class="grid two">
    <div class="panel sliders" id="sl">${SL.map(([k,l,mn,mx,st,isPct])=>`<div class="sl"><label>${l}<b id="v_${k}"></b></label><input type="range" min="${mn}" max="${mx}" step="${st}" value="${S[k]}" data-k="${k}"></div>`).join('')}
      <button class="btn sec" id="rst">Réinitialiser</button></div>
    <div class="grid" style="align-content:start">
      <div class="grid g4" id="kp"></div>
      <div class="panel"><h2>Comparaison des scénarios</h2><div class="cmp" id="cmp"></div></div>
      <div class="grid g2"><div class="panel"><h2>Trésorerie mensuelle</h2><div class="chart"><canvas id="ch1"></canvas></div></div>
      <div class="panel"><h2>Échéancier de la dette</h2><div class="chart"><canvas id="ch2"></canvas></div></div></div>
      <div class="panel"><h2>Rendement prêteur</h2><div id="lend"></div><p class="note">TRI calculé sur flux mensuels : décaissement net des frais, intérêts, amortissement, puis BSA valorisés au prorata de la valeur de sortie. Les BSA sont exprimés en % du capital au prix du tour.</p></div>
    </div></div>`;
  const fmt=(k,v)=>{const s=SL.find(x=>x[0]===k);return s[5]?pct(v,2):(['io','term'].includes(k)?v+' mois':k==='H'?v+' ans':eur(v,2))};
  const calc=()=>{
    SL.forEach(([k])=>$('#v_'+k).textContent=fmt(k,S[k]));
    const {C,B,P,E,D,f0,rate,io,term,fee,w,X,H}=S;
    const sch=schedule(D,rate,io,term);
    const post=P+E, newInv=E/post;
    const wPct=w*D/(post+w*D);
    const rA=runway(C+E,B), rB=runway(C+E+D*(1-fee),B,sch), rC=runway(C+E+D,B);
    const fA=f0*P/post, fB=fA*(1-wPct), fC=f0*P/(P+E+D);
    const intTot=sch.reduce((a,s)=>a+s.int,0);
    const exitM=H*12;
    const cf=[-D*(1-fee)];for(let m=1;m<=Math.max(term,exitM);m++){const s=sch[m-1];cf.push((s?s.int+s.p:0)+(m===exitM?wPct*X:0))}
    const cf0=[-D*(1-fee),...sch.map(s=>s.int+s.p)];
    const irr=annual(irrMonthly(cf)), irr0=annual(irrMonthly(cf0));
    const moic=cf.slice(1).reduce((a,b)=>a+b,0)/(D*(1-fee));
    const valF_A=fA*X,valF_B=fB*X,valF_C=fC*X;
    $('#kp').innerHTML=`
      <div class="panel kpi"><div class="l">Runway gagné avec la dette</div><div class="v good">+${rB-rA} mois</div><div class="d">${rA} → ${rB} mois</div></div>
      <div class="panel kpi"><div class="l">Dilution économisée</div><div class="v good">${pct(fB-fC,2)}</div><div class="d">vs tour equity de ${eur(E+D)}</div></div>
      <div class="panel kpi"><div class="l">TRI prêteur</div><div class="v">${pct(irr)}</div><div class="d">${pct(irr0)} hors BSA</div></div>
      <div class="panel kpi"><div class="l">Ratio dette / equity</div><div class="v ${D/E>0.5?'bad':''}">${pct(D/E,0)}</div><div class="d">${D/E>0.5?'Au-delà de 50 % du tour':'Dans la norme (≤ 50 %)'}</div></div>`;
    $('#cmp').innerHTML=`<div class="h"></div><div class="h n">Equity seul</div><div class="h n">Equity + dette</div>
      ${[['Trésorerie levée',eur(E,2),eur(E+D*(1-fee),2)],['Runway',rA+' mois',rB+' mois'],['Nouveaux investisseurs',pct(newInv),pct(newInv*(1-wPct))],['BSA prêteur','—',pct(wPct,2)],['Fondateurs après tour',pct(fA),pct(fB)],['Coût cash de la dette','—',eur(intTot+fee*D,2)],['Valeur fondateurs à la sortie',eur(valF_A,0),eur(valF_B,0)]].map(r=>`<div>${r[0]}</div><div class="n">${r[1]}</div><div class="n">${r[2]}</div>`).join('')}
      <div style="grid-column:1/-1;padding-top:14px" class="note">Alternative sans dette pour la même trésorerie (tour equity de ${eur(E+D)}) : fondateurs à ${pct(fC)}, valeur à la sortie ${eur(valF_C,0)}. Gain fondateurs avec la dette : <b class="${valF_B>valF_C?'good':'bad'}">${eur(valF_B-valF_C,1)}</b>.</div>`;
    $('#lend').innerHTML=`<div class="cmp" style="grid-template-columns:1.3fr 1fr"><div>Décaissé net</div><div class="n">${eur(D*(1-fee),2)}</div><div>Intérêts totaux</div><div class="n">${eur(intTot,2)}</div><div>Valeur des BSA à la sortie</div><div class="n">${eur(wPct*X,2)}</div><div>Multiple (MOIC)</div><div class="n">${moic.toFixed(2)}x</div><div>TRI annualisé</div><div class="n">${pct(irr)}</div></div>`;
    // charts
    const n=Math.min(60,Math.max(rB,rA)+6);const cA=[],cB=[];let a=C+E,b=C+E+D*(1-fee);
    for(let m=0;m<=n;m++){cA.push(+a.toFixed(2));cB.push(+b.toFixed(2));a-=B;const s=sch[m];b-=B+(s?s.int+s.p:0)}
    killCharts();
    charts.push(new Chart($('#ch1'),{type:'line',data:{labels:[...Array(n+1).keys()],datasets:[{label:'Equity seul',data:cA,borderColor:'#9aa3ad',pointRadius:0,borderWidth:2},{label:'Equity + dette',data:cB,borderColor:'#1f5c4a',pointRadius:0,borderWidth:2}]},options:copts('M€','Mois')}));
    charts.push(new Chart($('#ch2'),{type:'bar',data:{labels:sch.map(s=>s.m),datasets:[{label:'Intérêts',data:sch.map(s=>+(s.int*1000).toFixed(0)),backgroundColor:'#b4532a'},{label:'Amortissement',data:sch.map(s=>+(s.p*1000).toFixed(0)),backgroundColor:'#1f5c4a'}]},options:{...copts('k€','Mois'),scales:{x:{stacked:true,grid:{display:false},title:{display:true,text:'Mois'}},y:{stacked:true,title:{display:true,text:'k€'}}}}}));
  };
  document.querySelectorAll('#sl input').forEach(i=>i.oninput=()=>{S[i.dataset.k]=+i.value;save();calc()});
  $('#rst').onclick=()=>{DB.sim=null;save();R.sim()};
  calc();
};
function copts(y,x){return{responsive:true,maintainAspectRatio:false,animation:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{family:'General Sans'}}}},scales:{x:{grid:{display:false},title:{display:true,text:x},ticks:{maxTicksLimit:12}},y:{title:{display:true,text:y}}}}}

// ===== Portefeuille =====
const pfDefaults=()=>({F:50,ticket:1.5,years:3,rate:0.11,fee:0.015,io:12,term:36,w:0.10,def:0.12,rec:0.35,wHit:0.25,wMult:4,mgmt:0.02});
const PSL=[['F','Taille du véhicule France (M€)',10,300,5],['ticket','Ticket moyen (M€)',0.25,5,0.05],['years','Période d\'investissement (ans)',1,5,1],['rate','Taux d\'intérêt',0.06,0.18,0.0025,1],['fee','Frais d\'arrangement',0,0.04,0.0025,1],['io','Différé (mois)',0,24,1],['term','Durée (mois)',18,60,1],['w','Couverture BSA',0,0.3,0.01,1],['def','Taux de défaut (dossiers)',0,0.4,0.01,1],['rec','Taux de recouvrement',0,1,0.05,1],['wHit','Dossiers avec BSA gagnants',0,0.6,0.01,1],['wMult','Multiple moyen des BSA gagnants',1,20,0.5],['mgmt','Frais de gestion annuels',0,0.03,0.0025,1]];
R.pf=()=>{
  const S=DB.pf=Object.assign(pfDefaults(),DB.pf||{});save();
  $('#main').innerHTML=`<h1>Modèle de portefeuille</h1><p class="sub">Véhicule venture debt France : déploiement, pertes, rendement cash et upside des BSA.</p>
  <div class="grid two">
    <div class="panel sliders" id="sl">${PSL.map(([k,l,mn,mx,st])=>`<div class="sl"><label>${l}<b id="v_${k}"></b></label><input type="range" min="${mn}" max="${mx}" step="${st}" value="${S[k]}" data-k="${k}"></div>`).join('')}<button class="btn sec" id="rst">Réinitialiser</button></div>
    <div class="grid" style="align-content:start"><div class="grid g4" id="kp"></div>
      <div class="panel"><h2>Flux cumulés du véhicule</h2><div class="chart"><canvas id="ch1"></canvas></div></div>
      <div class="grid g2"><div class="panel"><h2>Décomposition des retours</h2><div class="chart" style="height:240px"><canvas id="ch2"></canvas></div></div>
      <div class="panel"><h2>Sensibilité du TRI net au taux de défaut</h2><div class="chart" style="height:240px"><canvas id="ch3"></canvas></div></div></div>
      <p class="note">Hypothèses : dossiers déployés uniformément sur la période ; un dossier en défaut rembourse normalement jusqu'au mois 18, puis le recouvrement s'applique au capital restant ; BSA valorisés à la sortie, 5 ans après le décaissement (couverture × ticket × multiple). Modèle déterministe en espérance, hors recyclage.</p>
    </div></div>`;
  const run=(P)=>{
    const n=Math.max(1,Math.floor(P.F/P.ticket));const months=P.years*12;const T=months+Math.max(P.term,60)+1;
    const flow=new Array(T).fill(0);let I=0,Rc=0,Rw=0,L=0,Fees=0;
    const sch=schedule(P.ticket,P.rate,P.io,P.term);
    for(let k=0;k<n;k++){const t0=Math.round(k*months/n);
      flow[t0]-=P.ticket*(1-P.fee);
      for(const s of sch){const m=t0+s.m;
        const perf=(1-P.def)*(s.int+s.p);
        const dflt=s.m<=18?P.def*(s.int+s.p):0;
        flow[m]+=perf+dflt;I+=(1-P.def)*s.int+(s.m<=18?P.def*s.int:0);}
      const bal18=sch[Math.min(18,sch.length)-1];const out18=bal18?bal18.bal-bal18.p:0;
      const rec=P.def*out18*P.rec;flow[Math.min(t0+24,T-1)]+=rec;Rc+=rec;L+=P.def*out18*(1-P.rec);
      const wv=P.wHit*P.w*P.ticket*P.wMult;flow[Math.min(t0+60,T-1)]+=wv;Rw+=wv;Fees+=P.ticket*P.fee}
    const net=flow.slice();for(let y=0;y<Math.ceil((months+P.term)/12);y++)net[y*12]-=P.mgmt*P.F;
    const dep=n*P.ticket*(1-P.fee);const ret=flow.reduce((a,b)=>a+b,0)+dep;
    return {n,flow,net,I,Rc,Rw,L,Fees,dep,irr:annual(irrMonthly(flow)),irrN:annual(irrMonthly(net)),moic:(ret)/(dep)};
  };
  const calc=()=>{
    PSL.forEach(([k,,,,,p])=>$('#v_'+k).textContent=p?pct(S[k],2):(['io','term'].includes(k)?S[k]+' mois':k==='years'?S[k]+' ans':k==='wMult'?S[k]+'x':eur(S[k],2)));
    const r=run(S);
    $('#kp').innerHTML=`<div class="panel kpi"><div class="l">Nombre de dossiers</div><div class="v">${r.n}</div><div class="d">${(r.n/S.years).toFixed(1)} par an</div></div>
      <div class="panel kpi"><div class="l">TRI brut</div><div class="v">${pct(r.irr)}</div><div class="d">Net de frais de gestion : ${pct(r.irrN)}</div></div>
      <div class="panel kpi"><div class="l">Multiple brut</div><div class="v">${r.moic.toFixed(2)}x</div><div class="d">Sur capital décaissé</div></div>
      <div class="panel kpi"><div class="l">Pertes en capital</div><div class="v bad">${eur(r.L)}</div><div class="d">${pct(r.L/r.dep)} du décaissé</div></div>`;
    let c=0,cg=[];const lab=[];for(let m=0;m<r.flow.length;m++){c+=r.flow[m];if(m%3===0){cg.push(+c.toFixed(2));lab.push(m)}}
    let c2=0,cn=[];for(let m=0;m<r.net.length;m++){c2+=r.net[m];if(m%3===0)cn.push(+c2.toFixed(2))}
    killCharts();
    charts.push(new Chart($('#ch1'),{type:'line',data:{labels:lab,datasets:[{label:'Brut',data:cg,borderColor:'#1f5c4a',pointRadius:0,borderWidth:2,fill:{target:'origin',above:'rgba(31,92,74,.08)',below:'rgba(166,61,61,.08)'}},{label:'Net de frais',data:cn,borderColor:'#b4532a',pointRadius:0,borderWidth:2,borderDash:[5,4]}]},options:copts('M€ cumulés','Mois')}));
    charts.push(new Chart($('#ch2'),{type:'bar',data:{labels:['Retours'],datasets:[{label:'Capital remboursé',data:[+(r.dep-r.L+ r.Fees - r.Fees).toFixed(1)],backgroundColor:'#9bb3c9'},{label:'Intérêts',data:[+r.I.toFixed(1)],backgroundColor:'#1f5c4a'},{label:'BSA',data:[+r.Rw.toFixed(1)],backgroundColor:'#b4532a'},{label:'Pertes',data:[-r.L.toFixed(1)],backgroundColor:'#a63d3d'}]},options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10}}},scales:{x:{stacked:true,title:{display:true,text:'M€'}},y:{stacked:true,grid:{display:false}}}}}));
    const ds=[0,.05,.1,.15,.2,.25,.3,.35,.4];
    charts.push(new Chart($('#ch3'),{type:'line',data:{labels:ds.map(d=>Math.round(d*100)+' %'),datasets:[{label:'TRI net',data:ds.map(d=>+(run({...S,def:d}).irrN*100).toFixed(1)),borderColor:'#15202b',pointRadius:3,borderWidth:2}]},options:copts('TRI net (%)','Taux de défaut')}));
  };
  document.querySelectorAll('#sl input').forEach(i=>i.oninput=()=>{S[i.dataset.k]=+i.value;save();calc()});
  $('#rst').onclick=()=>{DB.pf=null;save();R.pf()};
  calc();
};


// ===== Fiches acteurs =====
let fiF={q:'',type:''};
R.fiches=()=>{
  const L=Object.values(FICHES).filter(f=>(!fiF.type||f.type===fiF.type)&&JSON.stringify(f).toLowerCase().includes(fiF.q.toLowerCase())).sort((a,b)=>a.org.localeCompare(b.org));
  const crm=o=>DB.contacts.find(c=>c.org.toLowerCase()===o.toLowerCase());
  const host=u=>{try{return new URL(u).hostname.replace('www.','')}catch(e){return u}};
  $('#main').innerHTML=`<h1>Fiches acteurs</h1><p class="sub">Thèse, pourquoi les appeler, décideurs avec LinkedIn et contacts publics. Fiches compilées le 27 déc. 2026 à partir de sources web et d'index de profils : à vérifier avant tout envoi.</p>
  <div class="bar"><input id="q" placeholder="Rechercher un acteur, une personne, un secteur…" value="${esc(fiF.q)}" style="flex:1;max-width:360px">
  <select id="ty"><option value="">Tous les types</option>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${fiF.type===k?'selected':''}>${v}</option>`).join('')}</select><span class="note" style="margin:0">${L.length} fiches</span></div>
  <div class="grid g2">${L.map(f=>{const c=crm(f.org);return `<div class="panel fiche">
    <div class="bar" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">${esc(f.org)} <span class="tag ${f.type}">${TYPES[f.type]}</span></h2>${f.website?`<a class="lnk" href="${esc(f.website)}" target="_blank" rel="noopener">${esc(host(f.website))} ↗</a>`:''}</div>
    <div class="fl">Thèse</div><p>${esc(f.these)}</p>
    ${f.deals_recents?`<div class="fl">Opérations récentes</div><p>${esc(f.deals_recents)}</p>`:''}
    <div class="fl">Pourquoi les appeler</div><p class="why">${esc(f.rationnel)}</p>
    <div class="fl">Décideurs</div>${f.people.length?f.people.map(p=>`<div class="pp"><div><b>${esc(p.name)}</b><small>${esc(p.role)}</small></div><a class="lnk" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></div>`).join(''):'<p class="note" style="margin:0">Aucun décideur identifié de façon fiable : à chercher sur le site du fonds.</p>'}
    ${f.emails_publics.length?`<div class="fl">E-mails publics</div><p>${f.emails_publics.map(e=>`<a class="lnk" href="mailto:${esc(e)}">${esc(e)}</a>`).join(' · ')}</p>`:''}
    <div class="bar" style="margin:12px 0 0;justify-content:space-between">${c?`<span class="tag vc">Dans le CRM${c.last?' · vu le '+fdate(c.last):''}</span>`:`<button class="btn sm" data-add="${esc(f.org)}">+ Ajouter au CRM</button>`}
    <details><summary class="lnk">Sources (${f.sources.length})</summary>${f.sources.map(s=>`<div><a class="lnk" href="${esc(s)}" target="_blank" rel="noopener">${esc(host(s))}</a></div>`).join('')}</details></div>
  </div>`}).join('')}</div>`;
  $('#q').oninput=e=>{fiF.q=e.target.value;R.fiches();const q=$('#q');q.focus();q.setSelectionRange(q.value.length,q.value.length)};
  $('#ty').onchange=e=>{fiF.type=e.target.value;R.fiches()};
  document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const f=FICHES[b.dataset.add];DB.contacts.push({id:uid(),type:f.type,org:f.org,name:f.people[0]?.name||'',role:f.people[0]?.role||'',email:f.people[0]?.linkedin||'',focus:'',last:'',next:'Premier contact',nextDate:addD(3),notes:f.rationnel,prio:'B'});save();R.fiches()});
};
// ===== Export / import =====
$('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(DB,null,2)],{type:'application/json'}));a.download='actyus-france-'+iso(TODAY)+'.json';a.click()};
$('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{DB=JSON.parse(t);save();go(view)}catch(err){modal('<h2>Fichier invalide</h2><p>Le JSON n\'a pas pu être lu.</p>')}})};
$('#modal').onclick=e=>{if(e.target.id==='modal')$('#modal').hidden=true};
go(R[location.hash.slice(1)]?location.hash.slice(1):'home');




