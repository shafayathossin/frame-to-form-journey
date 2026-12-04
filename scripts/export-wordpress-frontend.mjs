import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
// Export the original tracked frontend and binary assets without database secrets.
const files=execFileSync('git',['ls-files','-z','src','public','package.json','package-lock.json','bun.lock','bun.lockb','tsconfig.json','vite.config.ts']).toString().split('\0').filter(Boolean).filter(p=>!/(^|\/)\.env|secret|credentials/i.test(p));
const out='wordpress-export';
mkdirSync(out,{recursive:true});
const manifests=[];
for(const path of files){if(path.endsWith('.asset.json')){const data=JSON.parse(readFileSync(path,'utf8'));manifests.push({path,url:data.url??null,size:data.size??null,content_type:data.content_type??null});}}
writeFileSync(join(out,'lovable-media-manifest.json'),JSON.stringify(manifests,null,2));
execFileSync('git',['archive','--format=zip','--output='+join(out,'original-frontend.zip'),'HEAD',...files],{stdio:'inherit'});
console.log('Original frontend exported. Lovable-hosted media manifests are references, not downloaded media.');

const base='https://id-preview--b6903d5a-6733-47bd-9c66-90e2934330ab.lovable.app';
const results=[];
for(const m of manifests){
 try {
  const url=new URL(m.url,base);
  if(url.origin!==base) throw Error('Unexpected media origin');
  const response=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});
  if(!response.ok) throw Error('HTTP '+response.status);
  const bytes=Buffer.from(await response.arrayBuffer());
  if(m.size!==null && bytes.length!==m.size) throw Error('Size mismatch');
  const type=response.headers.get('content-type')||'';
  if(!/^(image|video)\//i.test(type)) throw Error('Unexpected content type '+type);
  const dest=join(out,'recovered-media',m.path.replace(/\.asset\.json$/,''));
  mkdirSync(dest.substring(0,dest.lastIndexOf('/')),{recursive:true});
  writeFileSync(dest,bytes);
  results.push({path:m.path,status:'recovered',bytes:bytes.length});
 }catch(e){results.push({path:m.path,status:'missing',reason:String(e.message)});}
}
writeFileSync(join(out,'media-recovery-report.json'),JSON.stringify(results,null,2));
console.log('Recovered',results.filter(x=>x.status==='recovered').length,'of',results.length);
