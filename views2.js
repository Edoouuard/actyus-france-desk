// ===== Données de référence (Insights French Tech) =====
if(DB.v!==2){DB.startups=[];DB.rs={};DB.v=2;save();}
DB.rs=DB.rs||{};
function radarList(){
  const base=RADAR.map(r=>({id:r.n,name:r.n,sector:r.t,stage:r.st,date:r.d,amt:r.m,inv:r.inv,src:r.u,pitch:r.p,h:r.h,f:r.f||[],custom:false}));
  const own=(DB.startups||[]).map(s=>({...s,custom:true}));
  return [...own,...base].map(s=>({...s,status:DB.rs[s.id]||s.status||'À qualifier',sc:radarScore(s),m:monthsSince(s.date),w:nextWindow(s)}));
}
const slugT=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const hostOf=u=>{try{return new URL(u).hostname.replace('www.','')}catch(e){return u}};
FUNDS.forEach(f=>{if(f.type==='vc'&&f.seedA>=8&&!TOPVC.includes(f.n))TOPVC.push(f.n)});

// ===== Radar =====
let rf={q:'',sec:'',st:'',stat:'',min:0,n:60,tab:'st',fo:false};
R.radar=()=>{
  const all=radarList().sort((a,b)=>b.sc-a.sc);
  const secs=[...new Set(all.map(s=>s.sector).filter(Boolean))].sort();
  const L=all.filter(s=>(!rf.sec||s.sector===rf.sec)&&(!rf.st||s.stage===rf.st)&&(!rf.stat||s.status===rf.stat)&&(!rf.fo||(s.f&&s.f.length))&&s.sc>=rf.min&&(!rf.q||slugT(s.name+' '+s.inv+' '+(s.pitch||'')+' '+(s.f||[]).map(p=>p.n).join(' ')).includes(slugT(rf.q))));
  const cnt={};all.filter(s=>s.sc>=60&&s.status!=='Écarté').forEach(s=>(s.inv||'').split(',').map(x=>x.trim()).filter(x=>x&&!/angel/i.test(x)).forEach(v=>{cnt[v]=cnt[v]||{n:0,co:[],sc:0};cnt[v].n++;cnt[v].co.push(s.name);cnt[v].sc+=s.sc}));
  const vcs=Object.entries(cnt).sort((a,b)=>b[1].sc-a[1].sc).slice(0,150);
  $('#main').innerHTML=`<h1>Radar</h1><p class="sub">${all.length} start-up françaises dont le dernier tour (pre-seed, seed ou Série A) date de moins de 30 mois (les plus récentes sont à suivre pour leur tour suivant), d'après Insights French Tech (données au ${fdate(DATA_DATE)} 2026). Les sociétés qui ont relevé depuis sortent automatiquement du radar.</p>
  <div class="tabs"><button data-tab="st" class="${rf.tab==='st'?'on':''}">Start-up (${L.length})</button><button data-tab="fo" class="${rf.tab==='fo'?'on':''}">Fondateurs (${all.reduce((a,s)=>a+((s.f||[]).length),0)})</button><button data-tab="vc" class="${rf.tab==='vc'?'on':''}">VC à appeler (${vcs.length})</button></div><div id="rb"></div>`;
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{rf.tab=b.dataset.tab;R.radar()});
  if(rf.tab==='fo'){
    const P=all.filter(s=>s.f&&s.f.length&&s.status!=='Écarté').flatMap(s=>s.f.map(p=>({...p,s})));
    $('#rb').innerHTML=`<p class="note" style="margin-top:0">Fondateurs et CEO actuels des start-up du radar les mieux notées (profils LinkedIn rapprochés de la société), triés par score. À contacter quand leur prochain tour equity se prépare.</p>
    <div class="panel tw"><table><thead><tr><th>Fondateur</th><th>Start-up</th><th>Dernier tour</th><th>Fenêtre</th><th>Score</th><th></th></tr></thead><tbody>
    ${P.slice(0,rf.n).map(p=>`<tr><td><b>${esc(p.n)}</b><br><small style="color:var(--mute)">${esc(p.r)}${p.b?' · '+esc(p.b):''}</small></td><td><b>${esc(p.s.name)}</b> <span class="tag">${esc(p.s.sector||'')}</span><br><small style="color:var(--mute)">${esc((p.s.pitch||'').slice(0,110))}</small></td><td class="num" style="white-space:nowrap">${p.s.stage} · ${eur(+p.s.amt)}<br><small>${esc((p.s.inv||'').split(',').slice(0,2).join(','))}</small></td><td class="num">${p.s.w.toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}</td><td class="num">${p.s.sc}</td><td style="white-space:nowrap">${p.u?`<a class="lnk" href="${esc(p.u)}" target="_blank" rel="noopener">LinkedIn ↗</a>`:(p.src?`<a class="lnk" href="${esc(p.src)}" target="_blank" rel="noopener">Source ↗</a>`:'')} · <button class="lnk" data-fc="${esc(p.s.id)}|${esc(p.n)}">+ CRM</button></td></tr>`).join('')}</tbody></table></div>
    ${P.length>rf.n?`<div class="bar" style="margin-top:12px"><button class="btn sec" id="more">Afficher plus (${P.length-rf.n})</button></div>`:''}`;
    if($('#more'))$('#more').onclick=()=>{rf.n+=60;R.radar()};
    document.querySelectorAll('[data-fc]').forEach(b=>b.onclick=()=>{const [id,n]=b.dataset.fc.split('|');const s=all.find(x=>x.id===id),p=s.f.find(x=>x.n===n);DB.contacts.push({id:uid(),type:'inv',org:s.name,name:p.n,role:p.r+' (fondateur)',email:p.u,focus:s.sector,last:'',next:'Premier échange : préparation du prochain tour',nextDate:addD(5),notes:`${s.pitch||''} Dernier tour : ${s.stage} ${s.amt} M€ (${s.date}), ${s.inv}`,prio:s.sc>=80?'A':'B'});b.outerHTML='<span class="tag vc">CRM</span>';save()});
    return;
  }
  if(rf.tab==='vc'){
    const inCrm=o=>DB.contacts.find(c=>c.org.toLowerCase()===o.toLowerCase());
    const fi=o=>FUNDS.find(f=>f.n.toLowerCase()===o.toLowerCase());
    $('#rb').innerHTML=`<p class="note" style="margin-top:0">VC au capital des start-up du radar ayant un score d'au moins 60 : ce sont eux qui structureront leurs prochains tours.</p>
    <div class="panel tw"><table><thead><tr><th>VC</th><th>Score cumulé</th><th>Start-up au radar</th><th>Contact</th><th></th></tr></thead><tbody>
    ${vcs.map(([v,o])=>{const c=inCrm(v),f=fi(v);const p=f&&f.people[0];return `<tr><td><b>${esc(v)}</b>${f?`<br><small style="color:var(--mute)">${esc(f.lib)} · ${f.nb||0} deals</small>`:''}</td><td class="num">${o.sc}</td><td style="max-width:320px">${o.co.slice(0,8).map(esc).join(', ')}${o.co.length>8?` +${o.co.length-8}`:''}</td><td>${p?`<a class="lnk" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${esc(p.name)}</a><br><small style="color:var(--mute)">${esc(p.role)}</small>`:'<small style="color:var(--mute)">—</small>'}</td><td style="white-space:nowrap">${f?`<button class="lnk" data-fi="${esc(f.n)}">Fiche</button> · `:''}${c?'<span class="tag vc">CRM</span>':`<button class="lnk" data-addvc="${esc(v)}">+ CRM</button>`}</td></tr>`}).join('')}</tbody></table></div>`;
    document.querySelectorAll('[data-fi]').forEach(b=>b.onclick=()=>{fiF.q=b.dataset.fi;go('fiches')});
    document.querySelectorAll('[data-addvc]').forEach(b=>b.onclick=()=>{const v=b.dataset.addvc,f=fi(v),p=f&&f.people[0];DB.contacts.push({id:uid(),type:f?f.type:'vc',org:v,name:p?p.name:'',role:p?p.role:'Partner',email:p?p.linkedin:'',focus:f?(f.tags||[]).join(', '):'',last:'',next:`Présenter Actyus : dette au closing des tours de ${cnt[v].co.slice(0,3).join(', ')}`,nextDate:addD(3),notes:f?f.rat:'',prio:'A'});save();R.radar()});
    return;
  }
  const S=L.slice(0,rf.n);
  $('#rb').innerHTML=`<div class="bar"><input id="rq" placeholder="Start-up, investisseur, mot-clé…" value="${esc(rf.q)}" style="flex:1;max-width:280px">
  <select id="rsec"><option value="">Tous secteurs</option>${secs.map(s=>`<option ${rf.sec===s?'selected':''}>${esc(s)}</option>`).join('')}</select>
  <select id="rst"><option value="">Tous stades</option>${['Pre-seed','Seed','Série A'].map(s=>`<option ${rf.st===s?'selected':''}>${s}</option>`).join('')}</select>
  <select id="rstat"><option value="">Tous statuts</option>${['À qualifier','Contacté','En discussion','Pas maintenant','Écarté'].map(s=>`<option ${rf.stat===s?'selected':''}>${s}</option>`).join('')}</select>
  <select id="rmin">${[0,50,60,70,80].map(v=>`<option value="${v}" ${rf.min==v?'selected':''}>Score ≥ ${v}</option>`).join('')}</select>
  <label style="font-size:13px;display:flex;gap:6px;align-items:center"><input type="checkbox" id="rfo" ${rf.fo?'checked':''}>Avec fondateurs</label><button class="btn" id="add">+ Start-up</button></div>
  <p class="note" style="margin-top:0">Score sur 100 : proximité de la fenêtre de levée (seed + 18 mois, Série A + 24 mois), taille du dernier tour (1,5 à 12 M€) et présence d'un VC actif en seed / A.</p>
  <div class="panel tw"><table><thead><tr><th>Score</th><th>Start-up</th><th>Dernier tour</th><th>Fenêtre</th><th>Investisseurs</th><th>Statut</th><th></th></tr></thead><tbody>
  ${S.map(s=>`<tr><td><span class="score"><i style="width:${s.sc*.4}px"></i><b class="num">${s.sc}</b></span></td>
  <td style="max-width:320px"><b>${esc(s.name)}</b> <span class="tag">${esc(s.sector||'')}</span><br><small style="color:var(--mute)">${esc(s.pitch||'')}</small>${s.h&&s.h.length?`<br><small>Avant : ${esc(s.h.join(' · '))}</small>`:''}${s.f&&s.f.length?`<div class="fo">${s.f.map(p=>`${p.u?`<a class="lnk" href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.n)}</a>`:`<b>${esc(p.n)}</b>`} <small>${esc(p.r)}</small>`).join(' · ')}</div>`:''}</td>
  <td class="num" style="white-space:nowrap">${s.stage}<br>${eur(+s.amt)} · ${new Date(s.date).toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}<br><small style="color:var(--mute)">il y a ${Math.round(s.m)} mois</small></td>
  <td class="num ${s.w<TODAY?'bad':''}" style="white-space:nowrap">${s.w.toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}</td>
  <td style="max-width:220px;font-size:12px">${esc(s.inv||'—')}</td>
  <td><select data-st="${esc(s.id)}">${['À qualifier','Contacté','En discussion','Pas maintenant','Écarté'].map(o=>`<option ${s.status===o?'selected':''}>${o}</option>`).join('')}</select></td>
  <td style="white-space:nowrap"><button class="lnk" data-cv="${esc(s.id)}">→ Dossier</button>${s.src?` · <a class="lnk" href="${esc(s.src)}" target="_blank" rel="noopener">Source</a>`:''}</td></tr>`).join('')}</tbody></table></div>
  ${L.length>rf.n?`<div class="bar" style="margin-top:12px"><button class="btn sec" id="more">Afficher plus (${L.length-rf.n} restantes)</button></div>`:''}`;
  const rer=()=>{rf.n=60;R.radar()};
  $('#rq').onchange=e=>{rf.q=e.target.value;rer()};
  $('#rsec').onchange=e=>{rf.sec=e.target.value;rer()};$('#rst').onchange=e=>{rf.st=e.target.value;rer()};
  $('#rstat').onchange=e=>{rf.stat=e.target.value;rer()};$('#rmin').onchange=e=>{rf.min=+e.target.value;rer()};
  if($('#more'))$('#more').onclick=()=>{rf.n+=60;R.radar()};
  $('#rfo').onchange=e=>{rf.fo=e.target.checked;rer()};
  document.querySelectorAll('[data-st]').forEach(x=>x.onchange=()=>{DB.rs[x.dataset.st]=x.value;save()});
  document.querySelectorAll('[data-cv]').forEach(x=>x.onclick=()=>{const s=all.find(q=>q.id===x.dataset.cv);DB.rs[s.id]='En discussion';save();editDeal(null,{company:s.name,round:'Série A',lead:(s.inv||'').split(',')[0],notes:`${s.pitch||''}\nDernier tour : ${s.stage} ${s.amt} M€ (${s.date}) — ${s.inv}`,next:'Appeler le lead du dernier tour',nextDate:addD(2)});view='deals'});
  $('#add').onclick=()=>editStartup(null);
};

// ===== Fiches acteurs =====
let fiF={q:'',type:'',tag:'',sort:'nb',n:40};
R.fiches=()=>{
  const tags=Object.entries(FUNDS.flatMap(f=>f.tags||[]).reduce((m,t)=>(m[t]=(m[t]||0)+1,m),{})).filter(x=>x[1]>=4).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const srt={nb:(a,b)=>(b.nb||0)-(a.nb||0),nb12:(a,b)=>(b.nb12||0)-(a.nb12||0),seedA:(a,b)=>(b.seedA||0)-(a.seedA||0),n:(a,b)=>a.n.localeCompare(b.n)};
  const L=FUNDS.filter(f=>(!fiF.type||f.type===fiF.type)&&(!fiF.tag||(f.tags||[]).includes(fiF.tag))&&(!fiF.q||slugT([f.n,f.pitch,f.these,f.lib,(f.tags||[]).join(' '),f.people.map(p=>p.name).join(' ')].join(' ')).includes(slugT(fiF.q)))).sort(srt[fiF.sort]);
  const crm=o=>DB.contacts.find(c=>c.org.toLowerCase()===o.toLowerCase());
  const S=L.slice(0,fiF.n);
  $('#main').innerHTML=`<h1>Fiches acteurs</h1><p class="sub">${FUNDS.length} acteurs de l'écosystème français : ${FUNDS.filter(f=>f.nb).length} investisseurs avec au moins 3 deals depuis 2024 dans Insights French Tech, plus les prêteurs, banques et intermédiaires. Décideurs identifiés via LinkedIn pour ${FUNDS.filter(f=>f.people.length).length} d'entre eux.</p>
  <div class="bar"><input id="q" placeholder="Fonds, personne, secteur…" value="${esc(fiF.q)}" style="flex:1;max-width:300px">
  <select id="ty"><option value="">Tous les types</option>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${fiF.type===k?'selected':''}>${v}</option>`).join('')}</select>
  <select id="tg"><option value="">Tous les tags</option>${tags.map(t=>`<option ${fiF.tag===t?'selected':''}>${esc(t)}</option>`).join('')}</select>
  <select id="so">${[['nb','Plus de deals'],['nb12','Plus actifs (12 mois)'],['seedA','Plus de seed / A'],['n','Alphabétique']].map(([k,v])=>`<option value="${k}" ${fiF.sort===k?'selected':''}>${v}</option>`).join('')}</select>
  <span class="note" style="margin:0">${L.length} fiches</span></div>
  <div class="grid g2">${S.map(f=>{const c=crm(f.n);return `<div class="panel fiche">
    <div class="bar" style="justify-content:space-between;margin-bottom:4px;align-items:flex-start"><div><h2 style="margin:0">${esc(f.n)}</h2><small style="color:var(--mute)">${esc(f.lib)}${f.pays?' · '+esc(f.pays):''}</small></div><span class="tag ${f.type}">${TYPES[f.type]}</span></div>
    <p class="pitch">${esc(f.pitch)}</p>
    <div class="chips">${(f.tags||[]).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>
    ${f.nb?`<div class="kp4"><div><b class="num">${f.nb}</b><small>deals depuis 2024</small></div><div><b class="num">${f.nb12}</b><small>sur 12 mois</small></div><div><b class="num">${f.seedA}</b><small>pre-seed à A</small></div><div><b class="num">${f.med?eur(f.med):'—'}</b><small>tour médian</small></div></div>`:''}
    <div class="fl">Thèse</div><p>${esc(f.these)}${f.td&&f.td!=='NC'?` Ticket déclaré : ${esc(f.td.replace('→',' à '))} M€.`:''}${f.pub&&f.pub.t?` Ticket public : ${f.pub.t.join(' à ')} M€ (${esc(f.pub.v)}).`:''}</p>
    ${f.veh&&f.veh.length?`<div class="fl">Véhicules</div><p>${f.veh.map(v=>`<b>${esc(v.n)}</b>${v.s?' ('+esc(v.s)+')':''}${v.t?' : '+esc(v.t):''}`).join('<br>')}</p>`:''}
    <div class="fl">Pourquoi les appeler</div><p class="why">${esc(f.rat)}</p>
    ${f.last&&f.last.length?`<div class="fl">Derniers deals</div><p class="deals">${f.last.map(d=>`${d.u?`<a class="lnk" href="${esc(d.u)}" target="_blank" rel="noopener">${esc(d.s)}</a>`:esc(d.s)} <small>${esc(d.st||'')} ${d.m?d.m+' M€':''} · ${d.d}</small>`).join(' · ')}</p>`:''}
    ${f.co&&f.co.length?`<div class="fl">Co-investisseurs fréquents</div><p>${f.co.map(esc).join(', ')}</p>`:''}
    <div class="fl">Décideurs</div>${f.people.length?f.people.map(p=>`<div class="pp"><div><b>${esc(p.name)}</b><small>${esc(p.role)}</small></div><a class="lnk" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></div>`).join(''):(f.team&&f.team.length?`<p>${f.team.slice(0,6).map(esc).join(', ')} <small style="color:var(--mute)">(équipe déclarée, LinkedIn non vérifié)</small></p>`:'<p class="note" style="margin:0">Décideurs non identifiés : voir le site.</p>')}
    <div class="bar" style="margin:12px 0 0;justify-content:space-between;gap:12px">${c?`<span class="tag vc">Dans le CRM${c.last?' · vu le '+fdate(c.last):''}</span>`:`<button class="btn sm" data-add="${esc(f.id)}">+ Ajouter au CRM</button>`}
    <span style="display:flex;gap:12px;flex-wrap:wrap">${f.web?`<a class="lnk" href="${esc(f.web)}" target="_blank" rel="noopener">${esc(hostOf(f.web))} ↗</a>`:''}${f.ift&&f.nb?`<a class="lnk" href="${esc(f.ift)}" target="_blank" rel="noopener">Insights French Tech ↗</a>`:''}${f.src?`<a class="lnk" href="${esc(f.src)}" target="_blank" rel="noopener">Source ↗</a>`:''}</span></div>
  </div>`}).join('')}</div>
  ${L.length>fiF.n?`<div class="bar" style="margin-top:14px"><button class="btn sec" id="more">Afficher plus (${L.length-fiF.n} restantes)</button></div>`:''}`;
  const rer=()=>{fiF.n=40;R.fiches()};
  $('#q').onchange=e=>{fiF.q=e.target.value;rer()};
  $('#ty').onchange=e=>{fiF.type=e.target.value;rer()};$('#tg').onchange=e=>{fiF.tag=e.target.value;rer()};$('#so').onchange=e=>{fiF.sort=e.target.value;rer()};
  if($('#more'))$('#more').onclick=()=>{fiF.n+=40;R.fiches()};
  document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const f=FUNDS.find(x=>x.id===b.dataset.add),p=f.people[0];DB.contacts.push({id:uid(),type:f.type,org:f.n,name:p?p.name:'',role:p?p.role:'',email:p?p.linkedin:'',focus:(f.tags||[]).join(', '),last:'',next:'Premier contact',nextDate:addD(3),notes:f.rat,prio:f.seedA>=8?'A':'B'});save();R.fiches()});
};

// ===== Veille : profils en construction =====
DB.vs=DB.vs||{};
let vf={q:'',st:'',sec:'',stat:'',min:0};
R.veille=()=>{
  const all=VEILLE.map(p=>({...p,k:p.linkedin||p.name,status:DB.vs[p.linkedin||p.name]||'À suivre'}));
  const secs=[...new Set(all.map(p=>p.secteur).filter(Boolean))].sort();
  const L=all.filter(p=>(!vf.st||p.stade===vf.st)&&(!vf.sec||p.secteur===vf.sec)&&(!vf.stat||p.status===vf.stat)&&p.score>=vf.min&&(!vf.q||slugT([p.name,p.headline,p.projet,p.societe,p.pedigree,p.signal].join(' ')).includes(slugT(vf.q))));
  const STAT=['À suivre','Dans mon réseau','Contacté','Écarté'];
  $('#main').innerHTML=`<h1>Veille</h1><p class="sub">${all.length} fondateurs encore en construction (stealth, société récente, cohortes EF, YC, Antler ou Station F, spin-off) détectés le ${fdate(VEILLE_DATE)} 2026 via LinkedIn et la presse. Ce sont les seed et Série A de 2027-2028 : on crée la relation maintenant, sans parler de financement tant qu'aucun tour equity ne se prépare.</p>
  <div class="bar"><input id="vq" placeholder="Nom, ex-employeur, projet…" value="${esc(vf.q)}" style="flex:1;max-width:280px">
  <select id="vst"><option value="">Tous stades</option>${['Idée / stealth','Pré-création','Société créée, pas de levée','Pre-seed levé'].map(s=>`<option ${vf.st===s?'selected':''}>${s}</option>`).join('')}</select>
  <select id="vsec"><option value="">Tous secteurs</option>${secs.map(s=>`<option ${vf.sec===s?'selected':''}>${esc(s)}</option>`).join('')}</select>
  <select id="vstat"><option value="">Tous statuts</option>${STAT.map(s=>`<option ${vf.stat===s?'selected':''}>${s}</option>`).join('')}</select>
  <select id="vmin">${[0,60,70,80].map(v=>`<option value="${v}" ${vf.min==v?'selected':''}>Score ≥ ${v}</option>`).join('')}</select><span class="note" style="margin:0">${L.length} profils</span></div>
  <div class="grid g2">${L.map(p=>`<div class="panel fiche">
    <div class="bar" style="justify-content:space-between;align-items:flex-start;margin-bottom:4px"><div><h2 style="margin:0">${esc(p.name)}</h2><small style="color:var(--mute)">${esc(p.headline)}</small></div><span class="tag ${p.score>=80?'hot':'warm'}">${p.score}</span></div>
    <div class="chips" style="margin-top:8px"><span class="chip">${esc(p.stade)}</span>${p.secteur?`<span class="chip">${esc(p.secteur)}</span>`:''}${p.lieu?`<span class="chip">${esc(p.lieu)}</span>`:''}${p.societe?`<span class="chip"><b>${esc(p.societe)}</b></span>`:''}</div>
    <div class="fl">Projet</div><p>${esc(p.projet)}</p>
    <div class="fl">Signal</div><p>${esc(p.signal)}</p>
    <div class="fl">Parcours</div><p>${esc(p.pedigree)}</p>
    <div class="fl">Pourquoi le suivre</div><p class="why">${esc(p.pourquoi)}</p>
    <div class="bar" style="margin:10px 0 0;justify-content:space-between"><select data-vs="${esc(p.k)}">${STAT.map(o=>`<option ${p.status===o?'selected':''}>${o}</option>`).join('')}</select>
    <span style="display:flex;gap:12px">${p.linkedin?`<a class="lnk" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`:''}<button class="lnk" data-vc="${esc(p.k)}">+ CRM</button></span></div>
  </div>`).join('')}</div>`;
  const rer=()=>R.veille();
  $('#vq').onchange=e=>{vf.q=e.target.value;rer()};$('#vst').onchange=e=>{vf.st=e.target.value;rer()};$('#vsec').onchange=e=>{vf.sec=e.target.value;rer()};$('#vstat').onchange=e=>{vf.stat=e.target.value;rer()};$('#vmin').onchange=e=>{vf.min=+e.target.value;rer()};
  document.querySelectorAll('[data-vs]').forEach(x=>x.onchange=()=>{DB.vs[x.dataset.vs]=x.value;save()});
  document.querySelectorAll('[data-vc]').forEach(b=>b.onclick=()=>{const p=all.find(x=>x.k===b.dataset.vc);DB.contacts.push({id:uid(),type:'inv',org:p.societe||'Stealth',name:p.name,role:'Fondateur en construction',email:p.linkedin||'',focus:p.secteur||'',last:'',next:'Créer la relation (sans parler de financement)',nextDate:addD(7),notes:`${p.projet} | ${p.signal} | ${p.pedigree}`,prio:p.score>=80?'A':'B'});DB.vs[p.k]='Dans mon réseau';save();b.outerHTML='<span class="tag vc">CRM</span>'});
};

go(R[location.hash.slice(1)]?location.hash.slice(1):'home');
