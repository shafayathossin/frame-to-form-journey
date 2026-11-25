alter table public.academy_certificates add column if not exists student_registration_id uuid references public.student_registrations(id) on delete restrict;
create index if not exists academy_certificates_registration_idx on public.academy_certificates(student_registration_id);
create or replace function public.lookup_student_certificates(p_name text,p_document text,p_identity text,p_phone text default '')
returns table(certificate_number text,student_name text,course text,issued_on date,status text)
language sql stable security invoker set search_path = ''
as $$
 select c.certificate_number::text,c.student_name::text,c.course::text,c.issued_on::date,c.status::text
 from public.academy_certificates c
 join public.student_registrations s on s.id=c.student_registration_id
 where lower(trim(s.name))=lower(trim(p_name))
 and ((p_document='nid' and s.nid_number=trim(p_identity)) or
 (p_document='passport' and upper(regexp_replace(s.passport_number,'[ -]','','g'))=upper(regexp_replace(p_identity,'[ -]','','g'))))
 and (coalesce(p_phone,'')='' or regexp_replace(s.phone,'[^0-9]','','g')=regexp_replace(p_phone,'[^0-9]','','g'))
 order by c.issued_on desc limit 20;
$$;
revoke all on function public.lookup_student_certificates(text,text,text,text) from public, anon, authenticated;
grant execute on function public.lookup_student_certificates(text,text,text,text) to service_role;
-- Existing certificates must be linked by an authorized administrator using verified registration IDs.
-- Never infer links from names alone.
