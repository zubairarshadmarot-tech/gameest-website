import {readdir,readFile,stat} from 'node:fs/promises';
import {join,resolve,relative} from 'node:path';
import {load} from 'cheerio';
const root=resolve('dist'),origin='https://gameest.net',errors=[],titles=new Set(),descriptions=new Set();
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});return (await Promise.all(entries.map(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]))).flat();}
const files=await walk(root);
const exists=async p=>{try{return (await stat(p)).isFile()}catch{return false}};
async function check(raw,base,label,image=false){
 if(!raw||raw.startsWith('data:')||raw.startsWith('mailto:')||raw.startsWith('tel:'))return;
 let u;try{u=new URL(raw,base)}catch{errors.push(label+': invalid URL '+raw);return}
 if(u.origin!==origin){if(image)errors.push(label+': external image '+raw);return}
 const target=resolve(root,'.'+decodeURIComponent(u.pathname));
 if(target!==root&&!target.startsWith(root+'/')){errors.push(label+': unsafe path');return}
 if(image&&!u.pathname.endsWith('.webp'))errors.push(label+': non-WebP image '+raw);
 if(!await exists(target)&&!await exists(join(target,'index.html')))errors.push(label+': missing '+raw);
}
for(const file of files.filter(f=>f.endsWith('.html')&&!f.endsWith('/404.html'))){
 const route='/'+relative(root,file).replace(/index\.html$/,'');
 const base=new URL(route,origin).href,$=load(await readFile(file,'utf8'));
 const title=$('title').text(),desc=$('meta[name=description]').attr('content')??'';
 if(title.length<58||title.length>60||titles.has(title))errors.push(route+': title invalid or duplicate');titles.add(title);
 if(desc.length<158||desc.length>160||descriptions.has(desc))errors.push(route+': description invalid or duplicate');descriptions.add(desc);
 if($('link[rel=canonical]').attr('href')!==base)errors.push(route+': canonical mismatch');
 for(const el of $('a[href]').toArray())await check($(el).attr('href'),base,route);
 for(const el of $('img').toArray()){if($(el).attr('alt')===undefined)errors.push(route+': missing alt');await check($(el).attr('src'),base,route,true);}
 for(const el of $('meta[property="og:image"],meta[name="twitter:image"]').toArray())await check($(el).attr('content'),base,route,true);
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log('Release link, metadata and image audit passed');
