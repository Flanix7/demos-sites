(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement;
var FALLBACK={"_aide": "Ardoise du midi. Le restaurateur modifie ce fichier (ou un futur mini back-office) : un bloc par jour d'ouverture. Prix en euros.", "semaine": "Semaine d'exemple", "formules": {"plat": 15.5, "entree_plat_ou_plat_dessert": 19.5, "complete": 23.5}, "jours": {"mardi": {"entree": "Velouté de potimarron, graines torréfiées", "plat": "Merlu de la criée, beurre blanc nantais, poireaux fondants", "dessert": "Riz au lait vanille, caramel au beurre salé", "veggie": "Risotto d'épeautre aux champignons"}, "mercredi": {"entree": "Poireaux vinaigrette, œuf mollet", "plat": "Joue de porc confite au cidre, purée maison", "dessert": "Tarte fine aux pommes", "veggie": "Galette de sarrasin, chèvre et noix"}, "jeudi": {"entree": "Terrine de campagne, pickles d'oignon", "plat": "Filet de lieu jaune, mogettes au thym", "dessert": "Mousse au chocolat noir", "veggie": "Curry doux de légumes d'hiver"}, "vendredi": {"entree": "Rillettes de sardine, pain grillé", "plat": "Moules de Bouin marinières, frites fraîches", "dessert": "Gâteau nantais", "veggie": "Gratin de crozets aux légumes"}, "samedi": {"entree": "Huîtres de la baie (3 pièces)", "plat": "Canette rôtie, jus au miel, carottes du maraîcher", "dessert": "Crème brûlée à la fleur de sel", "veggie": "Tarte fine aux légumes rôtis"}}};
var JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
var MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
var eur=function(n){return n.toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' €'};

/* thème */
$('#theme').addEventListener('click',function(){
  var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme=dark?'light':'dark';
  try{localStorage.setItem('ondrelle-theme',root.dataset.theme)}catch(e){}
});
/* menu mobile */
var burger=$('#burger'),nav=$('#nav');
function closeNav(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false')}
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o))});
$$('a',nav).forEach(function(a){a.addEventListener('click',closeNav)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
var top=$('#top');addEventListener('scroll',function(){top.classList.toggle('is-scrolled',scrollY>10)},{passive:true});

/* apparition */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});$$('.reveal').forEach(function(el){io.observe(el)})}else $$('.reveal').forEach(function(el){el.classList.add('in')});

/* horaires + ouvert maintenant */
var H={0:[],1:[],2:[[720,840]],3:[[720,840]],4:[[720,840],[1155,1320]],5:[[720,840],[1155,1320]],6:[[720,840],[1155,1320]]};
function status(){
  var n=new Date(),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),el=$('#status');
  var open=H[d].some(function(r){return m>=r[0]&&m<r[1]});
  el.className='status'+(open?' open':'');
  if(open){el.textContent='Ouvert maintenant'}else{
    var next=null;for(var i=0;i<8&&!next;i++){var dd=(d+i)%7;H[dd].some(function(r){if(i>0||r[0]>m){next={i:i,d:dd,t:r[0]};return true}})}
    el.textContent=next?('Ouvre '+(next.i===0?"aujourd'hui":next.i===1?'demain':JOURS[next.d])+' à '+Math.floor(next.t/60)+'h'+(next.t%60?String(next.t%60).padStart(2,'0'):'')):'Fermé';
  }
  $$('#hours tr').forEach(function(tr){tr.classList.toggle('is-today',+tr.dataset.d===d)});
}
status();setInterval(status,60000);

/* ardoise */
function renderArdoise(data){
  var days=Object.keys(data.jours),tabs=$('#days'),board=$('#board'),today=JOURS[new Date().getDay()];
  var current=days.indexOf(today)>-1?today:days[0];
  tabs.innerHTML='';
  days.forEach(function(j){
    var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='tab-'+j;b.dataset.j=j;
    b.innerHTML=j.charAt(0).toUpperCase()+j.slice(1)+(j===today?'<small>aujourd\'hui</small>':'');
    b.addEventListener('click',function(){show(j,true)});
    b.addEventListener('keydown',function(e){var i=days.indexOf(j);if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();show(days[(i+1)%days.length],true)}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();show(days[(i-1+days.length)%days.length],true)}});
    tabs.appendChild(b);
  });
  function show(j,focus){
    var x=data.jours[j];
    $$('button',tabs).forEach(function(b){var on=b.dataset.j===j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
    board.setAttribute('aria-labelledby','tab-'+j);
    board.innerHTML='<div class="fade"><h3>Ardoise du '+j+'</h3><dl><div><dt>Entrée</dt><dd>'+x.entree+'</dd></div><div><dt>Plat</dt><dd>'+x.plat+'</dd></div><div><dt>Option végétarienne</dt><dd>'+x.veggie+'</dd></div><div><dt>Dessert</dt><dd>'+x.dessert+'</dd></div></dl></div>';
  }
  show(current);
  var f=data.formules;
  $('#formules').innerHTML='<h3>Formules du midi</h3><div><span>Plat seul</span><strong>'+eur(f.plat)+'</strong></div><div><span>Entrée + plat ou plat + dessert</span><strong>'+eur(f.entree_plat_ou_plat_dessert)+'</strong></div><div><span>Entrée, plat, dessert</span><strong>'+eur(f.complete)+'</strong></div><p class="small" style="margin:0;opacity:.9">'+data.semaine+'</p>';
  var t=data.jours[today];
  $('#heroTicket').innerHTML=t?'<span>Ardoise du '+today+'</span><strong>'+t.plat+'</strong>':'<span>Ardoise</span><strong>Fermé aujourd\'hui — rendez-vous mardi midi</strong>';
}
fetch('data/ardoise.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(renderArdoise).catch(function(){renderArdoise(FALLBACK)});

/* filtres carte */
$$('.chip').forEach(function(c){c.addEventListener('click',function(){
  $$('.chip').forEach(function(x){x.classList.toggle('is-on',x===c);x.setAttribute('aria-pressed',x===c)});
  var f=c.dataset.filter,shown=0;
  $$('#carteList li').forEach(function(li){var ok=f==='tout'||li.dataset.tags.split(' ').indexOf(f)>-1;li.classList.toggle('is-hidden',!ok);if(ok)shown++});
  $('#carteEmpty').hidden=shown>0;
})});

/* réservation */
var state={date:null,service:null,time:null,guests:2},view=new Date();view.setDate(1);
var today0=new Date();today0.setHours(0,0,0,0);
var maxDate=new Date(today0);maxDate.setDate(maxDate.getDate()+60);
var SERV={midi:{label:'Midi',days:[2,3,4,5,6],slots:['12:00','12:15','12:30','12:45','13:00','13:30']},soir:{label:'Soir',days:[4,5,6],slots:['19:15','19:30','20:00','20:30','21:00']}};
function seeded(str){var h=0;for(var i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;return h}
function isFull(dateKey,t){return seeded(dateKey+t)%5===0} /* simulation de créneaux complets */
function key(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function openDay(d){var w=d.getDay();return SERV.midi.days.indexOf(w)>-1||SERV.soir.days.indexOf(w)>-1}
function renderCal(){
  var g=$('#calGrid');g.innerHTML='';
  $('#calTitle').textContent=MOIS[view.getMonth()]+' '+view.getFullYear();
  var first=(view.getDay()+6)%7;
  for(var i=0;i<first;i++)g.appendChild(document.createElement('span'));
  var n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  for(var d=1;d<=n;d++){
    var dt=new Date(view.getFullYear(),view.getMonth(),d),b=document.createElement('button');
    b.type='button';b.textContent=d;b.dataset.k=key(dt);
    b.setAttribute('aria-label',dt.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}));
    var dis=dt<today0||dt>maxDate||!openDay(dt);b.disabled=dis;
    if(+dt===+today0)b.classList.add('today');
    b.setAttribute('aria-pressed',state.date&&key(state.date)===b.dataset.k?'true':'false');
    (function(dt){b.addEventListener('click',function(){state.date=dt;state.time=null;state.service=null;renderCal();renderServices();recap()})})(dt);
    g.appendChild(b);
  }
  $('#calPrev').disabled=view.getFullYear()===today0.getFullYear()&&view.getMonth()===today0.getMonth();
  $('#calNext').disabled=new Date(view.getFullYear(),view.getMonth()+1,1)>maxDate;
}
$('#calPrev').addEventListener('click',function(){view.setMonth(view.getMonth()-1);renderCal()});
$('#calNext').addEventListener('click',function(){view.setMonth(view.getMonth()+1);renderCal()});
function renderServices(){
  var s=$('#services');s.innerHTML='';
  if(!state.date){$('#slots').innerHTML='<p class="muted">Choisissez d\'abord une date.</p>';return}
  var w=state.date.getDay(),avail=Object.keys(SERV).filter(function(k){return SERV[k].days.indexOf(w)>-1});
  if(!state.service||avail.indexOf(state.service)<0)state.service=avail[0];
  Object.keys(SERV).forEach(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=SERV[k].label;b.disabled=avail.indexOf(k)<0;b.setAttribute('aria-checked',k===state.service);b.addEventListener('click',function(){state.service=k;state.time=null;renderServices();recap()});s.appendChild(b)});
  var sl=$('#slots');sl.innerHTML='';var now=new Date(),dk=key(state.date);
  SERV[state.service].slots.forEach(function(t){
    var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=t.replace(':','h');
    var p=t.split(':'),dt=new Date(state.date);dt.setHours(+p[0],+p[1]);
    var full=isFull(dk,t),past=dt<now;b.disabled=full||past;
    if(full)b.title='Complet';
    b.setAttribute('aria-checked',state.time===t);
    b.addEventListener('click',function(){state.time=t;renderServices();recap()});
    sl.appendChild(b);
  });
}
function recap(){
  var r=$('#recap');
  if(!state.date){r.textContent='Aucune date choisie.';return}
  r.innerHTML='<strong>'+state.date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+'</strong>'+(state.time?' à '+state.time.replace(':','h'):' — choisissez une heure')+' · '+state.guests+' couvert'+(state.guests>1?'s':'');
}
function setGuests(n){state.guests=Math.max(1,Math.min(8,n));$('#gCount').textContent=state.guests;$('#gMinus').disabled=state.guests<=1;$('#gPlus').disabled=state.guests>=8;recap()}
$('#gMinus').addEventListener('click',function(){setGuests(state.guests-1)});
$('#gPlus').addEventListener('click',function(){setGuests(state.guests+1)});

function validate(input,msg){var ok=input.checkValidity();input.classList.toggle('is-invalid',!ok);input.setAttribute('aria-invalid',!ok);var e=input.parentNode.querySelector('.err');if(e)e.textContent=ok?'':msg;return ok}
var form=$('#resaForm');
form.addEventListener('submit',function(e){
  e.preventDefault();
  if(!state.date||!state.time){$('#recap').innerHTML='<strong style="color:var(--tomate-ink)">Choisissez une date et une heure.</strong>';return}
  var ok=[validate($('#rName'),'Indiquez votre nom.'),validate($('#rTel'),'Numéro français attendu, ex. 06 12 34 56 78.'),validate($('#rMail'),'Adresse e-mail invalide.')].every(Boolean);
  if(!ok){$('.is-invalid',form).focus();return}
  var c=$('#confirm');
  $('#confirmText').textContent=$('#rName').value.trim()+', table pour '+state.guests+' le '+state.date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+state.time.replace(':','h')+'.';
  c.hidden=false;c.focus();
});
$('#again').addEventListener('click',function(){form.reset();$('#confirm').hidden=true;state={date:null,service:null,time:null,guests:2};setGuests(2);renderCal();renderServices();recap()});
$('#ics').addEventListener('click',function(){
  var p=state.time.split(':'),s=new Date(state.date);s.setHours(+p[0],+p[1]);var e=new Date(s.getTime()+90*60000);
  var f=function(d){return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00'};
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ondrelle//Demo//FR','BEGIN:VEVENT','UID:'+Date.now()+'@ondrelle.example','DTSTAMP:'+f(new Date()),'DTSTART:'+f(s),'DTEND:'+f(e),'SUMMARY:Table au Bistrot Ondrelle ('+state.guests+' pers.)','LOCATION:3 quai du Falleron\\, 44270 Machecoul-Saint-Même','END:VEVENT','END:VCALENDAR'].join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='reservation-ondrelle.ics';document.body.appendChild(a);a.click();a.remove();
});
$$('#rName,#rTel,#rMail').forEach(function(i){i.addEventListener('blur',function(){if(i.value)validate(i,i.validationMessage)})});
renderCal();setGuests(2);

/* contact */
$('#contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  var ok=[validate($('#cName'),'Indiquez votre nom.'),validate($('#cMail'),'Adresse e-mail invalide.'),validate($('#cMsg'),'Quelques mots de plus (10 caractères min.).')].every(Boolean);
  var cb=$('#cOk');$('#cOkErr').textContent=cb.checked?'':'Merci de cocher la case.';
  if(!ok||!cb.checked){var f=$('.is-invalid',this)||cb;f.focus();return}
  $('#contactMsg').textContent='Merci ! Message prêt à partir (démonstration : rien n\'est envoyé).';this.reset();
});
})();
