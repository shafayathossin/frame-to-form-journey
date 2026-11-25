import { createServerFn } from '@tanstack/react-start';
import { getRequestHeader } from '@tanstack/react-start/server';
import { registrationSchema, certificateLookupSchema, studentCertificateLookupSchema, photoIssue } from './student-services';

export const submitRegistration = createServerFn({method:'POST'})
 .inputValidator((input: unknown) => {
  if (!(input instanceof FormData)) throw new Error('Invalid registration.');
  const details = registrationSchema.parse(Object.fromEntries(input));
  const photo = input.get('photo');
  if (!(photo instanceof File)) throw new Error('Please upload your student photo.');
  const issue = photoIssue(photo); if (issue) throw new Error(issue);
  return {details,photo};
 }).handler(async ({data}) => {
  const {supabaseAdmin} = await import('@/integrations/supabase/client.server');
  const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data.details.phone));
  const key = 'registration:' + Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  const {data:allowed,error:limitError} = await supabaseAdmin.rpc('consume_form_request',{p_key:key,p_limit:5});
  if (limitError || !allowed) throw new Error('Please wait before submitting another registration.');
  const bytes = new Uint8Array(await data.photo.arrayBuffer());
  const jpg = bytes[0]===255 && bytes[1]===216 && bytes[2]===255;
  const png = bytes[0]===137 && bytes[1]===80 && bytes[2]===78 && bytes[3]===71;
  const webp = new TextDecoder().decode(bytes.slice(0,4))==='RIFF' && new TextDecoder().decode(bytes.slice(8,12))==='WEBP';
  if (!(jpg && data.photo.type==='image/jpeg' || png && data.photo.type==='image/png' || webp && data.photo.type==='image/webp')) throw new Error('Please upload a valid photo.');
  const id=crypto.randomUUID(); const path=`${id}/photo.${jpg?'jpg':png?'png':'webp'}`;
  const {error:uploadError}=await supabaseAdmin.storage.from('student-registration-photos').upload(path,bytes,{contentType:data.photo.type,upsert:false});
  if (uploadError) throw new Error('Your photo could not be saved. Please try again.');
  const {website:_website,...details}=data.details;
  const {error}=await supabaseAdmin.from('student_registrations').insert({...details,id,photo_path:path});
  if(error){await supabaseAdmin.storage.from('student-registration-photos').remove([path]);throw new Error('Registration could not be saved. Please try again.');}
  return {success:true,reference:id};
 });
export const verifyCertificate = createServerFn({method:'POST'})
 .inputValidator((input:unknown)=>certificateLookupSchema.parse(input))
 .handler(async ({data})=>{
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const ip=getRequestHeader('cf-connecting-ip') || getRequestHeader('x-forwarded-for') || 'unknown';
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ip));
  const key='certificate:'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  const {data:allowed,error:limitError}=await supabaseAdmin.rpc('consume_form_request',{p_key:key,p_limit:60});
  if(limitError || !allowed)throw new Error('Please wait before checking another certificate.');
  // Privileged exact-match lookup only: no list endpoint or contact/identity fields.
  const {data:record,error}=await supabaseAdmin.from('academy_certificates').select('certificate_number,student_name,course,issued_on,status').eq('certificate_number',data.number).maybeSingle();
  if(error)throw new Error('Certificate verification is unavailable. Please try again.');
  return {record};
 });

export const verifyStudentCertificate = createServerFn({method:'POST'})
 .inputValidator((input:unknown)=>studentCertificateLookupSchema.parse(input))
 .handler(async ({data})=>{
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const ip=getRequestHeader('cf-connecting-ip') || getRequestHeader('x-forwarded-for') || 'unknown';
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ip));
  const key='student-certificate:'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  const {data:allowed,error:limitError}=await supabaseAdmin.rpc('consume_form_request',{p_key:key,p_limit:10});
  if(limitError || !allowed)throw new Error('Please wait before checking another certificate.');
  const {data:records,error}=await supabaseAdmin.rpc('lookup_student_certificates',{p_name:data.name,p_document:data.document,p_identity:data.identity,p_phone:data.phone});
  if(error)throw new Error('Certificate verification is unavailable. Please try again.');
  return {records:records ?? []};
 });
