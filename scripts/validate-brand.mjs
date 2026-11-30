import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const expected={
'logo.webp':'46e4f8956b121ff760808a6016d0744d7f8ac904200bb5d6fabaf2042cb3f15d',
'favicon-32.webp':'f1b796019760226d16773a4a4a6d762d80eac500d68c12e1d7f39f04142b6203',
'favicon-48.webp':'41912de6a2e0e3921555584e41a2db0f652fad3e2ec9826f3754bf08bf0552c4',
'favicon-192.webp':'ac53dca17c14cfe2c69311f8a77f850c01c6c076c5d50f9c5c908ac97ac4a677',
'favicon-512.webp':'d006eb1f4becc8b59da9878269548b29d8a17d834db8f20ed85a9d76d4ed1f90'
};
let failed=false;
for(const [name,hash] of Object.entries(expected)){
try{const bytes=readFileSync(new URL('../src/assets/brand/'+name,import.meta.url));if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('SHA-256 mismatch');console.log('Verified '+name);}
catch(e){console.error(name+': '+e.message);failed=true;}
}
if(failed)process.exitCode=1;
