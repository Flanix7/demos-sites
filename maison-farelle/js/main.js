(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement,FALLBACK={"_aide": "Catalogue click & collect. Prix TTC en euros. 'ico' = pictogramme (baguette, miche, croissant, tarte, gateau). 'veille' = à commander la veille.", "categories": ["Pains", "Viennoiseries", "Pâtisseries", "Sur commande"], "produits": [{"id": "trad", "cat": "Pains", "nom": "Baguette tradition", "desc": "Farine Label Rouge, pétrie lentement, croûte qui chante.", "prix": 1.35, "ico": "baguette"}, {"id": "camp", "cat": "Pains", "nom": "Pain de campagne au levain", "desc": "Levain naturel, 24 h de fermentation. 800 g.", "prix": 4.6, "ico": "miche"}, {"id": "seigle", "cat": "Pains", "nom": "Seigle & sarrasin", "desc": "Mie dense, parfait avec les huîtres. 500 g.", "prix": 4.2, "ico": "miche"}, {"id": "graines", "cat": "Pains", "nom": "Pain aux graines", "desc": "Lin, tournesol, courge, sésame. 450 g.", "prix": 3.9, "ico": "miche"}, {"id": "crois", "cat": "Viennoiseries", "nom": "Croissant pur beurre", "desc": "Beurre AOP Charentes-Poitou, feuilletage maison.", "prix": 1.3, "ico": "croissant"}, {"id": "choco", "cat": "Viennoiseries", "nom": "Pain au chocolat", "desc": "Deux barres de chocolat noir 64 %.", "prix": 1.45, "ico": "croissant"}, {"id": "brioche", "cat": "Viennoiseries", "nom": "Brioche vendéenne", "desc": "Tressée à la main, parfumée à la fleur d'oranger. 500 g.", "prix": 7.5, "ico": "miche"}, {"id": "nantais", "cat": "Pâtisseries", "nom": "Gâteau nantais", "desc": "Amande, rhum, glaçage fin. 4 parts.", "prix": 14, "ico": "gateau"}, {"id": "flan", "cat": "Pâtisseries", "nom": "Flan pâtissier vanille", "desc": "Vanille de Madagascar, pâte brisée maison. La part.", "prix": 3.2, "ico": "tarte"}, {"id": "tartepom", "cat": "Pâtisseries", "nom": "Tarte aux pommes du verger", "desc": "Pommes de Saint-Mars, compotée maison. 6 parts.", "prix": 18, "ico": "tarte"}, {"id": "galette", "cat": "Sur commande", "nom": "Galette frangipane", "desc": "Pour janvier. 6 parts, fève et couronne.", "prix": 22, "ico": "tarte", "veille": true}, {"id": "piece", "cat": "Sur commande", "nom": "Pièce montée choux", "desc": "Prix par chou (minimum 30). À commander 5 jours avant.", "prix": 1.6, "ico": "gateau", "veille": true}]};
var eur=function(n){return n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'})};
var JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
var ICO={
 baguette:'<svg viewBox="0 0 96 60"><path d="M8 40 C 20 20, 70 12, 88 18 C 92 24, 80 36, 60 42 C 40 48, 14 50, 8 40Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 34l8-8M46 30l8-8M62 26l7-7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 miche:'<svg viewBox="0 0 96 60"><path d="M14 46 C 10 22, 34 10, 48 10 C 62 10, 86 22, 82 46Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M30 30c6-6 30-6 36 0M36 40c4-4 20-4 24 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 croissant:'<svg viewBox="0 0 96 60"><path d="M10 40 C 18 18, 78 18, 86 40 C 78 34, 66 30, 48 30 C 30 30, 18 34, 10 40Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M34 22l4 9M48 18v12M62 22l-4 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 tarte:'<svg viewBox="0 0 96 60"><ellipse cx="48" cy="34" rx="38" ry="16" fill="none" stroke="currentColor" stroke-width="3"/><ellipse cx="48" cy="32" rx="28" ry="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5"/></svg>',
 gateau:'<svg viewBox="0 0 96 60"><path d="M20 50V28h56v22Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M20 36c8 6 14-4 22 2s14-4 22 2 10-2 12-2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M48 28v-10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="14" r="3" fill="currentColor"/></svg>'
};

$('#theme').addEventListener('click',function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('farelle-theme',root.dataset.theme)}catch(e){}});
var burger=$('#burger'),nav=$('#nav');
function navTop(){root.style.setProperty('--navtop',$('#top').getBoundingClientRect().bottom+'px')}
burger.addEventListener('click',function(){navTop();var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o))});
$$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false')})});

function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('show')},2200)}

/* fournées */
var BATCH=[[390,'Baguettes tradition','1re fournée'],[405,'Croissants & pains au chocolat',''],[450,'Pains de campagne','au levain'],[540,'Viennoiseries','2e fournée'],[630,'Pâtisseries du jour','vitrine complète'],[690,'Baguettes tradition','2e fournée'],[780,'Pains spéciaux','graines, seigle'],[990,'Baguettes tradition','fournée du soir'],[1050,'Brioches','pour le goûter']];
function hm(m){return Math.floor(m/60)+' h '+(m%60?String(m%60).padStart(2,'0'):'')}
var track=$('#track');
BATCH.forEach(function(b){var li=document.createElement('li');li.className='batch';li.innerHTML='<div class="batch__dot" aria-hidden="true"></div><div class="batch__time">'+hm(b[0])+'</div><div class="batch__what">'+b[1]+'</div><div class="batch__sub">'+(b[2]||'&nbsp;')+'</div><span class="batch__flag" hidden></span>';track.appendChild(li)});
function updateNow(){
  var n=new Date(),m=n.getHours()*60+n.getMinutes(),d=n.getDay(),txt;
  var open=d!==1&&(d===0?m>=420&&m<780:m>=390&&m<1170),working=d!==1&&d!==0&&m<1170;
  var nextI=-1;
  $$('.batch',track).forEach(function(el,i){var bm=BATCH[i][0],past=working&&m>bm+45,hot=working&&m>=bm&&m<=bm+45;
    el.classList.toggle('is-past',past);el.classList.toggle('is-hot',hot);el.classList.remove('is-next');
    if(nextI<0&&!past&&!hot&&(working?bm>m:true))nextI=i;
    var f=el.querySelector('.batch__flag');f.hidden=!hot;f.textContent=hot?'Tout chaud':'';});
  if(nextI>-1){var ne=$$('.batch',track)[nextI];ne.classList.add('is-next');var f=ne.querySelector('.batch__flag');f.hidden=false;f.textContent=working?'Prochaine':(d===6||d===0?'Mardi':'Demain');}
  var hot=BATCH.filter(function(b){return working&&m>=b[0]&&m<=b[0]+45}).pop(),next=BATCH[nextI];
  if(d===1)txt='Fermé le lundi · commandez en ligne pour mardi dès 6 h 30';
  else if(!open)txt='Boutique fermée · commandez maintenant, retrait dès la réouverture';
  else if(hot)txt='Tout chaud : '+hot[1].toLowerCase()+' sortis à '+hm(hot[0]);
  else if(next&&working)txt='Prochaine fournée : '+next[1].toLowerCase()+' à '+hm(next[0]);
  else txt='Ouvert jusqu\'à '+(d===0?'13 h':'19 h 30')+' · click & collect disponible';
  $('#fourneeNow').textContent=txt;
  var oc=$('#openNow');oc.textContent=open?'Ouvert en ce moment':'Fermé en ce moment';oc.className='open'+(open?' yes':'');
  $$('#hours li').forEach(function(li){var dd=+li.dataset.d;li.classList.toggle('is-today',dd===d||(dd===2&&d>=2&&d<=6))});
}
updateNow();setInterval(updateNow,60000);

/* catalogue + panier */
var data,cart={};
try{cart=JSON.parse(localStorage.getItem('farelle-cart'))||{}}catch(e){}
function save(){try{localStorage.setItem('farelle-cart',JSON.stringify(cart))}catch(e){}}
function prod(id){return data.produits.filter(function(p){return p.id===id})[0]}
function count(){return Object.keys(cart).reduce(function(s,k){return s+cart[k]},0)}
function total(){return Object.keys(cart).reduce(function(s,k){var p=prod(k);return s+(p?p.prix*cart[k]:0)},0)}
function init(d){
  data=d;Object.keys(cart).forEach(function(k){if(!prod(k))delete cart[k]});
  var cats=$('#cats');
  d.categories.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=c;b.setAttribute('aria-selected',i===0);b.tabIndex=i===0?0:-1;b.addEventListener('click',function(){$$('button',cats).forEach(function(x){x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});renderGrid(c)});cats.appendChild(b)});
  renderGrid(d.categories[0]);refresh();
}
function renderGrid(cat){
  var g=$('#grid');g.innerHTML='';
  data.produits.filter(function(p){return p.cat===cat}).forEach(function(p,i){
    var el=document.createElement('article');el.className='prod';el.style.animationDelay=(i*50)+'ms';
    el.innerHTML='<div class="prod__ico" aria-hidden="true">'+ICO[p.ico]+'</div>'+(p.veille?'<span class="badge">Sur commande</span>':'')+'<h3>'+p.nom+'</h3><p>'+p.desc+'</p><div class="prod__foot"><span class="price">'+eur(p.prix)+'</span><div class="qty" role="group" aria-label="Quantité de '+p.nom+'"><button type="button" data-a="-" aria-label="Retirer un '+p.nom+'">−</button><output aria-live="polite">'+(cart[p.id]||0)+'</output><button type="button" data-a="+" aria-label="Ajouter un '+p.nom+'">+</button></div></div>';
    $$('.qty button',el).forEach(function(b){b.addEventListener('click',function(){
      var n=(cart[p.id]||0)+(b.dataset.a==='+'?1:-1);if(n<=0)delete cart[p.id];else cart[p.id]=Math.min(n,60);
      $('output',el).textContent=cart[p.id]||0;save();refresh();
      if(b.dataset.a==='+'){toast(p.nom+' ajouté · '+count()+' article'+(count()>1?'s':''));var cb=$('#cartBtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}
    })});
    g.appendChild(el);
  });
}
function refresh(){
  $('#cartCount').textContent=count();
  var body=$('#cartBody'),ks=Object.keys(cart);
  if(!ks.length){body.innerHTML='<p class="empty">Votre panier est vide.<br>Ajoutez une baguette, on s\'occupe du reste.</p>';$('#orderForm').hidden=true;return}
  body.innerHTML=ks.map(function(k){var p=prod(k);return '<div class="line"><div>'+p.nom+'<small>'+eur(p.prix)+' × '+cart[k]+'</small></div><strong>'+eur(p.prix*cart[k])+'</strong><button type="button" class="icon-btn" data-del="'+k+'" aria-label="Supprimer '+p.nom+'">✕</button></div>'}).join('')+'<div class="total"><span>Total</span><span>'+eur(total())+'</span></div>';
  $$('[data-del]',body).forEach(function(b){b.addEventListener('click',function(){delete cart[b.dataset.del];save();refresh();var c=$('#cats [aria-selected=true]');if(c)renderGrid(c.textContent)})});
  $('#orderForm').hidden=false;
}
fetch('data/produits.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(init).catch(function(){init(FALLBACK)});

/* tiroir */
var drawer=$('#drawer'),lastFocus;
function openCart(){lastFocus=document.activeElement;drawer.classList.add('is-open');drawer.setAttribute('aria-hidden','false');$('#cartBtn').setAttribute('aria-expanded','true');document.body.classList.add('lock');renderPick();setTimeout(function(){$('#closeCart').focus()},50)}
function closeCart(){drawer.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');$('#cartBtn').setAttribute('aria-expanded','false');document.body.classList.remove('lock');if(lastFocus)lastFocus.focus()}
$('#cartBtn').addEventListener('click',openCart);$('#closeCart').addEventListener('click',closeCart);
drawer.addEventListener('click',function(e){if(e.target===drawer)closeCart()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('is-open'))closeCart();
  if(e.key==='Tab'&&drawer.classList.contains('is-open')){var f=$$('button:not([disabled]),input,a[href]',drawer).filter(function(x){return x.offsetParent!==null});if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});

var pick={day:null,slot:null};
function renderPick(){
  var n=new Date(),start=new Date(n);start.setHours(0,0,0,0);start.setDate(start.getDate()+(n.getHours()>=20?2:1));
  var days=[],d=new Date(start);
  while(days.length<5){if(d.getDay()!==1)days.push(new Date(d));d.setDate(d.getDate()+1)}
  var pd=$('#pickDays');pd.innerHTML='';
  days.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');var k=x.toDateString();
    b.innerHTML=(i===0&&n.getHours()<20?'Demain':JOURS[x.getDay()].charAt(0).toUpperCase()+JOURS[x.getDay()].slice(1))+'<small>'+x.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+'</small>';
    b.setAttribute('aria-checked',pick.day===k);b.addEventListener('click',function(){pick.day=k;pick.slot=null;renderPick()});pd.appendChild(b)});
  if(!pick.day||!days.some(function(x){return x.toDateString()===pick.day}))pick.day=days[0].toDateString(),renderPick.again=true;
  if(renderPick.again){renderPick.again=false;return renderPick()}
  var sun=new Date(pick.day).getDay()===0,slots=sun?['7h – 8h','8h – 9h','9h – 10h','10h – 11h','11h – 12h']:['6h30 – 7h30','7h30 – 8h30','8h30 – 10h','11h30 – 13h','16h30 – 18h','18h – 19h30'];
  var ps=$('#pickSlots');ps.innerHTML='';
  slots.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=s;var full=(s.length+new Date(pick.day).getDate()+i)%7===0;b.disabled=full;if(full)b.title='Créneau complet';b.setAttribute('aria-checked',pick.slot===s);b.addEventListener('click',function(){pick.slot=s;renderPick()});ps.appendChild(b)});
}
function validate(i,msg){var ok=i.checkValidity();i.classList.toggle('is-invalid',!ok);i.setAttribute('aria-invalid',!ok);var e=i.parentNode.querySelector('.err');if(e)e.textContent=ok?'':msg;return ok}
$('#orderForm').addEventListener('submit',function(e){
  e.preventDefault();var err=$('#orderErr');err.textContent='';
  if(!pick.slot){err.textContent='Choisissez un créneau de retrait.';return}
  var ok=[validate($('#oName'),'Indiquez un nom.'),validate($('#oTel'),'Numéro français attendu, ex. 06 12 34 56 78.')].every(Boolean);
  if(!ok){$('.is-invalid',this).focus();return}
  var num='F-'+String(Math.floor(1000+Math.random()*9000));
  var order={num:num,jour:pick.day,creneau:pick.slot,nom:$('#oName').value.trim(),lignes:cart,total:total(),cree:new Date().toISOString()};
  try{var h=JSON.parse(localStorage.getItem('farelle-orders')||'[]');h.push(order);localStorage.setItem('farelle-orders',JSON.stringify(h))}catch(x){}
  var dd=new Date(pick.day).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  $('#done').innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 25l7 7 13-15" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg><p>Commande enregistrée (démonstration)</p><p class="num">'+num+'</p><p><strong>'+order.nom+'</strong>, votre sac sera prêt <strong>'+dd+'</strong>, créneau <strong>'+pick.slot+'</strong>.<br>Total à régler sur place : <strong>'+eur(order.total)+'</strong></p><p class="small muted">Sur le vrai site, la boulangerie reçoit la commande et vous envoie un SMS de confirmation. Ici, rien n\'est transmis.</p><button class="btn" type="button" id="newOrder">Fermer</button>';
  this.hidden=true;$('#cartBody').hidden=true;$('#done').hidden=false;$('#done').focus();
  cart={};save();$('#cartCount').textContent='0';var c=$('#cats [aria-selected=true]');if(c)renderGrid(c.textContent);
  $('#newOrder').addEventListener('click',function(){$('#done').hidden=true;$('#cartBody').hidden=false;pick={day:null,slot:null};$('#orderForm').reset();refresh();closeCart()});
});

/* parts */
function parts(){
  var n=+$('#parts').value;$('#partsOut').textContent=n;
  var g=Math.ceil(n/6),choux=Math.max(30,n*3);
  $('#feteRes').innerHTML='<h3>Pour '+n+' convive'+(n>1?'s':'')+'</h3><ul><li><strong>'+g+' entremets</strong> de 6 parts'+(g>1?' (ou un grand format sur commande)':'')+' · env. '+eur(g*22)+'</li><li>ou <strong>'+choux+' choux</strong> en pièce montée · '+eur(choux*1.6)+'</li><li><strong>'+Math.ceil(n/3)+' baguettes</strong> pour accompagner le repas</li></ul><p class="small muted" style="margin:0">Estimation indicative, prix de démonstration.</p><a class="btn" href="#contact">Demander un devis</a>';
}
$('#parts').addEventListener('input',parts);parts();

/* contact */
$('#contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  var ok=[validate($('#cName'),'Indiquez votre nom.'),validate($('#cMail'),'Adresse e-mail invalide.'),validate($('#cMsg'),'10 caractères minimum.')].every(Boolean);
  var cb=$('#cOk');$('#cOkErr').textContent=cb.checked?'':'Merci de cocher la case.';
  if(!ok||!cb.checked){($('.is-invalid',this)||cb).focus();return}
  $('#contactMsg').textContent='Merci ! Demande prête (démonstration : rien n\'est envoyé).';this.reset();
});
})();
