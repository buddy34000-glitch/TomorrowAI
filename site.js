'use strict';
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Ouvrir le menu')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('resize',()=>{if(innerWidth>900)closeMenu()});
const panel=document.querySelector('#chat-panel'),launcher=document.querySelector('.chat-launcher'),close=document.querySelector('.chat-close'),frame=panel.querySelector('iframe');
let trigger=launcher;
function openChat(from){trigger=from||launcher;panel.hidden=false;launcher.setAttribute('aria-expanded','true');if(!frame.getAttribute('src')) frame.src=frame.dataset.src;close.focus()}
function closeChat(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');trigger.focus()}
launcher.addEventListener('click',()=>panel.hidden?openChat(launcher):closeChat());
close.addEventListener('click',closeChat);
document.querySelectorAll('.open-chat').forEach(b=>b.addEventListener('click',()=>openChat(b)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!panel.hidden)closeChat();else if(nav.classList.contains('open')){closeMenu();menu.focus()}}});
// Static simulations: no network call, no customer data, no actual event or email.
const examples={
 emails:{input:'E-mail : Facture fournisseur — décembre. Pièce jointe : Facture-2026-041.pdf',steps:['Identifier le type de message','Extraire les montants du PDF','Préparer le classement et la ligne de suivi'],title:'Facture archivée et montants enregistrés',rows:[['Fournisseur','Exemple SARL'],['Total HT','450,00 €'],['TVA (20 %)','90,00 €'],['Total TTC','540,00 €'],['Dossier','Factures / Décembre']]},
 devis:{input:'Dictée : « Nettoyage de toiture 140 m² à 12 € HT, TVA 20 %. »',steps:['Reconnaître la prestation et la quantité','Calculer les montants selon le catalogue','Préparer le devis pour validation'],title:'Devis prêt à être vérifié',rows:[['Prestation','Nettoyage toiture'],['Quantité','140 m²'],['Total HT','1 680,00 €'],['TVA','336,00 €'],['Total TTC','2 016,00 €'],['Statut','À valider']]},
 rdv:{input:'Visiteur : « Je souhaite un rendez-vous pour parler de mon site Internet. »',steps:['Identifier le motif du rendez-vous','Vérifier le créneau dans le calendrier fictif','Attendre la confirmation du visiteur'],title:'Proposition de rendez-vous',rows:[['Motif','Projet de site Internet'],['Créneau (exemple)','Mardi, 10 h 00'],['Durée','30 min'],['Statut','À confirmer']]}
};
const demo=document.querySelector('#demo-content'),run=document.querySelector('#demo-run');
if(demo&&run){let key='emails',finished=false;const tabs=[...document.querySelectorAll('.demo-tab')];const runIcon=run.querySelector('svg').outerHTML;const render=()=>{const d=examples[key];demo.innerHTML='<div class="demo-input"><small>Exemple d’entrée</small><p>'+d.input+'</p></div><div class="demo-flow">'+d.steps.map((s,i)=>'<div class="demo-step'+(finished?' done':'')+'"><span>'+(finished?'✓':i+1)+'</span><span>'+s+'</span></div>').join('')+'</div>'+(finished?'<div class="demo-result"><small>Résultat illustratif</small><strong>'+d.title+'</strong><dl>'+d.rows.map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join('')+'</dl></div>':'');run.innerHTML=(finished?'Rejouer l’exemple':'Lancer l’exemple')+' '+runIcon};
tabs.forEach(t=>t.addEventListener('click',()=>{key=t.dataset.demo;finished=false;tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===t)));render()}));run.addEventListener('click',()=>{finished=true;render()});render()}
