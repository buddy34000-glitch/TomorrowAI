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

/* Optional audience analytics. Consent is local; no PostHog script is requested before acceptance. */
(() => {
  const consentKey = 'tomorrowai.analytics-consent.v1';
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  let consent = null;
  let started = false;
  let ready = false;
  let pageviewSent = false;
  const readChoice = () => {
    try {
      const value = JSON.parse(localStorage.getItem(consentKey));
      if (value && ['yes', 'no'].includes(value.choice) && Number.isFinite(value.at) &&
          value.at <= Date.now() && Date.now() - value.at < maxAge) return value.choice;
    } catch { /* Storage may be unavailable; ask again on subsequent pages. */ }
    return null;
  };
  consent = readChoice();

  const banner = document.createElement('section');
  banner.className = 'analytics-consent ph-no-capture';
  banner.id = 'analytics-consent';
  banner.setAttribute('aria-label', 'Préférences de mesure d’audience');
  banner.innerHTML = '<div class="container analytics-consent-inner"><div><strong>Mesure d’audience facultative</strong><p>Avec votre accord, PostHog mesure les visites et les clics pour améliorer le site. Aucun enregistrement de session. Vous pouvez refuser ou modifier votre choix à tout moment. <a href="confidentialite.html">En savoir plus</a>.</p></div><div class="analytics-consent-actions"><button type="button" class="btn small analytics-choice" data-choice="no">Refuser</button><button type="button" class="btn small analytics-choice" data-choice="yes">Accepter</button></div></div>';
  banner.hidden = consent !== null;
  const main = document.querySelector('main');
  if (main) main.before(banner); else document.body.prepend(banner);
  const preferences = document.createElement('button');
  preferences.type = 'button';
  preferences.className = 'analytics-preferences ph-no-capture';
  preferences.textContent = 'Préférences cookies';
  preferences.setAttribute('aria-controls', banner.id);
  preferences.setAttribute('aria-expanded', String(!banner.hidden));
  const footer = document.querySelector('.footer-bottom > div');
  (footer || document.body).append(preferences);

  function showPreferences(show) {
    banner.hidden = !show;
    preferences.setAttribute('aria-expanded', String(show));
    if (show) banner.querySelector('button').focus();
  }

  function enableCapture(sdk) {
    sdk.opt_in_capturing();
    if (!pageviewSent) {
      pageviewSent = true;
      sdk.capture('$pageview');
    }
  }

  function startAnalytics() {
    if (started || consent !== 'yes') return;
    started = true;
    try {
      // Official PostHog HTML loader, intentionally invoked only after consent.
      !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
      window.posthog.init("phc_vHfFiVkWgR3wBErriHgVNFViArjhC8p3EnEgdzGXAzwh", {
        api_host: 'https://eu.i.posthog.com',
        defaults: '2026-08-30',
        opt_out_capturing_by_default: true,
        person_profiles: 'never',
        capture_pageview: false,
        capture_pageleave: true,
        disable_session_recording: true,
        disable_surveys: true,
        capture_exceptions: false,
        enable_heatmaps: false,
        mask_all_text: true,
        mask_all_element_attributes: true,
        autocapture: {
          dom_event_allowlist: ['click'],
          element_allowlist: ['a', 'button'],
          css_selector_allowlist: ['.btn', '.nav a', '.text-link', '.chat-launcher', '.open-chat', '.demo-tab']
        },
        before_send: event => consent === 'yes' ? event : null,
        loaded: sdk => {
          ready = true;
          if (consent !== 'yes') { sdk.opt_out_capturing(); return; }
          enableCapture(sdk);
        }
      });
    } catch { /* Analytics must never interrupt the site. */ }
  }

  function applyChoice(choice, save) {
    consent = choice;
    if (save) {
      try { localStorage.setItem(consentKey, JSON.stringify({ choice, at: Date.now() })); } catch {}
    }
    if (choice === 'yes') {
      if (ready) {
        try { enableCapture(window.posthog); } catch {}
      } else startAnalytics();
    } else if (started) {
      try { window.posthog.opt_out_capturing(); } catch {}
    }
  }

  banner.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
    applyChoice(button.dataset.choice, true);
    showPreferences(false);
  }));
  preferences.addEventListener('click', () => showPreferences(banner.hidden));
  window.addEventListener('storage', event => {
    if (event.key !== consentKey && event.key !== null) return;
    applyChoice(readChoice(), false);
    showPreferences(consent === null);
  });

  // Fixed event names only; never collect form values, URLs of external links or chat messages.
  document.addEventListener('click', event => {
    if (consent !== 'yes' || !ready || !(event.target instanceof Element)) return;
    const target = event.target.closest('a,button');
    if (!target || target.closest('.ph-no-capture')) return;
    let name;
    if (target.matches('a[href^="https://tally.so/"]')) name = 'quote_link_clicked';
    else if (target.matches('a[href^="https://calendly.com/"]')) name = 'booking_link_clicked';
    else if (target.matches('.open-chat') || (target.matches('.chat-launcher') && target.getAttribute('aria-expanded') === 'true')) name = 'chat_opened';
    if (name) { try { window.posthog.capture(name); } catch {} }
  });
  if (consent === 'yes') startAnalytics();
})();
