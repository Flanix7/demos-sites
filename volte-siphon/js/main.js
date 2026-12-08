(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement;
var eur=function(n){return Math.round(n).toLocaleString('fr-FR')+' €'};

$('#theme').addEventListener('click',function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('vs-theme',root.dataset.theme)}catch(e){}});
var burger=$('#burger'),nav=$('#nav');
burger.addEventListener('click',function(){root.style.setProperty('--navtop',$('#top').getBoundingClientRect().bottom+'px');var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',String(o))});
$$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false')})});

/* bandeau urgence */
(function(){var n=new Date(),d=n.getDay(),h=n.getHours()+n.getMinutes()/60,t;
  if(d>=1&&d<=5&&h>=8&&h<17)t='Dépannage : intervention encore possible aujourd\'hui';
  else if(d>=1&&d<=5&&h<8)t='Ouverture à 8 h · urgence ? Astreinte joignable';
  else if(d===6&&h>=9&&h<12)t='Samedi matin : dépannage urgent possible';
  else t='Hors horaires : astreinte urgence (majoration nuit / week-end)';
  $('#urgenceTxt').textContent=t;})();

/* communes (coordonnées approximatives) */
var BASE=[46.993,-1.823];
var COMMUNES={"Machecoul-Saint-Même":[46.993,-1.823],"Paulx":[46.962,-1.756],"La Marne":[46.993,-1.739],"Saint-Étienne-de-Mer-Morte":[46.928,-1.742],"Bois-de-Céné":[46.937,-1.886],"Villeneuve-en-Retz":[47.04,-1.95],"Fresnay-en-Retz":[47.02,-1.865],"Sainte-Pazanne":[47.103,-1.811],"Saint-Mars-de-Coutais":[47.111,-1.735],"Saint-Lumine-de-Coutais":[47.054,-1.726],"Saint-Philbert-de-Grand-Lieu":[47.036,-1.641],"Corcoué-sur-Logne":[46.962,-1.58],"Legé":[46.886,-1.598],"Touvois":[46.903,-1.687],"Bouin":[46.973,-1.997],"Challans":[46.846,-1.878],"Chaumes-en-Retz":[47.13,-1.91],"Port-Saint-Père":[47.133,-1.75],"Saint-Hilaire-de-Chaléons":[47.1,-1.86],"Pornic":[47.115,-2.102],"Nantes":[47.218,-1.553]};
function km(a,b){var R=6371,dl=(b[0]-a[0])*Math.PI/180,dn=(b[1]-a[1])*Math.PI/180,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(dn/2)*Math.sin(dn/2);return 2*R*Math.asin(Math.sqrt(x))}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'')}
function find(v){var n=norm(v);if(n.length<3)return null;var k=Object.keys(COMMUNES).filter(function(c){return norm(c).indexOf(n)===0||norm(c)===n})[0];return k||null}
var dl=$('#communes');Object.keys(COMMUNES).forEach(function(c){var o=document.createElement('option');o.value=c;dl.appendChild(o)});
function zoneInfo(c){var d=km(BASE,COMMUNES[c])*1.25,min=Math.round(d*1.15+5);return {d:d,min:min,ok:d<=25}}
/* radar */
var LABELS=['Machecoul-Saint-Même','Challans','Pornic','Nantes','Legé','Saint-Philbert-de-Grand-Lieu','Sainte-Pazanne','Bouin','Villeneuve-en-Retz'];
var g=$('#dots'),NS='http://www.w3.org/2000/svg',S=190/25;
Object.keys(COMMUNES).forEach(function(c){var p=COMMUNES[c],x=210+(p[1]-BASE[1])*75.7*S,y=210-(p[0]-BASE[0])*111*S;if(x<8||x>412||y<8||y>412)return;
  var dot=document.createElementNS(NS,'circle');dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',c==='Machecoul-Saint-Même'?7:4);dot.setAttribute('class','dot');dot.setAttribute('fill',c==='Machecoul-Saint-Même'?'var(--orange)':'var(--ink)');dot.dataset.c=c;g.appendChild(dot);
  var tt=document.createElementNS(NS,'title');tt.textContent=c;dot.appendChild(tt);
  if(LABELS.indexOf(c)>-1){var t=document.createElementNS(NS,'text');var main=c==='Machecoul-Saint-Même';t.setAttribute('x',x+(main?0:7));t.setAttribute('y',y+(main?22:4));if(main)t.setAttribute('text-anchor','middle');t.setAttribute('font-size',main?'12':'10');t.setAttribute('font-weight',main?'600':'400');t.setAttribute('fill','var(--ink)');t.textContent=main?'Machecoul':c.replace('-de-Grand-Lieu','').replace('Saint-','St-').replace('Sainte-','Ste-');if(x>330){t.setAttribute('text-anchor','end');t.setAttribute('x',x-7)}g.appendChild(t)}});
var sel=document.createElementNS(NS,'text');sel.setAttribute('font-size','12');sel.setAttribute('font-weight','700');sel.setAttribute('fill','var(--orange-ink)');g.appendChild(sel);
function showZone(input,out){var c=find(input.value);$$('.dot').forEach(function(d){var on=d.dataset.c===c;d.classList.toggle('hit',on);if(on){sel.textContent=c;var x=+d.getAttribute('cx'),y=+d.getAttribute('cy');sel.setAttribute('x',x);sel.setAttribute('y',y-12);sel.setAttribute('text-anchor',x>300?'end':x<120?'start':'middle')}});if(!c)sel.textContent='';
  if(!input.value.trim()){out.textContent='';out.className='mono zone-res';return null}
  if(!c){out.textContent='Commune inconnue dans cette démo : appelez-nous, on regarde ensemble.';out.className='mono zone-res ko';return null}
  var z=zoneInfo(c);
  out.textContent=z.ok?('✓ '+c+' · environ '+Math.round(z.d)+' km · ~'+z.min+' min depuis l\'atelier'):('✕ '+c+' · environ '+Math.round(z.d)+' km : hors zone habituelle, nous consulter');
  out.className='mono zone-res '+(z.ok?'ok':'ko');return c}
$('#zoneInput').addEventListener('input',function(){showZone(this,$('#zoneOut'))});

/* devis */
var JOBS={
 depannage:{t:'Dépannage plomberie',s:'Fuite, WC, robinetterie',p:[['h','Temps d\'intervention estimé',1,4,1,' h']],f:function(v,g){return [['Déplacement & diagnostic',55,55],['Main-d\'œuvre ('+v.h+' h)',50*v.h,62*v.h],['Petites fournitures',15*(1+g),60*(1+g)]]},delai:'24 à 72 h (sous 24 h si urgent)'},
 chauffe:{t:'Chauffe-eau',s:'Remplacement de ballon',p:[['l','Capacité',100,300,50,' L']],f:function(v,g){var k=[1,1.35,2.6][g];return [['Ballon '+v.l+' L'+(g===2?' thermodynamique':''),(300+v.l*1.5)*k,(380+v.l*2)*k],['Dépose, pose et raccordements',320,480],['Groupe de sécurité & accessoires',60,110],['Évacuation de l\'ancien ballon',40,40]]},delai:'2 à 5 jours'},
 sdb:{t:'Salle de bain',s:'Rénovation clé en main',p:[['m','Surface',3,12,0.5,' m²']],f:function(v,g){var k=[1,1.3,1.75][g];return [['Dépose & évacuation',60*v.m,90*v.m],['Plomberie & électricité',1600,2400],['Carrelage, faïence, étanchéité',105*v.m*k,160*v.m*k],['Sanitaires & meuble vasque',900*k,1500*k],['Douche à l\'italienne & paroi',700*k,1150*k]]},delai:'8 à 15 jours ouvrés'},
 tableau:{t:'Tableau électrique',s:'Mise en sécurité / normes',p:[['c','Nombre de circuits',6,24,1,'']],f:function(v,g){var k=[1,1.2,1.45][g];return [['Diagnostic & repérage',90,90],['Coffret, disjoncteurs, interrupteurs différentiels',(260+24*v.c)*k,(330+32*v.c)*k],['Main-d\'œuvre ('+Math.ceil(v.c/3)+' à '+Math.ceil(v.c/2)+' h)',55*Math.ceil(v.c/3),62*Math.ceil(v.c/2)],['Mise à la terre & liaisons',80,220]]},delai:'1 à 2 jours'},
 points:{t:'Prises & éclairage',s:'Ajout ou déplacement',p:[['n','Nombre de points',1,20,1,'']],f:function(v,g){var k=[1,1.25,1.6][g];return [['Déplacement',55,55],['Création de points ('+v.n+')',70*v.n*k,115*v.n*k],['Saignées & rebouchage',v.n>4?120:0,v.n>4?280:90]]},delai:'1 à 3 jours'},
 borne:{t:'Borne de recharge',s:'Wallbox 7 kW',p:[['d','Distance tableau → parking',3,40,1,' m']],f:function(v,g){return [['Borne 7 kW '+['standard','pilotable','pilotable + badge'][g],[550,800,1150][g],[700,980,1400][g]],['Câble & cheminement ('+v.d+' m)',18*v.d,26*v.d],['Protections dédiées',180,260],['Pose & mise en service',300,420]]},delai:'1 jour, sous 2 à 3 semaines'}
};
var st={job:null,step:1,vals:{},commune:null};
var jobs=$('#jobs');
Object.keys(JOBS).forEach(function(k){var j=JOBS[k],l=document.createElement('label');l.className='choice';l.innerHTML='<input type="radio" name="job" value="'+k+'"><span><b>'+j.t+'</b><small>'+j.s+'</small></span>';$('input',l).addEventListener('change',function(){st.job=k;st.vals={};JOBS[k].p.forEach(function(p){st.vals[p[0]]=Math.round((p[2]+p[3])/2/p[4])*p[4]});live();setTimeout(function(){go(2)},180)});jobs.appendChild(l)});
function gamme(){return +$('input[name=gamme]:checked').value}
function compute(){
  if(!st.job)return null;var j=JOBS[st.job],lines=j.f(st.vals,gamme()).filter(function(l){return l[2]>0});
  if($('#urgent').checked)lines.push(['Majoration intervention urgente',80,140]);
  if(st.commune){var z=zoneInfo(st.commune);var dep=z.d<=10?0:Math.round((z.d-10)*0.9);if(dep)lines.push(['Frais de déplacement ('+Math.round(z.d)+' km)',dep,dep])}
  var ht=[0,0];lines.forEach(function(l){ht[0]+=l[1];ht[1]+=l[2]});var tva=$('#ancien').checked?0.10:0.20;
  return {lines:lines,ht:ht,tva:tva,ttc:[ht[0]*(1+tva),ht[1]*(1+tva)],j:j};
}
function live(){var r=compute();$('#live').textContent=r?('Estimation en cours : '+eur(r.ttc[0])+' – '+eur(r.ttc[1])+' TTC'):'Choisissez un type de travaux.'}
function renderDetails(){var j=JOBS[st.job],d=$('#details');d.innerHTML='<p class="mono" style="margin:0 0 1rem;color:var(--orange-ink)">'+j.t.toUpperCase()+'</p>';
  j.p.forEach(function(p){var w=document.createElement('div');w.className='slider';var id='sl-'+p[0];w.innerHTML='<label for="'+id+'"><span>'+p[1]+'</span><output>'+String(st.vals[p[0]]).replace('.',',')+p[5]+'</output></label><input id="'+id+'" type="range" min="'+p[2]+'" max="'+p[3]+'" step="'+p[4]+'" value="'+st.vals[p[0]]+'">';
    $('input',w).addEventListener('input',function(){st.vals[p[0]]=+this.value;$('output',w).textContent=String(this.value).replace('.',',')+p[5];live()});d.appendChild(w)})}
$$('input[name=gamme],#ancien,#urgent').forEach(function(i){i.addEventListener('change',live)});
function renderResult(){var r=compute();if(!r)return;var z=st.commune?zoneInfo(st.commune):null;
  $('#result').innerHTML='<div><p class="mono" style="color:var(--orange-ink);margin:0">ESTIMATION · '+r.j.t.toUpperCase()+'</p><p class="range">'+eur(r.ttc[0])+' – '+eur(r.ttc[1])+'</p><p class="mono">TTC · TVA '+Math.round(r.tva*100)+' % · '+(st.commune||'')+'</p><p>Délai habituel : <strong>'+r.j.delai+'</strong>.'+(z&&!z.ok?' <strong>Attention : commune hors de notre zone habituelle.</strong>':'')+'</p><p class="mono tiny">Fourchette indicative calculée avec des prix de démonstration. Le devis définitif, gratuit et ferme, est établi après visite.</p><div class="acts"><a class="btn" href="#contact" id="sendDevis">Recevoir ce devis</a><button type="button" class="btn btn--line" id="printDevis">Imprimer / PDF</button></div></div><table><thead><tr><th>Poste (HT)</th><th>Fourchette</th></tr></thead><tbody>'+r.lines.map(function(l){return '<tr><td>'+l[0]+'</td><td>'+(Math.round(l[1])===Math.round(l[2])?eur(l[1]):eur(l[1])+' – '+eur(l[2]))+'</td></tr>'}).join('')+'<tr><th>Total HT</th><th>'+eur(r.ht[0])+' – '+eur(r.ht[1])+'</th></tr><tr><td>TVA '+Math.round(r.tva*100)+' %</td><td>'+eur(r.ht[0]*r.tva)+' – '+eur(r.ht[1]*r.tva)+'</td></tr><tr><th>Total TTC</th><th>'+eur(r.ttc[0])+' – '+eur(r.ttc[1])+'</th></tr></tbody></table>';
  $('#printDevis').addEventListener('click',function(){window.print()});
  $('#sendDevis').addEventListener('click',function(){$('#cMsg').value='Estimation en ligne : '+r.j.t+' à '+st.commune+', '+eur(r.ttc[0])+' – '+eur(r.ttc[1])+' TTC. Merci de me recontacter pour une visite.'});
}
function go(n){
  if(n===2&&!st.job){$('#live').textContent='Choisissez un type de travaux.';return}
  if(n===4){var c=showZone($('#commune'),$('#zoneRes'));var i=$('#commune');if(!c){i.classList.add('is-invalid');i.setAttribute('aria-invalid','true');i.parentNode.querySelector('.err').textContent='Choisissez une commune de la liste.';i.focus();return}i.classList.remove('is-invalid');i.removeAttribute('aria-invalid');i.parentNode.querySelector('.err').textContent='';st.commune=c}
  st.step=n;if(n===2)renderDetails();if(n===4)renderResult();
  $$('.pane').forEach(function(p){p.hidden=+p.dataset.pane!==n});
  $$('.devis__steps li').forEach(function(li){var s=+li.dataset.s;li.classList.toggle('on',s===n);li.classList.toggle('done',s<n)});
  $('#prev').hidden=n===1;$('#next').hidden=n===4;$('#next').textContent=n===3?'Voir l\'estimation →':'Continuer →';live();
  var pane=$('.pane[data-pane="'+n+'"]');var f=$('input,button,a',pane);if(f&&n>1)f.focus({preventScroll:true});
  var top=$('#devis').getBoundingClientRect().top;if(top<-200)$('#devis').scrollIntoView({behavior:'smooth'});
}
$('#next').addEventListener('click',function(){go(st.step+1)});
$('#prev').addEventListener('click',function(){go(st.step-1)});
$('#commune').addEventListener('input',function(){showZone(this,$('#zoneRes'))});
$('#commune').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go(4)}});
$('#devisForm').addEventListener('submit',function(e){e.preventDefault()});
live();

/* avant / après */
var ba=$('#ba'),rg=$('.ba__range',ba);rg.addEventListener('input',function(){ba.style.setProperty('--pos',this.value+'%')});

/* contact */
function validate(i,msg){var ok=i.checkValidity();i.classList.toggle('is-invalid',!ok);i.setAttribute('aria-invalid',!ok);var e=i.parentNode.querySelector('.err');if(e)e.textContent=ok?'':msg;return ok}
$('#cFile').addEventListener('change',function(){var f=this.files[0];$('#cFileInfo').textContent=f?('Photo prête : '+f.name+' ('+Math.round(f.size/1024)+' Ko), non envoyée dans cette démo.'):'La photo reste sur votre appareil dans cette démo.'});
$('#contactForm').addEventListener('submit',function(e){e.preventDefault();
  var ok=[validate($('#cName'),'Indiquez votre nom.'),validate($('#cTel'),'Numéro français attendu, ex. 06 12 34 56 78.'),validate($('#cMsg'),'Décrivez votre besoin (10 caractères min.).')].every(Boolean);
  var cb=$('#cOk');$('#cOkErr').textContent=cb.checked?'':'Merci de cocher la case.';
  if(!ok||!cb.checked){($('.is-invalid',this)||cb).focus();return}
  $('#contactMsg').textContent='✓ Demande prête. Démonstration : rien n\'est envoyé.';this.reset();
});
})();
