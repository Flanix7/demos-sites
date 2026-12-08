(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement,NB='\u00a0';
var JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],JC=['dim','lun','mar','mer','jeu','ven','sam'];
var MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
var MC=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
var pad=function(n){return (n<10?'0':'')+n};
var eur=function(n){return n.toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+NB+'€'};
var hhmm=function(m){return pad(Math.floor(m/60)%24)+':'+pad(m%60)};
var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};

/* thème (sombre par défaut) + menu */
$('#theme').addEventListener('click',function(){var dark=root.dataset.theme!=='light';root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('ps-theme',root.dataset.theme)}catch(e){}});
var burger=$('#burger'),nav=$('#nav');
function closeNav(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu')}
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o));burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
$$('a',nav).forEach(function(a){a.addEventListener('click',closeNav)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
var top=$('#top');addEventListener('scroll',function(){top.classList.toggle('is-scrolled',scrollY>10)},{passive:true});

var HOURS={0:[960,1260],3:[1020,1440],4:[1020,1440],5:[1020,1560],6:[1020,1560]};
$$('#hours tr').forEach(function(tr){if(tr.dataset.d.split(' ').indexOf(String(new Date().getDay()))>-1)tr.classList.add('is-today')});

/* agenda d'exemple, calculé à partir d'aujourd'hui */
var BANDS=[{n:'Les Baleines Sèches',g:'Rock garage',p:'Guitares qui grattent et refrains à brailler.'},{n:'Mélusine & les Courants d’air',g:'Folk',p:'Violon, contrebasse et harmonies à trois voix.'},{n:'Fanfare du Bas-Marais',g:'Cuivres & funk',p:'Huit souffleurs, pas de micro, ça déborde sur le trottoir.'},{n:'Les Cardans Rouillés',g:'Rock instrumental',p:'Longues montées, gros ampli, bouchons d’oreille au comptoir.'}];
var QUIZ=['Quiz musical : années 80','Blind test : génériques de dessins animés','Quiz : chanson française','Blind test : rock & punk'];
var KIND={concert:'Concert',quiz:'Quiz & blind test',scene:'Scène ouverte',dj:'DJ set',jeux:'Jeux & jam'};
function build(){
  var out=[],t=new Date(),base=new Date(t.getFullYear(),t.getMonth(),t.getDate());
  for(var i=0;i<35;i++){
    var d=new Date(base.getTime()+i*864e5),w=d.getDay(),wk=Math.floor((d.getTime()/864e5+3)/7),ev=null;
    if(w===3)ev={k:'quiz',t:1230,n:QUIZ[wk%QUIZ.length],p:'Équipes de 2 à 6, inscription sur place dès 20'+NB+'h.',price:'Gratuit'};
    if(w===4)ev={k:'scene',t:1230,n:'Scène ouverte',p:'Guitare, piano et micro sur place. Trois morceaux chacun, inscription au comptoir.',price:'Entrée libre'};
    if(w===5){var b=BANDS[wk%BANDS.length];ev={k:'concert',t:1260,n:b.n,p:b.g+' · '+b.p,price:'Au chapeau'}}
    if(w===6)ev=wk%2?{k:'dj',t:1320,n:'Vinyles soul & disco',p:'DJ set aux platines du bar, piste improvisée entre les tables.',price:'Entrée libre'}:{k:'concert',t:1290,n:'Trio Zinzolin',p:'Chanson swing · contrebasse, accordéon et voix.',price:'Prix libre'};
    if(w===0)ev=d.getDate()<=7?{k:'jeux',t:990,n:'Jam acoustique',p:'Venez avec votre instrument, on cale les grilles ensemble.',price:'Entrée libre'}:{k:'jeux',t:960,n:'Après-midi jeux de société',p:'Étagère de jeux en libre-service, conseils de l’équipe.',price:'Gratuit'};
    if(ev){ev.date=d;ev.start=new Date(d.getTime()+ev.t*6e4);if(ev.start.getTime()+3*36e5>t.getTime())out.push(ev)}
  }
  return out;
}
var EVENTS=build(),kind='tout',showAll=false;
function sameDay(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
function evOn(d){return EVENTS.filter(function(e){return sameDay(e.date,d)})[0]}
function renderEvents(){
  var all=EVENTS.filter(function(e){return kind==='tout'||e.k===kind}).slice(0,9),lim=showAll||!matchMedia('(max-width: 600px)').matches?9:4,list=all.slice(0,lim);$('#moreEv').hidden=all.length<=lim;
  $('#events').innerHTML=list.map(function(e){var i=EVENTS.indexOf(e);
    return '<li class="ev ev--'+e.k+'"><div class="ev__date"><small>'+JC[e.date.getDay()]+'</small><b>'+e.date.getDate()+'</b><small>'+MC[e.date.getMonth()]+'</small></div><div><span class="ev__kind">'+KIND[e.k]+' · '+hhmm(e.t).replace(':','h')+'</span><h3>'+e.n+'</h3></div><p style="grid-column:2">'+e.p+'</p><div class="ev__foot"><span class="ev__price">'+e.price+'</span><button type="button" class="ev__book" data-i="'+i+'">Réserver ce soir-là</button></div></li>'}).join('')||'<li>Rien de prévu dans cette catégorie pour le moment.</li>';
}
$('#evChips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;kind=b.dataset.k;$$('.chip',this).forEach(function(c){c.classList.toggle('is-on',c===b);c.setAttribute('aria-pressed',String(c===b))});renderEvents()});
$('#events').addEventListener('click',function(e){var b=e.target.closest('.ev__book');if(!b)return;var ev=EVENTS[+b.dataset.i];selectDate(ev.date);$('#reserver').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(function(){var c=$('.dt[aria-checked=true]');if(c)c.focus({preventScroll:true})},450)});
$('#moreEv').addEventListener('click',function(){showAll=true;renderEvents()});
renderEvents();

/* ce soir */
(function(){var now=new Date(),h=HOURS[now.getDay()],e=evOn(now),el=$('#tonight'),m=now.getHours()*60+now.getMinutes();
  if(h&&e&&m<h[1])el.innerHTML='<b>Ce soir · '+KIND[e.k]+'</b>'+e.n+' — à partir de '+hhmm(e.t).replace(':','h')+'. '+e.price+'.';
  else{var n=EVENTS.filter(function(x){return x.date>now})[0];el.innerHTML=(h&&m>=h[0]&&m<h[1]?'<b>Ouvert en ce moment</b>':'<b>'+(h&&m<h[0]?'Ouvre à '+hhmm(h[0]).replace(':','h'):'Fermé aujourd’hui')+'</b>')+(n?'Prochain rendez-vous : '+KIND[n.k].toLowerCase()+', '+JOURS[n.date.getDay()]+' '+n.date.getDate()+' — '+n.n+'.':'')}
})();

/* pressions */
var TAPS=[
 {n:'Blonde de la côte',s:'legere',abv:4.8,c:'#f2c14e',d:'Blonde de soif, céréales et miel léger. La plus demandée en terrasse.',p:[3,5.8]},
 {n:'Blanche aux agrumes',s:'legere',abv:5,c:'#f7dc8a',d:'Trouble, zeste d’orange et coriandre, très peu d’amertume.',p:[3.2,6.2]},
 {n:'IPA du marais',s:'houblon',abv:6.2,c:'#e39b2d',d:'Houblons fruités (mangue, pin), finale bien amère.',p:[3.8,7.2]},
 {n:'Session IPA',s:'houblon',abv:4.5,c:'#edb443',d:'Tous les arômes d’une IPA, plus légère. Idéale pour durer toute la soirée.',p:[3.5,6.6]},
 {n:'Ambrée au sarrasin',s:'ronde',abv:6,c:'#b8561f',d:'Biscuitée, notes de caramel et de blé noir.',p:[3.6,6.8]},
 {n:'Stout café',s:'ronde',abv:5.8,c:'#2b1a12',d:'Noire, crémeuse, café torréfié et cacao.',p:[3.8,7.2]},
 {n:'Cidre brut du pays',s:'legere',abv:5,c:'#e8c25a',d:'Cidre fermier pression, sec et pétillant.',p:[3.2,6]},
 {n:'Blonde sans alcool',s:'sans',abv:0.4,c:'#f0c65a',d:'Tout le goût d’une blonde légère, sans l’alcool.',p:[3,5.6]}
];
var tapsEl=$('#taps');
tapsEl.innerHTML=TAPS.map(function(t,i){return '<button type="button" role="listitem" class="tap" data-i="'+i+'" style="--c:'+t.c+'" aria-label="Pression '+(i+1)+' : '+t.n+'"><span class="tap__handle"></span><span class="tap__body"></span><span class="tap__glass"></span><span class="tap__n">'+t.n+'</span></button>'}).join('');
function showTap(i){var t=TAPS[i];$$('.tap',tapsEl).forEach(function(b,k){b.classList.toggle('is-sel',k===i);b.setAttribute('aria-pressed',String(k===i))});
  var c=$('#tapCard');c.style.setProperty('--c',t.c);
  c.innerHTML='<h3>'+(i+1)+'. '+t.n+'</h3><div class="meta"><span>'+t.abv.toString().replace('.',',')+NB+'% vol.</span><span>'+({legere:'Légère',houblon:'Houblonnée',ronde:'Ronde',sans:'Sans alcool'})[t.s]+'</span><span>Brasserie partenaire (exemple)</span></div><p>'+t.d+'</p><span class="price">'+eur(t.p[0])+' le demi · '+eur(t.p[1])+' la pinte</span>';}
tapsEl.addEventListener('click',function(e){var b=e.target.closest('.tap');if(b)showTap(+b.dataset.i)});
$('#tapChips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;var s=b.dataset.s;$$('.chip',this).forEach(function(c){c.classList.toggle('is-on',c===b);c.setAttribute('aria-pressed',String(c===b))});
  $$('.tap',tapsEl).forEach(function(t,i){t.classList.toggle('is-dim',s!=='tout'&&TAPS[i].s!==s)});var f=TAPS.findIndex(function(t){return s==='tout'||t.s===s});if(f>-1)showTap(f)});
showTap(0);
$('#finder').addEventListener('submit',function(e){e.preventDefault();var fd=new FormData(this),q1=fd.get('q1'),q2=fd.get('q2'),q3=fd.get('q3'),i;
  if(q3==='non')i=7;else if(q1==='fonce')i=q2==='oui'?5:4;else i=q2==='oui'?2:0;
  showTap(i);$('#finderRes').innerHTML='On vous sert la <b>'+TAPS[i].n+'</b> (pression n°'+(i+1)+'). Dites « la '+(i+1)+' » au comptoir.';});

/* cocktails */
var CK=[['Marais Rose','Gin, sirop de fraise maison, citron, tonic',9],['Le Pont-Levis','Rhum ambré, café froid, sirop caramel au beurre salé',9.5],['Coup de Vent','Vodka, gingembre frais, citron vert, ginger beer',9],['Muscadet Spritz','Muscadet, apéritif à l’orange amère, eau pétillante',8],['Grand Lieu','Whisky, miel du coin, citron, thym',10],['Fleur de Sel','Citronnade maison, romarin, une pincée de sel',5.5,1],['Douce Vasière','Jus de pomme, cannelle, citron, ginger beer',5.5,1],['Menthe à l’Eau Pétillante','Menthe fraîche pilée, citron vert, sucre de canne, eau gazeuse',6,1]];
function renderCk(){var only=$('#mockOnly').checked;$('#cocktailList').innerHTML=CK.filter(function(c){return !only||c[3]}).map(function(c){return '<li class="ck"><h3>'+c[0]+(c[3]?'<span class="ck__zero">0,0'+NB+'%</span>':'')+'</h3><p>'+c[1]+'</p><span class="ck__p">'+eur(c[2])+'</span></li>'}).join('')}
$('#mockOnly').addEventListener('change',renderCk);renderCk();

/* réservation */
var state={date:null,time:null,n:4},datesEl=$('#dates');
var openDays=[],t0=new Date(),b0=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate());
for(var i=0;openDays.length<18&&i<40;i++){var d=new Date(b0.getTime()+i*864e5),h=HOURS[d.getDay()];if(!h)continue;if(i===0&&t0.getHours()*60+t0.getMinutes()>h[1]-120)continue;openDays.push(d)}
datesEl.innerHTML=openDays.map(function(d,i){return '<button type="button" role="radio" class="dt" aria-checked="false" data-i="'+i+'" aria-label="'+cap(JOURS[d.getDay()])+' '+d.getDate()+' '+MOIS[d.getMonth()]+(evOn(d)?', '+KIND[evOn(d).k]:'')+'"><small>'+JC[d.getDay()]+'</small><b>'+d.getDate()+'</b><small>'+MC[d.getMonth()]+'</small>'+(evOn(d)?'<i></i>':'')+'</button>'}).join('');
function selectDate(d){var i=openDays.findIndex(function(x){return sameDay(x,d)});if(i<0)return;state.date=openDays[i];state.time=null;
  $$('.dt',datesEl).forEach(function(b,k){b.setAttribute('aria-checked',String(k===i));b.tabIndex=k===i?0:-1});
  var b=$$('.dt',datesEl)[i];datesEl.scrollLeft=b.offsetLeft-datesEl.offsetLeft-20;
  var e=evOn(state.date);$('#dayEv').innerHTML=e?'Ce soir-là : <b>'+KIND[e.k]+' — '+e.n+'</b> à '+hhmm(e.t).replace(':','h')+'.'+(e.k==='concert'?' Table gardée jusqu’à 21'+NB+'h.':''):'Soirée tranquille, pas d’animation prévue.';
  var h=HOURS[state.date.getDay()],slots=[],now=new Date();for(var m=h[0];m<=h[1]-90;m+=30){if(sameDay(state.date,now)&&m<now.getHours()*60+now.getMinutes()+30)continue;slots.push(m)}
  $('#hourPick').innerHTML=slots.map(function(m){return '<button type="button" role="radio" class="hp" aria-checked="false" data-m="'+m+'">'+hhmm(m).replace(':','h')+'</button>'}).join('');
  var mo=state.date.getMonth(),cour=$('input[name=zone][value=cour]');cour.disabled=mo<3||mo>9;if(cour.disabled&&cour.checked)$('input[name=zone][value=bar]').checked=true;
  recap();}
datesEl.addEventListener('click',function(e){var b=e.target.closest('.dt');if(b)selectDate(openDays[+b.dataset.i])});
datesEl.addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();var i=openDays.findIndex(function(x){return state.date&&sameDay(x,state.date)});i=Math.max(0,Math.min(openDays.length-1,i+(e.key==='ArrowRight'?1:-1)));selectDate(openDays[i]);$$('.dt',datesEl)[i].focus()});
$('#hourPick').addEventListener('click',function(e){var b=e.target.closest('.hp');if(!b)return;state.time=+b.dataset.m;$$('.hp',this).forEach(function(x){x.setAttribute('aria-checked',String(x===b))});var er=$('#hourPick').parentNode.querySelector('.err');if(er)er.remove();recap()});
function setN(n){state.n=Math.max(1,Math.min(20,n));$('#nOut').textContent=state.n;$('#groupNote').textContent=state.n>8?'Groupe : on vous rappelle pour proposer des planches à partager.':state.n===1?'Seul·e ? Le comptoir est fait pour ça.':'';recap()}
$('#nMinus').addEventListener('click',function(){setN(state.n-1)});$('#nPlus').addEventListener('click',function(){setN(state.n+1)});
$$('input[name=zone]').forEach(function(r){r.addEventListener('change',recap)});
function zoneTxt(){return ({bar:'côté bar',scene:'mezzanine',cour:'la cour'})[$('input[name=zone]:checked').value]}
function recap(){var r=$('#recap');if(!state.date){r.innerHTML='Choisissez un jour pour commencer.';return}
  r.innerHTML='<strong>'+cap(JOURS[state.date.getDay()])+' '+state.date.getDate()+' '+MOIS[state.date.getMonth()]+'</strong>'+(state.time!=null?' à '+hhmm(state.time).replace(':','h'):' · heure à choisir')+'<br>'+state.n+' personne'+(state.n>1?'s':'')+', '+zoneTxt()}
selectDate(openDays[0]);
function invalid(el,msg){el.classList.add('is-invalid');el.setAttribute('aria-invalid','true');var e=el.parentNode.querySelector('.err');if(!e){e=document.createElement('span');e.className='err';el.parentNode.appendChild(e)}e.textContent=msg}
function clear(el){el.classList.remove('is-invalid');el.removeAttribute('aria-invalid');var e=el.parentNode.querySelector('.err');if(e)e.remove()}
function icsDate(d){return d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())+'T'+pad(d.getUTCHours())+pad(d.getUTCMinutes())+'00Z'}
$('#resaForm').addEventListener('submit',function(e){e.preventDefault();var bad=null,name=$('#rName'),tel=$('#rTel');[name,tel].forEach(clear);
  if(state.time==null){var hp=$('#hourPick').parentNode;if(!hp.querySelector('.err')){var s=document.createElement('span');s.className='err';s.textContent='Choisissez une heure d’arrivée.';hp.appendChild(s)}bad=$('.hp')}
  if(name.value.trim().length<2){invalid(name,'Indiquez un nom pour la réservation.');bad=bad||name}
  if(!tel.value||!tel.checkValidity()){invalid(tel,'Numéro au format 06 12 34 56 78.');bad=bad||tel}
  if(bad){bad.focus();return}
  var start=new Date(state.date.getTime()+state.time*6e4),ref='PAS-'+Math.floor(1000+Math.random()*9000),ev=evOn(state.date);
  $$('.resa__main,.resa__side',this).forEach(function(x){x.hidden=true});var done=$('#resaDone');done.hidden=false;
  done.innerHTML='<h3>C’est noté, '+name.value.trim().split(' ')[0]+' !</h3><p>Table pour <strong>'+state.n+'</strong>, '+zoneTxt()+', <strong>'+JOURS[state.date.getDay()]+' '+state.date.getDate()+' '+MOIS[state.date.getMonth()]+' à '+hhmm(state.time).replace(':','h')+'</strong>. Référence '+ref+'.'+(ev?' Ce soir-là : '+ev.n+'.':'')+'</p><p>Un SMS de confirmation serait envoyé au '+tel.value+'. <em>(Démonstration : rien n’a été envoyé.)</em></p><div class="btns"><button type="button" class="btn btn--pink" id="icsBtn">Ajouter à mon agenda</button><button type="button" class="btn btn--line" id="again">Nouvelle réservation</button></div>';
  done.focus();
  $('#icsBtn').addEventListener('click',function(){var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//La Pompe a Sons//demo//FR','BEGIN:VEVENT','UID:'+ref+'@pompeasons.example','DTSTAMP:'+icsDate(new Date()),'DTSTART:'+icsDate(start),'DTEND:'+icsDate(new Date(start.getTime()+3*36e5)),'SUMMARY:Table à La Pompe à Sons ('+state.n+' pers.)','LOCATION:14 rue de la Taillée\\, Machecoul-Saint-Même','END:VEVENT','END:VCALENDAR'].join('\r\n');
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='pompe-a-sons-'+ref+'.ics';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)});
  $('#again').addEventListener('click',function(){done.hidden=true;$$('.resa__main,.resa__side').forEach(function(x){x.hidden=false});name.value='';tel.value='';$('#rNote').value='';selectDate(openDays[0]);setN(4)});
});
})();
