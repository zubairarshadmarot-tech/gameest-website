import {mkdir,writeFile} from 'node:fs/promises';
import {load} from 'cheerio';
import sharp from 'sharp';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const products={
'blade-slash-vr':'https://www.meta.com/experiences/25276412038686326/',
'vr-graveyard':'https://www.meta.com/experiences/23970288332653442/',
'vr-football':'https://www.meta.com/experiences/23906023399099988/',
'infected-reality':'https://www.meta.com/experiences/10086979934745920/',
'asmr-cleaning':'https://www.palmplaystore.com/detail/com.gf.asmr.cleaning.makeover'};
const report=[];
for(const [slug,listing] of Object.entries(products)){
 const entry={slug,listing,assets:[],errors:[]};report.push(entry);
 try{
 const response=await fetch(listing,{redirect:'follow',signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('Listing HTTP '+response.status);
 const final=new URL(response.url),original=new URL(listing);
 const id=original.pathname.split('/').filter(Boolean).at(-1);
 if(final.hostname!==original.hostname||!final.pathname.split('/').includes(id))throw Error('Listing identity not confirmed');
 let $=load(await response.text());
 if(!$('meta[property="og:image"]').attr('content')||!$('link[rel=canonical]').attr('href')){
   const page=await browser.newPage();
   try{
     await page.goto(listing,{waitUntil:'domcontentloaded',timeout:30000});
     await page.waitForSelector('meta[property="og:image"]',{state:'attached',timeout:12000}).catch(()=>{});
     const rendered=new URL(page.url());
     if(rendered.hostname!==original.hostname||!rendered.pathname.split('/').includes(id))throw Error('Rendered listing identity not confirmed');
     $=load(await page.content());
   }finally{await page.close();}
 }
 const canonical=$('link[rel=canonical]').attr('href');
 if(!canonical||!new URL(canonical,final).pathname.split('/').includes(id))throw Error('Canonical product identity not confirmed');
 const src=$('meta[property="og:image"]').attr('content');
 if(!src)throw Error('No product social artwork metadata');
 const u=new URL(src,final);
 const allowed=original.hostname==='www.meta.com'?['fbcdn.net','oculuscdn.com','meta.com']:['palmplaystore.com'];
 if(u.protocol!=='https:'||!allowed.some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))throw Error('Unapproved media host: '+u.hostname);
 const res=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(30000)});
 if(!res.ok||!res.headers.get('content-type')?.startsWith('image/'))throw Error('Invalid image response');
 const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length>15000000)throw Error('Image too large');
 const dir='other-store-artwork/'+slug;await mkdir(dir,{recursive:true});
 const info=await sharp(bytes,{limitInputPixels:40000000}).resize({width:1280,withoutEnlargement:true}).webp({quality:82}).toFile(dir+'/cover.webp');
 entry.assets.push({name:'cover.webp',source:u.href,width:info.width,height:info.height,bytes:info.size,reviewRequired:true});
 }catch(e){entry.errors.push(e.message);}
}
await browser.close();
await mkdir('other-store-artwork',{recursive:true});
await writeFile('other-store-artwork/provenance.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(report.some(r=>!r.assets.length))process.exitCode=1;
