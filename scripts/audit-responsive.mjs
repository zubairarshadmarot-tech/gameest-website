import { chromium } from 'playwright';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
async function routes(dir='dist'){const entries=await readdir(dir,{withFileTypes:true});const result=[];for(const e of entries){const p=join(dir,e.name);if(e.isDirectory())result.push(...await routes(p));else if(e.name==='index.html')result.push('/'+dir.replace(/^dist\/?/,'')+(dir==='dist'?'':'/'));}return result;}
const browser=await chromium.launch({headless:true});
const failures=[];
try{
 const page=await browser.newPage();
 for(const width of [320,375,390,480,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  for(const route of await routes()){
   const response=await page.goto('http://127.0.0.1:4321'+route,{waitUntil:'load'});
   if(!response?.ok()){failures.push(route+' HTTP failure');continue;}
   const issues=await page.evaluate(()=>{const out=[];if(document.documentElement.scrollWidth>innerWidth+1)out.push('horizontal overflow');if(document.querySelectorAll('main h1').length!==1)out.push('expected one main H1');if(!document.querySelector('meta[name="viewport"]'))out.push('missing viewport');for(const img of document.images){if(!img.hasAttribute('alt'))out.push('missing image alt');if(img.complete&&!img.naturalWidth)out.push('broken image');}return out;});
   for(const issue of issues)failures.push(width+'px '+route+' '+issue);
  }
 }
 await page.setViewportSize({width:320,height:800});
 await page.goto('http://127.0.0.1:4321/');
 const menu=page.locator('header details summary');
 await menu.click();
 if(!await page.locator('header details nav').isVisible())failures.push('Mobile menu did not open');
 await menu.click();
 if(await page.locator('header details nav').isVisible())failures.push('Mobile menu did not close');
}finally{await browser.close();}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log('Responsive smoke tests passed');
