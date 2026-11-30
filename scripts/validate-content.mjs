import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'cheerio';
const errors=[];
let checked=0;
async function walk(dir){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name);
  if(entry.isDirectory()){await walk(path);continue;}
  if(!path.endsWith('.html'))continue;
  const $=load(await readFile(path,'utf8'));
  if(path.endsWith('/404.html')||$('meta[name="robots"]').attr('content')?.includes('noindex'))continue;
  const main=$('main');
  main.find('nav,header,footer,script,style,aside,[data-wordcount-exclude],button,svg,template,[hidden],[aria-hidden="true"]').remove();
  main.find('p,h1,h2,h3,h4,li,dt,dd,section,div,br').each((_,el)=>$(el).append(' '));
  const words=main.text().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length??0;
  checked++;
  console.log(path+': '+words+' editorial words');
  // Contact is a transactional utility page; avoid artificial editorial padding.
  const minimum=path==='dist/contact/index.html'?50:600;
  if(words<minimum)errors.push(path+': '+words+' words; minimum '+minimum);
 }
}
await walk('dist');
if(!checked)errors.push('No indexable pages checked');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
