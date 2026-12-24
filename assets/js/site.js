'use strict';
(() => {
const $ = s => document.querySelector(s), fr = document.documentElement.lang === 'fr';
const tr = (a,b) => fr ? a : b;
const distance=$('#distance'), out=$('#distanceOut'), urgency=$('#urgency'), estimate=$('#estimate');
function calc(){
 if(!distance || !out || !urgency || !estimate) return;
 const km=Number(distance.value), level=Number(urgency.value);
 const days=Math.max(1,Math.ceil(km*.35+level*1.4)), hours=km%7+2;
 out.value=String(km);
 estimate.textContent=tr('Estimation : '+days+' '+(days===1?'jour':'jours')+', '+hours+' heures et un petit détour.','Estimate: '+days+' '+(days===1?'day':'days')+', '+hours+' hours and a small detour.');
}
if(distance && urgency){distance.addEventListener('input',calc);urgency.addEventListener('change',calc);calc();}
const tracking=$('#tracking'),track=$('#track'),steps=$('#steps'),status=$('#trackStatus');
const events=fr?['🌱 Pause botanique','☕ Pause café','🪨 Contournement d’un caillou','🍃 Contrôle de salade','🧭 Réflexion sur la meilleure direction']:['🌱 Botanical break','☕ Coffee break','🪨 Detour around a pebble','🍃 Lettuce inspection','🧭 Thinking about directions'];
if(track && tracking && steps && status){
 track.addEventListener('click',()=>{
 const value=tracking.value.trim();
 if(!value){status.textContent=tr('Indique un numéro de suivi fictif.','Enter a fictional tracking number.');tracking.focus();return;}
 const n=Array.from(value).reduce((sum,char)=>sum+char.codePointAt(0),0);
 const entries=[tr('📍 Départ : Fribourg','📍 Departure: Fribourg'),events[n%events.length],tr('📦 Arrivée : bientôt (à peu près)','📦 Arrival: soon (more or less)')];
 steps.replaceChildren(...entries.map((str,i)=>{const e=document.createElement('span');e.className='step'+(i<2?' active':'');e.textContent=str;return e;}));
 status.textContent=tr('Suivi fictif : '+value+' · aucun colis réel.','Fictional tracking: '+value+' · no real parcel.');
 });
}
const form=$('#form'),result=$('#formResult');
if(form && result){
 form.querySelector('button[type=submit]').disabled=false;
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;result.hidden=false;result.textContent=tr('Merci ! Ta demande fictive est restée dans ton navigateur. Aucun colis réel n’a été commandé.','Thank you! Your fictional request stayed in your browser. No real parcel was ordered.');form.reset();});
}
const theme=$('#theme'),storageKey='ee-theme';let saved;
try{saved=localStorage.getItem(storageKey);}catch{}
function setTheme(dark){document.body.classList.toggle('dark',dark);if(theme){theme.textContent=dark?tr('☀ Mode clair','☀ Light mode'):tr('☾ Mode sombre','☾ Dark mode');theme.setAttribute('aria-pressed',String(dark));}}
setTheme(saved?saved==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches);
if(theme)theme.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');setTheme(dark);try{localStorage.setItem(storageKey,dark?'dark':'light');}catch{}});
const toggle=$('#navToggle'),nav=$('#navLinks');
const header=$('header'),footer=$('footer'),root=document.documentElement;
function syncAnchorOffsets(){
 if(header && !(nav && nav.classList.contains('open') && toggle && getComputedStyle(toggle).display!=='none'))root.style.setProperty('--nav-height',header.offsetHeight+'px');
 if(footer)root.style.setProperty('--footer-height',footer.offsetHeight+'px');
}
syncAnchorOffsets();
if('ResizeObserver' in window){const observer=new ResizeObserver(syncAnchorOffsets);if(header)observer.observe(header);if(footer)observer.observe(footer);}
window.addEventListener('resize',syncAnchorOffsets);
if(toggle&&nav){const close=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');syncAnchorOffsets();};toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));if(!open)syncAnchorOffsets();});document.addEventListener('click',e=>{if(e.target.closest?.('a[href^="#"]'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();toggle.focus();}});}

const copy=$('#copyHandle'),copyStatus=$('#copyStatus');
if(copy&&copyStatus)copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('@escargotexpress');copyStatus.textContent=tr('Identifiant copié.','Handle copied.');}catch{copyStatus.textContent=tr('Copie manuellement @escargotexpress.','Copy @escargotexpress manually.');}});
})();