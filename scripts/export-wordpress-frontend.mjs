import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
// Export the original tracked frontend and binary assets without database secrets.
const files=execFileSync('git',['ls-files','-z','src','public','package.json','package-lock.json','bun.lock','bun.lockb','tsconfig.json','vite.config.ts']).toString().split('\0').filter(Boolean).filter(p=>!/(^|\/)\.env|secret|credentials/i.test(p));
const out='wordpress-export';
mkdirSync(out,{recursive:true});
const manifests=[];
for(const path of files){if(path.endsWith('.asset.json')){const data=JSON.parse(readFileSync(path,'utf8'));manifests.push({path,url:data.url??null});}}
writeFileSync(join(out,'lovable-media-manifest.json'),JSON.stringify(manifests,null,2));
execFileSync('git',['archive','--format=zip','--output='+join(out,'original-frontend.zip'),'HEAD',...files],{stdio:'inherit'});
console.log('Original frontend exported. Lovable-hosted media manifests are references, not downloaded media.');
