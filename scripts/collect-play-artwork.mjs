import {mkdir,writeFile} from 'node:fs/promises';
import {load} from 'cheerio';
import sharp from 'sharp';
const products={
'real-world-cricket':'com.aqua.real.world.cricket.league.games',
'world-champions-cricket':'com.gameest.world.champions.real.cricket.league',
'escape-rings':'com.gameest.rotaterings',
'shooting-zombie':'com.fps.zombie.games.gun.games',
'euro-bus-simulator':'com.simulator.bus.coach.ultimate'};
const report=[];
for(const [slug,id] of Object.entries(products)){
 const listing='https://play.google.com/store/apps/details?id='+id+'&hl=en&gl=US';
 const record={slug,listing,assets:[],errors:[]};report.push(record);
 try{
 const response=await fetch(listing,{redirect:'error',signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('Listing HTTP '+response.status);
 const $=load(await response.text());
 const canonical=$('link[rel=canonical]').attr('href');
 if(!canonical||new URL(canonical).searchParams.get('id')!==id)throw Error('Listing identity not confirmed');
 const dir='collected-artwork/'+slug;await mkdir(dir,{recursive:true});
 const candidates=[];
 const icon=$('meta[property="og:image"]').attr('content');
 if(icon)candidates.push(['icon.webp',icon]);
 $('img[alt]').each((_,el)=>{if(/^screenshot(?:\s|$)/i.test($(el).attr('alt')??'')){const src=$(el).attr('src');if(src&&!candidates.some(c=>c[1]===src))candidates.push(['screenshot-'+String(candidates.filter(c=>c[0].startsWith('screenshot')).length+1).padStart(2,'0')+'.webp',src]);}});
 for(const [name,src] of candidates.slice(0,9)){
 try{
 const u=new URL(src);if(u.protocol!=='https:'||!['play-lh.googleusercontent.com','lh3.googleusercontent.com'].includes(u.hostname))throw Error('Unapproved image host');
 const res=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(30000)});if(!res.ok||!res.headers.get('content-type')?.startsWith('image/'))throw Error('Invalid image response');
 const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length>15000000)throw Error('Image too large');
 const info=await sharp(bytes,{limitInputPixels:40000000}).resize({width:name==='icon.webp'?512:1280,withoutEnlargement:true}).webp({quality:82}).toFile(dir+'/'+name);
 record.assets.push({name,source:u.href,width:info.width,height:info.height,bytes:info.size});
 }catch(e){record.errors.push(name+': '+e.message);}
 }
 if(!record.assets.length)throw Error('No approved artwork extracted');
 }catch(e){record.errors.push(e.message);}
}
await mkdir('collected-artwork',{recursive:true});
await writeFile('collected-artwork/provenance.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(report.some(r=>!r.assets.length))process.exitCode=1;
