// Audit scaffold – not executed; use installed playwright and a built LOCAL server.
// No form submission, no external navigation. Extend before marking F0 complete.
import {chromium,webkit,firefox} from 'playwright';
import fs from 'node:fs/promises';
const origin=new URL(process.env.AUDIT_ORIGIN||'http://127.0.0.1:8788');
if(!['127.0.0.1','localhost','::1'].includes(origin.hostname))throw Error('Local built server only');
const routes=["/","/404.html","/agb/","/aktuelle-kurse/","/allgemeine_geschaeftsbedingungen/","/bestellung_bestaetigen__absenden/","/coaching/","/cookie-richtlinie-eu/","/datenschutz/","/deeskalation-amt/","/defence/","/ferienprogramm/","/gewaltpraevention/","/hrt/","/impressum/","/kindertanz-yoga/","/kontakt/","/nextlevel/","/raeume/","/selfness/","/shop/","/sozialkompetenz/","/teamberatung/","/ueber-uns/","/versand__lieferung/","/vertrag-widerrufen/","/wh2-selfness-b2b/","/widerruf/","/widerruf_fuer_digitale_inhalte/","/zahlungsweisen/"];
const sizes=[[360,740],[375,667],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080],[844,390]];
const out='pruefung/audit/daten/browser-roh.json';
const rows=[];
for(const [engine,browserType] of Object.entries({chromium,webkit,firefox})){
 const browser=await browserType.launch();
 for(const [width,height] of sizes){
  const ctx=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
  await ctx.route('**/*',r=>{const u=new URL(r.request().url());return u.origin===origin.origin&&['GET','HEAD'].includes(r.request().method())?r.continue():r.abort();});
  const page=await ctx.newPage();
  let errors=[];page.on('pageerror',e=>errors.push(String(e)));
  for(const path of routes){
   errors=[];
   try{
    const response=await page.goto(new URL(path,origin).href,{waitUntil:'domcontentloaded'});
    await page.evaluate(()=>document.fonts.ready);
    const data=await page.evaluate(()=>({
     title:document.title,description:document.querySelector('meta[name=description]')?.content||null,canonical:document.querySelector('link[rel=canonical]')?.href||null,
     robots:document.querySelector('meta[name=robots]')?.content||null,h1:[...document.querySelectorAll('h1')].map(e=>e.textContent.trim()),overflow:document.documentElement.scrollWidth-innerWidth,
     headings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(e=>[e.tagName,e.textContent.trim()]),
     links:[...document.querySelectorAll('a[href]')].map(a=>a.href),images:[...document.images].map(e=>({src:e.currentSrc,alt:e.getAttribute('alt'),loaded:e.complete&&e.naturalWidth>0})),
     anchorMissing:[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1)))),
     targets:[...document.querySelectorAll('button,a.btn,.nav-toggle,input:not([type=hidden]),select,textarea')].map(e=>({text:(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,100),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(e=>e.w>0&&e.h>0&&(e.w<44||e.h<44))
    }));
    const slug=path.replaceAll('/','_')||'home';
    const dir='pruefung/audit/bilder/'+slug+'/'+engine+'-'+width;
    await fs.mkdir(dir,{recursive:true});
    const full=await page.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0,i=0;y<full;y+=height,i++){await page.evaluate(v=>window.scrollTo(0,v),y);await page.screenshot({path:dir+'/'+String(i).padStart(3,'0')+'.png'});}
    rows.push({engine,width,height,path,status:response?.status(),url:page.url(),errors:[...errors],...data});
   }catch(e){rows.push({engine,width,height,path,error:String(e)});}
   await fs.mkdir('pruefung/audit/daten',{recursive:true});await fs.writeFile(out,JSON.stringify(rows,null,2));
  }
  await ctx.close();
 }
 await browser.close();
}
console.log('Scaffold results only:',rows.length,'rows; extend for full F0.');
