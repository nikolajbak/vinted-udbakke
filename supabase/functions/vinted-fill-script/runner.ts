// Det, bogmærket faktisk kører. Bogmærket selv er kun en indlæser, der henter
// denne tekst og evaluerer den — så en rettelse her rammer telefonen med det
// samme, uden at bogmærket skal installeres forfra.
//
// Vinteds formular bygger sig selv efterhånden: mærke, størrelse, stand og
// farve findes slet ikke i DOM'en, før en kategori er valgt. Derfor er
// rækkefølgen nedenfor ikke til pynt — kategori skal igennem først.
//
// Vælgerne er React-dialoger. Rækkerne er ikke <button>, men div'er med en
// onClick-prop, så vi finder dem på netop den prop og klikker rigtigt.
// Tekstfelterne får værdien via den native value-setter, ellers opdager React
// den ikke.
//
// Skrevet uden template literals: teksten bliver selv lagt i en template
// literal nedenfor.
export const RUNNER = String.raw`
(async function(){
// Kun én gang pr. sideindlæsning: i automatisk tilstand kan scriptet blive
// sat i gang igen, hver gang Vinted tegner siden om.
// Vagten hed __UDBAKKE_RAN__ til 8. oktober. Et gammelt brugerscript med
// runneren indbagt kører synkront og når den først, og så gav den friske
// runner op: telefonen udfyldte med en runner, der søgte på en adresse, Vinted
// har lukket, og prisen blev aldrig tjekket. Derfor egen vagt — og sætter en
// anden __UDBAKKE_RAN__, er det et gammelt script, og det skal siges.
if(window.__UDBAKKE_RAN2__)return;
window.__UDBAKKE_RAN2__=true;
var ANDEN_RUNNER=!!window.__UDBAKKE_RAN__;
window.__UDBAKKE_RAN__=true;

// r=2: serveren afviser kald fra vinted.dk uden den, så en gammel runner ikke
// kan udfylde eller melde noget (se RUNNER_GEN i index.ts).
var API=window.__UDBAKKE_API__+'&r=2';
// Automatisk tilstand kører uden at blive bedt om det, så den må aldrig
// afbryde med en dialog. Den siger kun til, når der faktisk skete noget.
var AUTO=!!window.__UDBAKKE_AUTO__;
var DRAFT_ID=null;
// Spor hvert trin. Naar noget gaar galt paa telefonen, staar det i
// window.__UDBAKKE_LOG__ i stedet for at vaere usynligt.
var LOG=window.__UDBAKKE_LOG__=[];
function log(s){LOG.push(Math.round(performance.now()/100)/10+'s '+s)}
// Et trin til serverens log. Telefonens konsol kan ikke ses fra Mac'en, og
// uden det kunne ingen sige, hvor nr. 22 strandede. Samme linje to gange i
// traek sendes kun en gang.
var SIDST_SPOR='';
function spor(s,id){
 log(s);
 if(s===SIDST_SPOR)return; SIDST_SPOR=s;
 // Samme vej som de kald, der beviseligt når frem (timedFetch): 8. oktober
 // kom ingen spor fra opret-siden, mens kategorivalgene gjorde.
 try{timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
  body:JSON.stringify({mode:'spor',id:id||null,tekst:location.pathname+' | '+s})},15000).catch(function(e){log('spor fejlede: '+(e&&e.message))})}catch(e){log('spor kastede: '+e.message)}
}

// Skaermen maa ikke slukke, mens runneren arbejder. Slukker iOS skaermen, saetter
// den fanen til at sove, og saa staar udfyldningen eller vagten efter Upload
// stille. Holdes kun i et begraenset tidsrum (vaagen(min)) og slippes, naar
// arbejdet er gjort. Laasen forsvinder, naar fanen skjules, og tages igen, naar
// den vises.
// Safari afviser Wake Lock uden et tryk paa naesten hver side (maalt 30.-31.
// oktober: NotAllowedError ved hvert sideskift; et tryk gav laasen, men den var
// vaek paa naeste side). Et baand, der bad om trykket, blev fjernet 31. oktober
// (Nikolaj: der skal ikke trykkes). I stedet afspilles en lydloes video uden
// tryk: WebKit lader skaermen vaere taendt, mens en video med lydspor spiller
// og ikke har loop (derfor springer den tilbage selv). Om det holder paa
// telefonen, siger spor »vaagen: video …« og »vaagen: siden var vaek …«.
// Videoen er NoSleep.js' (MIT, Rich Tibbett).
var LAAS=null,VAAGEN_TIL=0,VAAGEN_SIDST='',VAAGEN_UR=null,VAAGEN_VIDEO=null;
var VAAGEN_MP4='data:video/mp4;base64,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';
function vaagenMeld(s){if(s!==VAAGEN_SIDST){VAAGEN_SIDST=s;spor('vaagen: '+s)}}
function vaagenVideo(){
 if(!document.body)return;
 var v=VAAGEN_VIDEO;
 if(!v){
  v=document.createElement('video');
  v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');
  v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
  v.setAttribute('style','position:fixed;left:0;bottom:0;width:4px;height:4px;opacity:.01;pointer-events:none;z-index:2147483647');
  v.src=VAAGEN_MP4;
  v.addEventListener('timeupdate',function(){if(v.currentTime>0.5)v.currentTime=Math.random()*0.5});
  document.body.appendChild(v);
  VAAGEN_VIDEO=v;
 }
 if(!v.paused)return;
 var p=v.play();
 if(p&&p.then)p.then(function(){vaagenMeld('video spiller')},function(e){vaagenMeld('video afvist ('+(e&&e.name)+')')});
}
function tagLaas(){
 if(LAAS||document.hidden||Date.now()>=VAAGEN_TIL)return;
 if(!navigator.wakeLock){vaagenMeld('findes ikke i denne browser');vaagenVideo();return}
 navigator.wakeLock.request('screen').then(function(l){
  if(Date.now()>=VAAGEN_TIL){l.release().catch(function(){});return}
  LAAS=l;vaagenMeld('skaermen holdes taendt');
  if(VAAGEN_VIDEO)VAAGEN_VIDEO.pause();
  l.addEventListener('release',function(){if(LAAS===l)LAAS=null});
 },function(e){
  vaagenMeld('afvist ('+(e&&e.name)+'), proever video');
  vaagenVideo();
  document.addEventListener('touchend',tagLaas,{once:true,capture:true});
 });
}
function vaagen(min){
 VAAGEN_TIL=Math.max(VAAGEN_TIL,Date.now()+min*60000);
 clearTimeout(VAAGEN_UR);VAAGEN_UR=setTimeout(slip,VAAGEN_TIL-Date.now());
 tagLaas();
}
function slip(){
 VAAGEN_TIL=0;clearTimeout(VAAGEN_UR);
 if(VAAGEN_VIDEO){VAAGEN_VIDEO.pause();VAAGEN_VIDEO.remove();VAAGEN_VIDEO=null}
 if(LAAS){var l=LAAS;LAAS=null;l.release().catch(function(){})}
}
// »hidden« kommer ogsaa ved hvert sideskift, saa det er foerst, naar samme side
// vises igen efter mere end 3 s, at skaermen (eller fanen) har vaeret vaek.
var VAAGEN_SKJULT=0,VAAGEN_HAVDE='';
document.addEventListener('visibilitychange',function(){
 if(document.hidden){
  VAAGEN_SKJULT=Date.now()<VAAGEN_TIL?Date.now():0;
  VAAGEN_HAVDE=LAAS?'laas':VAAGEN_VIDEO&&!VAAGEN_VIDEO.paused?'video':'intet';
  return;
 }
 if(VAAGEN_SKJULT&&Date.now()-VAAGEN_SKJULT>3000)spor('vaagen: siden var vaek i '+Math.round((Date.now()-VAAGEN_SKJULT)/1000)+' s mens runneren arbejdede ('+VAAGEN_HAVDE+')');
 VAAGEN_SKJULT=0;tagLaas();
});

// Hvert eneste ventetraek herunder er begraenset, saa udfyldningen kan ikke gaa
// i staa. Et kaplaeb mod en tidsudloeser ville ikke standse det, den gav op
// paa - to vaelgere ville saa arbejde oven i hinanden og lukke hinandens
// dialoger. Det eneste, der reelt kan haenge, er et netvaerkskald, og de faar
// deres egen afbryder.
function timedFetch(url,opts,ms){
 var c=new AbortController();
 var timer=setTimeout(function(){c.abort()},ms||25000);
 return fetch(url,Object.assign({},opts||{},{signal:c.signal}))
  .finally(function(){clearTimeout(timer)});
}
function q(s){return document.querySelector(s)}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function norm(s){return (s||'').replace(/\s+/g,' ').trim().toLowerCase()}

function setv(el,v){
 var p=el.tagName==='TEXTAREA'?window.HTMLTextAreaElement.prototype:window.HTMLInputElement.prototype;
 Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);
 el.dispatchEvent(new Event('input',{bubbles:true}));
 el.dispatchEvent(new Event('change',{bubbles:true}));
}

// Vinteds prisfelt er et valutafelt, der læser det indtastede forskelligt
// efter, om det har fokus. Uden fokus formateres teksten som valuta, og på
// redigeringssiden (der står »149,00 kr.«) gav »120« en TOM pris i
// formularen — Gem fejlede med »Pris skal være større end eller lig med 8.0«.
// Med fokus tager det rå tal imod. React lytter på focusin/focusout, og
// el.focus() fyrer ikke, når fanen ikke har fokus. Målt 8. oktober.
function setPris(el,v){
 el.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));
 setv(el,v);
 el.dispatchEvent(new FocusEvent('focusout',{bubbles:true}));
}

// Vinted viser vaelgerne paa to maader. Er vinduet smalt - en telefon - er det
// en dialog midt paa skaermen. Er det bredt, er panelerne indlejrede i siden
// og staar aabne hele tiden; der er intet at "aabne", og maalt paa DOM'en ser
// aabent og lukket fuldstaendig ens ud.
//
// Feltet peger selv paa sit panel: #size har data-testid
// "category-size-single-grid-input", og panelet hedder det samme paa -content.
// Det gaelder alle seks felter, ogsaa kategorien (catalog-select-dropdown).
// Derfor slaas panelet op ud fra feltet frem for at lede efter "en dialog".
var picker = null;

// Vaelgerens felt. Til 17. oktober havde alle seks et fast id (#category …);
// 1. november fandt runneren ikke #category paa opret-siden i 13 af 13
// udfyldninger, og saa sprang den kategori, maerke, stoerrelse, stand, farve
// og materiale over. Titel og pris mistede deres id 31. oktober paa samme
// maade. Derfor: id -> name -> Vinteds data-testid -> label-teksten, som felt().
// Label-teksterne er gaettet, ikke maalt.
// Fra ca. 1. november (maalt 2. november i browserruden, opret- og
// redigeringssiden): hvert felt er et SKJULT input med navnet (aria-hidden,
// altid tom value) og ved siden af en knap, der viser vaerdien og aabner en
// Radix-menu paa pointerdown - ikke paa click. Knappen er feltet, og dens
// data-testid staar her. Tom knap har attributten data-placeholder.
var VAELGER_TESTID={category:'catalog-select-dropdown-input',brand:'brand-select-dropdown-input',
 size:'category-size-single-grid_chips-input',condition:'category-condition-single-list-input',
 color:'color-select-dropdown-input',material:'category-material-multi-list-input'};
var VAELGER_ORD={category:/^kategori/,brand:/^m(æ|ae)rke/,size:/^st(ø|oe)rrelse/,
 condition:/^stand/,color:/^farve/,material:/^materiale/};
function vaelger(id){
 var el=(VAELGER_TESTID[id]&&q('[data-testid="'+VAELGER_TESTID[id]+'"]'))||q('#'+id)||q('input[name="'+id+'"]');
 if(el&&el.tagName==='INPUT'&&el.getAttribute('aria-hidden')==='true'&&el.parentElement){
  var knap=el.parentElement.querySelector('button[aria-haspopup]');
  if(knap)return knap;
 }
 if(el||!VAELGER_ORD[id])return el||null;
 var alle=document.querySelectorAll('input');
 for(var i=0;i<alle.length;i++){
  if(alle[i].type==='hidden'||alle[i].type==='checkbox'||alle[i].type==='radio')continue;
  if(VAELGER_ORD[id].test(feltNavn(alle[i])))return alle[i];
 }
 return null;
}
// Formularens felter, som de staar, til spor naar et felt ikke kan findes.
function feltListe(){
 return [].slice.call(document.querySelectorAll('input,textarea'))
  .filter(function(e){return !/^ot-/.test(e.id)&&e.type!=='hidden'}).slice(0,25)
  .map(function(e){return (e.id||e.name||e.type)+(e.getAttribute('data-testid')?'['+e.getAttribute('data-testid')+']':'')+'='+feltNavn(e).slice(0,30)}).join(', ');
}

function panelFor(id){
 var el=vaelger(id); if(!el)return null;
 var tid=el.getAttribute('data-testid')||'';
 if(!/-input$/.test(tid))return null;
 var p=document.querySelector('[data-testid="'+tid.replace(/-input$/,'-content')+'"]');
 return (p&&p.offsetHeight>0)?p:null;
}

function modal(){
 var m=document.querySelector('.ReactModal__Content');
 if(m)return m;
 var rm=radixMenu();
 if(rm)return rm;
 return (picker&&picker.isConnected&&picker.offsetHeight>0)?picker:null;
}
// Den aabne vaelger-menu: knappen med data-state=open peger paa den med
// aria-controls.
function radixMenu(){
 var t=document.querySelector('button[aria-haspopup="menu"][data-state="open"]');
 var c=t&&document.getElementById(t.getAttribute('aria-controls')||'');
 return (c&&c.isConnected)?c:null;
}
function trykNed(el){
 el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,button:0,pointerType:'mouse',isPrimary:true}));
}
// Vaelgerne med flere valg (farve, materiale) lukker ikke selv.
async function lukMenu(){
 for(var i=0;i<3&&radixMenu();i++){
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  await sleep(400);
 }
}

// En dialog midt i skærmen er i vejen, når man ikke selv har bedt om noget.
function say(msg){
 if(!AUTO){alert(msg);return}
 var el=document.createElement('div');
 el.textContent=msg;
 el.setAttribute('style','position:fixed;left:12px;right:12px;bottom:16px;z-index:2147483647;'+
  'background:#09b1ba;color:#fff;font:600 15px/1.4 -apple-system,system-ui,sans-serif;'+
  'padding:14px 16px;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.28);white-space:pre-line');
 document.body.appendChild(el);
 setTimeout(function(){el.style.transition='opacity .4s';el.style.opacity='0';
  setTimeout(function(){el.remove()},500)},7000);
}

// Vinteds rækker er div'er med en React-onClick. Den prop er den eneste
// pålidelige markør for "det her kan klikkes".
function clickables(root){
 return Array.prototype.slice.call(root.querySelectorAll('*')).filter(function(e){
  var k=Object.keys(e).find(function(k){return k.indexOf('__reactProps')===0});
  return k&&e[k].onClick;
 });
}

// Eksakt match først. Derefter præfiks — standene har en hel forklaring
// hængende efter navnet. Korteste træffer vinder, så vi rammer selve rækken
// og ikke en beholder, der indeholder den.
function pick(root,label){
 if(!root||!label)return null;
 var n=norm(label);
 var c=clickables(root).map(function(e){return{e:e,t:norm(e.textContent)}}).filter(function(x){return x.t});
 var m=c.filter(function(x){return x.t===n});
 if(!m.length)m=c.filter(function(x){return x.t.indexOf(n)===0});
 if(!m.length)m=c.filter(function(x){return x.t.indexOf(n)>-1});
 if(!m.length)return null;
 m.sort(function(a,b){return a.t.length-b.t.length});
 return m[0].e;
}

async function waitChange(before,ms){
 var end=Date.now()+(ms||2500);
 while(Date.now()<end){
  var m=modal();
  if(!m)return null;
  if(norm(m.textContent)!==before)return m;
  await sleep(100);
 }
 return modal();
}

async function save(){
 var m=modal();if(!m)return;
 // Radix-menuen har ingen Gem: et enkelt valg lukker den selv, og »Gem«
 // kunne ramme et maerke, der hedder noget med gem.
 if(m===radixMenu()){await lukMenu();return}
 var b=m.querySelector('[data-testid="input-dropdown-save-button"]')||pick(m,'Gem');
 if(b){b.click();await sleep(800)}
}

// Et designermærke får Vinted til at skyde en ægthedsdialog ind ovenpå.
// Den skal væk, ellers rammer næste klik den forkerte dialog.
async function closeStray(){
 for(var i=0;i<3;i++){
  var m=modal();if(!m)return;
  if(m===radixMenu()){await lukMenu();continue}
  var c=m.querySelector('[data-testid$="close-button"]');
  if(!c)return;
  c.click();await sleep(500);
 }
}

// React tegner formularen om, mens billederne uploades og kategorien vaelges.
// Et klik paa en knude, der lige er blevet skiftet ud, sker i det tomme rum -
// derfor slaas feltet op paa ny for hvert forsoeg.
async function open(id){
 // Den forrige vaelger maa ikke haenge ved: paa en bred skaerm staar alle
 // panelerne i siden, og modal() ville ellers svare med det forkerte.
 picker=null;
 await closeStray();
 // Feltet kan have sin handler, laenge foer Vinted har hentet de data,
 // dialogen skal vise - saa foerste klik falder tomt til jorden. Derfor bankes
 // der paa med korte mellemrum i stedet for at vente et langt traek ad gangen.
 for(var forsoeg=0;forsoeg<12;forsoeg++){
  var m=document.querySelector('.ReactModal__Content');
  if(m)return m;
  var p0=panelFor(id);
  if(p0){picker=p0;return p0}
  var el=vaelger(id);
  // Maerke, stoerrelse osv. tegnes foerst et oejeblik efter, at kategorien er
  // valgt (maalt 2. november: ikke der straks, der efter ~1 s).
  if(!el&&forsoeg<8){await sleep(400);continue}
  if(!el){spor(id+': feltet findes ikke · felter: '+feltListe(),DRAFT_ID);return null}
  // Uden onClick efter to runder klikkes der alligevel: Vinted kan have flyttet
  // handleren, og ellers gaar der 18 s paa et felt, der aldrig aabnes.
  if(el.tagName==='BUTTON'&&el.getAttribute('aria-haspopup')){
   if(el.getAttribute('data-state')!=='open')trykNed(el);
  }else if(reactReady(el)||forsoeg>=2)el.click();
  for(var i=0;i<6;i++){
   m=document.querySelector('.ReactModal__Content')||radixMenu();
   if(m)return m;
   var p=panelFor(id);
   if(p){picker=p;return p}
   await sleep(250);
  }
 }
 log(id+': vælgeren åbnede ikke');
 return null;
}

// Det, feltet viser. Knappen: dens tekst, medmindre den staar tom
// (data-placeholder, »Vælg en kategori«).
function vaerdi(id){
 var e=vaelger(id);
 if(!e)return '';
 if(e.tagName==='BUTTON')return e.hasAttribute('data-placeholder')?'':(e.textContent||'').replace(/\s+/g,' ').trim();
 return e.value||'';
}
function filled(id){return !!norm(vaerdi(id))}

// Sidste sikring: passer det, der endte i feltet, overhovedet til varen?
// Kan der ikke spørges, godkendes valget — et tomt felt er værre end et,
// der måske kunne have været mere præcist.
async function verify(kind,value){
 // Uden udkast (redigeringssiden) er vaerdien din egen, ikke et gaet.
 if(!value||!DRAFT_ID)return true;
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:DRAFT_ID,mode:'verify',kind:kind,value:value})},30000);
  var j=await r.json();
  if(j.ok===false)log(kind+' forkastet: '+value+(j.reason?' ('+j.reason+')':''));
  return j.ok!==false;
 }catch(e){return true}
}

// Raekkerne i en vaelger, som de faktisk staar paa skaermen. "Gem" og tomme
// raekker er ikke valgmuligheder.
// Vaelgeren gentager det allerede valgte som overskrift oeverst. Den raekke er
// ikke et valg - klikker man den, ryger man ud af traeet igen.
function options(root,skip){
 var seen={},dead={};
 (skip||[]).forEach(function(v){dead[norm(v)]=1});
 return clickables(root).map(function(e){return{e:e,t:(e.textContent||'').replace(/\s+/g,' ').trim()}})
  .filter(function(x){
   // Standene baerer hele forklaringen med sig ("Tilfredsstillende" + "En
   // hyppigt anvendt artikel med ufuldkommenheder ..."), saa graensen skal
   // vaere rundhaandet. Det er "korteste traeffer vinder", der holder os fra
   // at ramme en beholder i stedet for raekken.
   if(!x.t||x.t.length>260)return false;
   if(norm(x.t)==='gem'||norm(x.t)==='størrelsesvejledning'||norm(x.t)==='se mere')return false;
   if(dead[norm(x.t)])return false;
   if(seen[x.t])return false;
   seen[x.t]=1;return true;
  });
}

// Vinteds ordlyd kan ingen gætte - "Tøj til drenge", ikke "Drengetøj". Så vi
// sender de muligheder, der står på skærmen, og får valgt et nummer.
async function ask(kind,chosen,opts,hint,avoid){
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:DRAFT_ID,mode:'choose',kind:kind,chosen:chosen,hint:hint,avoid:avoid,
    options:opts.map(function(o){return o.t})})},30000);
  var j=await r.json();
  return (j.index>=0&&j.index<opts.length)?opts[j.index].e:null;
 }catch(e){return null}
}

// Eget gæt først — det sparer et opslag, når ordlyden allerede passer.
// Præfiks tæller med: standene har hele forklaringen hængende efter navnet
// ("Tilfredsstillende" + "En hyppigt anvendt artikel med ..."). Korteste
// træffer vinder, så vi rammer selve rækken og ikke noget, der rummer den.
async function choose(root,kind,chosen,label,avoid){
 var opts=options(root,chosen);
 if(!opts.length)return null;

 // Vinted foreslår selv hele stier ud fra titlen, og de rammer ofte bedre end
 // et gæt niveau for niveau. Står der forslag på skærmen, må genvejen herunder
 // ikke nappe det oplagte punkt, før forslagene overhovedet er set — det var
 // sådan en regnjakke endte under vindjakker.
 var harForslag=opts.some(function(o){return o.t.indexOf(' > ')>-1});

 if(label && !harForslag){
  var n=norm(label);
  var hit=opts.filter(function(o){return norm(o.t)===n});
  if(!hit.length)hit=opts.filter(function(o){return norm(o.t).indexOf(n)===0});
  if(hit.length){
   hit.sort(function(a,b){return a.t.length-b.t.length});
   return hit[0].e;
  }
 }
 return await ask(kind,chosen,opts,label,avoid);
}

// Kategorivælgeren skal helt i bund: "Gem" på et mellemniveau kasserer valget,
// mens "Gem" på et blad gemmer det. Bunden kender man på, at der ikke er flere
// punkter at vælge — kun Gem-knappen står tilbage. Så: klik dig ned, til der
// ikke er mere, og gem så. Blev feltet ikke udfyldt, prøves der forfra én gang.
async function categoryOnce(path,avoid){
 var m=await open('category');if(!m)return null;
 var chosen=[];
 for(var i=0;i<8;i++){
  var cur=modal();
  if(!cur)break; // dialogen lukkede = bladet er valgt
  var before=norm(cur.textContent);
  // AI'ens eget forslag prøves først; ellers vælges der blandt Vinteds egne.
  var t=await choose(cur,'kategori',chosen,path&&path[i],avoid);
  if(!t){log('kategori: i bund efter '+i+' niveauer');break}
  var label=(t.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
  chosen.push(label);
  log('kategori niveau '+(i+1)+': '+label);
  t.click();
  await waitChange(before,4000);
 }
 // Vi er i bund: bekræft bladet.
 await save();
 if(modal())await closeStray();
 // Hele stien med tilbage. Bladet alene siger intet om, hvilken gren man kom
 // ned ad — og det er grenen, der afgør, om varen ligger under pigetøj eller
 // drengetøj.
 return filled('category') ? chosen : null;
}

async function fillCategory(path){
 var avoid=[];
 for(var forsoeg=0;forsoeg<2;forsoeg++){
  // Andet forsøg går uden billedanalysens forslag: var det først valg forkert,
  // var forslaget som regel dét, der pegede skævt.
  var sti=await categoryOnce(forsoeg?null:path,avoid);
  if(!sti){
   log('kategori: nåede ikke i bund, prøver igen');
   continue;
  }
  // Hele stien til kontrol, ikke bare bladet: "Regnjakker" er rigtigt uanset
  // gren, så en forkert gren ville aldrig blive fanget.
  var valgt=sti.join(' > ');
  if(await verify('kategori',valgt))return null;
  avoid.push(valgt);
 }
 if(!filled('category'))return 'kategori';
 // Værdien bliver stående — den er bedre end ingenting — men du får besked.
 return avoid.length?'kategori (tjek den)':null;
}

async function fillBrand(brand){
 if(!brand)return null;
 var m=await open('brand');if(!m)return 'mærke';
 var s=m.querySelector('#brand-search-input');
 if(s){s.focus();setv(s,brand);await sleep(1800)}
 var t=await choose(modal()||m,'mærke',[],brand);
 if(!t){await closeStray();return 'mærke'}
 t.click();await sleep(900);
 await save();await closeStray();
 if(!filled('brand'))return 'mærke';
 return await verify('mærke',vaerdi('brand'))?null:'mærke (tjek det)';
}

async function fillSize(size,scale){
 if(!size)return null;
 var m=await open('size');if(!m)return 'størrelse';
 if(scale){var c=pick(m,scale);if(c){c.click();await sleep(800)}}
 var t=await choose(modal()||m,'størrelse',[],size);
 // Redigeringssiden har intet udkast at spoerge serveren om: saa Vinteds
 // egen ordlyd (»5 år / 110 cm« for »110«), men kun et entydigt fund.
 if(!t&&!DRAFT_ID){
  var lige=options(modal()||m,[]).filter(function(o){return sammeStoerrelse(size,o.t)});
  if(lige.length===1)t=lige[0].e;
 }
 if(!t){await closeStray();return 'størrelse'}
 t.click();await sleep(800);
 await save();await closeStray();
 if(!filled('size'))return 'størrelse';
 return await verify('størrelse',vaerdi('size'))?null:'størrelse (tjek den)';
}

// Farve og materiale: flere valg, og Vinted tager hoejst to farver. Det, der
// ikke skal staa der, fjernes foerst; menuen lukker ikke selv.
async function fillFlere(id,oenske,name){
 var oensk=String(oenske||'').split(/\s*,\s*/).filter(Boolean).slice(0,2);
 if(!oensk.length)return null;
 var m=await open(id);if(!m)return name;
 // Gitteret viser de valgte to gange: øverst som oversigt og i gitteret.
 // Den sidste med samme testid er gitterets (maalt 2. november).
 var navn=function(e){return norm(e.getAttribute('aria-label')||e.textContent)};
 var raekker=function(){
  var c=modal();if(!c)return [];
  var sidste={};
  [].slice.call(c.querySelectorAll('[role=checkbox]')).forEach(function(e){sidste[e.getAttribute('data-testid')||navn(e)]=e});
  return Object.keys(sidste).map(function(k){return sidste[k]});
 };
 var vil=function(e){return oensk.some(function(o){return norm(o)===navn(e)})};
 // Én ad gangen og slået op paa ny: to klik lige efter hinanden fjernede
 // kun den ene (maalt 2. november, »Lyserød, Blå« -> »Lyserød, Sort«).
 for(var f=0;f<4;f++){
  var ud=raekker().filter(function(e){return e.getAttribute('aria-checked')==='true'&&!vil(e)})[0];
  if(!ud)break;
  ud.click();await sleep(500);
 }
 for(var i=0;i<oensk.length;i++){
  var e=raekker().filter(function(x){return navn(x)===norm(oensk[i])})[0];
  if(!e){log(name+': »'+oensk[i]+'« findes ikke');await lukMenu();return name}
  if(e.getAttribute('aria-checked')!=='true'){e.click();await sleep(400)}
 }
 await lukMenu();
 return sammeValg(id,vaerdi(id),oenske)?null:name;
}

async function fillPick(id,label,name){
 if(!label)return null;
 var m=await open(id);if(!m)return name;
 var t=await choose(m,name,[],label);
 if(!t){await closeStray();return name}
 t.click();await sleep(800);
 await save();await closeStray();
 if(!filled(id))return name;
 return await verify(name,vaerdi(id))?null:name+' (tjek det)';
}

// Vinteds »Mål (anbefales)«: plaggets Længde og Skulderbredde i cm. Felterne
// findes kun for nogle kategorier, og deres DOM er ikke maalt (8. oktober):
// de findes paa pladsholderen (»Længde (f.eks. 20)«) eller etiketten. Pakkens
// maal (»parcel«) er noget andet og roeres ikke. Kun et maal, der er slaaet op
// eller tastet - aldrig et skoen.
function maalFelt(ord){
 var ins=document.querySelectorAll('input');
 for(var i=0;i<ins.length;i++){
  var el=ins[i];
  if(el.type==='hidden'||el.type==='file'||el.type==='checkbox'||el.type==='radio')continue;
  if(/parcel|package|pakke/i.test((el.id||'')+(el.name||'')+(el.getAttribute('data-testid')||''))||el.closest('[data-testid*="parcel"]'))continue;
  var t=(el.getAttribute('placeholder')||'')+' '+(el.getAttribute('aria-label')||'')+' '+(el.id||'')+' '+(el.name||'');
  var lab=el.id?document.querySelector('label[for="'+el.id+'"]'):null;
  if(lab)t+=' '+lab.textContent;
  if(ord.test(t))return el;
 }
 return null;
}
async function fillMaal(d){
 var par=[['længde',/^\s*l(æ|ae)ngde|measurement[_-]?length|\blength\b/i,d.laengde],
  ['skulderbredde',/skulderbredde|shoulder/i,d.skulderbredde]];
 var sat=[],mangler=[];
 for(var i=0;i<par.length;i++){
  var v=Math.round(+par[i][2]||0);
  if(!v)continue;
  var el=maalFelt(par[i][1]);
  if(!el){mangler.push(par[i][0]);continue}
  setv(el,String(v));
  await sleep(150);
  if(String(el.value).replace(/[^0-9]/g,'')===String(v))sat.push(par[i][0]+' '+v+' cm');
  else mangler.push(par[i][0]);
 }
 log('mål: '+(sat.length?sat.join(', '):'intet sat')+(mangler.length?' (felt ikke fundet: '+mangler.join(', ')+')':''));
 return mangler.length?'mål ('+mangler.join(', ')+')':null;
}

// Vinted laeser filerne af selve input-feltet. En side maa ikke AABNE
// filvaelgeren, men den maa godt lagge filer i feltet og sige til - saa
// billederne kan faktisk komme med hele vejen.
// De billeder, der faktisk kom med, i formularens rækkefølge. Sendes med
// »clear«, så serveren kan parre Vinteds billeder med appens (fotos.ts) —
// nr. 57 fik 11 af 12 op, og så passer pladserne ikke.
var FOTOS_SENDT=null;
async function fillPhotos(urls){
 if(!urls||!urls.length)return 'billeder';
 var inp=document.querySelector('[data-testid="add-photos-input"]');
 if(!inp)return 'billeder';
 var dt=new DataTransfer(),n=0,med=[];
 for(var i=0;i<urls.length;i++){
  try{
   var b=await(await timedFetch(urls[i],{cache:'no-store'},30000)).blob();
   if(!b.size)continue;
   dt.items.add(new File([b],'foto'+(i+1)+'.jpg',{type:b.type||'image/jpeg'}));
   med.push(urls[i]);
   n++;
  }catch(e){}
 }
 if(!n)return 'billeder';
 FOTOS_SENDT=med;
 if(n<urls.length)spor('billeder: '+n+' af '+urls.length+' kom med',DRAFT_ID);
 inp.files=dt.files;
 inp.dispatchEvent(new Event('change',{bubbles:true}));
 // Vent til miniaturerne staar der, saa uploaden er i gang foer vi gaar videre.
 for(var j=0;j<40;j++){
  if(document.querySelectorAll('[data-testid="media-upload-grid"] img').length>=n)return null;
  await sleep(250);
 }
 return null;
}

// React kobler sig paa formularen et stykke tid efter, at HTML'en staar der.
// Trykker man paa bogmaerket i det mellemrum, sker der ingenting ved et klik -
// knuden ser rigtig ud, men har ingen handler. Saa vi venter paa, at feltet
// faktisk har faaet sin onClick.
function reactReady(el){
 if(!el)return false;
 var k=Object.keys(el).find(function(k){return k.indexOf('__reactProps')===0});
 return !!(k&&(el[k].onClick||el[k].onPointerDown));
}
async function waitReady(){
 for(var i=0;i<60;i++){
  var el=vaelger('category');
  if(reactReady(el))return true;
  // Formularen staar allerede (waitForm). Er feltet der ikke efter 3 s,
  // kommer det ikke: 1. november ventede hver udfyldning de fulde 15 s forgaeves.
  if(!el&&i>=12)return false;
  await sleep(250);
 }
 return false;
}

// ---- Markedsanalyse ------------------------------------------------------
// Vinted skjuler solgte varer, så det, man kan se, er dét, der IKKE er blevet
// solgt. Feltet skævvrider derfor opad, og "gennemsnittet af de synlige" er
// systematisk for dyrt. Det er hele grunden til, at prisen skal lægge sig
// under — ikke for at forære varen væk, men for at ramme dér, hvor de solgte
// lå, da de forsvandt.
//
// favourite_count er det eneste engagements-tal, søgningen giver
// (view_count er altid 0). Mange hjerter på en vare, der STADIG ligger der,
// betyder "eftertragtet, men for dyr" — det er et loft, ikke et mål.

// Søgesvaret har ikke længere brand_title/size_title/status. Mærket står i
// item_box.first_line, og second_line er "størrelse · stand" — eller kun
// standen, når varen ikke har en størrelse.
function dkkItems(list){
 return (list||[]).filter(function(i){return i.price&&i.price.currency_code==='DKK'&&+i.price.amount>0})
  .map(function(i){
   var box=i.item_box||{};
   var linje=String(box.second_line||'').split(' · ');
   var stand=linje.length>1?linje.pop():(linje[0]||'');
   return{
    id:i.id, path:i.path||i.url||'', title:i.title,
    price:+i.price.amount, favourites:i.favourite_count||0,
    brand:i.brand_title||box.first_line||'',
    size:i.size_title||(linje.length&&linje[0]!==stand?linje.join(' · '):''),
    condition:i.status||stand
   };
  });
}

// Vinted flyttede søgningen: /api/v2/catalog/items svarer 404 (målt 1.
// oktober), og deres egen katalogside henter fra api.vinted.dk. Den tillader
// kald fra www.vinted.dk med cookies. Fremhævede annoncer (content_source
// "…promoted…") er betalt plads, ikke relevans — de kan være en Zara-jakke i
// en søgning på Ralph Lauren-skjorter — så de sorteres fra. Derfor hentes 96:
// på side 1 kan 36 af 40 være fremhævede.
// 8. oktober om eftermiddagen sendte telefonen ingen markedsrunde i to
// udfyldninger i træk — søgningen fejlede på under et sekund, mens den samme
// søgning virkede fra Mac'en. Fejlen stod kun i telefonens egen log. Nu går
// den til serverens (spor »søgning: …«), og der prøves én gang til: siden kan
// være ved at forny sit login, når runneren starter. SOEG_FEJL er den sidste
// fejl, så slutbeskeden kan sige, hvorfor prisen ikke blev tjekket.
var SOEG_FEJL='';
async function search(text,n){
 for(var forsoeg=1;forsoeg<=2;forsoeg++){
  var fejl;
  try{
   var r=await timedFetch('https://api.vinted.dk/svc-catalogue/items?search_text='+encodeURIComponent(text)+
    '&order=relevance&page=1&per_page=96',
    {headers:{'Accept':'application/json'},credentials:'include'},20000);
   if(r.ok){
    var items=((await r.json()).items||[]).filter(function(i){
     return !/promoted/.test(String(i.content_source||''));
    });
    var ud=dkkItems(items).slice(0,n||40);
    log('søgning »'+text+'«: '+ud.length);
    return ud;
   }
   fejl='status '+r.status;
  }catch(e){fejl=e.message||String(e)}
  SOEG_FEJL=fejl;
  spor('søgning »'+text+'« forsøg '+forsoeg+': '+fejl,DRAFT_ID);
  if(forsoeg<2)await sleep(2500);
 }
 return [];
}

// De bedst modtagne annoncers egne ord. Beskrivelsen står ikke i søgesvaret,
// så siden hentes og teksten trækkes ud. Kun nogle få: hver side er tung at
// hente på en telefon.
async function sampleTexts(items){
 var ud=[];
 // En Vinted-vareside vejer omkring 2 MB. To er en rimelig pris for at se,
 // hvordan de bedst modtagne annoncer er skrevet; seks ville ikke være det.
 // Og på en målt eller langsom forbindelse springes det helt over — teksten
 // bliver god uden, den bliver bare ikke inspireret.
 var net=navigator.connection;
 if(net&&(net.saveData||/2g/.test(net.effectiveType||''))){
  log('marked: springer tekstprøver over (målt forbindelse)');
  return ud;
 }
 for(var i=0;i<items.length&&ud.length<2;i++){
  if(!items[i].path)continue;
  try{
   var r=await timedFetch(items[i].path,{credentials:'include'},12000);
   if(!r.ok)continue;
   var m=(await r.text()).match(/"description":"((?:[^"\\]|\\.){20,900})"/);
   if(!m)continue;
   var txt=m[1].replace(/\\n/g,' ').replace(/\\"/g,'"').replace(/\\u[0-9a-fA-F]{4}/g,'').trim();
   if(txt.length>25)ud.push({price:items[i].price,favourites:items[i].favourites,text:txt.slice(0,600)});
  }catch(e){}
 }
 return ud;
}

// Hvorfor markedsrunden ikke gav en pris — står i slutbeskeden, så en
// foreløbig pris ikke går stille igennem.
var MARKED_FEJL='';
async function markedsanalyse(d){
 var q1=d.searchQuery||d.title||'';
 // To søgninger: én med mærket, én uden. Den første rammer præcist, den anden
 // fanger de varer, en køber ville stille op ved siden af uden at skæve til
 // mærket.
 var blad=(d.categoryPath&&d.categoryPath.length)?d.categoryPath[d.categoryPath.length-1]:'';
 var q2=[blad,d.size].filter(Boolean).join(' ');
 var a=await search(q1,40);
 var b=(q2&&q2!==q1)?await search(q2,40):[];
 var set={},alle=[];
 a.concat(b).forEach(function(i){if(!set[i.id]){set[i.id]=1;alle.push(i)}});
 if(alle.length<4){
  MARKED_FEJL=alle.length?'kun '+alle.length+' sammenlignelige annoncer':'Vinteds søgning svarede ikke ('+(SOEG_FEJL||'ingen annoncer')+')';
  spor('marked: '+MARKED_FEJL+', beholder skønnet',DRAFT_ID);
  return null;
 }

 var top=alle.slice().sort(function(x,y){return y.favourites-x.favourites});
 var samples=await sampleTexts(top);
 log('marked: '+alle.length+' annoncer, '+samples.length+' tekstprøver');

 // 90 s: mangler en ny vare sin nypris, slår serveren den op først (~10-20 s).
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:DRAFT_ID,mode:'market',items:alle,samples:samples})},90000);
  var j=await r.json();
  if(j&&j.price){log('marked: '+(j.note||'pris sat'));return j}
  MARKED_FEJL='serveren gav ingen pris'+(j&&j.error?' ('+String(j.error).slice(0,80)+')':'');
 }catch(e){MARKED_FEJL='opslaget fejlede ('+(e.message||e)+')'}
 spor('marked: '+MARKED_FEJL,DRAFT_ID);
 return null;
}

// Markedsanalysen skriver titel og beskrivelse om. De lægges her og sættes
// ind til sidst, sammen med prisen.
var bedre={title:null,description:null};

/* ---- Prisvagt -----------------------------------------------------------
   Serveren husker, hvad der ligger ude, og beslutter hvad det skal koste. Men
   den kan hverken se Vinted eller skrive i Vinteds formular — det kan kun din
   egen session. Så her er telefonens halvdel: mål varen, mål feltet, og sæt
   den nye pris ind, når du har godkendt den.

   At MÅLE sker stille, når der alligevel er en annonceside åben. En ny pris
   er et forslag, til du godkender den i appen — bestemt af dig 18. oktober;
   det godkendte sættes uden et tryk mere, se selvTil. */

var VAGT_KOE='udbakke_prisvagt_koe';
var VAGT_SIDST='udbakke_prisvagt_sidst';

function koeLaes(){
 try{
  var r=JSON.parse(localStorage.getItem(VAGT_KOE)||'null');
  if(!r||!r.tid||(Date.now()-r.tid)>7200000)return null;
  return r;
 }catch(e){return null}
}
function koeSkriv(k){
 try{
  if(k&&k.poster&&k.poster.length)localStorage.setItem(VAGT_KOE,JSON.stringify(k));
  else localStorage.removeItem(VAGT_KOE);
 }catch(e){}
}

// Fanen blev åbnet af appen, når adressen bar et udbakke-flag (vagt, synk,
// ret, send). Det huskes for FANEN: flaget er væk, så snart Vinted skifter
// side, og en fane, du selv har åbnet, skal aldrig lukke under dig.
var FRA_APP='udbakke_fra_app';
// Mac-webappen: appen kom hertil i sit eget vindue med &tilbage=<fane>, og
// vinduet skal tilbage til appen i stedet for at lukkes (lukFanen). Eget
// navn: prisvagtens TILBAGE (siden, den gik fra) overskrev det før, og så
// kunne fanen ende på /items/…/menu eller appen på #fane-https://….
var TIL_APP='udbakke_tilbage';
var APP_URL='https://nikolajbak.github.io/vinted-udbakke/';
function tilbageTil(){
 try{
  var m=/[?&#]tilbage=(queue|opgaver|vagt|konto|menu)(?:&|$)/.exec(location.search+location.hash);
  if(m)sessionStorage.setItem(TIL_APP,m[1]);
  return sessionStorage.getItem(TIL_APP);
 }catch(e){return null}
}
function fraApp(){
 tilbageTil();
 try{
  if(/[?&#]udbakke=/.test(location.search+location.hash))sessionStorage.setItem(FRA_APP,'1');
  return sessionStorage.getItem(FRA_APP)==='1';
 }catch(e){return false}
}
// Færdig, og intet venter på dig: luk fanen. Safari lader ikke en side lukke
// en fane, den ikke selv har åbnet, så det gør brugerscriptet »Udbakke luk«
// (GM.closeTab — kun muligt i udvidelsens eget rum, mens runneren skal køre i
// sidens for at nå Reacts data). Det sætter data-udbakke-luk på <html> og
// lytter efter 'udbakke-luk'. Uden det står båndet med en knap til at
// installere det. Tilbage til appen kan en side ikke sende dig: iOS' »◀«
// øverst til venstre gør det.
function lukFanen(tekst){
 slip();
 if(!fraApp()){baand(tekst,null,null);return}
 try{sessionStorage.removeItem(FRA_APP)}catch(e){}
 var kan=function(){return document.documentElement.hasAttribute('data-udbakke-luk')};
 var aabner=null;try{aabner=window.opener}catch(e){}
 spor('luk: '+tekst+(kan()?'':' (uden Udbakke luk)')+' [opener: '+(aabner?'ja':'nej')+', historik '+history.length+']');
 var hjem=tilbageTil();
 if(hjem){
  try{sessionStorage.removeItem(TIL_APP)}catch(e){}
  baand(tekst+' Tilbage til appen …',null,null);
  setTimeout(function(){location.href=APP_URL+'#fane-'+hjem},1500);
  return;
 }
 var b=baand(tekst+' Lukker fanen …',null,null);
 setTimeout(function(){
  // Et vindue, appen selv har aabnet, lukker sig selv. Paa Mac'en (appen som
  // webapp) toemte GM.closeTab kun vinduet, og det stod tomt tilbage.
  try{window.close()}catch(e){}
  setTimeout(function(){
  if(window.closed)return;
  if(kan())document.dispatchEvent(new CustomEvent('udbakke-luk'));
  setTimeout(function(){
   if(b)b.remove();
   if(kan())baand(tekst+' Luk fanen, og gå tilbage til appen.',null,null);
   else baand(tekst+' Luk fanen, og gå tilbage til appen.','Luk selv næste gang',function(){
    location.href=API.replace('?key=','/udbakke-luk.user.js?key=');
   });
  },1500);
  },400);
 },2500);
}

// En lille linje øverst i stedet for en alert. Prisvagten kører uopfordret, og
// noget uopfordret må ikke spærre siden.
function baand(tekst,knap,virk){
 var b=document.createElement('div');
 b.setAttribute('style','position:fixed;left:0;right:0;top:0;z-index:2147483647;'+
  'background:#16324a;color:#fff;font:14px/1.4 -apple-system,system-ui,sans-serif;'+
  'padding:10px 14px;display:flex;gap:12px;align-items:center;justify-content:center;'+
  'box-shadow:0 2px 10px rgba(0,0,0,.25)');
 var t=document.createElement('span');t.textContent=tekst;b.appendChild(t);
 if(knap){
  var k=document.createElement('button');
  k.type='button';k.textContent=knap;
  k.setAttribute('style','background:#fff;color:#16324a;border:0;border-radius:6px;'+
   'padding:6px 12px;font:600 14px -apple-system,system-ui,sans-serif;cursor:pointer');
  k.addEventListener('click',function(){b.remove();virk()});
  b.appendChild(k);
 }
 var x=document.createElement('button');
 x.type='button';x.textContent='×';
 x.setAttribute('style','background:none;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer');
 x.addEventListener('click',function(){b.remove()});
 b.appendChild(x);
 document.body.appendChild(b);
 return b;
}

// Hvad koster varen lige nu, hvor mange har hjertet den, og findes den
// overhovedet stadig? Vinteds eget API først, annoncens side som reserve.
// Hvilken af de to der svarede, står i loggen — så er det målt næste gang i
// stedet for gættet.
// Første nøgle, der findes, vinder. Vinted har skiftet navn på felter før, og
// et opslag, der kun kender ét navn, fejler stille: feltet står bare tomt, og
// det ligner en vare uden titel.
function plukk(o,navne){
 for(var i=0;i<navne.length;i++){
  var v=o[navne[i]];
  if(v===undefined||v===null||v==='')continue;
  if(typeof v==='object')v=v.title||v.name||v.amount||v.code;
  if(v!==undefined&&v!==null&&v!=='')return v;
 }
 return null;
}

// Hele kroner ud af en pristekst. Staar komma og punktum begge, er det sidste
// decimaltegnet; staar kun det ene foran praecis tre cifre, er det tusinder
// ("1.200"), ellers decimaler ("12,50"). Kopi af _shared/pris.ts - runneren
// er en tekst og kan ikke importere.
function helKroner(v){
 if(typeof v==='number')return isFinite(v)&&v>0?Math.round(v):0;
 var m=String(v==null?'':v).replace(/(\d)[\s\u00a0](?=\d{3}(?!\d))/g,'$1').match(/\d[\d.,]*/);
 if(!m)return 0;
 var t=m[0].replace(/[.,]+$/,'');
 var i=Math.max(t.lastIndexOf('.'),t.lastIndexOf(','));
 if(i>=0){
  var begge=t.indexOf('.')>-1&&t.indexOf(',')>-1;
  var flere=t.split(t[i]).length>2;
  t=(begge||(!flere&&t.length-i-1!==3))
   ?t.slice(0,i).replace(/[.,]/g,'')+'.'+t.slice(i+1)
   :t.replace(/[.,]/g,'');
 }
 var n=Math.round(Number(t));
 return isFinite(n)&&n>0?n:0;
}

// Annoncens egne data, til prisvagten og synkroniseringen.
//
// /api/v2/items/{id} svarer 404 på ALLE annoncer siden Vinted flyttede deres
// API (målt 1. oktober, også på en annonce der lå ude). En 404 derfra siger
// altså intet om annoncen — før blev den læst som "væk", og så ville hver
// eneste tilknyttede annonce være meldt solgt. Kun annoncesidens egen 404
// betyder, at annoncen er væk.
//
// Kilderne, i rækkefølge: API'et (hvis det kommer igen), den side du står på
// (koster ingenting), og ellers annoncesiden hentet på ny.
// kunApi: den stille aflæsning må ikke HENTE annoncesiden. Den vejer ~2 MB, og
// aflæsningen kører uopfordret på telefonens forbindelse. Den side, der
// allerede er åben, må gerne læses.
async function hentVare(id,kunApi){
 try{
  var r=await timedFetch('/api/v2/items/'+id,
   {headers:{'Accept':'application/json'},credentials:'include'},15000);
  if(r.ok){
   var j=await r.json(),it=(j&&(j.item||j))||null;
   if(it&&(it.price!==undefined||it.id!==undefined)){
    var p=it.price;
    var beloeb=helKroner((p&&typeof p==='object')?p.amount:p)||NaN;
    var lukket=!!(it.is_closed||it.is_hidden||it.is_deleted||it.is_sold||
     (it.status&&/sold|solgt|closed|lukket/i.test(String(it.status))));
    // Annoncens egne ord. De kan være rettet i Vinteds formular, efter appen
    // slap den — og så er DET, der står her, sandheden om varen.
    var udgivet={
     price:isFinite(beloeb)?beloeb:null,
     title:plukk(it,['title']),
     description:plukk(it,['description']),
     brand:plukk(it,['brand_title','brand','brand_dto']),
     size:plukk(it,['size_title','size']),
     condition:plukk(it,['status','condition']),
     color:plukk(it,['color1','color','colour']),
     url:location.origin+'/items/'+id,
     kilde:'api'
    };
    var mangler=[];
    for(var k in udgivet)if(udgivet[k]===null)mangler.push(k);
    log('vagt: '+id+' målt via api'+(lukket?' (lukket)':'')+
        (mangler.length?' — mangler: '+mangler.join(','):''));
    return {gone:lukket,price:udgivet.price,
            favourites:+(it.favourite_count||0),views:+(it.view_count||0),
            udgivet:udgivet};
   }
  }
 }catch(e){}
 // Står du på annoncen, er siden her allerede. Vinted skifter adresse uden at
 // genindlæse, så sidens data skal bære det rigtige nummer, før de bruges.
 if(new RegExp('^/items/'+id+'(?:\\D|$)').test(location.pathname)){
  var aaben=document.documentElement.outerHTML;
  var her=laesAnnonceside(aaben,id);
  if(her){log('vagt: '+id+' målt på den åbne side');return await medHjerter(her,aaben,id)}
 }
 if(kunApi){log('synk: '+id+' svarede ikke via api');return null}
 try{
  var h=await timedFetch('/items/'+id,{credentials:'include'},15000);
  if(h.status===404||h.status===410){log('vagt: '+id+' findes ikke (side)');return {gone:true}}
  if(!h.ok)return null;
  var tekst=await h.text();
  var set=laesAnnonceside(tekst,id);
  if(set){log('vagt: '+id+' målt via annoncesiden');return await medHjerter(set,tekst,id)}
 }catch(e){}
 log('vagt: '+id+' kunne ikke måles');
 return null;
}

// Annoncesiden tegnes på serveren, og varens data står i dens JSON-LD
// (<script type="application/ld+json">, et Product med offers). Resten af
// siden er React-data med \" overalt, og "title" eller "amount" dér kan lige
// så godt høre til en oversættelse eller en anden vare — det skete. Hjerterne
// står kun dér, så de findes på varens EGET nummer.
// Størrelse og Vinteds egen standtekst står ikke i JSON-LD; de sendes som null,
// og null betyder "ikke målt", ikke "tom".
function laesAnnonceside(t,id){
 var blokke=t.match(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/g)||[];
 var p=null;
 for(var i=0;i<blokke.length&&!p;i++){
  try{
   var o=JSON.parse(blokke[i].replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''));
   var liste=Array.isArray(o)?o:(o['@graph']||[o]);
   for(var k=0;k<liste.length;k++){
    var x=liste[k];
    if(x&&x['@type']==='Product'&&x.offers&&String(x.offers.url||'').indexOf('/items/'+id)>-1){p=x;break}
   }
  }catch(e){}
 }
 if(!p){
  // En solgt annonce har ingen JSON-LD (målt 19. oktober, nr. 7), men sidens
  // data har varens status på dens EGET nummer: »item_status« med
  // is_closed og item_closing_action "sold".
  var st=t.match(new RegExp('item_id\\\\?":'+id+',[^{}]*?is_closed\\\\?":(true|false),\\\\?"item_closing_action\\\\?":\\\\?"?([a-z_]*|null)'));
  if(st&&st[1]==='true'&&st[2]==='sold')return {gone:true,price:0,favourites:0,views:0,udgivet:null};
  return null;
 }
 var tilbud=Array.isArray(p.offers)?p.offers[0]:p.offers;
 // JSON-LD bærer sælgerens valuta: en svensk annonce stod som 299 SEK, mens
 // søgningen viste den til 199 kr. Kun kroner er en pris her.
 var dkk=!tilbud.priceCurrency||tilbud.priceCurrency==='DKK';
 var pris=dkk?(helKroner(tilbud.price)||null):null;
 var hjerter=hjerterPaaSiden(t,id);
 if(hjerter===null)log('vagt: '+id+' — hjerterne stod ikke på siden');
 var brand=p.brand&&(typeof p.brand==='string'?p.brand:p.brand.name);
 return {
  // Kun et udtrykkeligt "udsolgt" tæller som væk. At melde en annonce solgt,
  // der ikke er det, er værre end at opdage et salg en runde senere.
  gone:/SoldOut|OutOfStock|Discontinued/i.test(String(tilbud.availability||'')),
  price:pris||0,favourites:hjerter,views:0,
  udgivet:{price:pris,
           title:p.name?String(p.name):null,
           description:p.description?String(p.description):null,
           brand:brand?String(brand):null,
           size:null,condition:null,
           color:p.color?String(p.color):null,
           url:location.origin+'/items/'+id,kilde:'side'}};
}

// Hjerterne står i et lille objekt med favourite_count og varens nummer. Før
// blev de kun fundet i rækkefølgen favourite_count, is_favourite, item_id —
// og ellers som 0, som overskrev de hjerter, mails havde talt op (21. oktober:
// tæppet gik fra 9 til 0, mens Vinted viste 10). Nu: enhver rækkefølge, item_id
// eller id, og intet fund er null = ikke målt, så serveren beholder sit tal.
function hjerterPaaSiden(t,id){
 var re=/\{[^{}]*favourite_count\\?":(\d+)[^{}]*\}/g,m;
 var eget=new RegExp('"(?:item_)?id\\\\?":\\\\?"?'+id+'(?!\\d)');
 while((m=re.exec(t)))if(eget.test(m[0]))return +m[1];
 return null;
}

// Sælgerens egen annonceside har slet ikke hjerterne (målt 23. oktober i
// browserruden, logget ind: intet favourite_count, kun anonymt). Tilsynet
// henter siden som sælger, så siden 18. oktober er intet hjerte målt — Acne
// stod til 4 i appen og 19 på Vinted. Garderoben har dem for alle varer i ét
// kald, og view_count er her det rigtige tal (90 på tæppet), ikke 0.
// Sælgerens nummer står ved varens eget nummer på siden.
var GARDEROBE=null;
async function garderoben(bruger){
 if(GARDEROBE&&GARDEROBE.bruger===bruger&&Date.now()-GARDEROBE.tid<120000)return GARDEROBE.varer;
 var varer={};
 for(var side=1;side<=5;side++){
  var r=await timedFetch('/api/v2/wardrobe/'+bruger+'/items?page='+side+'&per_page=96&order=newest_first',
   {headers:{'Accept':'application/json'},credentials:'include'},15000);
  if(!r.ok){spor('garderobe: '+r.status);return null}
  var j=await r.json();
  (j.items||[]).forEach(function(it){
   varer[String(it.id)]={hjerter:+(it.favourite_count||0),vist:+(it.view_count||0)};
  });
  if(!(j.pagination&&j.pagination.total_pages>side))break;
 }
 GARDEROBE={bruger:bruger,tid:Date.now(),varer:varer};
 return varer;
}
async function medHjerter(set,t,id){
 if(!set||set.gone||set.favourites!==null)return set;
 var m=t.match(new RegExp('item_id\\\\?":\\\\?"?'+id+'\\\\?"?,\\\\?"seller_id\\\\?":\\\\?"?(\\d+)'));
 if(!m){log('vagt: '+id+' — sælgeren stod ikke på siden');return set}
 try{
  var g=await garderoben(m[1]),v=g&&g[id];
  if(v){set.favourites=v.hjerter;set.views=v.vist;log('vagt: '+id+' hjerter fra garderoben')}
  else log('vagt: '+id+' — ikke i garderoben');
 }catch(e){log('vagt: garderoben svarede ikke')}
 return set;
}

// Ét tilsyn: hvad er forfaldent, hvordan står det til, og hvad siger serveren.
// nu: »Tjek priserne nu« tager alle aktive annoncer, ellers højst tre forfaldne.
// Intet forfaldent er {tom:true} — ikke det samme som en fejl (null).
async function tilsynsrunde(nu,vis){
 var forfaldne=[];
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'due',nu:!!nu})},20000);
  forfaldne=((await r.json())||{}).forfaldne||[];
 }catch(e){log('vagt: kunne ikke hente forfaldne');return null}
 if(!forfaldne.length){log('vagt: intet forfaldent');return {tom:true,beslutninger:[],poster:[]}}
 log('vagt: '+forfaldne.length+' vare(r) til tjek');

 // Tilsynet sendes i portioner: ét kald med alle annoncer (»Tjek priserne
 // nu« tager dem alle) ville løbe over serverens tid, og det målte går ikke
 // tabt, hvis fanen dør undervejs.
 var maalinger=[],b=[],poster=[],sendt=0,fejl=false;
 async function send(){
  var del=maalinger.slice(sendt);
  if(!del.length)return;
  sendt=maalinger.length;
  try{
   var sv=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'watch',maalinger:del})},90000);
   var j=await sv.json();
   if(!sv.ok||!j||!j.beslutninger)throw new Error('status '+sv.status);
   b=b.concat(j.beslutninger);
  }catch(e){fejl=true;log('vagt: tilsynet fejlede ('+(e&&e.message)+')')}
 }
 for(var i=0;i<forfaldne.length;i++){
  var f=forfaldne[i];
  // Skærmen må ikke slukke midt i: så lægger iOS fanen til at sove.
  if(nu)vaagen(3);
  if(vis)vis(i+1,forfaldne.length);
  var set=await hentVare(f.itemId);
  if(!set){continue}
  if(set.gone){maalinger.push({id:f.id,gone:true});continue}
  // Feltet måles på ny hver gang. En pris fra i går siger intet om, hvad
  // tilsvarende varer koster i dag — og det er hele grundlaget.
  var felt=await search(f.query||f.title||'',40);
  maalinger.push({id:f.id,price:set.price,favourites:set.favourites,
                  views:set.views,comparables:felt,udgivet:set.udgivet,
                  fotos:await fotoIds(f.itemId)});
  if(maalinger.length-sendt>=5)await send();
 }
 await send();
 if(!maalinger.length||(fejl&&!b.length))return null;
 for(var k=0;k<b.length;k++){
  if(b[k].handling==='saenk'&&b[k].nyPris>0&&b[k].externalId)
   poster.push({listing:b[k].id,itemId:String(b[k].externalId),pris:b[k].nyPris,fra:b[k].fraPris});
 }
 log('vagt: '+b.length+' afgjort, '+poster.length+' prisforslag');
 return {beslutninger:b,poster:poster,ialt:forfaldne.length,ikkeMaalt:forfaldne.length-maalinger.length,fejl:fejl};
}

// Skriv de ændringer, der venter, ind på annoncens redigeringsside og gem.
// Kvitteringen sendes først, når ændringerne er læst tilbage fra annoncen —
// ikke når felterne ser rigtige ud. Det er den samme lære som fra DBA:
// DOM'en lyver, kilden gør ikke.
var FELT_TIL_INPUT={price:'#price',title:'#title',description:'#description'};
// 31. oktober havde titel, beskrivelse og pris mistet deres id'er på
// redigeringssiden — de hed _r_c_, _r_d_, _r_h_ (Reacts egne), mens
// vælgerne (category, brand …) beholdt deres. Feltet findes derfor først på
// id, så name/data-testid, så den label, der står ved det.
var FELT_ORD={price:/^pris\b/,title:/^titel/,description:/^beskriv/};
function feltNavn(el){
 var l=el.id&&document.querySelector('label[for="'+el.id+'"]');
 var lb=el.getAttribute('aria-labelledby');
 var t=l?l.textContent:lb&&document.getElementById(lb)?document.getElementById(lb).textContent:
  el.closest('label')?el.closest('label').textContent:el.getAttribute('aria-label')||el.getAttribute('placeholder')||'';
 return norm(t);
}
function felt(navn){
 // Kun felter: <meta name="description"> ville ellers blive taget.
 var el=q('#'+navn)||q('input[name="'+navn+'"],textarea[name="'+navn+'"]')||
  q('input[data-testid="'+navn+'--input"],textarea[data-testid="'+navn+'--input"]');
 if(el)return el;
 var alle=document.querySelectorAll('input,textarea');
 for(var i=0;i<alle.length;i++){
  if(alle[i].type==='hidden'||alle[i].type==='checkbox'||alle[i].type==='radio')continue;
  if(FELT_ORD[navn].test(feltNavn(alle[i])))return alle[i];
 }
 return null;
}

// Billedernes rækkefølge (bestemt af dig 17. oktober), se fotos.ts.
// /api/v2/item_upload/items/{id} giver annoncens billed-id'er i Vinteds
// rækkefølge og vejer ~23 kB — annoncesiden vejer ~2 MB (målt 17. oktober).
// Kun din egen annonce svarer; en andens giver 403.
// Hvert billede sendes som {id, t}: t er Vinteds miniature (150x210), som
// serveren kan hente og sammenligne med appens billeder, når Vinted har lagt
// billederne op på ny (fotohash.ts). Serveren tager også bare id'er.
async function fotoIds(id){
 try{
  var r=await timedFetch('/api/v2/item_upload/items/'+id,
   {headers:{'Accept':'application/json'},credentials:'include',cache:'no-store'},15000);
  if(!r.ok)return null;
  var j=await r.json(),it=(j&&(j.item||j))||{};
  var ids=(it.photos||[]).map(function(p){
   var t=((p&&p.thumbnails)||[]).filter(function(x){return x&&x.type==='thumb150x210'})[0];
   return {id:String((p&&p.id)||''),t:(t&&t.url)||''};
  }).filter(function(f){return f.id});
  return ids.length?ids:null;
 }catch(e){return null}
}

// Vinteds Gem kalder PUT /api/v2/item_upload/items/{id} med
// item.assigned_photos i gitterets rækkefølge (updateItem, læst i Vinteds
// kode 17. oktober). Gitteret er et dnd-kit-gitter, og det kan ikke flyttes
// sikkert udefra, så rækkefølgen lægges i selve kaldet: de billeder, appen
// vil have, i appens rækkefølge, resten bagefter, som de stod. Uden en
// ventende rækkefølge sendes kaldets rækkefølge til appen bagefter — så har
// du selv flyttet billederne på Vinted.
// Billeder lagt til og fjernet i appen (bestemt af dig 19. oktober, se
// fotoplan.ts): FOTO_FJERN er id'er, der skal ud af kaldet, og FOTO_OP er
// id'erne fra Vinteds svar på vores egne uploads (POST /api/v2/photos).
var FOTO_OENSKE=null,FOTO_FJERN=[],FOTO_OP=[],FOTO_KROG=false;
function ordnFotos(arr,oenske,fjern){
 var efter={},ud=[],ud2={};
 (fjern||[]).forEach(function(id){ud2[String(id)]=1});
 arr.forEach(function(p){efter[String(p&&p.id)]=p});
 // Et billede, vi selv lagde op, men som gitteret ikke nåede at vise, kommer
 // med alligevel — kun et id fra Vinteds eget svar på vores upload.
 oenske.forEach(function(id){
  if(ud2[id])return;
  if(efter[id]){ud.push(efter[id]);delete efter[id]}
  else if(FOTO_OP.indexOf(id)>-1)ud.push({id:Number(id),orientation:0});
 });
 arr.forEach(function(p){var id=String(p&&p.id);if(efter[id]&&!ud2[id])ud.push(p)});
 return ud;
}
// Vinteds svar på et upload: {photo:{id}} eller {id} (createPhoto, læst i
// Vinteds kode 19. oktober).
function fotoUpload(url,metode){
 return /^post$/i.test(String(metode||''))&&/\/photos$|\/photos\?/.test(String(url||''));
}
function fangFotoId(tekst){
 try{var j=JSON.parse(tekst),id=j&&((j.photo&&j.photo.id)||j.id);if(id)FOTO_OP.push(String(id))}catch(e){}
}
function fotoKald(url,metode,krop,itemId){
 if(!/^put$/i.test(String(metode||''))||typeof krop!=='string')return null;
 var m=String(url||'').match(/\/item_upload\/items\/(\d+)/);
 if(!m||m[1]!==itemId)return null;
 var o;try{o=JSON.parse(krop)}catch(e){return null}
 var a=o&&o.item&&o.item.assigned_photos;
 if(!Array.isArray(a)){spor('fotos: gem-kaldet bar ingen assigned_photos');return null}
 if(FOTO_OENSKE){
  o.item.assigned_photos=ordnFotos(a,FOTO_OENSKE,FOTO_FJERN);
  spor('fotos: rækkefølgen lagt i gem-kaldet ('+FOTO_OENSKE.length+' af '+a.length+
   (FOTO_FJERN.length?', '+FOTO_FJERN.length+' fjernet':'')+' → '+o.item.assigned_photos.length+')');
  FOTO_OENSKE=null;FOTO_FJERN=[];
  return {krop:JSON.stringify(o),vores:true};
 }
 return {krop:krop,vores:false,ids:a.map(function(p){return String(p&&p.id)})};
}
async function meldFotos(itemId,ids){
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'fotos',item_id:itemId,fotos:ids})},20000);
  var j=await r.json()||{};
  spor('fotos: gemt på Vinted'+(j.omordnet?' — appen flyttet efter Vinted':'')+(j.grund?' — '+j.grund:''));
 }catch(e){}
}
function fotoKrog(itemId){
 if(FOTO_KROG)return;
 FOTO_KROG=true;
 var X=XMLHttpRequest.prototype,aabn=X.open,send=X.send;
 X.open=function(m,u){this.__udbM=m;this.__udbU=u;return aabn.apply(this,arguments)};
 X.send=function(b){
  var xhr=this;
  try{
   if(fotoUpload(xhr.__udbU,xhr.__udbM))xhr.addEventListener('load',function(){
    if(xhr.status>=200&&xhr.status<300)fangFotoId(xhr.responseText)});
   var k=fotoKald(xhr.__udbU,xhr.__udbM,b,itemId);
   if(k){
    b=k.krop;
    if(!k.vores)xhr.addEventListener('load',function(){if(xhr.status>=200&&xhr.status<300)meldFotos(itemId,k.ids)});
   }
  }catch(e){}
  return send.call(xhr,b);
 };
 var f=window.fetch;
 window.fetch=function(inp,init){
  try{
   var u=typeof inp==='string'?inp:(inp&&inp.url);
   var m=(init&&init.method)||(inp&&typeof inp!=='string'&&inp.method)||'GET';
   if(fotoUpload(u,m))return f.call(this,inp,init).then(function(r){
    if(r.ok)r.clone().text().then(fangFotoId,function(){});return r});
   var k=init&&fotoKald(u,m,init.body,itemId);
   if(k){
    init=Object.assign({},init,{body:k.krop});
    if(!k.vores)return f.call(this,inp,init).then(function(r){if(r.ok)meldFotos(itemId,k.ids);return r});
   }
  }catch(e){}
  return f.call(this,inp,init);
 };
}

// De nye billeder lægges i Vinteds eget billedfelt ét ad gangen, og id'et
// tages af Vinteds svar på netop det upload — så ved vi, hvilket billede der
// fik hvilket id. Samme felt som ved oprettelsen (fillPhotos). Hvert id
// meldes straks til serveren (mode fotoOp), før Gem: går kvitteringen tabt,
// lægges billedet ikke op igen. Et billede, der ikke kom op, meldes også —
// to gange, og serveren tager det ud af listen.
function meldOp(itemId,o){
 return timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify(Object.assign({mode:'fotoOp',item_id:itemId},o))},15000).catch(function(){});
}
async function laegFotoerOp(nye,itemId){
 var par=[];
 for(var i=0;i<nye.length;i++){
  var inp=document.querySelector('[data-testid="add-photos-input"]');
  if(!inp){spor('fotos: billedfeltet findes ikke på redigeringssiden');break}
  var b=null;
  try{b=await(await timedFetch(nye[i].url,{cache:'no-store'},30000)).blob()}catch(e){}
  if(!b||!b.size){spor('fotos: nyt billede kunne ikke hentes ('+nye[i].ny+')');await meldOp(itemId,{rod:nye[i].ny,fejl:true});continue}
  var foer=FOTO_OP.length,dt=new DataTransfer();
  dt.items.add(new File([b],'foto-ny'+(i+1)+'.jpg',{type:b.type||'image/jpeg'}));
  inp.files=dt.files;
  inp.dispatchEvent(new Event('change',{bubbles:true}));
  for(var w=0;w<180&&FOTO_OP.length===foer;w++)await sleep(250);
  if(FOTO_OP.length===foer){
   spor('fotos: Vinted svarede ikke på upload af '+nye[i].ny);
   await meldOp(itemId,{rod:nye[i].ny,fejl:true});
   // Et sent svar kunne ellers blive parret med det næste billede.
   break;
  }
  if(FOTO_OP.length!==foer+1){spor('fotos: '+(FOTO_OP.length-foer)+' svar på ét upload — stopper');break}
  var id=FOTO_OP[FOTO_OP.length-1];
  par.push({rod:nye[i].ny,id:id});
  await meldOp(itemId,{rod:nye[i].ny,id:id});
  await sleep(400);
 }
 spor('fotos: '+par.length+' af '+nye.length+' nye billeder lagt op');
 return par;
}

async function anvend(post){
 var f=post.felter||{};
 // Prisfeltet er det eneste, der altid er der. Er det ikke dukket op, er vi
 // ikke på redigeringssiden endnu.
 // 30 s, ikke 15: 30.–31. oktober fandt den ingen felter efter 15 s (årsagen
 // ikke målt — sporet herunder viser siden, hvis det sker igen).
 for(var i=0;i<120;i++){ if(felt('price')||felt('title'))break; await sleep(250) }
 // Nye billeder først: et upload kan tegne formularen om.
 var nyePar=[];
 if(Array.isArray(f.fotos)&&f.fotos.some(function(x){return x&&typeof x==='object'})){
  fotoKrog(String(post.itemId));
  nyePar=await laegFotoerOp(f.fotos.filter(function(x){return x&&typeof x==='object'&&x.ny&&x.url}),String(post.itemId));
 }

 var sat=[],manglende=[],allerede=[];
 for(var navn in FELT_TIL_INPUT){
  if(!(navn in f)||f[navn]===null||f[navn]==='')continue;
  var el=felt(navn);
  if(!el){manglende.push(navn);continue}
  // Redigeringssiden viser det, Vinted har gemt. Står ændringen der allerede
  // — fordi Gem gik igennem sidst, men kvitteringen aldrig nåede frem — er
  // der intet at skrive. 5. oktober stod 12 rettelser »klar« i appen, som
  // alle var gemt på Vinted.
  if(navn==='price'?helKroner(el.value)===helKroner(f[navn]):ensLyd(el.value,f[navn])){
   allerede.push(navn);continue;
  }
  if(navn==='price')setPris(el,String(helKroner(f[navn])));else setv(el,String(f[navn]));
  sat.push(navn);
  await sleep(150);
 }
 // Vinteds vælgere (bestemt af dig 2. november): rettet i appen, sat her.
 // Kategorien først — de andre felter afhænger af den. Uden et udkast kan
 // serveren ikke vælge for os, så kun Vinteds egen ordlyd rammer (stien er
 // Vinteds, standen og farven er Vinteds lister).
 var valgt={},valgFoer=null,afvist=[],genSaet={};
 var VALG=[['category','kategori'],['brand','mærke'],['size','størrelse'],
  ['condition','stand'],['color','farve'],['material','materiale']];
 for(var vi=0;vi<VALG.length;vi++){
  var vk=VALG[vi][0],vv=f[vk];
  // Et kategoriskift kan tømme de andre vælgere (ikke målt). Det, der stod,
  // sættes igen bagefter, hvis det er væk og ikke selv skal rettes.
  if(vv==null&&genSaet[vk]&&!filled(vk)&&vaelger(vk))vv=genSaet[vk];
  if(vv==null||vv===''||(Array.isArray(vv)&&!vv.length))continue;
  if(!vaelger(vk)){manglende.push(vk);continue}
  if(sammeValg(vk,vaerdi(vk),vv)){allerede.push(vk);continue}
  if(vk==='category')VALG.slice(1).forEach(function(x){if(!(x[0] in f)&&filled(x[0]))genSaet[x[0]]=vaerdi(x[0])});
  if(!valgFoer)valgFoer=await laesValg(post.itemId);
  var vmiss=vk==='category'?await fillCategory(Array.isArray(vv)?vv:String(vv).split(/\s*[›>]\s*/))
   :vk==='brand'?await fillBrand(String(vv))
   :vk==='size'?await fillSize(String(vv),null)
   :(vk==='color'||vk==='material')?await fillFlere(vk,String(vv),VALG[vi][1])
   :await fillPick(vk,String(vv),VALG[vi][1]);
  if(!sammeValg(vk,vaerdi(vk),vv)){
   spor('anvend: '+VALG[vi][1]+' blev ikke sat ('+(vmiss||'?')+') — står »'+vaerdi(vk)+'«, ønsket »'+vv+'«',null);
   // Vinted har ikke værdien (fx materialet »Strik«), eller vælgeren ville
   // ikke: den tages af pending, ellers gik runneren hertil igen og igen.
   if(vk in f)afvist.push(vk);
   continue;
  }
  if(vk in f){valgt[vk]=vaerdi(vk);sat.push(vk)}
 }

 // Rækkefølgen sættes ikke i et felt, men i Gem-kaldet (fotoKrog). Serveren
 // har allerede tjekket, at den ikke står der i forvejen.
 if(Array.isArray(f.fotos)&&f.fotos.length){
  var tilId={};nyePar.forEach(function(p){tilId[p.rod]=p.id});
  FOTO_OENSKE=f.fotos.map(function(x){return x&&typeof x==='object'?tilId[x.ny]:String(x)})
   .filter(function(x){return !!x});
  FOTO_FJERN=Array.isArray(f.fotoFjern)?f.fotoFjern.map(String):[];
  fotoKrog(String(post.itemId));
  sat.push('fotos');
 }
 if(!sat.length&&(allerede.length||afvist.length)){
  spor('anvend: '+(allerede.length?allerede.join(', ')+' stod allerede i annoncen':'')+(afvist.length?' · afvist: '+afvist.join(', '):''));
  var fra={kilde:'formular',url:location.origin+'/items/'+post.itemId};
  for(var fn in FELT_TIL_INPUT){var fe=felt(fn);if(fe)fra[fn]=fn==='price'?helKroner(fe.value):fe.value}
  allerede.forEach(function(k){if(!(k in FELT_TIL_INPUT))fra[k]=vaerdi(k)});
  var kv=await kvitter({listing:post.listing,itemId:post.itemId,satte:[],afvist:afvist},fra);
  if(kv&&kv.ok&&(kv.afvist||[]).length)kv.tekst='Kunne ikke sættes på Vinted: '+kv.afvist.join(', ')+'. Ret det selv dér.';
  else if(kv&&kv.ok&&!(kv.tilbage||[]).length)kv.tekst='Ændringen stod allerede i annoncen — kvitteret i appen.';
  else baand('Kunne ikke kvittere i appen. Prøv igen fra appen.',null,null);
  return kv;
 }
 if(!sat.length){
  // Hvad stod der så? 30.–31. oktober fejlede én annonce to gange, og log()
  // når ikke serveren, så det kunne ikke ses, om siden var en anden.
  var fl=feltListe();
  var h1=q('h1');
  spor('anvend: ingen felter ('+manglende.join(',')+') · '+location.href+' · h1 »'+
   (h1?norm(h1.textContent).slice(0,80):'')+'« · felter: '+fl+' · tekst: '+
   norm(document.body?document.body.innerText:'').slice(0,300));
  log('anvend: ingen felter kunne sættes ('+manglende.join(',')+')');
  baand('Felterne kunne ikke findes på redigeringssiden.',null,null);
  return false;
 }
 log('anvend: satte '+sat.join(', ')+(manglende.length?' — manglede '+manglende.join(','):''));
 await sleep(300);
 try{localStorage.setItem('udbakke_prisvagt_sat',JSON.stringify(
  {listing:post.listing,itemId:post.itemId,felter:f,satte:sat,nye:nyePar,tid:Date.now(),
   valgt:valgt,valgFoer:valgFoer,afvist:afvist}))}catch(e){}

 // Findes knappen ikke, står ændringerne i felterne, og du trykker selv —
 // ventetiden herunder kvitterer alligevel, når formularen forsvinder.
 // Knappen kan være slået fra, til formularen har opdaget ændringen
 // (16. oktober: »fandt ingen gem-knap« et sekund efter, prisen var sat).
 var gem=null;
 for(var g=0;g<24&&!gem;g++){ gem=findGemKnap(); if(!gem)await sleep(250) }
 if(!gem){
  baand('Ændringerne er sat ind ('+sat.join(', ')+'). Tryk Gem for at gemme dem.',null,null);
  spor('anvend: fandt ingen gem-knap');
 }else{
  gem.click();
  spor('anvend: gemmer '+sat.join(', '));
 }
 return await efterGem();
}

// Gem-knappen har ikke noget stabilt kendetegn, så den findes på sin tekst.
// I et bredt vindue står vælgerpanelerne åbne i siden med hver sin »Gem«
// (input-dropdown-save-button), og den første knap med den tekst gemmer kun
// et panel. Formularens egen knap står nederst: den sidste, der passer.
function findGemKnap(){
 var knapper=document.querySelectorAll('button,[role=button]'),gem=null;
 for(var n=0;n<knapper.length;n++){
  var k=knapper[n];
  if(k.disabled)continue;
  var tid=k.getAttribute('data-testid')||'';
  if(/dropdown|draft/i.test(tid))continue;
  if(k.closest('.ReactModal__Content,[data-testid$="-content"]'))continue;
  var tx=(k.textContent||'').trim().toLowerCase();
  if(/billed|foto|photo|kladde|draft/.test(tx))continue;
  if(/^(gem|upload|opdater|opdatér|save|update)(\s|$)/.test(tx))gem=k;
 }
 return gem;
}

// Efter Gem skifter Vinted adresse UDEN at genindlæse siden (Next.js), så et
// script, der venter på »næste side«, venter forgæves — det var derfor, ingen
// rettelse nogensinde blev kvitteret. Vi bliver her og ser formularen
// forsvinde. Genindlæses siden alligevel, tager bekraeft() over ved næste
// indlæsning: markøren ligger i localStorage.
async function efterGem(){
 for(var i=0;i<600;i++){
  await sleep(1000);
  if(!/\/edit/.test(location.pathname)||!felt('title'))break;
 }
 if(/\/edit/.test(location.pathname)&&felt('title')){
  spor('anvend: formularen står stadig efter 10 min');
  baand('Vinted har ikke gemt ændringen endnu. Tjek formularen, og tryk Gem.',null,null);
  return null;
 }
 var v=hentMarkoer();
 return v?await bekraeftNu(v):null;
}

// Efter Gem sender Vinted dig tilbage til annoncen. Her læses den igen, og
// først dér er ændringen en kendsgerning.
function ensLyd(a,b){
 var n=function(x){return String(x==null?'':x).replace(/\s+/g,' ').trim().toLowerCase()};
 return n(a)===n(b);
}
// Samme regler som _shared/valg.ts (passerUde) - ret dem sammen.
function sammeStoerrelse(udkast,vinted){
 if(ensLyd(udkast,vinted))return true;
 var led=function(x){
  return String(x==null?'':x).toLowerCase().replace(/½/g,'.5').replace(/(\d),(\d)/g,'$1.$2')
   .split(/[\s\/|,()-]+/).map(function(t){return t.replace(/^(w|l|eu|uk)(?=\d)/,'')}).filter(Boolean);
 };
 var v=led(vinted);
 return led(udkast).some(function(t){return /\d|^[xsml]+$/.test(t)&&v.indexOf(t)>-1});
}
function sammeValg(k,ude,oensket){
 if(ude==null||ude==='')return false;
 if(k==='price')return Math.round(Number(ude))===Math.round(Number(oensket));
 if(k==='size')return sammeStoerrelse(oensket,ude);
 if(k==='color'||k==='material'){
  var s=function(x){return String(x==null?'':x).toLowerCase().split(/\s*,\s*/).filter(Boolean).sort().join(',')};
  return s(ude)===s(oensket);
 }
 if(k==='category'){
  var blad=function(x){return Array.isArray(x)?x[x.length-1]:x};
  return ensLyd(blad(ude),blad(oensket));
 }
 return ensLyd(ude,oensket);
}

// Vaelgernes vaerdier, som Vinted har gemt dem (din egen annonce,
// /api/v2/item_upload/items/{id}, ~23 kB; maalt 2. november): maerket og
// farverne som tekst, standen som id (testid condition-N paa opret-siden),
// kategori, stoerrelse og materiale kun som id. Et id, der har flyttet sig
// siden foer Gem, betyder, at det valgte er gemt.
var STAND_ID={6:'Ny med prismærker',1:'Ny uden prismærker',2:'Meget god',3:'God',4:'Tilfredsstillende'};
async function laesValg(id){
 try{
  var r=await timedFetch('/api/v2/item_upload/items/'+id,
   {headers:{'Accept':'application/json'},credentials:'include',cache:'no-store'},15000);
  if(!r.ok)return null;
  var j=await r.json(),it=(j&&(j.item||j))||{},ids={category:it.catalog_id};
  (it.item_attributes||[]).forEach(function(a){if(a&&a.code)ids[a.code]=(a.ids||[]).join(',')});
  return {brand:(it.brand_dto&&it.brand_dto.title)||null,
   color:[it.color1,it.color2].filter(Boolean).join(', ')||null,
   condition:STAND_ID[ids.condition]||null,ids:ids};
 }catch(e){return null}
}

var MARKOER='udbakke_prisvagt_sat';
function hentMarkoer(){
 var raw; try{raw=localStorage.getItem(MARKOER)}catch(e){return null}
 if(!raw)return null;
 var v; try{v=JSON.parse(raw)}catch(e){v=null}
 if(!v||(Date.now()-v.tid)>1800000){try{localStorage.removeItem(MARKOER)}catch(e){}return null}
 return v;
}

// Genindlæst efter Gem. Vinted sender dig IKKE til annoncen, men med en
// rigtig sideindlæsning til din profil (/member/{bruger}) — målt 16. oktober:
// tre priser stod gemt på Vinted og »klar« i appen, fordi kvitteringen kun
// kørte på annoncens egen side. Annoncen læses alligevel frisk, så siden, vi
// står på, er ligegyldig — bare ikke redigeringssiden selv.
async function bekraeft(){
 var v=hentMarkoer();
 if(!v)return null;
 if(/\/edit/.test(location.pathname))return null;
 return await bekraeftNu(v);
}

// Annoncen hentes frisk fra Vinted — ikke den åbne side, som efter et
// adresseskift uden genindlæsning kan bære den gamle annonces data, og ikke
// /api/v2/items, som svarer 404 på alt. Sidens JSON-LD har titel, hele
// beskrivelsen og prisen (målt 5. oktober: længderne passer tegn for tegn).
async function laesFrisk(id){
 try{
  var h=await timedFetch('/items/'+id,{credentials:'include',cache:'no-store'},15000);
  if(!h.ok)return {fejl:'http '+h.status};
  return laesAnnonceside(await h.text(),id)||{fejl:'siden kunne ikke tolkes'};
 }catch(e){return {fejl:e.message}}
}

async function bekraeftNu(v){
 try{localStorage.removeItem(MARKOER)}catch(e){}
 var b=baand('Tjekker, at Vinted har gemt ændringen …',null,null);
 var set=null,ikke=[],grund='',forsoeg=0;
 // Vinted kan være et øjeblik om at udlevere den nye tekst: de første fire
 // forsøg. Vinted kan også svare med en fejlside i op til ca. 70 s efter Gem
 // (målt 5. november, Roly-jakken): så venter de sidste fire, ca. 79 s i alt.
 var pauser=[0,3000,3000,3000,10000,15000,20000,25000];
 for(;forsoeg<pauser.length;forsoeg++){
  if(forsoeg>=4&&set)break;
  if(pauser[forsoeg])await sleep(pauser[forsoeg]);
  var frisk=await laesFrisk(v.itemId);
  if(frisk&&frisk.gone){grund='solgt';break}
  if(!frisk||!frisk.udgivet){grund=(frisk&&frisk.fejl)||'ingen data';continue}
  set=frisk;
  if(v.valgt&&Object.keys(v.valgt).length)await medValg(set.udgivet,v);
  ikke=(v.satte||[]).filter(function(navn){
   if(navn==='fotos')return false;
   return !sammeValg(navn,set.udgivet[navn],v.felter[navn]);
  });
  if(!ikke.length)break;
 }
 if(b)b.remove();
 if(!set||!set.udgivet){
  spor('bekræft: '+v.itemId+' kunne ikke læses ('+grund+', '+Math.min(forsoeg+1,pauser.length)+' forsøg)');
  baand('Annoncen kunne ikke læses bagefter. Rettelsen står stadig som klar i appen.',null,null);
  return null;
 }
 // Serveren afgør selv, hvad der står i annoncen, og rydder kun dét af
 // rettelsen. Det, der ikke gik igennem, bliver stående som klar.
 var kv=await kvitter(v,set.udgivet);
 spor('bekræft: '+v.itemId+' — '+(kv&&kv.ok?'kvitteret'+((kv.tilbage||[]).length?', mangler '+kv.tilbage.join(','):''):'kunne ikke kvittere'));
 if(!kv||!kv.ok)baand('Gemt på Vinted, men appen kunne ikke kvittere. Prøv igen fra appen.',null,null);
 else if((kv.tilbage||[]).length)baand('Gik ikke igennem på Vinted: '+kv.tilbage.join(', ')+'. Den står stadig som klar i appen.',null,null);
 else if((kv.afvist||[]).length)baand('Gemt, men kunne ikke sættes på Vinted: '+kv.afvist.join(', ')+'. Ret det selv dér.',null,null);
 else kv.tekst='Gemt på Vinted og kvitteret i appen.';
 return kv;
}

// Vaelgerne efter Gem: maerke, farve og stand som Vinted har gemt dem;
// kategori, stoerrelse og materiale som det, formularen viste, men kun hvis
// deres id har flyttet sig siden foer Gem (ellers er de ikke gemt).
async function medValg(u,v){
 var efter=await laesValg(v.itemId);
 if(!efter){spor('bekræft: vælgerne kunne ikke læses',null);return}
 if(efter.brand)u.brand=efter.brand;
 if(efter.color)u.color=efter.color;
 if(efter.condition)u.condition=efter.condition;
 var foer=(v.valgFoer&&v.valgFoer.ids)||null;
 ['category','size','material'].forEach(function(k){
  if(!(k in v.valgt)||!foer)return;
  if(String(efter.ids[k]==null?'':efter.ids[k])!==String(foer[k]==null?'':foer[k]))u[k]=v.valgt[k];
 });
}

async function kvitter(v,udgivet){
 besoegt(v.itemId);
 // Billedernes rækkefølge kvitteres på annoncens id'er, læst frisk.
 var ids=(v.satte||[]).indexOf('fotos')>-1?await fotoIds(v.itemId):null;
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'anvendt',listing:v.listing,price:udgivet.price,
    udgivet:udgivet,besoegt:rundeBesoegt(),fotos:ids,fotoNye:v.nye||null,afvist:v.afvist||[]})},20000);
  return await r.json();
 }catch(e){return null}
}

// »Send N rettelser« i appen er ét tryk for dem alle: redigeringssiden får
// ?udbakke=ret, og runneren går selv videre til den næste, når den forrige er
// kvitteret. Besøgte annoncer springes over, så en, der ikke vil gemme, ikke
// sender runden i ring.
var RUNDE='udbakke_ret_runde';
// Appens flag (udbakke=vagt-nu/synk/ret). Det staar efter # og ikke efter ?:
// Vinted omdirigerer /items/{id}?… til /items/{id}-titel og smider ?-delen
// vaek, mens #-delen foelger med. Maalt 8. oktober. ?-formen laeses stadig,
// for en app, der ikke er opdateret, sender den.
function flag(navn){
 return new RegExp('[?&#]udbakke='+navn+'(?:&|$)').test(location.search+location.hash);
}
function rundeAktiv(){
 try{
  if(flag('ret')&&!sessionStorage.getItem(RUNDE))
   sessionStorage.setItem(RUNDE,JSON.stringify({tid:Date.now(),ids:[]}));
  var r=JSON.parse(sessionStorage.getItem(RUNDE)||'null');
  return !!(r&&Date.now()-r.tid<3600000);
 }catch(e){return false}
}
function rundeBesoegt(){
 try{return (JSON.parse(sessionStorage.getItem(RUNDE)||'null')||{}).ids||[]}catch(e){return []}
}
function besoegt(id){
 try{
  var r=JSON.parse(sessionStorage.getItem(RUNDE)||'null');
  if(!r)return;
  if(r.ids.indexOf(String(id))<0)r.ids.push(String(id));
  sessionStorage.setItem(RUNDE,JSON.stringify(r));
 }catch(e){}
}

// Efter en kvittering: næste pris i prisvagtens kø, ellers næste rettelse i
// runden. Er der ingen af dem, er vi færdige — og gik alt igennem, lukkes
// fanen.
function videre(itemId,kv){
 afslut(itemId);
 var n=naeste();
 if(n){location.href='/items/'+n.itemId+'/edit';return true}
 var tilbage=null; try{tilbage=sessionStorage.getItem(TILBAGE)}catch(e){}
 if(kv&&kv.naeste&&rundeAktiv()){
  location.href='/items/'+kv.naeste+'/edit'+(tilbage?'':'?udbakke=ret');return true;
 }
 try{sessionStorage.removeItem(RUNDE)}catch(e){}
 // Gik vagten selv i gang, sendes du tilbage til siden, du stod på.
 if(tilbage){
  try{sessionStorage.removeItem(TILBAGE)}catch(e){}
  spor('vagt: færdig, tilbage til '+tilbage);
  location.href=tilbage;return true;
 }
 if(kv&&kv.tekst)lukFanen(kv.tekst);
 return false;
}

/* Prisvagten sætter selv det, du har godkendt eller rettet i appen — 16. og 18. oktober. Står der en
   ændring og venter, og er du på en Vinted-side, hvor et sideskift ikke
   afbryder noget, går runneren til redigeringssiden, gemmer, kvitterer og
   sender dig tilbage. Aldrig fra opret-siden, beskeder, betaling eller
   indstillinger. En annonce, der er prøvet inden for 30 min, springes over,
   så en ændring, Vinted ikke vil tage, ikke kaprer hver sideindlæsning. */
var TILBAGE='udbakke_vagt_tilbage';
var FORSOEGT='udbakke_vagt_forsoegt';
function maaSkifteSide(){
 return !/^\/(items\/new|items\/\d+\/edit|inbox|checkout|transaction|settings|wallet|signup|login|member\/signup|member\/general)/.test(location.pathname);
}
function forsoegte(){
 try{
  var f=JSON.parse(localStorage.getItem(FORSOEGT)||'{}'),ud=[],nu=Date.now();
  for(var id in f){ if(nu-f[id]<1800000)ud.push(id); else delete f[id] }
  localStorage.setItem(FORSOEGT,JSON.stringify(f));
  return ud;
 }catch(e){return []}
}
function selvTil(itemId,hvorfor){
 if(!maaSkifteSide())return false;
 try{
  var f=JSON.parse(localStorage.getItem(FORSOEGT)||'{}');
  f[String(itemId)]=Date.now();localStorage.setItem(FORSOEGT,JSON.stringify(f));
  if(!sessionStorage.getItem(TILBAGE))sessionStorage.setItem(TILBAGE,location.href);
  if(!sessionStorage.getItem(RUNDE))sessionStorage.setItem(RUNDE,JSON.stringify({tid:Date.now(),ids:[]}));
 }catch(e){return false}
 spor('vagt: går selv til '+itemId+' ('+hvorfor+')');
 location.href='/items/'+itemId+'/edit';
 return true;
}
// Står der en ændring og venter på serveren? Billigt kald, intet hentes fra Vinted.
async function ventende(){
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'ventende',spring:forsoegte().concat(rundeBesoegt())})},15000);
  return ((await r.json())||{}).itemId||null;
 }catch(e){return null}
}

// Næste post i køen. Er der ikke flere, er runden slut.
function naeste(){
 var k=koeLaes();
 if(!k||!k.poster.length){koeSkriv(null);return null}
 return k.poster[0];
}
function afslut(itemId){
 var k=koeLaes();
 if(!k)return;
 k.poster=k.poster.filter(function(p){return String(p.itemId)!==String(itemId)});
 koeSkriv(k);
}

// Appens "Opdatér fra Vinted" lander her: annoncens egen side med et flag i
// adressen. Så læses annoncen, og appen får at vide, hvad der FAKTISK står i
// den — pris, titel, beskrivelse, størrelse, mærke.
async function synkroniser(){
 if(!flag('synk'))return false;
 var num=location.pathname.match(/^\/items\/(\d+)/);
 if(!num)return false;
 var b=baand('Læser annoncen …',null,null);
 var set=await hentVare(num[1]);
 if(b)b.remove();
 if(!set){baand('Annoncen kunne ikke læses.',null,null);return true}
 try{
  var j=await sendSynk(num[1],set);
  if(j&&j.ukendt){baand('Den annonce hører ikke til en vare i appen.',null,null);return true}
  lukFanen(set.gone?'Annoncen findes ikke længere — noteret som solgt.'
                  :'Appen er opdateret med annoncens egne oplysninger.');
 }catch(e){baand('Kunne ikke sende opdateringen videre.',null,null)}
 return true;
}

async function sendSynk(itemId,set){
 var ids=set.gone?null:await fotoIds(itemId);
 var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({mode:'synk',item_id:String(itemId),gone:!!set.gone,
   price:set.price,favourites:set.favourites,udgivet:set.udgivet,fotos:ids})},20000);
 var j=await r.json();
 if(j&&j.fotoOmordnet)spor('fotos: '+itemId+' — appen flyttet efter Vinted');
 return j;
}

// Synkroniseringen tilbage fra Vinted, uden at du beder om den: står du på en
// af dine egne annoncer, læses DEN. Retter du titel eller pris i Vinteds
// formular og trykker Gem, sender Vinted dig hertil — så er appen ajour, før
// du er færdig med at kigge. Ingen bånd og ingen navigation.
//
// De andre annoncer læses af garderoben (garderobeSynk), højst én gang i
// timen og kun, når en Vinted-side alligevel er åben — ikke på et ur.
async function stilleSynk(){
 // /items/1234567890-nike-jakke: nummeret, og en sti der ikke fortsætter.
 var num=location.pathname.match(/^\/items\/(\d+)(?:-[^\/]*)?\/?$/);
 if(!num)return;
 var set=await hentVare(num[1],true);
 if(!set)return;
 try{var j=await sendSynk(num[1],set);if(j&&!j.ukendt)log('synk: '+num[1]+' læst')}catch(e){}
}

// »Tjek priserne nu«: appen viser, at tjekket er færdigt (puls prisvagt-nu).
var VAGT_SLUT='udbakke_vagt_slut';
function vagtNuMeld(ok,tekst){
 try{timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
  body:JSON.stringify({mode:'vagtNu',ok:ok,tekst:String(tekst).replace(/^Prisvagt: /,'')})},15000).catch(function(){})}catch(e){}
}

async function prisvagt(){
 // »Tjek priserne nu« i appen åbner #udbakke=vagt-nu: alle aktive annoncer,
 // de længst utjekkede først, forfaldne eller ej, uden timegrænsen, og fanen
 // lukker bagefter. Det daglige tjek via Genveje er fjernet (21. oktober):
 // telefonen skulle være fremme og låst op.
 var nu=flag('vagt-nu'),bedt=nu;

 rundeAktiv();
 // Tjekket er gjort, og en godkendt pris er sat imens: fanen kom tilbage
 // med flaget i adressen. Mål ikke det hele igen — afslut.
 if(bedt&&!/^\/items\/\d+\/edit/.test(location.pathname)){
  var slut=null; try{slut=sessionStorage.getItem(VAGT_SLUT);sessionStorage.removeItem(VAGT_SLUT)}catch(e){}
  if(slut){
   var vd0=await ventende();
   if(vd0&&selvTil(vd0,'tjekket er gjort')){try{sessionStorage.setItem(VAGT_SLUT,slut)}catch(e){}return true}
   if(nu)vagtNuMeld(true,slut);
   lukFanen(slut);
   return false;
  }
 }
 // 1) Lige gemt en pris? Så skal den bekræftes, før noget andet.
 var mk=hentMarkoer();
 // Priserne sættes side for side: skærmen må ikke slukke undervejs.
 if(mk)vaagen(3);
 var kv0=await bekraeft();
 if(kv0){videre(mk.itemId,kv0);return true}

 // 2) Står vi på en redigeringsside, som køen peger på? Så sæt prisen.
 var red=location.pathname.match(/^\/items\/(\d+)\/edit/);
 if(red){
  // Gemmer du selv, ser krogen billedernes rækkefølge i Gem-kaldet.
  fotoKrog(red[1]);
  // Spørg serveren først: dér står alt, der venter — også det, tilsynet
  // besluttede for dage siden, og billedernes rækkefølge, som kun kan
  // oversættes til Vinteds id'er med annoncens billeder ved hånden.
  var post=null;
  try{
   var sv=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'pending',item_id:red[1],fotos:await fotoIds(red[1])})},20000);
   var svj=(await sv.json())||{},pj=svj.pending;
   if(pj&&pj.fotoGrund)spor('fotos: '+red[1]+' — '+pj.fotoGrund);
   if(svj.fotoOmordnet)spor('fotos: '+red[1]+' — appen flyttet efter Vinted');
   if(pj&&Object.keys(pj.felter||{}).length)post={listing:pj.listing,itemId:red[1],felter:pj.felter,fra:pj.fra};
  }catch(e){}
  // Kun serveren tæller: den lokale kø bar prisvagtens egne nedsættelser,
  // og de skal godkendes i appen først (18. oktober). Den ryddes her.
  try{localStorage.removeItem(VAGT_KOE)}catch(e){}
  if(post){
   vaagen(3);
   var kv=await anvend(post);
   if(kv&&kv.ok)videre(red[1],kv);
   else{
    // Gik vagten selv hertil, står du ikke fast på redigeringssiden.
    var tb=null; try{tb=sessionStorage.getItem(TILBAGE)}catch(e){}
    if(tb){
     try{sessionStorage.removeItem(TILBAGE);sessionStorage.removeItem(RUNDE)}catch(e){}
     spor('vagt: '+red[1]+' gik ikke igennem, tilbage');
     setTimeout(function(){location.href=tb},4000);
    }
   }
   return true;
  }
  // Gik vagten selv hertil, og var der alligevel intet at sætte (fx en
  // billedrækkefølge, der ikke kan parres), føres du tilbage.
  var tb0=null; try{tb0=sessionStorage.getItem(TILBAGE)}catch(e){}
  if(tb0){
   try{sessionStorage.removeItem(TILBAGE)}catch(e){}
   spor('vagt: '+red[1]+' intet at sætte, tilbage');
   setTimeout(function(){location.href=tb0},1500);
   return true;
  }
  return false;
 }

 // 3) Venter der allerede en ændring, sættes den nu — uden et tryk.
 if(!bedt&&maaSkifteSide()){
  var vi=await ventende();
  if(vi&&selvTil(vi,'ventende ændring'))return true;
 }

 // 4) Ellers: er der noget forfaldent? Kun én runde i timen, og kun når vi
 //    ikke er midt i noget andet — målingen koster data på telefonen.
 if(!bedt){
  try{
   var sidst=+(localStorage.getItem(VAGT_SIDST)||0);
   if(Date.now()-sidst<3600000)return false;
  }catch(e){}
 }
 try{localStorage.setItem(VAGT_SIDST,String(Date.now()))}catch(e){}

 // Du har trykket i appen: vis, at der sker noget. Maalingen tager et par
 // sekunder pr. vare, og uden baand saa det ud, som om intet skete.
 var vt='Prisvagt: tjekker dine annoncer mod markedet';
 var vb=bedt?baand(vt+' …',null,null):null;
 var vis=vb?function(i,n){
  var t=vb.querySelector('span');
  if(t)t.textContent=vt+' — '+i+' af '+n+'. Lad skærmen være tændt …';
 }:null;
 var res=await tilsynsrunde(nu,vis);
 if(vb)vb.remove();
 if(!res){
  if(bedt){
   spor('vagt: tjek nu fejlede (se log)');
   if(nu)vagtNuMeld(false,'tjekket kunne ikke gennemføres.');
   slip();
   baand('Prisvagt: tjekket kunne ikke gennemføres. Det prøves igen, næste gang Vinted er åben.',null,null);
  }
  return false;
 }
 // Prisvagten sætter ingen priser selv (bestemt af dig 18. oktober): en
 // nedsættelse er et forslag, der står i appen til godkendelse. Kun det, du
 // har godkendt (eller rettet i appen), ligger i pending og sættes herfra.
 var n=res.beslutninger.length,nf=res.poster.length;
 if(bedt){
  // Venter en godkendt ændring, sættes den med det samme. Bagefter føres
  // fanen hertil igen, og så er der intet tilbage at måle.
  var tekst=res.tom?(nu?'Prisvagt: ingen aktive annoncer at tjekke.':'Prisvagt: intet at tjekke i dag.')
   :'Prisvagt: '+n+(n===1?' annonce':' annoncer')+' tjekket'+
    (res.ikkeMaalt||res.fejl?' (af '+res.ialt+')':'')+' — '+
    (nf?nf+' prisforslag venter på din godkendelse i appen.':'ingen priser skal ned.');
  spor('vagt: tjek nu, '+(res.tom?'intet at tjekke':n+' tjekket af '+res.ialt+', '+nf+' forslag'));
  var vd=await ventende();
  if(vd){
   try{sessionStorage.setItem(VAGT_SLUT,tekst)}catch(e){}
   if(selvTil(vd,'tjek priserne nu'))return true;
   try{sessionStorage.removeItem(VAGT_SLUT)}catch(e){}
  }
  if(nu)vagtNuMeld(true,tekst);
  lukFanen(tekst);
  return false;
 }
 if(nf){
  spor('vagt: '+nf+' prisforslag til godkendelse');
  baand('Prisvagt: '+nf+(nf===1?' prisforslag venter':' prisforslag venter')+' på din godkendelse i appen.',null,null);
 }
 return false;
}

// Er vi havnet på en annonces egen side, og lå der et udkast i formularen for
// lidt siden, så er det dét, du netop har lagt op. Så flytter appen det selv
// over i "Afsendte annoncer" — du skal ikke også huske at sige det.
//
// Men Vinted sender dig IKKE videre til annoncens side efter Upload - det var
// et gaet, og ingen af nr. 5-20 blev tilknyttet ad den vej. Derfor kigger vi
// ogsaa i din garderobe: det nyeste nummer dér blev noteret ved udfyldningen
// (foer), og dukker der et nyere op, er det den annonce, du lagde op.
// Efterloebet: se mode 'efterloeb' i index.ts. Spoerg foerst, om der er
// noget at lede efter; garderoben (~60 kB) hentes kun, naar der er.
async function efterloeb(){
 try{
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'efterloeb'})},15000);
  var j=await r.json();
  if(!j||!j.behov||!j.bruger)return;
  var g=await timedFetch('/api/v2/wardrobe/'+j.bruger+'/items?page=1&per_page=10&order=newest_first',
   {headers:{'Accept':'application/json'},credentials:'include'},15000);
  if(!g.ok){spor('efterloeb: garderobe '+g.status);return}
  var gj=await g.json();
  var varer=(gj.items||[]).map(function(it){return {
   id:String(it.id),title:it.title||'',is_draft:!!it.is_draft,
   price:it.price&&it.price.amount,url:it.url||'',brand:it.brand||'',
   size:it.size||'',status:it.status||''}});
  var s=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'efterloeb',items:varer})},20000);
  var sj=await s.json();
  (sj&&sj.fundet||[]).forEach(function(f){spor('efterloeb: nr '+f.nr+' er '+f.item_id)});
 }catch(e){spor('efterloeb: '+e.message)}
}
// Synkroniseringen tilbage fra Vinted for ALLE annoncer (bestemt af dig
// 2. november: rettes en annonce i Vinteds egen app, skal appen vide det,
// uden at du aabner annoncen). Garderoben har titel, pris, maerke,
// stoerrelse, stand og »solgt« for alle varer i ét kald (maalt 2. november:
// 65 varer, 840 kB). Hoejst én gang i timen pr. telefon, og kun naar en
// Vinted-side alligevel er aaben - det er ikke et ur. Beskrivelse og farve
// staar ikke i garderoben; de kommer stadig fra annoncen selv (stilleSynk).
async function garderobeSynk(){
 try{
  var nu=Date.now(),sidst=0;
  try{sidst=Number(localStorage.getItem('udbakke_garderobe_sidst'))||0}catch(e){}
  if(nu-sidst<3600000)return;
  try{localStorage.setItem('udbakke_garderobe_sidst',String(nu))}catch(e){}
  var glem=function(){try{localStorage.removeItem('udbakke_garderobe_sidst')}catch(e){}};
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'garderobe'})},15000);
  var j=await r.json();
  if(!j||!j.bruger){glem();spor('garderobe-synk: intet svar fra serveren');return}
  var varer=[];
  for(var side=1;side<=5;side++){
   var g=await timedFetch('/api/v2/wardrobe/'+j.bruger+'/items?page='+side+'&per_page=96&order=newest_first',
    {headers:{'Accept':'application/json'},credentials:'include'},20000);
   if(!g.ok){glem();spor('garderobe-synk: side '+side+' '+g.status);return}
   var gj=await g.json();
   (gj.items||[]).forEach(function(it){var v=garderobeVare(it);if(v)varer.push(v)});
   if(!(gj.pagination&&gj.pagination.total_pages>side))break;
  }
  var laest=0,solgt=0;
  for(var i=0;i<varer.length;i+=25){
   var s=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'garderobe',varer:varer.slice(i,i+25)})},20000);
   var sj=await s.json();
   laest+=(sj&&sj.laest)||0;solgt+=(sj&&sj.solgt)||0;
  }
  log('garderobe-synk: '+laest+' af '+varer.length+' læst'+(solgt?', '+solgt+' solgt':''));
 }catch(e){try{localStorage.removeItem('udbakke_garderobe_sidst')}catch(x){}spor('garderobe-synk: '+e.message)}
}
// Bud fra Vinteds indbakke (bestemt af dig 3. november: buddene skal med i
// appen). Vinted sender ikke laengere en mail om et bud (den sidste kom
// 17. oktober), saa runneren laeser indbakken, naar en Vinted-side alligevel
// er aaben - hoejst hvert 5. minut, og kun samtaler, der er aendret siden
// sidst (udbakke_bud_set: id -> updated_at). Et opslag paa samtalen
// markerer den ikke laest (maalt 3. november). Buddet er en
// offer_request_message; varen staar i samtalens transaction.
async function budSynk(){
 try{
  var nu=Date.now(),sidst=0,set={};
  try{sidst=Number(localStorage.getItem('udbakke_bud_sidst'))||0}catch(e){}
  if(nu-sidst<300000)return;
  try{localStorage.setItem('udbakke_bud_sidst',String(nu))}catch(e){}
  try{set=JSON.parse(localStorage.getItem('udbakke_bud_set')||'{}')||{}}catch(e){}
  var hent=function(u){return timedFetch(u,{headers:{'Accept':'application/json'},credentials:'include'},15000)};
  var r=await hent('/api/v2/inbox?page=1&per_page=20');
  if(!r.ok){spor('bud-synk: indbakken '+r.status);return}
  var ib=await r.json(),bud=[],nyeSet={},grense=nu-7*86400000;
  var cs=ib.conversations||[];
  for(var ci=0;ci<cs.length;ci++){
   var c=cs[ci];
   nyeSet[c.id]=c.updated_at;
   if(set[c.id]===c.updated_at||Date.parse(c.updated_at)<grense)continue;
   var s=await hent('/api/v2/conversations/'+c.id);
   if(!s.ok){delete nyeSet[c.id];continue}
   var k=(await s.json()).conversation||{},t=k.transaction||{};
   if(t.current_user_side!=='seller'||!t.item_id)continue;
   (k.messages||[]).forEach(function(m){
    var e=m.entity_type==='offer_request_message'&&m.entity;
    if(!e||!e.offer_request_id||e.user_id!==t.buyer_id)return;
    if((e.price&&e.price.currency_code)!=='DKK')return;
    bud.push({id:String(e.offer_request_id),item_id:String(t.item_id),titel:t.item_title||null,
     pris:helKroner(e.price.amount),udbudt:e.original_price?helKroner(e.original_price.amount):null,
     venter:e.status===10&&e.current===true,at:m.created_at_ts||null,
     samtale:location.origin+'/inbox/'+c.id,koeber:(k.opposite_user&&k.opposite_user.login)||null});
   });
  }
  if(bud.length){
   var a=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'bud',bud:bud})},20000);
   var aj=await a.json();
   if(!aj||!aj.ok){spor('bud-synk: serveren svarede '+JSON.stringify(aj).slice(0,200));return}
   log('bud-synk: '+bud.length+' bud, '+(aj.nye||0)+' nye');
  }
  try{localStorage.setItem('udbakke_bud_set',JSON.stringify(nyeSet))}catch(e){}
 }catch(e){try{localStorage.removeItem('udbakke_bud_sidst')}catch(x){}spor('bud-synk: '+e.message)}
}
// Modbud fra appen (bestemt af dig 3. november): appen aabner Vinteds forside
// med #udbakke=modbud&samtale=<id>&bud=<offer_request_id>&kr=<beloeb> - ikke
// samtalen selv: /inbox/{id} omdirigeres til /inbox/{uuid}?referrer=..., og
// #-delen forsvinder (maalt 3. november i browserruden). Som Vinteds egen
// knap: buddet afvises (PUT .../offer_requests/{id}/reject), og saa gives
// modbuddet (POST /transactions/{id}/offers, prisen som tekst). Vinted viser
// foerst »Giv dit tilbud«, naar buddet er afvist - maalt 3. november i
// Vinteds kode og i en samtale, hvor du gjorde det selv (Afvist, saa 350).
// Skrivekald kraever X-CSRF-Token (sidens CSRF_TOKEN) og X-Anon-Id
// (cookien anon_id); uden svarede Vinted 403.
function vintedSkriv(metode,sti,krop){
 var tok=(document.documentElement.innerHTML.match(/CSRF_TOKEN\\*":\\*"([0-9a-f-]{36})/)||[])[1];
 var anon=(document.cookie.match(/(?:^|; )anon_id=([^;]+)/)||[])[1];
 if(!tok)throw new Error('Vinteds CSRF-nøgle findes ikke på siden');
 var hd={'Accept':'application/json','Content-Type':'application/json','X-CSRF-Token':tok};
 if(anon)hd['X-Anon-Id']=decodeURIComponent(anon);
 return timedFetch('/api/v2'+sti,{method:metode,headers:hd,credentials:'include',body:krop?JSON.stringify(krop):undefined},15000);
}
async function vintedSvar(r,hvad){
 var j=null;try{j=await r.json()}catch(e){}
 if(r.ok&&(!j||!j.code))return j;
 var f=j&&((j.errors&&j.errors[0]&&j.errors[0].value)||j.message);
 throw new Error(hvad+' ('+r.status+(f?': '+f:'')+')');
}
async function modbudFraApp(){
 if(!flag('modbud'))return;
 var a=location.search+location.hash;
 var bm=a.match(/[?&#]bud=(\d+)/),km=a.match(/[?&#]kr=(\d+)/),sm=a.match(/[?&#]samtale=(\d+)/);
 if(!bm||!km||!sm){spor('modbud: mangler bud, beløb eller samtale ('+a+')');return}
 var bud=bm[1],kr=Number(km[1]),noegle='udbakke_modbud_'+bud;
 // En genindlaesning af fanen maa ikke sende det to gange.
 try{if(sessionStorage.getItem(noegle))return;sessionStorage.setItem(noegle,'1')}catch(e){}
 // Meldingen maa ikke stoppe forloebet, men en fejl skal staa i spor: ellers er
 // modbuddet givet paa Vinted, mens opgaven staar aaben i appen uden forklaring.
 var meld=function(m){
  return timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify(Object.assign({mode:'modbud',bud:bud,kr:kr},m))},15000)
   .then(function(r){if(!r.ok)throw new Error('http '+r.status)})
   .catch(function(x){spor('modbud: serveren fik ikke bud '+bud+' noteret ('+x.message+') — opgaven står stadig i appen')});
 };
 try{
  var s=await timedFetch('/api/v2/conversations/'+sm[1],{headers:{'Accept':'application/json'},credentials:'include'},15000);
  if(!s.ok)throw new Error('samtalen svarede '+s.status);
  var k=(await s.json()).conversation||{},t=k.transaction||{},e=null;
  (k.messages||[]).forEach(function(m){
   if(m.entity_type==='offer_request_message'&&m.entity&&String(m.entity.offer_request_id)===bud)e=m.entity;
  });
  if(!e||!t.id)throw new Error('buddet findes ikke i samtalen');
  if(t.current_user_side!=='seller')throw new Error('du er ikke sælger i samtalen');
  if(!(e.status===10&&e.current===true)){
   await meld({besvaret:true});
   spor('modbud: buddet var allerede besvaret ('+(e.status_title||e.status)+')');
   baand('Buddet er allerede besvaret på Vinted ('+(e.status_title||e.status)+') — modbuddet er ikke sendt.',null,null);
   return;
  }
  var pris=Number(e.price&&e.price.amount)||0;
  // Uden buddets beloeb kan intet tjekkes, og et afvist bud kan ikke tages tilbage.
  if(!(pris>0))throw new Error('buddets beløb kunne ikke læses');
  if(!(kr>pris))throw new Error('modbuddet skal være over buddet ('+pris+' kr.)');
  var o=await timedFetch('/api/v2/transactions/'+t.id+'/offers/seller_options',{headers:{'Accept':'application/json'},credentials:'include'},15000);
  var oj=o.ok?((await o.json()).seller_offer_options||{}):{};
  var mn=oj.min_price&&Number(oj.min_price.amount),mx=oj.max_price&&Number(oj.max_price.amount);
  if(mn&&kr<mn)throw new Error('Vinted tager mindst '+mn+' kr.');
  if(mx&&kr>mx)throw new Error('Vinted tager højst '+mx+' kr.');
  await vintedSvar(await vintedSkriv('PUT','/transactions/'+t.id+'/offer_requests/'+bud+'/reject'),'buddet kunne ikke afvises');
  try{
   await vintedSvar(await vintedSkriv('POST','/transactions/'+t.id+'/offers',{offer:{price:String(kr),currency:'DKK'}}),'modbuddet blev afvist');
  }catch(x){
   // Buddet er afvist, men modbuddet kom ikke med: det skal du vide.
   await meld({besvaret:true});
   throw new Error('buddet er afvist, men '+x.message+' — giv modbuddet selv i samtalen');
  }
  await meld({ok:true});
  spor('modbud: '+kr+' kr. givet på bud '+bud+' ('+pris+' kr.)');
  lukFanen('Modbud på '+kr+' kr. er sendt.');
 }catch(err){
  try{sessionStorage.removeItem(noegle)}catch(x){}
  spor('modbud: '+err.message);
  baand('Modbuddet er ikke sendt: '+err.message,null,null);
 }
}
// En vare i garderoben i samme form som hentVare. Lukket af en anden grund
// end salg (skjult, slettet) roeres ikke; kun »sold« er solgt.
function garderobeVare(it){
 if(!it||!it.id||it.is_draft)return null;
 var solgt=!!(it.is_closed&&it.item_closing_action==='sold');
 if(it.is_closed&&!solgt)return null;
 var p=it.price,valuta=(p&&p.currency_code)||it.currency||'DKK';
 var pris=valuta==='DKK'?(helKroner((p&&typeof p==='object')?p.amount:p)||null):null;
 var tekst=function(x){return typeof x==='string'&&x.trim()?x.trim():null};
 return {item_id:String(it.id),gone:solgt,price:pris,
  favourites:it.favourite_count!=null?+it.favourite_count:null,
  udgivet:{price:pris,title:tekst(it.title),brand:tekst(it.brand),size:tekst(it.size),
   condition:tekst(it.status),url:tekst(it.url),kilde:'garderobe'}};
}

// Betalt boost (bestemt af dig 19. oktober, se boost.ts). Hoejst én gang i
// timen pr. fane: spoerg serveren, om en faktura venter paa sine varer (så
// hentes garderoben, og de med promoted meldes), og hvilke boostede varer
// der skal maales i dag. Vinteds tal kraever Accept-Language med region
// (»da-DK«) - uden svarer den 500 (maalt 19. oktober).
async function boostRunde(){
 try{
  var nu=Date.now(),sidst=0;
  try{sidst=Number(localStorage.getItem('udbakke_boost_sidst'))||0}catch(e){}
  if(nu-sidst<3600000)return;
  // Stemplet foer kaldet, saa to faner, der indlaeses samtidig, ikke begge
  // koerer. Fejler kaldet, slettes det igen.
  try{localStorage.setItem('udbakke_boost_sidst',String(nu))}catch(e){}
  var r=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({mode:'boost'})},15000);
  var j=await r.json();
  if(!j||!j.bruger){try{localStorage.removeItem('udbakke_boost_sidst')}catch(e){}spor('boost: intet svar fra serveren');return}
  if(j.behov){
   var promoted=[],side=1,ialt=0;
   for(;side<=5;side++){
    var g=await timedFetch('/api/v2/wardrobe/'+j.bruger+'/items?page='+side+'&per_page=96&order=newest_first',
     {headers:{'Accept':'application/json'},credentials:'include'},20000);
    if(!g.ok){spor('boost: garderobe side '+side+' '+g.status);break}
    var gj=await g.json(),varer=gj.items||[];
    ialt+=varer.length;
    varer.forEach(function(it){if(it.promoted)promoted.push(String(it.id))});
    if(varer.length<96)break;
   }
   var k=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'boost',promoted:promoted})},20000);
   var kj=await k.json();
   spor('boost: '+promoted.length+' af '+ialt+' i garderoben er boostet; '+
    ((kj&&kj.knyttet)||[]).length+' knyttet til fakturaen'+
    ((kj&&kj.knyttet)||[]).map(function(x){return ' nr '+x.nr+' ('+x.item_id+')'}).join(','));
  }
  var maal=[];
  for(var i=0;i<(j.maal||[]).length;i++){
   var id=j.maal[i];
   try{
    var s=await timedFetch('https://api.vinted.dk/vas/items/'+id+'/bumps/stats?timezone=Europe%2FCopenhagen',
     {headers:{'Accept':'application/json','Accept-Language':'da-DK'},credentials:'include'},15000);
    if(!s.ok){spor('boost: tal for '+id+' '+s.status);continue}
    var sj=await s.json();
    if(sj&&sj.bumped_item_stats)maal.push({item_id:id,stats:sj.bumped_item_stats});
    else spor('boost: tal for '+id+' uden bumped_item_stats');
   }catch(e){spor('boost: tal for '+id+' '+e.message)}
  }
  if(maal.length){
   var m=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'boost',maal:maal})},20000);
   var mj=await m.json();
   spor('boost: maal gemt for '+maal.map(function(x){return x.item_id+' ('+x.stats.impressions+' vist, '+
    x.stats.views+' klik, '+x.stats.favorites+' hjerter)'}).join(', ')+' — '+((mj&&mj.gemt)||0)+' nye');
  }
 }catch(e){spor('boost: '+e.message)}
}
var AFVISTE={};
async function meldPostet(){
 var v=hentAfventer();
 if(!v)return false;
 var num=location.pathname.match(/^\/items\/(\d+)/);
 var itemId=(num&&!AFVISTE[num[1]])?num[1]:null;
 if(!itemId&&v.foer){
  var ny=await nyesteIGarderoben(v.bruger,AFVISTE);
  if(ny&&ny>v.foer)itemId=String(ny);
  else spor('venter: nyeste '+(ny||'ukendt')+', foer '+v.foer,v.id);
 }else if(!itemId)spor('venter: intet foer-nummer',v.id);
 if(!itemId)return false;
 try{sessionStorage.removeItem('udbakke_afventer')}catch(e){}
 // Prisen læses på annoncen selv, ikke på det vi troede vi skrev. Du kan have
 // rettet den i formularen, inden du trykkede Upload — og prisvagten skal
 // regne fra dét, der faktisk står ude.
 var set=await hentVare(itemId);
 try{
  var sv=await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:v.id,mode:'posted',item_id:itemId,
    url:location.origin+'/items/'+itemId,
    price:(set&&set.price)||0,
    udgivet:(set&&set.udgivet)||null})},20000);
  var svar=null; try{svar=await sv.json()}catch(e){}
  // Ikke den nye annonce (en anden vare, du kiggede paa). Markoeren laegges
  // tilbage, saa den rigtige annonce stadig kan melde sig.
  if(svar&&svar.afvist){
   AFVISTE[itemId]=1;
   saetAfventer(v);
   log('postet: '+itemId+' er ikke den nye annonce ('+svar.afvist+') - venter videre');
   return 'afvist';
  }
  log('annoncen er lagt op — flyttet til afsendte, prisvagten holder øje');
 }catch(e){}
 return true;
}
function saetAfventer(v){
 try{sessionStorage.setItem('udbakke_afventer',JSON.stringify(v))}catch(e){}
}
function hentAfventer(){
 // En markoer fra foer 2. oktober kan ligge i localStorage. Den er ikke til at
 // stole paa - enhver fane kunne tage den - saa den ryddes bare.
 try{localStorage.removeItem('udbakke_afventer')}catch(e){}
 var raw; try{raw=sessionStorage.getItem('udbakke_afventer')}catch(e){return null}
 if(!raw)return null;
 var v; try{v=JSON.parse(raw)}catch(e){v=null}
 // En time. Ligger der noget ældre, er det en rest fra en annonce, du
 // fortrød — den må ikke markeres som solgt-og-lagt-op.
 if(!v||!v.id||(Date.now()-v.tid)>3600000){
  try{sessionStorage.removeItem('udbakke_afventer')}catch(e){}
  return null;
 }
 return v;
}
// Det hoejeste annoncenummer i din garderobe. Kun fem raekker, nyeste foerst -
// det kaldes hvert femte sekund, mens du retter i formularen. En Vinted-kladde
// taeller ikke: den kan dukke op, foer du har trykket Upload. uden: numre,
// serveren har afvist (en anden fanes annonce), springes over.
async function nyesteIGarderoben(bruger,uden){
 if(!bruger)return null;
 try{
  var r=await timedFetch('/api/v2/wardrobe/'+bruger+'/items?page=1&per_page=5&order=newest_first',
   {headers:{'Accept':'application/json'},credentials:'include'},10000);
  if(!r.ok){spor('garderobe: '+r.status);return null}
  var j=await r.json(),maks=0;
  (j.items||[]).forEach(function(it){
   var n=+(it&&it.id)||0;
   if(n>maks&&!it.is_draft&&!(uden&&uden[n]))maks=n;
  });
  return maks||null;
 }catch(e){spor('garderobe: '+e.message);return null}
}

// Automatisk tilstand starter, så snart siden er tegnet — felterne kan sagtens
// mangle endnu.
async function waitForm(){
 for(var i=0;i<80;i++){
  if(felt('title')&&felt('description')&&felt('price'))return true;
  await sleep(250);
 }
 return false;
}
// Vinteds bedoemmelse med smileyer (»Hvor tilfreds er du …«) kommer en gang
// imellem og ligger oven paa det hele. Den lukkes, saa snart den viser sig, paa
// alle Vinted-sider. Vinted viser sine beskeder via Braze, tegnet som deres egen
// dialog ([data-testid=in-app-message-modal] med close-modal-button). Hvordan
// netop bedoemmelsen ser ud, er ikke maalt - derfor genkendes den paa ordene og
// smileyerne, og en anden besked, der IKKE ligner, lukkes ikke, men noteres i
// spor (»popup set …«), saa den kan laeres af. Vaelgerne i formularen rammes
// ikke: »Tilfredsstillende« er ikke »hvor tilfreds«.
var BEDOEM=/hvor tilfreds|bed(ø|oe)m\s(din|os|vinted|oplevelsen|appen)|din oplevelse|hvor sandsynligt|anbefale vinted|hvordan\s(var|er|synes|vil du)|giv os\s(din )?(feedback|mening)|hvad synes du om|rate your|how\s(satisfied|likely|was your)/i;
var SMIL=/[\u{1F600}-\u{1F64F}\u{1F910}-\u{1F92F}\u2639\u263A]/gu;
var POPUP_SET={};
function popupTekst(el){
 var t=el.innerText||el.textContent||'';
 Array.prototype.forEach.call(el.querySelectorAll('img[alt],[aria-label]'),function(x){
  t+=' '+(x.getAttribute('alt')||'')+' '+(x.getAttribute('aria-label')||'');
 });
 Array.prototype.forEach.call(el.querySelectorAll('iframe'),function(f){
  try{t+=' '+f.contentDocument.body.innerText}catch(e){}
 });
 return t;
}
function lukPopup(el){
 var knap=el.querySelector('[data-testid="close-modal-button"],.ab-close-button,[aria-label*="Luk" i],[aria-label*="close" i],[aria-label*="dismiss" i]');
 if(!knap){
  var bs=el.querySelectorAll('button,[role=button]');
  for(var i=0;i<bs.length;i++)if(/^(ikke nu|spring over|luk|nej tak|senere|not now|skip|close)$/i.test(norm(bs[i].textContent))){knap=bs[i];break}
 }
 if(knap){knap.click();return 'knap'}
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',keyCode:27,bubbles:true}));
 // Brazes egen rod er ikke React - den kan fjernes uden at braekke siden.
 var rod=el.closest('.ab-iam-root');
 if(rod){rod.innerHTML='';return 'fjernet'}
 return 'escape';
}
function vagtPopup(){
 var cs=document.querySelectorAll('[data-testid="in-app-message-modal"],.ab-iam-root .ab-in-app-message,[role="dialog"],[aria-modal="true"]');
 for(var i=0;i<cs.length;i++){
  var el=cs[i];
  if(!el.isConnected||!el.getClientRects().length)continue;
  // Formularens egne vaelgere har kategorier og maerker, ikke smileyer.
  var t=popupTekst(el),smil=(t.match(SMIL)||[]).length;
  var noegle=norm(t).slice(0,90);
  var braze=el.matches('[data-testid="in-app-message-modal"],.ab-in-app-message');
  if(BEDOEM.test(t)||smil>=3){
   var hvordan=lukPopup(el);
   if(!POPUP_SET[noegle]){POPUP_SET[noegle]=1;spor('popup lukket ('+hvordan+'): '+noegle)}
  }else if(braze&&!POPUP_SET[noegle]){
   POPUP_SET[noegle]=1;spor('popup set, ikke lukket: '+noegle);
  }
 }
}
setInterval(function(){try{vagtPopup()}catch(e){}},1500);

// Et gammelt brugerscript koerer ogsaa. Serveren afviser det, men det skal
// slettes - ellers koerer det sin gamle prisvagt og synkronisering paa hver side.
if(ANDEN_RUNNER){
 spor('en anden runner koerte foerst (gammelt brugerscript?)');
 baand('Udbakke: et gammelt brugerscript kører også. Slet det i Userscripts — kun »Udbakke« 2.0 skal være der.',null,null);
}
// Et modbud fra appen er fanens eneste arbejde: intet andet maa skifte side,
// mens buddet afvises og modbuddet gives (prisvagtens selvTil kunne gaa midt
// imellem, og saa var buddet afvist uden modbud).
if(flag('modbud')){await modbudFraApp();return}
// Laa der en markoer fra en udfyldning, der ikke blev meldt, saa kig efter den
// nu. Paa opret-siden skal en ny udfyldning stadig koere bagefter.
if(await meldPostet()===true&&!/\/items\/new/.test(location.pathname))return;
// Efterloebet koerer ved siden af, uanset siden - det maa ikke forsinke en
// udfyldning eller et tilsyn.
efterloeb();
boostRunde();
// Ikke på opret-siden: 840 kB midt i en udfyldning.
if(!/\/items\/new/.test(location.pathname))garderobeSynk();
budSynk();
// Kom fanen fra appen? Noteres nu, mens flaget stadig staar i adressen. Saa
// er der arbejde, du venter paa, og skaermen holdes taendt imens.
if(fraApp())vaagen(5);
// Uden for /items/ er der kun det ovenfor at goere. Brugerscriptet koerer paa
// hele vinted.dk, fordi Upload sender dig videre med en rigtig sideindlaesning
// til en side uden for /items/ - og dér skal markoeren kunne melde annoncen.
// Annoncen kan staa i garderoben et par sekunder efter, at siden er landet.
if(!/^\/items\//.test(location.pathname)){
 if(hentAfventer()){spor('landet efter upload',hentAfventer().id);vaagen(2)}
 for(var forsoeg=0;forsoeg<24&&hentAfventer();forsoeg++){
  await sleep(5000);
  if(await meldPostet()===true)break;
 }
 // Prisvagten: kvittér en Gem (Vinted lander på /member/… efter Gem), og
 // sæt ventende priser. Ikke midt i en udfyldning, der venter på garderoben.
 if(!hentAfventer()){try{await prisvagt()}catch(e){log('vagt: '+e.message)}}
 return;
}
// Prisvagten kører på alle annoncesider undtagen opret-siden: dér er
// udfyldningen det eneste, der skal ske, og den må ikke vente på et tilsyn.
if(!/\/items\/new/.test(location.pathname)){
 // Et udtrykkeligt "hent annoncen" gaar foran tilsynet: du har bedt om DEN
 // ene vare, og saa skal der ikke foerst maales markedet for tre andre.
 try{ if(await synkroniser())return; }catch(e){log('synk: '+e.message)}
 var optaget=false;
 try{optaget=await prisvagt()}catch(e){log('vagt: '+e.message)}
 // Er prisvagten i gang med at skrive i en annonce, venter den stille
 // aflæsning. Redigeringssiden læses heller ikke: dér er det, der står i
 // felterne, ikke gemt endnu.
 if(!optaget&&!/\/edit/.test(location.pathname)){
  try{await stilleSynk()}catch(e){log('synk: '+e.message)}
 }
 return;
}
if(!await waitForm()){
 if(!AUTO)alert('VintedAuto: du er ikke på opret-siden. Gå til Vinted → Sælg nu, og tryk på bogmærket der.');
 return;
}

try{
 var d=await(await timedFetch(API+(AUTO?'&auto=1':''),{},25000)).json();
 // I automatisk tilstand betyder "tomt", at du ikke har bedt om noget her —
 // så skal siden være helt i fred.
 if(d.empty){if(!AUTO)alert('VintedAuto: ingen klar udkast i køen.');return}
 DRAFT_ID=d.id;
 // Markedsrunden kan vente op til 90 s paa en nypris; resten tager et minut.
 vaagen(10);
 spor('udfylder: siden klar '+(await waitReady()),DRAFT_ID);

 // Markedsopslaget sker HERFRA, fra din egen session: Vinted blokerer
 // serverkald, men aldrig sin egen side. Serveren kan altså ikke se markedet —
 // det kan telefonen.
 // Vinted vil have hele kroner. Prisen kan komme tre steder fra:
 // markedsopslaget, en tidligere kontrolrunde, eller udkastets egen
 // foreloebige pris fra billedanalysen — og kun de to foerste er rundet af.
 // Derfor staar reglen HER, lige foer feltet, hvor alle tre veje moedes.
 var MIN_PRIS=8;
 function vintedPris(v){
  // Baade 12.50, 12,50 og 1.200 kan naa hertil: udkastet gemmer prisen som
  // tekst. Samme fortolkning som helKroner i _shared/pris.ts.
  var n=helKroner(v);
  // Tom eller ulaeselig pris er ikke en pris med decimaler - dér skal der ikke
  // opfindes et tal, feltet skal staa tomt og falde i oejnene.
  if(!isFinite(n)||n<=0)return v;
  return String(Math.max(MIN_PRIS,Math.round(n)));
 }

 // Markedsopslaget (Vinteds soegning + serverens pris, 6-8 s, en gang 48 s
 // maalt 1. november) koerer, mens felterne udfyldes: det roerer ikke
 // formularen, og prisen og teksten saettes foerst til sidst.
 var markedP=markedsanalyse(d).catch(function(e){MARKED_FEJL='opslaget fejlede ('+(e.message||e)+')';return null});

 // Felterne først, billederne til sidst. Fotouploaden tegner formularen om,
 // mens den kører, og en vælger, der bliver skiftet ud midt i et klik, åbner
 // ikke — så de to ting må ikke overlappe.
 var mangler=[],AFVIST=[];

 // Kategorien først: resten af felterne findes ikke uden den.
 var catFail=await fillCategory(d.categoryPath);
 log('kategori: '+(catFail||'ok'));
 if(catFail){
  mangler.push('kategori','mærke','størrelse','stand','farve');
  if(d.categoryPath&&d.categoryPath.length)AFVIST.push({felt:'category_path',vaerdi:d.categoryPath.join(' > ')});
 }else{
  var steps=[
   ['mærke',fillBrand,[d.brand]],
   ['størrelse',fillSize,[d.size,d.sizeScale]],
   ['stand',fillPick,['condition',d.condition,'stand']],
   ['farve',fillPick,['color',d.color,'farve']],
   ['materiale',fillPick,['material',d.material,'materiale']]
  ];
  var feltNavn={'mærke':['brand',d.brand],'størrelse':['size',d.size],'stand':['condition',d.condition],
   'farve':['color',d.color],'materiale':['material',d.material]};
  for(var si=0;si<steps.length;si++){
   var miss=await steps[si][1].apply(null,steps[si][2]);
   log(steps[si][0]+': '+(miss||'ok'));
   if(miss){
    mangler.push(miss);
    // Vinted kunne ikke tage vaerdien: den gaar til naeste analyse.
    var fn=feltNavn[steps[si][0]];
    if(fn&&fn[1])AFVIST.push({felt:fn[0],vaerdi:String(fn[1])});
   }
  }
  var mm=await fillMaal(d);
  if(mm)mangler.push(mm);
 }

 var price=d.price,note='foreløbig pris';
 var marked=await markedP;
 if(marked){
  if(marked.title)bedre.title=marked.title;
  if(marked.description)bedre.description=marked.description;
  if(marked.price)price=marked.price;
  note=marked.note||note;
 }else{
  note='Prisen er IKKE tjekket mod markedet: '+(MARKED_FEJL||'ukendt fejl')+
   '. '+(helKroner(price)>0?helKroner(price)+' kr':'Prisen')+' er analysens skøn — se den efter, før du trykker Upload';
 }
 spor('pris: '+note,DRAFT_ID);

 // Teksten til sidst, så ingen dialog kan nå at rydde den. Felterne slås op
 // igen her: React har tegnet formularen om, siden vi startede, og de gamle
 // knuder sidder ikke længere i siden.
 var rettet=vintedPris(price);
 if(String(rettet)!==String(price)){
  log('pris: '+price+' rettet til '+rettet+' (hele kroner)');
  price=rettet;
 }

 var t2=felt('title'),de2=felt('description'),pe2=felt('price');
 if(t2)setv(t2,bedre.title||d.title);
 if(de2)setv(de2,bedre.description||d.description);
 if(pe2)setPris(pe2,price);
 log('tekst sat');

 // Til sidst billederne. Uploaden kører videre af sig selv herfra.
 log('billeder: '+(d.photos||[]).length);
 if(await fillPhotos(d.photos))mangler.push('billeder');
 log('billeder klar');

 // Gem hvilket udkast der ligger i formularen, og det nyeste nummer i din
 // garderobe lige nu. Trykker du Upload, dukker et nyere op dér - og saa ved
 // vi, at annoncen er landet, og hvilket nummer den fik.
 // Markoeren ligger i DENNE fanes sessionStorage, ikke i localStorage: den
 // deles af alle faner, og 2. oktober tog en anden fane med nr. 10's sandaler
 // markoeren for nr. 18.
 var foer=await nyesteIGarderoben(d.vintedBruger);
 spor('garderobe foer upload: '+(foer||'ukendt'),DRAFT_ID);
 saetAfventer({id:DRAFT_ID,tid:Date.now(),bruger:d.vintedBruger||null,foer:foer});
 // Vinted skifter adresse UDEN at genindlaese siden (Next.js), og Safari
 // bliver staaende efter Upload. Saa vi holder selv oeje, saa laenge fanen er
 // aaben: ved hvert adresseskift, og ellers med garderoben. Fem raekker vejer
 // ~60 kB, saa der kigges kun tæt, naar formularen er vaek - det er den efter
 // Upload, hvad adressen saa end siger: hvert 3. sekund i to minutter, siden
 // hvert halve minut. Mens du retter i formularen, en gang i minuttet. Afviser
 // serveren annoncen (ikke den nye), ventes der videre.
 var vaekTid=0,sidstSti=location.pathname,sidstKig=Date.now(),travl=false;
 var vagtAdr=setInterval(function(){
  if(travl)return;
  if(!hentAfventer()){clearInterval(vagtAdr);return}
  var sti=location.pathname,nu=Date.now();
  var nySti=sti!==sidstSti; sidstSti=sti;
  if(felt('title'))vaekTid=0; else if(!vaekTid){vaekTid=nu;spor('formularen er vaek',DRAFT_ID);vaagen(3)}
  var hvert=!vaekTid?60000:(nu-vaekTid<120000?3000:30000);
  if(!nySti&&nu-sidstKig<hvert)return;
  sidstKig=nu; travl=true;
  meldPostet().then(function(r){
   travl=false;
   if(r===true){clearInterval(vagtAdr);slip()}
  },function(e){travl=false;log('postet: '+e.message)});
 },1000);
 setTimeout(function(){clearInterval(vagtAdr)},3600000);
 // Saetter iOS fanen til at sove, staar vagten stille. Det skal kunne ses.
 document.addEventListener('visibilitychange',function(){
  if(hentAfventer())spor('fanen er '+(document.hidden?'skjult':'synlig'),DRAFT_ID);
 });

 // Markeringen ryddes, så et genindlæs ikke fylder den samme annonce ud igen.
 if(AUTO){try{await timedFetch(API,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({id:DRAFT_ID,mode:'clear',log:LOG.slice(-150),afvist:AFVIST,fotos_sendt:FOTOS_SENDT})},15000)}catch(e){}}

 // Nu er det dig, der trykker; skaermen slukker ikke, mens du roerer ved den.
 slip();
 say('Udfyldt: '+d.title+'\n'+note+'.\n'+
  (mangler.length?'Sæt selv: '+mangler.join(', ')+'.':'Alle felter og billeder er sat.')+
  '\nTjek annoncen igennem og tryk Upload.');
}catch(e){slip();say('VintedAuto-fejl: '+e.message)}
})();
`;
