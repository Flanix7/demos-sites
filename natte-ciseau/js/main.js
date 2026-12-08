(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement;
var eur=function(n){return n.toLocaleString('fr-FR')+' €'};
var dur=function(m){var h=Math.floor(m/60),r=m%60;return (h?h+' h ':'')+(r?String(r).padStart(h?2:1,'0')+' min':'').trim()};
var JOURS=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];

$('#theme').addEventListener('click',function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('nc-theme',root.dataset.theme)}catch(e){}});
var top=$('#top'),burger=$('#burger'),nav=$('#nav');
function solid(){top.classList.toggle('solid',scrollY>40||document.body.classList.contains('legal-page'))}
addEventListener('scroll',solid,{passive:true});solid();
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o));top.classList.toggle('open',o)});
$$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false');top.classList.remove('open')})});

/* données */
var SVC={
 'Femme':[['cf','Coupe, shampooing, coiffage','',45,42],['brush','Brushing','cheveux mi-longs',30,28],['col','Couleur racines','',45,39],['bal','Balayage','pinceau, effet soleil',90,85],['soin','Soin profond','',15,15]],
 'Homme & barbe':[['ch','Coupe homme','',30,24],['deg','Dégradé à la tondeuse','contours au rasoir',40,28],['barbe','Taille de barbe','serviette chaude',20,18],['ras','Rasage traditionnel','',30,26]],
 'Enfant':[['ce','Coupe enfant','moins de 12 ans',20,16]]
};
var ALL={};Object.keys(SVC).forEach(function(g){SVC[g].forEach(function(s){ALL[s[0]]={id:s[0],nom:s[1],sub:s[2],d:s[3],p:s[4],g:g}})});
var TEAM=[{id:'any',nom:'Peu importe',spec:'Premier disponible',off:[]},{id:'lea',nom:'Léa',spec:'Couleur, balayage',off:[3],skills:['cf','brush','col','bal','soin','ce']},{id:'malik',nom:'Malik',spec:'Barbier, dégradés',off:[6],skills:['ch','deg','barbe','ras','ce']},{id:'ines',nom:'Inès',spec:'Boucles, enfants',off:[5],skills:['cf','brush','soin','ch','ce','col']}];
var OPEN={2:[540,1140],3:[540,1140],4:[540,1230],5:[540,1140],6:[510,1020]};
var st={svc:[],who:'any',day:null,time:null,step:1};

/* étape 1 */
var list=$('#svcList');
Object.keys(SVC).forEach(function(g){var w=document.createElement('div');w.className='svc-group';w.innerHTML='<h3>'+g+'</h3>';
  SVC[g].forEach(function(s){var l=document.createElement('label');l.className='svc';l.innerHTML='<input type="checkbox" value="'+s[0]+'"><span class="nm">'+s[1]+(s[2]?'<small>'+s[2]+'</small>':'')+'</span><span class="du">'+dur(s[3])+'</span><span class="pr">'+eur(s[4])+'</span>';
    $('input',l).addEventListener('change',function(){var i=st.svc.indexOf(s[0]);if(this.checked&&i<0)st.svc.push(s[0]);if(!this.checked&&i>-1)st.svc.splice(i,1);st.time=null;unlock();summary()});w.appendChild(l)});list.appendChild(w)});
function total(){return st.svc.reduce(function(a,k){a.d+=ALL[k].d;a.p+=ALL[k].p;return a},{d:0,p:0})}
function can(m){return st.svc.every(function(k){return m.id==='any'||m.skills.indexOf(k)>-1})}
/* étape 2 */
function renderTeam(){var t=$('#team');t.innerHTML='';
  if(st.who!=='any'&&!can(TEAM.filter(function(m){return m.id===st.who})[0]))st.who='any';
  TEAM.forEach(function(m){var b=document.createElement('button');b.type='button';b.className='who';b.setAttribute('role','radio');var ok=can(m);b.disabled=!ok;b.setAttribute('aria-checked',st.who===m.id);
    b.innerHTML='<span class="av" aria-hidden="true">'+(m.id==='any'?'✳':m.nom[0])+'</span><span><b>'+m.nom+'</b><small>'+(ok?m.spec:'Ne réalise pas toutes ces prestations')+'</small></span>';
    b.addEventListener('click',function(){st.who=m.id;st.time=null;renderTeam();summary();setTimeout(function(){go(3)},200)});t.appendChild(b)});
  t.setAttribute('role','radiogroup');t.setAttribute('aria-label','Choix du coiffeur');}
/* étape 3 */
function seeded(s){var h=7;for(var i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h}
function slotsFor(day){
  var w=day.getDay(),o=OPEN[w];if(!o)return[];var D=total().d||30,res=[],now=new Date();
  var staff=st.who==='any'?TEAM.slice(1).filter(can):TEAM.filter(function(m){return m.id===st.who});
  staff=staff.filter(function(m){return m.off.indexOf(w)<0});if(!staff.length)return[];
  for(var t=o[0];t+D<=o[1];t+=15){
    var dt=new Date(day);dt.setHours(0,t,0,0);if(dt<now)continue;
    var free=staff.some(function(m){for(var x=t;x<t+D;x+=15){if(seeded(m.id+day.toDateString()+x)%4===0)return false}return true});
    if(free&&(t%30===0||D%30!==0))res.push(t);
  }
  return res;
}
function renderDates(){var box=$('#dates');box.innerHTML='';var d=new Date();d.setHours(0,0,0,0);
  for(var i=0;i<21;i++){(function(day){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');var n=slotsFor(day).length;b.disabled=!n;b.innerHTML=JOURS[day.getDay()]+'<b>'+day.getDate()+'</b>'+day.toLocaleDateString('fr-FR',{month:'short'});
    b.setAttribute('aria-label',day.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+(n?', '+n+' créneaux':', complet ou fermé'));
    if(!st.day&&n)st.day=day;b.setAttribute('aria-checked',st.day&&st.day.toDateString()===day.toDateString());
    b.addEventListener('click',function(){st.day=day;st.time=null;renderDates();renderTimes();summary()});box.appendChild(b)})(new Date(d));d.setDate(d.getDate()+1)}}
function renderTimes(){var box=$('#times');box.innerHTML='';if(!st.day){box.innerHTML='<p class="none">Aucun créneau disponible.</p>';return}
  var s=slotsFor(st.day);if(!s.length){box.innerHTML='<p class="none">Plus de créneau ce jour-là.</p>';return}
  s.forEach(function(t){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');var lab=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');b.textContent=lab;b.setAttribute('aria-checked',st.time===t);b.addEventListener('click',function(){st.time=t;renderTimes();summary();unlock()});box.appendChild(b)})}
/* navigation */
function unlock(){$('#tab2').disabled=!st.svc.length;$('#tab3').disabled=!st.svc.length;$('#tab4').disabled=!(st.svc.length&&st.time!=null)}
function go(n){
  if(n>=2&&!st.svc.length)return;if(n===4&&st.time==null)return;
  st.step=n;$$('.rdv__tabs button').forEach(function(b){var on=+b.dataset.step===n;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  [1,2,3,4].forEach(function(i){$('#p'+i).hidden=i!==n});
  if(n===2)renderTeam();if(n===3){renderDates();renderTimes()}
  summary();
}
$$('.rdv__tabs button').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.step)})});
function when(){if(!st.day||st.time==null)return '';return st.day.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+Math.floor(st.time/60)+' h '+String(st.time%60).padStart(2,'0')}
function summary(){var s=$('#sum'),t=total();
  if(st.done){return}
  var who=TEAM.filter(function(m){return m.id===st.who})[0];
  var next={1:st.svc.length?['Choisir le coiffeur',2]:null,2:['Choisir un créneau',3],3:st.time!=null?['Mes coordonnées',4]:null,4:null}[st.step];
  s.innerHTML='<h3>Votre visite</h3>'+(st.svc.length?'<ul>'+st.svc.map(function(k){return '<li><span>'+ALL[k].nom+'</span><span>'+eur(ALL[k].p)+'</span></li>'}).join('')+'</ul><div class="tot"><span>'+dur(t.d)+'</span><span>'+eur(t.p)+'</span></div>':'<p class="meta">Sélectionnez une ou plusieurs prestations.</p>')+
  (st.step>1?'<p class="meta">Avec : <strong>'+who.nom+'</strong></p>':'')+(when()?'<p class="meta">Le <strong>'+when()+'</strong></p>':'')+
  (next?'<button class="btn" type="button" id="sumNext">'+next[0]+' →</button>':'')+'<p class="meta" style="font-size:.78rem;margin-top:1rem">Annulation gratuite jusqu\'à 24 h avant.</p>';
  var b=$('#sumNext');if(b)b.addEventListener('click',function(){go(next[1]);$('#rdv').scrollIntoView({behavior:'smooth'})});
}
function validate(i,msg){var ok=i.checkValidity();i.classList.toggle('is-invalid',!ok);i.setAttribute('aria-invalid',!ok);var e=i.parentNode.querySelector('.err');if(e)e.textContent=ok?'':msg;return ok}
$('#rdvForm').addEventListener('submit',function(e){e.preventDefault();
  var ok=[validate($('#rPre'),'Votre prénom.'),validate($('#rNom'),'Votre nom.'),validate($('#rTel'),'Mobile attendu (06 ou 07).'),validate($('#rMail'),'E-mail invalide.')].every(Boolean);
  if(!ok){$('.is-invalid',this).focus();return}
  var t=total(),who=TEAM.filter(function(m){return m.id===st.who})[0],w=when(),start=new Date(st.day);start.setHours(0,st.time,0,0);var end=new Date(start.getTime()+t.d*60000);
  st.done=true;$('#p4').hidden=true;
  $('#p4').insertAdjacentHTML('afterend','<div class="done" id="done" tabindex="-1"><p class="k">Rendez-vous enregistré (démonstration)</p><h3>À très vite, '+$('#rPre').value.trim()+'</h3><p>Le <strong>'+w+'</strong>, durée '+dur(t.d)+', avec '+(who.id==='any'?'le premier coiffeur disponible':who.nom)+'.<br>Total estimé : <strong>'+eur(t.p)+'</strong>, à régler au salon.</p><p class="tiny">Sur le vrai site, le salon reçoit la réservation et vous envoie une confirmation par SMS et e-mail. Ici, rien n\'est transmis.</p><div class="acts"><button class="btn" type="button" id="ics">Ajouter à l\'agenda</button><button class="btn btn--sm" type="button" id="again" style="background:transparent;color:var(--ink);border-color:var(--ink)">Nouveau rendez-vous</button></div></div>');
  $('#sum').innerHTML='<h3>Confirmé ✓</h3><p class="meta">'+w+'</p><p class="meta">'+st.svc.map(function(k){return ALL[k].nom}).join(', ')+'</p>';
  $('#done').focus();
  $('#ics').addEventListener('click',function(){var f=function(d){return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00'};
    var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NatteCiseau//Demo//FR','BEGIN:VEVENT','UID:'+Date.now()+'@natte-ciseau.example','DTSTAMP:'+f(new Date()),'DTSTART:'+f(start),'DTEND:'+f(end),'SUMMARY:Natte & Ciseau — '+st.svc.map(function(k){return ALL[k].nom}).join(' + '),'LOCATION:5 rue des Tisserands\\, 44680 Sainte-Pazanne','END:VEVENT','END:VCALENDAR'].join('\r\n');
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='rdv-natte-ciseau.ics';document.body.appendChild(a);a.click();a.remove()});
  $('#again').addEventListener('click',function(){$('#done').remove();st={svc:[],who:'any',day:null,time:null,step:1};$$('#svcList input').forEach(function(i){i.checked=false});$('#rdvForm').reset();unlock();go(1)});
});
summary();unlock();

/* tarifs */
var TAR={femme:[['Coupe, shampooing, coiffage','cheveux courts à longs','42 – 55 €'],['Brushing','','28 – 36 €'],['Couleur racines','','39 €'],['Balayage','pinceau, effet soleil','85 – 120 €'],['Soin profond','','15 €'],['Chignon, coiffure de soirée','sur rendez-vous','55 €']],
homme:[['Coupe homme','shampooing inclus','24 €'],['Dégradé','contours au rasoir','28 €'],['Taille de barbe','serviette chaude','18 €'],['Coupe + barbe','','38 €'],['Rasage traditionnel','','26 €']],
enfant:[['Coupe enfant','moins de 12 ans','16 €'],['Coupe ado','12 – 16 ans','20 €']]};
function renderTar(k){$('#priceTable tbody').innerHTML=TAR[k].map(function(r,i){return '<tr style="animation-delay:'+(i*40)+'ms"><th scope="row">'+r[0]+(r[1]?'<small>'+r[1]+'</small>':'')+'</th><td>'+r[2]+'</td></tr>'}).join('')}
$$('#tarifTabs button').forEach(function(b){b.addEventListener('click',function(){$$('#tarifTabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});renderTar(b.dataset.t)})});renderTar('femme');

/* inspirations + visionneuse */
$$('#lookFilters button').forEach(function(b){b.addEventListener('click',function(){$$('#lookFilters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;$$('.look').forEach(function(l){l.classList.toggle('out',f!=='tout'&&l.dataset.cat!==f)})})});
var lb=$('#lightbox'),cur=0;
function vis(){return $$('.look').filter(function(l){return !l.classList.contains('out')})}
function show(i){var v=vis();cur=(i+v.length)%v.length;var l=v[cur];$('#lbImg').src=l.dataset.src;$('#lbImg').alt=$('img',l).alt;$('#lbCap').textContent=$('span',l).textContent}
$$('.look').forEach(function(l){l.addEventListener('click',function(){show(vis().indexOf(l));if(lb.showModal)lb.showModal();else lb.setAttribute('open','')})});
$('#lbClose').addEventListener('click',function(){lb.close()});$('#lbPrev').addEventListener('click',function(){show(cur-1)});$('#lbNext').addEventListener('click',function(){show(cur+1)});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});

/* carte cadeau (canvas) */
var amt=50,cv=$('#gift'),ctx=cv.getContext('2d');
function draw(){
  var W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#1b1715';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(239,231,220,.25)';ctx.lineWidth=2;ctx.strokeRect(24,24,W-48,H-48);
  ctx.fillStyle='#b5532f';ctx.beginPath();ctx.arc(W-120,120,46,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#efe7dc';ctx.font='italic 400 44px "Bodoni Moda", serif';ctx.fillText('Natte & Ciseau',64,104);
  ctx.font='700 16px Manrope, sans-serif';ctx.fillText('CARTE CADEAU',64,140);
  ctx.font='400 150px "Bodoni Moda", serif';ctx.fillText(amt+' €',60,330);
  ctx.font='600 24px Manrope, sans-serif';var to=$('#gTo').value.trim()||'Camille',fr=$('#gFrom').value.trim()||'Jules';
  ctx.fillText('Pour '+to+'  ·  de la part de '+fr,64,400);
  ctx.font='italic 400 26px "Bodoni Moda", serif';ctx.fillStyle='#e2c3ae';var m=$('#gMsg').value.trim()||'Joyeux anniversaire !';ctx.fillText('« '+m.slice(0,52)+(m.length>52?'…':'')+' »',64,448);
  ctx.fillStyle='rgba(239,231,220,.55)';ctx.font='500 15px Manrope, sans-serif';ctx.fillText('Valable 12 mois · Code : DEMO-'+(amt*37%9973),64,H-60);ctx.fillText('Exemple · non valable',W-250,H-60);
}
$$('#amounts button').forEach(function(b){b.addEventListener('click',function(){$$('#amounts button').forEach(function(x){x.setAttribute('aria-checked',x===b)});amt=+b.dataset.v;draw()})});
$$('#gTo,#gFrom,#gMsg').forEach(function(i){i.addEventListener('input',draw)});
$('#gDl').addEventListener('click',function(){var a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='carte-cadeau-natte-ciseau.png';document.body.appendChild(a);a.click();a.remove()});
if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('400 150px "Bodoni Moda"'),document.fonts.load('italic 400 44px "Bodoni Moda"'),document.fonts.load('700 16px Manrope')]).then(draw,draw)}else draw();
draw();

/* horaires */
var d=new Date().getDay();$$('#hrs div').forEach(function(x){var k=+x.dataset.d;x.classList.toggle('today',k===d||(k===0&&d===1))});

/* contact */
$('#contactForm').addEventListener('submit',function(e){e.preventDefault();
  var ok=[validate($('#cName'),'Indiquez votre nom.'),validate($('#cMail'),'E-mail invalide.'),validate($('#cMsg'),'10 caractères minimum.')].every(Boolean);
  var cb=$('#cOk');$('#cOkErr').textContent=cb.checked?'':'Merci de cocher la case.';
  if(!ok||!cb.checked){($('.is-invalid',this)||cb).focus();return}
  $('#contactMsg').textContent='Merci ! Message prêt (démonstration : rien n\'est envoyé).';this.reset()});
})();
