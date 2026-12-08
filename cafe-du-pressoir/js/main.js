(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement,NB='\u00a0';
var JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
var MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
var pad=function(n){return (n<10?'0':'')+n};
var hfr=function(m){m=m%1440;var h=Math.floor(m/60),mn=m%60;return h+NB+'h'+(mn?NB+pad(mn):'')};
var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
var eur=function(n){return n.toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+NB+'€'};
var dfr=function(d){return JOURS[d.getDay()]+' '+d.getDate()+' '+MOIS[d.getMonth()]};

$('#theme').addEventListener('click',function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('cp-theme',root.dataset.theme)}catch(e){}});
var burger=$('#burger'),nav=$('#nav');
function closeNav(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu')}
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o));burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
$$('a',nav).forEach(function(a){a.addEventListener('click',closeNav)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
var top=$('#top');addEventListener('scroll',function(){top.classList.toggle('is-scrolled',scrollY>10)},{passive:true});

/* ouvert / fermé */
var HOURS={0:[450,780],1:[390,1200],2:[390,1200],3:[390,1200],4:[390,1200],5:[390,1380],6:[390,1200]};
function live(){var now=new Date(),d=now.getDay(),m=now.getHours()*60+now.getMinutes(),h=HOURS[d],el=$('#live'),txt,on=true;
  if(m>=h[0]&&m<h[1]){
    if(d>0&&d<6&&m>=705&&m<825)txt='Ouvert · plat du jour servi';
    else if(m<660)txt='Ouvert · le café est chaud';
    else txt='Ouvert jusqu’à '+hfr(h[1]);
  }else{on=false;txt=m<h[0]?'Fermé · ouvre à '+hfr(h[0]):'Fermé · ouvre demain '+hfr(HOURS[(d+1)%7][0])}
  el.textContent=txt;el.classList.toggle('is-off',!on)}
live();setInterval(live,30000);
var tr=$('#hours tr[data-d="'+new Date().getDay()+'"]');if(tr)tr.classList.add('is-today');

/* menu du midi */
var MENU={
 1:{e:'Œuf mayonnaise maison',p:'Rôti de porc, lentilles vertes et carottes',d:'Flan pâtissier'},
 2:{e:'Carottes râpées et betterave',p:'Bœuf bourguignon, pâtes fraîches',d:'Riz au lait'},
 3:{e:'Pâté de campagne, cornichons',p:'Poulet basquaise, riz pilaf',d:'Tarte aux pommes'},
 4:{e:'Céleri rémoulade',p:'Hachis parmentier maison, salade verte',d:'Île flottante'},
 5:{e:'Terrine de poisson, sauce verte',p:'Poisson du jour, beurre blanc, pommes vapeur',d:'Fromage blanc au coulis de fruits rouges'}
};
var today=new Date().getDay(),cur=today>=1&&today<=5?today:1;
$('#days').innerHTML=[1,2,3,4,5].map(function(d){return '<button type="button" role="tab" id="tab-d'+d+'" aria-controls="menu" aria-selected="'+(d===cur)+'" tabindex="'+(d===cur?0:-1)+'" data-d="'+d+'">'+cap(JOURS[d]).slice(0,3)+(d===today?' · auj.':'')+'</button>'}).join('');
function renderMenu(){var m=MENU[cur];$('#menu').setAttribute('aria-labelledby','tab-d'+cur);
  $('#menu').innerHTML='<h3>'+cap(JOURS[cur])+(cur===today?', aujourd’hui':'')+'</h3><dl><div><dt>Entrée</dt><dd>'+m.e+'</dd></div><div><dt>Plat du jour</dt><dd>'+m.p+'</dd></div><div><dt>Fromage ou dessert</dt><dd>'+m.d+'</dd></div></dl>'+(today===0||today===6?'<p class="closed" style="margin-top:1rem">Le week-end, pas de menu du midi : rendez-vous lundi.</p>':'')}
$('#days').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=+b.dataset.d;$$('button',this).forEach(function(x){var on=x===b;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1});renderMenu()});
$('#days').addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var bs=$$('button',this),i=bs.indexOf(document.activeElement);if(i<0)return;var n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];n.focus();n.click()});
renderMenu();

/* garder une table ce midi */
var base=new Date(),b0=new Date(base.getFullYear(),base.getMonth(),base.getDate()),opts=[];
for(var i=0;opts.length<5&&i<10;i++){var d=new Date(b0.getTime()+i*864e5),w=d.getDay();if(w===0||w===6)continue;if(i===0&&base.getHours()*60+base.getMinutes()>795)continue;opts.push(d)}
$('#mDay').innerHTML=opts.map(function(d,i){var dd=Math.round((d-b0)/864e5);return '<option value="'+i+'">'+(dd===0?'Aujourd’hui':dd===1?'Demain':cap(JOURS[d.getDay()]))+' '+d.getDate()+'</option>'}).join('');
function invalid(el,msg){el.classList.add('is-invalid');el.setAttribute('aria-invalid','true');var e=el.parentNode.querySelector('.err');if(!e){e=document.createElement('span');e.className='err';el.parentNode.appendChild(e)}e.textContent=msg}
function clear(el){el.classList.remove('is-invalid');el.removeAttribute('aria-invalid');var e=el.parentNode.querySelector('.err');if(e)e.remove()}
function telOk(el){return el.value&&el.checkValidity()}
$('#midiForm').addEventListener('submit',function(e){e.preventDefault();var n=$('#mName'),t=$('#mTel'),bad=null;[n,t].forEach(clear);
  if(n.value.trim().length<2){invalid(n,'Indiquez un nom.');bad=n}
  if(!telOk(t)){invalid(t,'Numéro au format 06 12 34 56 78.');bad=bad||t}
  if(bad){bad.focus();return}
  var d=opts[+$('#mDay').value],nb=$('#mNb').value,done=$('#midiDone');
  done.hidden=false;done.innerHTML='<strong>C’est noté !</strong> Table pour '+(nb==='9'?'9 personnes ou plus (on vous rappelle pour s’organiser)':nb+' personne'+(nb>1?'s':''))+' '+dfr(d)+' à '+$('#mTime').value.replace(':','h')+', au nom de '+n.value.trim()+'. <em>Démonstration : rien n’a été envoyé.</em>';done.focus();
});

/* matchs à la télé (exemple, calculé à partir d'aujourd'hui) */
var TV={2:[[1125,'Football · coupe d’Europe','Le match de 18 h 45']],3:[[1125,'Football · coupe d’Europe','Le match de 18 h 45']],5:[[1245,'Football · Ligue 2','L’affiche du vendredi, pendant la belote']],6:[[900,'Rugby · Top 14','Le match de l’après-midi'],[1020,'Football · Ligue 1','Le match de 17 h']]};
var tv=[];for(var k=0;tv.length<6&&k<14;k++){var dd=new Date(b0.getTime()+k*864e5);(TV[dd.getDay()]||[]).forEach(function(x){var st=new Date(dd.getTime()+x[0]*6e4);if(st.getTime()+105*6e4>Date.now())tv.push({d:dd,m:x[0],t:x[1],s:x[2]})})}
$('#tv').innerHTML=tv.slice(0,6).map(function(x){return '<li><time datetime="'+x.d.getFullYear()+'-'+pad(x.d.getMonth()+1)+'-'+pad(x.d.getDate())+'T'+pad(Math.floor(x.m/60))+':'+pad(x.m%60)+'">'+cap(JOURS[x.d.getDay()]).slice(0,3)+'. '+x.d.getDate()+' · '+hfr(x.m)+'</time><b>'+x.t+'</b><span>'+x.s+'</span></li>'}).join('')+'<li><time>—</time><b>Programme d’exemple</b><span>Mis à jour chaque lundi par le patron.</span></li>';

/* concours */
var PRICE={belote:8,palets:6},CONC=[];
for(var j=0;CONC.length<4&&j<60;j++){var c=new Date(b0.getTime()+j*864e5),wd=c.getDay(),nth=Math.ceil(c.getDate()/7);
  if(wd===5&&(nth===2||nth===4))CONC.push({k:'belote',d:c,m:1230,n:'Concours de belote',s:'En salle · inscriptions dès 20'+NB+'h · 4 parties'});
  if(wd===6&&(nth===1||nth===3))CONC.push({k:'palets',d:c,m:870,n:'Concours de palets sur planche',s:'En terrasse (en salle s’il pleut) · doublettes'});}
var HEART='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27S4 19.5 4 11.5A6 6 0 0 1 16 8a6 6 0 0 1 12 3.5C28 19.5 16 27 16 27z" fill="currentColor"/></svg>';
var PALET='<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="20" rx="12" ry="5" fill="#8a8f96"/><ellipse cx="16" cy="17" rx="12" ry="5" fill="#b9bec4" stroke="#6f747a"/></svg>';
$('#cal').innerHTML=CONC.map(function(c,i){return '<li class="cc cc--'+c.k+'"><span class="cc__suit">'+(c.k==='belote'?HEART:PALET)+'</span><b>'+c.n+'</b><span>'+cap(dfr(c.d))+' · '+hfr(c.m)+' — '+c.s+' — '+eur(PRICE[c.k])+' par joueur</span><button type="button" class="pick" data-i="'+i+'">S’inscrire à celui-ci</button></li>'}).join('');
$('#iWhich').innerHTML=CONC.map(function(c,i){return '<option value="'+i+'">'+(c.k==='belote'?'Belote':'Palets')+' — '+dfr(c.d)+'</option>'}).join('');
function price(){var c=CONC[+$('#iWhich').value];$('#iPrice').textContent='Inscription : 2 × '+eur(PRICE[c.k])+' = '+eur(PRICE[c.k]*2)+' pour l’équipe (prix d’exemple).'}
$('#iWhich').addEventListener('change',price);price();
$('#cal').addEventListener('click',function(e){var b=e.target.closest('.pick');if(!b)return;$('#iWhich').value=b.dataset.i;price();$('#inscrForm').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){$('#iP1').focus({preventScroll:true})},400)});
$('#inscrForm').addEventListener('submit',function(e){e.preventDefault();var p1=$('#iP1'),p2=$('#iP2'),t=$('#iTel'),bad=null;[p1,p2,t].forEach(clear);
  if(p1.value.trim().length<2){invalid(p1,'Nom du premier joueur.');bad=p1}
  if(p2.value.trim().length<2){invalid(p2,'Nom du second joueur.');bad=bad||p2}
  if(!telOk(t)){invalid(t,'Numéro au format 06 12 34 56 78.');bad=bad||t}
  if(bad){bad.focus();return}
  var c=CONC[+$('#iWhich').value],done=$('#inscrDone');done.hidden=false;
  done.innerHTML='<b>Équipe inscrite ✓</b><p style="margin:.3rem 0 0">'+p1.value.trim()+' &amp; '+p2.value.trim()+' — '+c.n.toLowerCase()+', '+dfr(c.d)+' à '+hfr(c.m)+'. Rendez-vous 30 minutes avant pour le tirage des équipes. <em>(Démonstration : rien n’a été envoyé.)</em></p>';done.focus();
});
})();
