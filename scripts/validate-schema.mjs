import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'cheerio';
const errors=[];let checked=0;
async function walk(dir){
 for(const e of await readdir(dir,{withFileTypes:true})){
 const path=join(dir,e.name);
 if(e.isDirectory()){await walk(path);continue;}
 if(!path.endsWith('.html'))continue;
 const $=load(await readFile(path,'utf8'));
 if(e.name==='404.html'||$('meta[name="robots"]').attr('content')?.includes('noindex'))continue;
 const nodes=[];
 $('script[type="application/ld+json"]').each((_,el)=>{
 try{const doc=JSON.parse($(el).text());if(doc['@context']!=='https://schema.org')errors.push(path+': invalid context');nodes.push(...(doc['@graph']??[doc]));}catch(err){errors.push(path+': invalid JSON-LD '+err.message);}
 });
 const canonical=$('link[rel="canonical"]').attr('href');
 const page=nodes.find(n=>n['@id']===canonical+'#page');
 if(!canonical||!page)errors.push(path+': missing canonical page entity');
 const ids=new Set();
 for(const n of nodes){
 if(n['@id']){if(ids.has(n['@id']))errors.push(path+': duplicate node '+n['@id']);ids.add(n['@id']);}
 if(!n['@type'])errors.push(path+': missing node type');
 if(n['@type']==='BreadcrumbList'&&(!Array.isArray(n.itemListElement)||n.itemListElement.some((x,i)=>x.position!==i+1||!x.name||!x.item)))errors.push(path+': invalid breadcrumbs');
 if(n['@type']==='ItemList'&&n.numberOfItems!==n.itemListElement?.length)errors.push(path+': item count mismatch');
 }
 for(const key of ['mainEntity','breadcrumb'])if(page?.[key]?.['@id']&&!ids.has(page[key]['@id']))errors.push(path+': unresolved '+key);
 checked++;
 }
}
await walk('dist');
if(!checked)errors.push('No indexable pages checked');
console.log('Schema structural checks: '+checked+' pages');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
