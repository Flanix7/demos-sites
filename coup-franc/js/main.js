(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement,NB='\u00a0';
var JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
var MOIS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
var eur=function(n){return n.toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+NB+'€'};
var hm=function(m){m=m%1440;var h=Math.floor(m/60),mn=m%60;return h+NB+'h'+(mn?(mn<10?' 0':' ')+mn:'').replace(' ','')};
var pad=function(n){return (n<10?'0':'')+n};

/* thème + menu */
$('#theme').addEventListener('click',function(){
  var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('cf-theme',root.dataset.theme)}catch(e){}
});
var burger=$('#burger'),nav=$('#nav');
function closeNav(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu')}
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o));burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
$$('a',nav).forEach(function(a){a.addEventListener('click',closeNav)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
var top=$('#top');addEventListener('scroll',function(){top.classList.toggle('is-scrolled',scrollY>10)},{passive:true});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.reveal').forEach(function(el){io.observe(el)})}else $$('.reveal').forEach(function(el){el.classList.add('in')});

/* horaires (minutes depuis minuit, fermeture > 1440 = après minuit) */
var HOURS={0:[600,1200],1:null,2:[600,1380],3:[600,1380],4:[600,1380],5:[600,1500],6:[600,1500]};
var HH={2:[1080,1200],3:[1080,1200],4:[1080,1200],5:[1080,1200]};
function status(now){
  var d=now.getDay(),m=now.getHours()*60+now.getMinutes(),y=(d+6)%7;
  if(HOURS[y]&&HOURS[y][1]>1440&&m<HOURS[y][1]-1440)return {open:true,txt:'Ouvert · ferme à '+hm(HOURS[y][1])};
  var h=HOURS[d];
  if(h&&m>=h[0]&&m<h[1])return {open:true,txt:'Ouvert · ferme à '+hm(h[1])};
  if(h&&m<h[0])return {open:false,txt:'Ouvre à '+hm(h[0])};
  for(var i=1;i<8;i++){var n=(d+i)%7;if(HOURS[n])return {open:false,txt:'Fermé · ouvre '+(i===1?'demain':JOURS[n])+' '+hm(HOURS[n][0])}}
}
function hhStatus(now){
  var d=now.getDay(),m=now.getHours()*60+now.getMinutes(),h=HH[d];
  if(h&&m>=h[0]&&m<h[1])return {on:true,txt:'En cours · jusqu’à 20'+NB+'h'};
  if(h&&m<h[0]){var r=h[0]-m;return {on:false,txt:'Dans '+(r>=60?Math.floor(r/60)+NB+'h'+pad(r%60):r+NB+'min')}}
  for(var i=1;i<8;i++){var n=(d+i)%7;if(HH[n])return {on:false,txt:(i===1?'Demain':JOURS[n].replace(/^./,function(c){return c.toUpperCase()}))+' dès 18'+NB+'h'}}
}
var tr=$('#hours tr[data-d="'+new Date().getDay()+'"]');if(tr)tr.classList.add('is-today');

/* matchs : programme d'exemple généré à partir de la date du jour */
var ICONS={
 foot:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M16 9l6 4-2 7h-8l-2-7z" fill="currentColor"/></svg>',
 rugby:'<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="16" rx="13" ry="8" transform="rotate(-35 16 16)" fill="#b5651d" stroke="currentColor" stroke-width="2"/><path d="M12 20l8-8M13 15l4 4M15 13l4 4" stroke="#fff" stroke-width="1.6"/></svg>',
 hand:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#f2c230" stroke="currentColor" stroke-width="2"/><path d="M5 13c6 3 16 3 22 0M7 22c5-4 13-4 18 0" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
 velo:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="8" cy="21" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="21" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 21l5-9h8l3 9M13 12l3 9h-8M19 8h4" stroke="currentColor" stroke-width="2" fill="none"/></svg>'
};
var LABEL={foot:'Football',rugby:'Rugby',hand:'Handball',velo:'Cyclisme'};
var TEMPLATE={
 2:[{s:'foot',t:1260,c:'Coupe d’Europe',n:'Soirée de coupe d’Europe',big:true}],
 3:[{s:'foot',t:1260,c:'Coupe d’Europe',n:'Soirée de coupe d’Europe · deuxième soir'}],
 4:[{s:'hand',t:1200,c:'Championnat de France',n:'Le match du jeudi'}],
 5:[{s:'foot',t:1245,c:'Ligue 2',n:'L’affiche du vendredi soir'}],
 6:[{s:'rugby',t:990,c:'Top 14',n:'Le multiplex de l’après-midi'},{s:'foot',t:1260,c:'Ligue 1',n:'Le match du samedi soir',big:true}],
 0:[{s:'velo',t:840,c:'Classique sur route',n:'L’arrivée en direct, café en terrasse'},{s:'foot',t:900,c:'Ligue 1',n:'Le multiplex du dimanche'},{s:'foot',t:1245,c:'Ligue 1',n:'L’affiche du dimanche soir',big:true,late:true}]
};
function buildFixtures(now){
  var out=[],base=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  for(var i=0;i<14;i++){
    var day=new Date(base.getTime()+i*864e5),list=TEMPLATE[day.getDay()]||[];
    list.forEach(function(f){var start=new Date(day.getTime()+f.t*6e4);if(start.getTime()+105*6e4>now.getTime())out.push({s:f.s,c:f.c,n:f.n,big:f.big,late:f.late,start:start,today:i===0,live:start<=now})});
  }
  return out;
}
var fixtures=buildFixtures(new Date()),sport='tout';
function whenTxt(f){var t=new Date(),dd=Math.round((new Date(f.start.getFullYear(),f.start.getMonth(),f.start.getDate())-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);
  return dd===0?'Aujourd’hui':dd===1?'Demain':JOURS[f.start.getDay()]+' '+f.start.getDate()+' '+MOIS[f.start.getMonth()]}
function renderFixtures(){
  var list=fixtures.filter(function(f){return sport==='tout'||f.s===sport}).slice(0,10),ol=$('#fixtures');
  if(!list.length){ol.innerHTML='<li class="empty">Pas de '+LABEL[sport].toLowerCase()+' au programme ces deux prochaines semaines.</li>';return}
  ol.innerHTML=list.map(function(f,i){
    return '<li class="fx'+(f.today?' is-today':'')+(f.big?' is-big':'')+'" data-sport="'+f.s+'">'+
    '<div class="fx__when"><small>'+whenTxt(f)+'</small><strong>'+pad(f.start.getHours())+':'+pad(f.start.getMinutes())+'</strong></div>'+
    '<div class="fx__ico">'+ICONS[f.s]+'</div>'+
    '<div class="fx__what"><h3>'+LABEL[f.s]+' · '+f.c+'</h3><p>'+f.n+'</p><div class="fx__badges">'+(f.live?'<span class="badge badge--son">En ce moment</span>':'')+(f.big?'<span class="badge badge--son">Son à fond</span>':'<span class="badge">Son coupé</span>')+'<span class="badge">Salle + terrasse</span>'+(f.late?'<span class="badge">Ouvert jusqu’à la fin du match</span>':'')+'</div></div>'+
    '<button type="button" class="fx__ics" data-i="'+fixtures.indexOf(f)+'">+ Mon agenda</button></li>';
  }).join('');
}
$('#sportChips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;sport=b.dataset.sport;$$('.chip',this).forEach(function(c){var on=c===b;c.classList.toggle('is-on',on);c.setAttribute('aria-pressed',String(on))});renderFixtures()});
function icsDate(d){return d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())+'T'+pad(d.getUTCHours())+pad(d.getUTCMinutes())+'00Z'}
function download(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
$('#fixtures').addEventListener('click',function(e){var b=e.target.closest('.fx__ics');if(!b)return;var f=fixtures[+b.dataset.i];
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Le Coup Franc//demo//FR','BEGIN:VEVENT','UID:'+Date.now()+'@lecoupfranc.example','DTSTAMP:'+icsDate(new Date()),'DTSTART:'+icsDate(f.start),'DTEND:'+icsDate(new Date(f.start.getTime()+120*6e4)),'SUMMARY:'+LABEL[f.s]+' au Coup Franc – '+f.c,'LOCATION:Le Coup Franc\\, 8 rue du Vieux-Pont\\, Machecoul-Saint-Même','END:VEVENT','END:VCALENDAR'].join('\r\n');
  download('match-coup-franc.ics',ics,'text/calendar');b.textContent='Ajouté ✓';
});
renderFixtures();

/* tableau du jour */
function tick(){
  var now=new Date(),s=status(now),h=hhStatus(now),o=$('#openNow'),hh=$('#hhNow');
  o.textContent=s.txt;o.classList.toggle('is-off',!s.open);hh.textContent=h.txt;hh.classList.toggle('is-off',!h.on);
  var next=fixtures.filter(function(f){return f.start>now})[0];
  if(next){$('#nextMatch').textContent=LABEL[next.s]+' · '+whenTxt(next)+' '+pad(next.start.getHours())+':'+pad(next.start.getMinutes());
    var r=Math.max(0,Math.floor((next.start-now)/1000)),dd=Math.floor(r/86400);r%=86400;
    $('#countdown').textContent=(dd?dd+'j ':'')+pad(Math.floor(r/3600))+':'+pad(Math.floor(r%3600/60))+':'+pad(r%60);}
  return h.on;
}
var hhOn=tick();setInterval(tick,1000);

/* carte des boissons */
var CARTE=[
 {id:'pression',nom:'Pressions',items:[['Blonde de soif','4,5 % · légère et fraîche',[2.8,5.5],[2.3,4.5]],['Blanche','5 % · agrumes, coriandre',[3.2,6],[2.7,5]],['Ambrée de la brasserie du coin','6 % · caramel, pain grillé',[3.5,6.8],[3,5.8]],['Panaché ou monaco','limonade ou sirop grenadine',[2.8,5.5],[2.3,4.5]]],unit:['demi','pinte']},
 {id:'aperos',nom:'Apéros',items:[['Muscadet au verre','12 cl · Pays nantais',[3.2]],['Kir','vin blanc, cassis ou mûre',[3.5]],['Pastis','2 cl, carafe d’eau fraîche',[3]],['Pineau des Charentes','6 cl',[4]],['Planche apéro','charcuterie et fromage, pour 2 à 3',[12]]]},
 {id:'softs',nom:'Softs',items:[['Sirop à l’eau','une douzaine de parfums',[1.8]],['Diabolo','limonade et sirop',[2.6]],['Jus de fruits','orange, pomme, abricot',[3]],['Soda','canette ou bouteille',[3]],['Bière sans alcool','33 cl',[3.5]]]},
 {id:'chaud',nom:'Chaud',items:[['Café','expresso ou allongé',[1.6]],['Noisette ou crème','',[2]],['Chocolat chaud','au lait entier',[2.8]],['Thé ou infusion','',[2.4]],['Vin chaud','d’octobre à février',[3.5]]]}
];
var cat='pression',hhView=hhOn;
$('#hhToggle').checked=hhView;
$('#drinkTabs').innerHTML=CARTE.map(function(c,i){return '<button type="button" role="tab" id="tab-'+c.id+'" aria-selected="'+(i===0)+'" data-c="'+c.id+'">'+c.nom+'</button>'}).join('');
function renderDrinks(){
  var c=CARTE.filter(function(x){return x.id===cat})[0];$('#drinks').setAttribute('aria-labelledby','tab-'+c.id);
  $('#drinks').innerHTML=c.items.map(function(it){
    var p=it[2].map(function(v,k){var lab=c.unit?'<small> '+c.unit[k]+'</small>':'';if(hhView&&it[3])return '<s>'+eur(v)+'</s><span class="hh">'+eur(it[3][k])+'</span>'+lab;return eur(v)+lab}).join(' · ');
    return '<div class="dr"><span class="dr__n">'+it[0]+(it[1]?'<small>'+it[1]+'</small>':'')+'</span><span class="dr__dots"></span><span class="dr__p">'+p+'</span></div>'}).join('');
}
$('#drinkTabs').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('button',this).forEach(function(x){x.setAttribute('aria-selected',String(x===b))});renderDrinks()});
$('#drinkTabs').addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var bs=$$('button',this),i=bs.indexOf(document.activeElement);if(i<0)return;var n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];n.focus();n.click()});
$('#hhToggle').addEventListener('change',function(){hhView=this.checked;renderDrinks()});
renderDrinks();

/* privatisation */
var PRIX={planche:6,fut:150,location:80,seuil:300};
$$('[data-p]').forEach(function(s){s.textContent=eur(PRIX[s.dataset.p])});
var f=$('#privForm'),nb=$('#pNb'),dateIn=$('#pDate');
var tmr=new Date(Date.now()+864e5);dateIn.min=tmr.getFullYear()+'-'+pad(tmr.getMonth()+1)+'-'+pad(tmr.getDate());
function estimate(){
  var n=+nb.value,opt=0,lines=[];$('#pNbOut').textContent=n;
  if($('#oPlanche').checked){opt+=n*PRIX.planche;lines.push('Planches : '+n+' × '+eur(PRIX.planche))}
  if($('#oFut').checked){opt+=PRIX.fut;lines.push('Fût 30'+NB+'L (≈ 60 pintes) : '+eur(PRIX.fut))}
  var esp=f.querySelector('[name=espace]:checked').value,warn='';
  if(esp==='terrasse'&&dateIn.value){var mo=+dateIn.value.slice(5,7);if(mo<4||mo>9)warn='<p class="err">La terrasse est privatisable d’avril à septembre.</p>'}
  if(esp==='salle'&&n>45)warn='<p class="err">Au-delà de 45 personnes, choisissez « Tout le bar ».</p>';
  var loc=opt>=PRIX.seuil?'offerte':eur(PRIX.location)+' (offerte dès '+eur(PRIX.seuil)+' de consommations)';
  $('#estimate').innerHTML='<span>Options choisies</span><strong>'+eur(opt)+'</strong>'+(lines.length?lines.join('<br>')+'<br>':'')+'Location de l’espace : '+loc+'<br><small>Estimation indicative, hors consommations au bar.</small>'+warn;
  return {opt:opt,esp:esp,n:n,ok:!warn};
}
f.addEventListener('input',estimate);f.addEventListener('change',estimate);estimate();
function invalid(el,msg){el.classList.add('is-invalid');el.setAttribute('aria-invalid','true');var e=el.parentNode.querySelector('.err');if(!e){e=document.createElement('span');e.className='err';el.parentNode.appendChild(e)}e.textContent=msg}
function clear(el){el.classList.remove('is-invalid');el.removeAttribute('aria-invalid');var e=el.parentNode.querySelector('.err');if(e)e.remove()}
f.addEventListener('submit',function(e){
  e.preventDefault();var bad=null;[dateIn,$('#pName'),$('#pTel')].forEach(clear);
  if(!dateIn.value||dateIn.value<dateIn.min){invalid(dateIn,'Choisissez une date à partir de demain.');bad=bad||dateIn}
  if($('#pName').value.trim().length<2){invalid($('#pName'),'Indiquez votre nom.');bad=bad||$('#pName')}
  if(!$('#pTel').checkValidity()||!$('#pTel').value){invalid($('#pTel'),'Numéro au format 06 12 34 56 78.');bad=bad||$('#pTel')}
  var est=estimate();if(bad){bad.focus();return}if(!est.ok){$('#estimate').scrollIntoView({block:'center'});return}
  var d=new Date(dateIn.value+'T12:00'),ref='CF-'+Math.floor(1000+Math.random()*9000),slot=$('#pSlot').selectedOptions[0].textContent;
  $$('.priv__col',f).forEach(function(c){c.hidden=true});var done=$('#privDone');done.hidden=false;
  done.innerHTML='<h3>Demande envoyée ✓</h3><p>Merci '+$('#pName').value.trim().split(' ')[0]+' ! Demande <strong>'+ref+'</strong> : '+est.n+' personnes, '+({salle:'la salle',terrasse:'la terrasse',tout:'tout le bar'})[est.esp]+', '+JOURS[d.getDay()]+' '+d.getDate()+' '+MOIS[d.getMonth()]+', '+slot.toLowerCase()+'.</p><p>Le gérant vous rappelle sous 48'+NB+'h au '+$('#pTel').value+' pour confirmer. <em>(Démonstration : rien n’a été envoyé.)</em></p><button type="button" class="btn" id="privAgain">Faire une autre demande</button>';
  done.focus();
  $('#privAgain').addEventListener('click',function(){done.hidden=true;$$('.priv__col',f).forEach(function(c){c.hidden=false});f.reset();estimate();$('#pName').focus()});
});
})();
