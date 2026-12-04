import {readFileSync,writeFileSync,mkdirSync,cpSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,dirname} from 'node:path';
const root='wordpress-export/landing-page';
mkdirSync(root,{recursive:true});
execFileSync('unzip',['-oq','wordpress-export/original-frontend.zip','-d',root]);
const manifest=JSON.parse(readFileSync('wordpress-export/lovable-media-manifest.json','utf8'));
for(const m of manifest){
 const source=join('wordpress-export/recovered-media',m.path.replace(/\.asset\.json$/,''));
 if(!existsSync(source))throw Error('Missing '+m.path);
 const dest=join(root,'public',m.url.replace(/^\//,''));
 mkdirSync(dirname(dest),{recursive:true});cpSync(source,dest);
}
const route=join(root,'src/routes/index.tsx');
let s=readFileSync(route,'utf8');
s=s.replace(/import \{ createFileRoute \} from "@tanstack\/react-router";\n/,'').replace(/export const Route = createFileRoute\("\/"\)\(\{[\s\S]*?\n\}\);/,'').replace('function Index()','export default function Index()').replace('      <ImportedAsideEditWithLovable />','');
s=s.replace('import { useServerFn } from "@tanstack/react-start";','import { useServerFn } from "@/lib/wordpress-api";').replace('@/lib/course-inquiry.functions','@/lib/wordpress-api').replace('@/lib/student-services.functions','@/lib/wordpress-api');
if(s.includes('createFileRoute(')||s.includes('from "@tanstack/react-start"'))throw Error('Route conversion incomplete');
writeFileSync(route,s);
writeFileSync(join(root,'src/lib/wordpress-api.ts'),`type RequestData = {data: unknown};
async function request(action:string, {data}:RequestData):Promise<any>{
 const config=(window as any).BCA_CONFIG;
 if(!config?.apiRoot)throw new Error('WordPress API is not configured.');
 const form=data instanceof FormData;
 const response=await fetch(config.apiRoot.replace(/\\/$/,'')+'/'+action,{method:'POST',credentials:'same-origin',headers:{...(form?{}:{'Content-Type':'application/json'}),...(config.nonce?{'X-WP-Nonce':config.nonce}:{})},body:form?data:JSON.stringify(data)});
 const result=await response.json();
 if(!response.ok)throw new Error(result.message||'Request failed.');
 return result;
}
export const useServerFn=<T extends (args:RequestData)=>Promise<any>>(fn:T)=>fn;
export const submitCourseInquiry=(args:RequestData)=>request('inquiry',args);
export const submitRegistration=(args:RequestData)=>request('registration',args);
export const verifyCertificate=(args:RequestData)=>request('certificate/number',args);
export const verifyStudentCertificate=(args:RequestData)=>request('certificate/identity',args);
`);
console.log('Independent landing source prepared; API endpoints and production build still required.');
