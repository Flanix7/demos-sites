(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement,lang='fr';
var EN={skip:'Skip to content',nav1:'The house',nav2:'Rooms',nav3:'Surroundings',nav4:'FAQ',cta:'Availability',h_k:'Gîte &amp; B&amp;B · Pays de Retz, France',h_t:'The lake is <em>ten minutes away by bike.</em> Everything else can wait.',h_p:'A carefully restored 1870 stone longhouse between the marshes and Lake Grand-Lieu. Three bedrooms, a large garden, bikes to borrow and a homemade breakfast.',f1:'guests',f2:'bedrooms',f3:'of garden',q_in:'Check-in',q_out:'Check-out',q_g:'Guests',q_btn:'See price',m_k:'The house',m_t:'Thick walls, blue shutters and the quiet of the marshes',m_p1:'People come here to slow down. Mornings start with bread from the village bakery and jam from the garden. Afternoons are for cycling along the canals, or the hammock under the old pear tree.',m_p2:'The longhouse kept its beams and fireplace, and gained a fitted kitchen, fibre Wi-Fi and an EV charging point.',a1:'Fibre Wi-Fi',a2:'Fitted kitchen',a3:'Free bikes',a4:'EV charger',a5:'Pets welcome',a6:'Beds made on arrival',c_k:'Bedrooms',c_t:'Three rooms, three moods',r1:'L\'Aigrette',r1d:'King-size bed, garden view, private shower room.',r1c:'2 guests · 18 m²',r2:'Le Grenier',r2d:'Under the beams, two single beds that can be joined, ideal for children.',r2c:'2 guests · 22 m²',r3:'La Cheminée',r3d:'Double bed, reading corner, direct access to the terrace.',r3c:'2 guests · 20 m²',ph_note:'Royalty-free illustration photos, to be replaced with photos of the property.',b_k:'Book direct',b_t:'Availability and prices, no booking fees',b_p:'Click your arrival date, then your departure date. Minimum stay 2 nights, 5 nights in July and August.',lg1:'Booked',lg2:'High season',lg3:'Your stay',x_k:'Surroundings',x_t:'Between lake, marshes and ocean',x_p:'Tap a point on the map to see the distance and our tips.',z_k:'Good to know',z_t:'Your questions',ex:'Sample review',ex1:'“We cycled around the lake with the kids, and the breakfast alone was worth the trip.”',exa:'— Sample guests',q1:'What time is check-in?',a1x:'Check-in from 4 pm, check-out before 11 am. We adapt when we can: just let us know in advance.',q2:'Are pets allowed?',a2x:'Yes, one pet per stay, €8 per night. The garden is fully enclosed.',q3:'How does payment work?',a3x:'A 30% deposit confirms the booking, the balance is paid on arrival.',q4:'Can we come without a car?',a4x:'The nearest station is 12 km away. We can pick you up on request, and bikes are free to borrow.',q5:'Is the tourist tax included?',a5x:'It is added to the price and paid to the town. The amount shown in the calculator is indicative.',ct_k:'Contact',ct_t:'A question before booking?',l_name:'Name',l_mail:'Email',l_msg:'Message',l_ok:'I agree that my data will only be used to answer my request.',l_send:'Send',ft1:'Legal notice',ft2:'Privacy &amp; cookies',demo:'Demo website — property, address, prices, availability and reviews are fictitious. Royalty-free photos (see CREDITS).'};
var FR={};$$('[data-i18n]').forEach(function(el){FR[el.dataset.i18n]=el.innerHTML});
var T={fr:{night:'nuit',nights:'nuits',from:'Arrivée',to:'Départ',choose:'Choisissez vos dates sur le calendrier.',adults:'Adultes',kids:'Enfants',bf:'Petit-déjeuner maison',pet:'Avec un animal',clean:'Ménage de fin de séjour',tax:'Taxe de séjour (indicative)',total:'Total',dep:'Acompte de 30 % pour confirmer',req:'Demander cette réservation',min:'Séjour minimum : ',busy:'Ces dates chevauchent une réservation existante.',name:'Nom',mail:'E-mail',send:'Envoyer la demande',done:'Demande envoyée (démonstration)',doneP:'Sur le vrai site, les propriétaires reçoivent votre demande et vous répondent sous 24 h. Ici, rien n\'est transmis.',again:'Nouvelle simulation',note:'Prix de démonstration. Aucun paiement en ligne dans cette démo.',per:'/ nuit',bfu:'9 € / pers. / jour',petu:'8 € / nuit',months:'fr-FR',sent:'Merci ! Message prêt (démonstration : rien n\'est envoyé).',errName:'Indiquez votre nom.',errMail:'Adresse e-mail invalide.',errMsg:'10 caractères minimum.',errOk:'Merci de cocher la case.',dist:'depuis la longère',dow:['L','M','M','J','V','S','D']},
 en:{night:'night',nights:'nights',from:'Check-in',to:'Check-out',choose:'Pick your dates on the calendar.',adults:'Adults',kids:'Children',bf:'Homemade breakfast',pet:'Bringing a pet',clean:'End-of-stay cleaning',tax:'Tourist tax (indicative)',total:'Total',dep:'30% deposit to confirm',req:'Request this booking',min:'Minimum stay: ',busy:'These dates overlap an existing booking.',name:'Name',mail:'Email',send:'Send request',done:'Request sent (demo)',doneP:'On the real website, the owners receive your request and reply within 24 hours. Nothing is sent here.',again:'New simulation',note:'Demo prices. No online payment in this demo.',per:'/ night',bfu:'€9 / person / day',petu:'€8 / night',months:'en-GB',sent:'Thank you! Message ready (demo: nothing is sent).',errName:'Please enter your name.',errMail:'Invalid email address.',errMsg:'At least 10 characters.',errOk:'Please tick the box.',dist:'from the house',dow:['M','T','W','T','F','S','S']}};
function t(k){return T[lang][k]}
function eur(n){return n.toLocaleString(lang==='fr'?'fr-FR':'en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:0})}

$('#theme').addEventListener('click',function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('mv-theme',root.dataset.theme)}catch(e){}});
var burger=$('#burger'),nav=$('#nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o))});
$$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false')})});

function setLang(l){lang=l;root.lang=l;$$('[data-i18n]').forEach(function(el){var k=el.dataset.i18n;el.innerHTML=l==='en'&&EN[k]?EN[k]:FR[k]});
  $$('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
  try{localStorage.setItem('mv-lang',l)}catch(e){}renderCal();renderQuote();renderPois();
  var u=new URL(location.href);if(l==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');history.replaceState(null,'',u)}
$$('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});

/* calendrier */
var today=new Date();today.setHours(0,0,0,0);
var view=new Date(today.getFullYear(),today.getMonth(),1);
var st={a:null,b:null,ad:2,ch:0,bf:false,pet:false,sent:false};
function k(d){return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function season(d){var m=d.getMonth();return (m===6||m===7)?'hi':(m>=3&&m<=5||m===8)?'mid':'low'}
function price(d){var s=season(d),w=d.getDay(),p={hi:145,mid:115,low:95}[s];if(s!=='hi'&&(w===5||w===6))p+=10;return p}
function minN(d){return season(d)==='hi'?5:2}
var BUSY={};(function(){var d=new Date(today),seed=11;for(var i=0;i<420;){seed=(seed*9301+49297)%233280;var gap=2+seed%9;d.setDate(d.getDate()+gap);seed=(seed*9301+49297)%233280;var len=2+seed%4;for(var j=0;j<len;j++){var x=new Date(d);x.setDate(x.getDate()+j);BUSY[k(x)]=1}d.setDate(d.getDate()+len);i+=gap+len}})();
function isBusy(d){return !!BUSY[k(d)]}
function rangeFree(a,b){var d=new Date(a);while(d<b){if(isBusy(d))return false;d.setDate(d.getDate()+1)}return true}
function nights(){if(!st.a||!st.b)return 0;return Math.round((st.b-st.a)/864e5)}
var msg='';
function renderCal(){
  var box=$('#months');box.innerHTML='';
  for(var m=0;m<2;m++){
    var first=new Date(view.getFullYear(),view.getMonth()+m,1),mon=document.createElement('div');mon.className='month';
    mon.innerHTML='<h3>'+first.toLocaleDateString(t('months'),{month:'long',year:'numeric'})+'</h3><div class="dow">'+t('dow').map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>';
    var g=document.createElement('div');g.className='days';var off=(first.getDay()+6)%7;for(var i=0;i<off;i++)g.appendChild(document.createElement('span'));
    var n=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
    for(var d=1;d<=n;d++){(function(day){
      var b=document.createElement('button');b.type='button';b.className='day';var past=day<today,busy=isBusy(day);
      b.innerHTML=day.getDate()+'<small>'+price(day)+'</small>';
      if(past)b.classList.add('past');if(busy)b.classList.add('busy');if(season(day)==='hi')b.classList.add('hi');
      var canEnd=st.a&&!st.b&&day>st.a&&rangeFree(st.a,day);
      b.disabled=past||(busy&&!canEnd);
      if(st.a&&+day===+st.a)b.classList.add('start');if(st.b&&+day===+st.b)b.classList.add('end');
      if(st.a&&st.b&&day>st.a&&day<st.b)b.classList.add('in');
      b.setAttribute('aria-label',day.toLocaleDateString(t('months'),{weekday:'long',day:'numeric',month:'long'})+(busy?' — '+(lang==='fr'?'réservé':'booked'):' — '+price(day)+' € '+t('per')));
      b.setAttribute('aria-pressed',!!((st.a&&+day===+st.a)||(st.b&&+day===+st.b)));
      b.addEventListener('click',function(){pick(day)});
      g.appendChild(b)})(new Date(first.getFullYear(),first.getMonth(),d))}
    mon.appendChild(g);box.appendChild(mon);
  }
  $('#mPrev').disabled=view.getFullYear()===today.getFullYear()&&view.getMonth()===today.getMonth();
}
function pick(day){
  msg='';st.sent=false;
  if(!st.a||st.b||day<=st.a){if(isBusy(day))return;st.a=day;st.b=null}
  else{if(!rangeFree(st.a,day)){msg=t('busy');st.a=isBusy(day)?null:day;st.b=null}
    else{var n=Math.round((day-st.a)/864e5);if(n<minN(st.a)){msg=t('min')+minN(st.a)+' '+t('nights');}else st.b=day}}
  renderCal();renderQuote();
}
$('#mPrev').addEventListener('click',function(){view.setMonth(view.getMonth()-1);renderCal()});
$('#mNext').addEventListener('click',function(){view.setMonth(view.getMonth()+1);renderCal()});

function fmt(d){return d?d.toLocaleDateString(t('months'),{weekday:'short',day:'numeric',month:'short'}):'—'}
function renderQuote(){
  var q=$('#quote'),n=nights();
  if(st.sent){q.innerHTML='<h3>'+t('done')+'</h3><p>'+fmt(st.a)+' → '+fmt(st.b)+' · '+n+' '+t(n>1?'nights':'night')+'</p><p class="note">'+t('doneP')+'</p><button class="btn" type="button" id="again">'+t('again')+'</button>';$('#again').addEventListener('click',function(){st.a=st.b=null;st.sent=false;renderCal();renderQuote()});return}
  var html='<h3>'+(n?n+' '+t(n>1?'nights':'night'):t('choose'))+'</h3><div class="dates"><div><small>'+t('from')+'</small>'+fmt(st.a)+'</div><div><small>'+t('to')+'</small>'+fmt(st.b)+'</div></div>';
  html+='<div class="row"><span>'+t('adults')+'</span><span class="stepper"><button type="button" data-s="ad" data-d="-1" aria-label="−1 '+t('adults')+'"'+(st.ad<=1?' disabled':'')+'>−</button><output>'+st.ad+'</output><button type="button" data-s="ad" data-d="1" aria-label="+1 '+t('adults')+'"'+(st.ad+st.ch>=6?' disabled':'')+'>+</button></span></div>';
  html+='<div class="row"><span>'+t('kids')+'</span><span class="stepper"><button type="button" data-s="ch" data-d="-1" aria-label="−1 '+t('kids')+'"'+(st.ch<=0?' disabled':'')+'>−</button><output>'+st.ch+'</output><button type="button" data-s="ch" data-d="1" aria-label="+1 '+t('kids')+'"'+(st.ad+st.ch>=6?' disabled':'')+'>+</button></span></div>';
  html+='<label class="opt"><input type="checkbox" id="oBf"'+(st.bf?' checked':'')+'> '+t('bf')+' <small>('+t('bfu')+')</small></label><label class="opt"><input type="checkbox" id="oPet"'+(st.pet?' checked':'')+'> '+t('pet')+' <small>('+t('petu')+')</small></label>';
  if(msg)html+='<p class="warn" role="alert">'+msg+'</p>';
  if(n){var sum=0,d=new Date(st.a);for(var i=0;i<n;i++){sum+=price(d);d.setDate(d.getDate()+1)}
    var bf=st.bf?9*(st.ad+st.ch)*n:0,pet=st.pet?8*n:0,tax=1*st.ad*n,tot=sum+bf+pet+60+tax;
    html+='<div class="row"><span>'+n+' '+t(n>1?'nights':'night')+'</span><span>'+eur(sum)+'</span></div>'+(bf?'<div class="row"><span>'+t('bf')+'</span><span>'+eur(bf)+'</span></div>':'')+(pet?'<div class="row"><span>'+t('pet')+'</span><span>'+eur(pet)+'</span></div>':'')+'<div class="row"><span>'+t('clean')+'</span><span>'+eur(60)+'</span></div><div class="row"><span>'+t('tax')+'</span><span>'+eur(tax)+'</span></div><div class="total"><span>'+t('total')+'</span><span>'+eur(tot)+'</span></div><p class="note" style="margin:0">'+t('dep')+' : <strong>'+eur(Math.round(tot*.3))+'</strong></p>';
    html+='<form id="reqForm" novalidate style="margin-top:1rem"><div class="f"><label for="qName">'+t('name')+'</label><input id="qName" autocomplete="name" required><small class="err"></small></div><div class="f"><label for="qMail">'+t('mail')+'</label><input id="qMail" type="email" autocomplete="email" required><small class="err"></small></div><button class="btn" type="submit">'+t('req')+'</button></form>';
  }
  html+='<p class="note">'+t('note')+'</p>';
  q.innerHTML=html;
  $$('.stepper button',q).forEach(function(b){b.addEventListener('click',function(){st[b.dataset.s]+=+b.dataset.d;renderQuote();var nb=$('.stepper button[data-s="'+b.dataset.s+'"][data-d="'+b.dataset.d+'"]',q);if(nb&&!nb.disabled)nb.focus()})});
  $('#oBf').addEventListener('change',function(){st.bf=this.checked;renderQuote();$('#oBf').focus()});
  $('#oPet').addEventListener('change',function(){st.pet=this.checked;renderQuote();$('#oPet').focus()});
  var f=$('#reqForm');if(f)f.addEventListener('submit',function(e){e.preventDefault();var ok=[validate($('#qName'),t('errName')),validate($('#qMail'),t('errMail'))].every(Boolean);if(!ok){$('.is-invalid',f).focus();return}st.sent=true;renderQuote();$('#quote h3').setAttribute('tabindex','-1');$('#quote h3').focus()});
}
function validate(i,m){var ok=i.checkValidity();i.classList.toggle('is-invalid',!ok);i.setAttribute('aria-invalid',!ok);var e=i.parentNode.querySelector('.err');if(e)e.textContent=ok?'':m;return ok}

/* recherche rapide */
var iso=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
$('#qIn').min=iso(today);$('#qOut').min=iso(new Date(today.getTime()+864e5));
$('#qIn').addEventListener('change',function(){if(this.value){var d=new Date(this.value+'T00:00');d.setDate(d.getDate()+1);$('#qOut').min=iso(d)}});
$('#quick').addEventListener('submit',function(e){e.preventDefault();var a=$('#qIn').value,b=$('#qOut').value;
  st.ad=Math.max(1,+$('#qG').value);st.ch=0;
  if(a){st.a=new Date(a+'T00:00');st.b=null;msg='';view=new Date(st.a.getFullYear(),st.a.getMonth(),1);if(b){var bd=new Date(b+'T00:00');if(bd>st.a){if(!rangeFree(st.a,bd))msg=t('busy');else if((bd-st.a)/864e5<minN(st.a))msg=t('min')+minN(st.a)+' '+t('nights');else st.b=bd}}if(isBusy(st.a)){msg=t('busy');st.a=null}}
  renderCal();renderQuote();$('#reserver').scrollIntoView({behavior:'smooth'})});

/* alentours */
var POI=[{id:'home',x:43,y:66,fr:['La Longère','Votre point de départ. Vélos, cartes et jumelles à disposition dans l\'entrée.'],en:['The longhouse','Your starting point. Bikes, maps and binoculars by the front door.'],km:0},
 {id:'lac',x:62,y:38,fr:['Lac de Grand-Lieu','Plus grand lac de plaine de France en hiver. Observatoires des oiseaux, balades au lever du soleil.'],en:['Lake Grand-Lieu','One of France\'s largest lowland lakes in winter. Bird hides, sunrise walks.'],km:3},
 {id:'ps',x:41,y:15,fr:['Planète Sauvage','Parc animalier à parcourir en voiture, à Port-Saint-Père. Prévoir la demi-journée.'],en:['Planète Sauvage','Drive-through wildlife park in Port-Saint-Père. Allow half a day.'],km:12},
 {id:'nantes',x:90,y:8,fr:['Nantes','Les Machines de l\'île, le château des ducs, le Voyage à Nantes en été.'],en:['Nantes','The Machines of the Isle, the Dukes\' castle, summer art trail.'],km:30},
 {id:'sp',x:66,y:62,fr:['Saint-Philbert-de-Grand-Lieu','Abbatiale carolingienne et maison du lac. Marché le dimanche matin.'],en:['Saint-Philbert-de-Grand-Lieu','Carolingian abbey church and lake visitor centre. Sunday market.'],km:14},
 {id:'mach',x:24,y:86,fr:['Machecoul','Marché du samedi, halles et porte d\'entrée du marais breton.'],en:['Machecoul','Saturday market and gateway to the Breton marshes.'],km:15},
 {id:'pornic',x:21,y:33,fr:['Pornic','Port de pêche, château, sentier côtier et plages de criques.'],en:['Pornic','Fishing harbour, castle, coastal path and small coves.'],km:32},
 {id:'noir',x:10,y:62,fr:['Île de Noirmoutier','Par le pont, ou par le passage du Gois à marée basse (horaires à vérifier !).'],en:['Noirmoutier island','By the bridge, or via the Passage du Gois at low tide (check the tide times!).'],km:60}];
var cur='lac';
function renderPois(){var box=$('#pins');box.innerHTML='';POI.forEach(function(p){var b=document.createElement('button');b.type='button';b.className='pin'+(p.id==='home'?' home':'');b.style.left=p.x+'%';b.style.top=p.y+'%';b.textContent=p[lang][0];b.setAttribute('aria-pressed',p.id===cur);b.addEventListener('click',function(){cur=p.id;renderPois();card()});box.appendChild(b)});card()}
function card(){var p=POI.filter(function(x){return x.id===cur})[0],c=$('#poiCard');c.style.animation='none';void c.offsetWidth;c.style.animation='';c.innerHTML='<h3>'+p[lang][0]+'</h3>'+(p.km?'<p class="dist">≈ '+p.km+' km '+t('dist')+' · '+(p.km<=5?(lang==='fr'?'à vélo':'by bike'):'~'+Math.round(p.km*1.3+5)+' min')+'</p>':'')+'<p>'+p[lang][1]+'</p>'}

/* contact */
$('#contactForm').addEventListener('submit',function(e){e.preventDefault();
  var ok=[validate($('#cName'),t('errName')),validate($('#cMail'),t('errMail')),validate($('#cMsg'),t('errMsg'))].every(Boolean);
  var cb=$('#cOk');$('#cOkErr').textContent=cb.checked?'':t('errOk');
  if(!ok||!cb.checked){($('.is-invalid',this)||cb).focus();return}
  $('#contactMsg').textContent=t('sent');this.reset()});

var start='fr';try{start=new URLSearchParams(location.search).get('lang')==='en'?'en':(localStorage.getItem('mv-lang')||'fr')}catch(e){}
if(start==='en')setLang('en');else{renderCal();renderQuote();renderPois()}
})();
