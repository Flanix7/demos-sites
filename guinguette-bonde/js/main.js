(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement,NB='\u00a0';
var JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
var MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
var pad=function(n){return (n<10?'0':'')+n};
var hfr=function(m){var h=Math.floor(m/60)%24,mn=m%60;return h+NB+'h'+(mn?NB+pad(mn):'')};
var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
var eur=function(n){return n.toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+NB+'€'};
var dfr=function(d){return JOURS[d.getDay()]+' '+d.getDate()+' '+MOIS[d.getMonth()]};
var sameDay=function(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()};
var NOW=new Date(),TODAY=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
var store={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del:function(k){try{localStorage.removeItem(k)}catch(e){}}};

$('#theme').addEventListener('click',function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('gb-theme',root.dataset.theme)}catch(e){}});
var burger=$('#burger'),nav=$('#nav');
function closeNav(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu')}
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o));burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
$$('a',nav).forEach(function(a){a.addEventListener('click',closeNav)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
var top=$('#top');addEventListener('scroll',function(){top.classList.toggle('is-scrolled',scrollY>10)},{passive:true});

/* fanions */
(function(){var g=$('#flags'),cols=['#e2533b','#f4b942','#2f6f6a','#fffaf0'],out='';for(var x=20,i=0;x<1200;x+=46,i++){var t=x/1200,y=(1-t)*(1-t)*4+2*(1-t)*t*50+t*t*4;out+='<path d="M'+(x-13)+' '+(y-1)+' L'+(x+13)+' '+(y-1)+' L'+x+' '+(y+26)+'z" fill="'+cols[i%4]+'" stroke="rgba(0,0,0,.15)"/>'}g.innerHTML=out})();

/* horaires par saison */
var isSummer=function(d){var m=d.getMonth();return m>=4&&m<=8};
var EPI={0:[480,750],2:[480,750],3:[480,750],4:[480,750],5:[480,750],6:[480,750]};
var BAR={ete:{0:[900,1260],3:[1020,1320],4:[1020,1320],5:[1020,1380],6:[1020,1380]},hiver:{0:[660,840],5:[1020,1380],6:[1020,1380]}};
function barOf(d){return BAR[isSummer(d)?'ete':'hiver'][d.getDay()]}
function rng(h){return h?hfr(h[0])+' – '+hfr(h[1]):'fermé'}
(function(){var d=NOW.getDay(),m=NOW.getHours()*60+NOW.getMinutes(),e=EPI[d],b=barOf(NOW),open=(e&&m>=e[0]&&m<e[1])?'l’épicerie est ouverte':(b&&m>=b[0]&&m<b[1])?'le bar est ouvert':null;
  $('#today').innerHTML='<b>'+(open?'En ce moment, '+open+' !':'Aujourd’hui, '+JOURS[d])+'</b><ul><li>Épicerie &amp; pain : '+rng(e)+'</li><li>Bar : '+rng(b)+'</li></ul><span class="small">'+(isSummer(NOW)?'Saison guinguette : on est dehors, côté jardin.':'Saison d’hiver : on se serre au chaud, le poêle est allumé.')+'</span>';})();
var season=isSummer(NOW)?'ete':'hiver';
function renderHours(){var order=[1,2,3,4,5,6,0];$('#hoursTable tbody').innerHTML=order.map(function(d){return '<tr'+(d===NOW.getDay()&&season===(isSummer(NOW)?'ete':'hiver')?' class="is-today"':'')+'><th scope="row">'+cap(JOURS[d])+'</th><td>'+rng(EPI[d])+'</td><td>'+rng(BAR[season][d])+'</td></tr>'}).join('');
  $$('.season button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.s===season))})}
$('.season').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;season=b.dataset.s;renderHours()});
renderHours();

/* agenda d'exemple */
var KIND={fete:'Soirée',marche:'Marché',village:'Village'};
var EVENTS=[];
for(var i=0;i<70&&EVENTS.length<12;i++){var d=new Date(TODAY.getTime()+i*864e5),w=d.getDay(),nth=Math.ceil(d.getDate()/7),su=isSummer(d),add=function(k,m,n,p){var st=new Date(d.getTime()+m*6e4);if(st>NOW)EVENTS.push({k:k,d:d,m:m,n:n,p:p,start:st})};
  if(w===5)add('marche',1020,'Petit marché du vendredi','Maraîcher, fromagère, apiculteur. Buvette ouverte, on trinque entre deux cabas.');
  if(w===0&&su)add('fete',960,'Bal guinguette','Accordéon et chansons à danser dans le jardin, au bord de l’étier.');
  if(w===0&&!su&&nth===2)add('fete',690,'Apéro-concert du dimanche','Un duo acoustique au coin du poêle, huîtres sur réservation.');
  if(w===6&&nth===1)add('village',600,'Atelier vélo et réparations','On répare ensemble vélos, grille-pain et lampes. Outils fournis.');
  if(w===6&&nth===2)add('fete',1200,su?'Cinéma en plein air':'Soirée soupes partagées',su?'Toile tendue dans le pré, chaises longues, film tout public.':'Chacun apporte sa soupe, on goûte tout, on vote pour rire.');
  if(w===6&&nth===3)add('village',870,'Concours de palets','En doublette sur planche, inscriptions sur place. Lots offerts par les commerçants du coin.');
  if(w===5&&nth===4)add('fete',1230,'Soirée jeux et crêpes','Jeux de société, crêpes au sarrasin de la ferme voisine.');
}
var kind='tout';
function renderEvents(){var list=EVENTS.filter(function(e){return kind==='tout'||e.k===kind}).slice(0,6);
  $('#events').innerHTML=list.map(function(e){var dd=Math.round((e.d-TODAY)/864e5);return '<li class="ev"><span class="ev__when">'+(dd===0?'Aujourd’hui':dd===1?'Demain':cap(dfr(e.d)))+' · '+hfr(e.m)+'</span><h3>'+e.n+'</h3><p>'+e.p+'</p><span class="ev__k">'+KIND[e.k]+'</span><button type="button" class="ev__add" data-i="'+EVENTS.indexOf(e)+'">+ agenda</button></li>'}).join('')||'<li>Rien de prévu dans cette catégorie pour l’instant.</li>'}
$('#evChips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;kind=b.dataset.k;$$('.chip',this).forEach(function(c){c.classList.toggle('is-on',c===b);c.setAttribute('aria-pressed',String(c===b))});renderEvents()});
function icsDate(d){return d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())+'T'+pad(d.getUTCHours())+pad(d.getUTCMinutes())+'00Z'}
$('#events').addEventListener('click',function(e){var b=e.target.closest('.ev__add');if(!b)return;var ev=EVENTS[+b.dataset.i];
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Guinguette de la Bonde//demo//FR','BEGIN:VEVENT','UID:'+ev.start.getTime()+'@guinguette-bonde.example','DTSTAMP:'+icsDate(new Date()),'DTSTART:'+icsDate(ev.start),'DTEND:'+icsDate(new Date(ev.start.getTime()+2*36e5)),'SUMMARY:'+ev.n+' – Guinguette de la Bonde','LOCATION:Lieu-dit la Bonde\\, Villeneuve-en-Retz','END:VEVENT','END:VCALENDAR'].join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='bonde-'+ev.d.getDate()+'-'+(ev.d.getMonth()+1)+'.ics';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);b.textContent='Ajouté ✓'});
renderEvents();

/* dépôt de pain */
var BREAD=[['baguette','Baguette','250 g',1.1],['tradition','Baguette tradition','farine Label Rouge',1.3],['campagne','Pain de campagne','400 g, au levain',2.8],['cereales','Pain aux céréales','400 g',3.2],['croissant','Croissant','pur beurre',1.1],['brioche','Brioche vendéenne','le dimanche seulement',6.5]];
var qty={},painFor=(function(){var d=new Date(TODAY.getTime()+(NOW.getHours()<19?1:2)*864e5);while(d.getDay()===1)d=new Date(d.getTime()+864e5);return d})();
$('#painDay').textContent=cap(dfr(painFor));
function breadAvail(id){return id!=='brioche'||painFor.getDay()===0}
$('#breadList').innerHTML=BREAD.map(function(b){var ok=breadAvail(b[0]);qty[b[0]]=0;return '<div class="br" data-id="'+b[0]+'"><span><b>'+b[1]+'</b><small>'+b[2]+(ok?'':' — pas disponible ce jour-là')+'</small></span><span class="br__p">'+eur(b[3])+'</span><span class="qty"><button type="button" data-a="-" aria-label="Retirer : '+b[1]+'"'+(ok?'':' disabled')+'>−</button><output aria-live="polite" aria-label="Quantité de '+b[1]+'">0</output><button type="button" data-a="+" aria-label="Ajouter : '+b[1]+'"'+(ok?'':' disabled')+'>+</button></span></div>'}).join('');
function total(){var t=0;BREAD.forEach(function(b){t+=qty[b[0]]*b[3]});$('#painTotal').textContent=eur(Math.round(t*100)/100);return t}
$('#breadList').addEventListener('click',function(e){var b=e.target.closest('button[data-a]');if(!b)return;var row=b.closest('.br'),id=row.dataset.id;qty[id]=Math.max(0,Math.min(20,qty[id]+(b.dataset.a==='+'?1:-1)));$('output',row).textContent=qty[id];row.classList.toggle('is-on',qty[id]>0);total();var er=$('#breadList').parentNode.querySelector('.pain__err');if(er)er.remove()});
function invalid(el,msg){el.classList.add('is-invalid');el.setAttribute('aria-invalid','true');var e=el.parentNode.querySelector('.err');if(!e){e=document.createElement('span');e.className='err';el.parentNode.appendChild(e)}e.textContent=msg}
function clear(el){el.classList.remove('is-invalid');el.removeAttribute('aria-invalid');var e=el.parentNode.querySelector('.err');if(e)e.remove()}
function showOrder(o){var f=$('#painForm');$('.pain__list',f).hidden=true;$('.pain__side',f).hidden=true;var d=$('#painDone');d.hidden=false;
  d.innerHTML='<h3>Votre pain est mis de côté !</h3><p>'+o.lines.join(', ')+' pour <strong>'+o.day+'</strong>, '+o.slot+', au nom de <strong>'+o.name+'</strong>. À régler au retrait : '+eur(o.total)+'.</p><p class="small" style="color:#2a2a28">Démonstration : la commande est enregistrée seulement dans ce navigateur.</p><button type="button" class="btn" id="painCancel">Annuler la commande</button><button type="button" class="btn" id="painNew">Commander pour un autre jour</button>';
  $('#painCancel').addEventListener('click',function(){store.del('gb-pain');resetPain()});$('#painNew').addEventListener('click',resetPain)}
function resetPain(){var f=$('#painForm');$('#painDone').hidden=true;$('.pain__list',f).hidden=false;$('.pain__side',f).hidden=false;BREAD.forEach(function(b){qty[b[0]]=0});$$('.br',f).forEach(function(r){r.classList.remove('is-on');$('output',r).textContent='0'});total()}
var saved=store.get('gb-pain');if(saved&&saved.ts>=TODAY.getTime())showOrder(saved);
$('#painForm').addEventListener('submit',function(e){e.preventDefault();var n=$('#painName'),bad=null;clear(n);var t=total();
  if(t<=0){if(!$('.pain__err')){var p=document.createElement('p');p.className='err pain__err';p.textContent='Ajoutez au moins un pain.';$('#breadList').after(p)}bad=$('#breadList button[data-a="+"]')}
  if(n.value.trim().length<2){invalid(n,'À quel nom met-on le pain de côté ?');bad=bad||n}
  if(bad){bad.focus();return}
  var o={ts:painFor.getTime(),day:dfr(painFor),slot:$('#painSlot').value,name:n.value.trim(),total:Math.round(t*100)/100,lines:BREAD.filter(function(b){return qty[b[0]]}).map(function(b){return qty[b[0]]+' × '+b[1].toLowerCase()})};
  store.set('gb-pain',o);showOrder(o);$('#painDone').focus();
});

/* adhésion */
$('#adhForm').addEventListener('submit',function(e){e.preventDefault();var n=$('#aName'),c=$('#aContact'),bad=null;[n,c].forEach(clear);
  if(n.value.trim().length<2){invalid(n,'Indiquez votre nom.');bad=n}
  var v=c.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)&&!/^(\+33|0)[1-9]([ .\-]?\d{2}){4}$/.test(v)){invalid(c,'Un e-mail ou un numéro de téléphone valide.');bad=bad||c}
  if(bad){bad.focus();return}
  var cot=$('input[name=cot]:checked').value,ben=$$('input[name=ben]:checked').map(function(x){return x.value}),d=$('#adhDone');d.hidden=false;
  d.innerHTML='<strong>Bienvenue dans l’asso, '+n.value.trim().split(' ')[0]+' !</strong><br>Cotisation de '+cot+NB+'€ à régler au bar.'+(ben.length?' Merci pour le coup de main : '+ben.join(', ')+'. On vous contacte pour le planning.':'')+' <em>(Démonstration : rien n’a été envoyé.)</em>';d.focus();
});

/* privatisation */
var calMonth=new Date(TODAY.getFullYear(),TODAY.getMonth(),1),sel=null,minM=calMonth.getTime(),maxM=new Date(TODAY.getFullYear(),TODAY.getMonth()+5,1).getTime();
function busy(d){var w=d.getDay();if(w!==6&&w!==0)return false;var h=(d.getFullYear()*372+d.getMonth()*31+d.getDate())*2654435761%97;return h<38}
function renderCal(){var y=calMonth.getFullYear(),m=calMonth.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),h='';
  $('#calTitle').textContent=cap(MOIS[m])+' '+y;$('#calPrev').disabled=calMonth.getTime()<=minM;$('#calNext').disabled=calMonth.getTime()>=maxM;
  for(var i=0;i<first;i++)h+='<span></span>';
  for(var dd=1;dd<=n;dd++){var d=new Date(y,m,dd),past=d<=TODAY,b=busy(d),bar=!!barOf(d),on=sel&&sameDay(sel,d);
    h+='<button type="button" data-d="'+dd+'"'+(past||b?' disabled':'')+' class="'+(b&&!past?'busy':'')+(bar?' bar':'')+'" aria-pressed="'+!!on+'" aria-label="'+cap(dfr(d))+(b&&!past?', déjà réservé':past?', passé':', libre')+(bar?', soir d’ouverture du bar':'')+'">'+dd+'</button>'}
  $('#calGrid').innerHTML=h}
$('#calPrev').addEventListener('click',function(){calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()-1,1);renderCal()});
$('#calNext').addEventListener('click',function(){calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+1,1);renderCal()});
$('#calGrid').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;sel=new Date(calMonth.getFullYear(),calMonth.getMonth(),+b.dataset.d);renderCal();privPrice();var er=$('#privDate').querySelector('.err');$('#privDate').classList.remove('has-err')});
function privPrice(){var nb=+$('#pNb').value,mem=$('#pMember').checked,base=mem?80:150;$('#pNbOut').textContent=nb;
  $('#privDate').textContent=sel?cap(dfr(sel)):'Choisissez une date dans le calendrier.';
  var bar=sel&&barOf(sel),garden=sel&&isSummer(sel);
  $('#privPrice').innerHTML='Participation aux frais : <strong>'+eur(base)+'</strong> '+(mem?'(tarif adhérent)':'(non-adhérent · '+eur(80)+' pour les adhérents)')+'<br>'+(garden?'Jardin inclus (mai à septembre). ':'Salle chauffée, jardin fermé l’hiver. ')+(nb>50?'<br><b>Au-delà de 50 personnes : seulement en été, avec le jardin.</b>':'')+(bar?'<br>Ce jour-là le bar ouvre le soir : privatisation possible jusqu’à 16 h.':'')+'<br><small>Tarifs d’exemple. Boissons au tarif du bar, traiteur libre.</small>'}
['input','change'].forEach(function(ev){$('#privForm').addEventListener(ev,privPrice)});
renderCal();privPrice();
$('#privForm').addEventListener('submit',function(e){e.preventDefault();var n=$('#pName'),t=$('#pTel'),bad=null;[n,t].forEach(clear);
  if(!sel){$('#privDate').innerHTML='<span class="err">Choisissez d’abord une date libre dans le calendrier.</span>';bad=$('#calGrid button:not(:disabled)')}
  if(n.value.trim().length<2){invalid(n,'Indiquez votre nom.');bad=bad||n}
  if(!t.value||!t.checkValidity()){invalid(t,'Numéro au format 06 12 34 56 78.');bad=bad||t}
  if(bad){bad.focus();return}
  var d=$('#privDone');d.hidden=false;d.innerHTML='<strong>Demande envoyée pour le '+dfr(sel)+' !</strong><br>'+$('#pType').value+', '+$('#pNb').value+' invités. Un membre du bureau vous rappelle cette semaine pour la visite et la convention de prêt. <em>(Démonstration : rien n’a été envoyé.)</em>';d.focus();
});
})();
