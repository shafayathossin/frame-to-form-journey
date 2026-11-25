drop function if exists public.lookup_student_certificates(text,text,text,text);
create or replace function public.lookup_student_certificates(p_identity text,p_phone text default '')
returns table(certificate_number text,student_name text,course text,issued_on date,status text)
language sql stable security invoker set search_path = ''
as $$
 select c.certificate_number::text,c.student_name::text,c.course::text,c.issued_on::date,c.status::text
 from public.academy_certificates c join public.student_registrations s on s.id=c.student_registration_id
 where length(regexp_replace(p_identity,'[ -]','','g')) >= 5
 and (s.nid_number=trim(p_identity) or upper(regexp_replace(s.passport_number,'[ -]','','g'))=upper(regexp_replace(p_identity,'[ -]','','g')))
 and (coalesce(p_phone,'')='' or regexp_replace(regexp_replace(s.phone,'[^0-9]','','g'),'^880','0')=regexp_replace(regexp_replace(p_phone,'[^0-9]','','g'),'^880','0'))
 order by c.issued_on desc limit 20;
$$;
revoke all on function public.lookup_student_certificates(text,text) from public, anon, authenticated;
grant execute on function public.lookup_student_certificates(text,text) to service_role;
