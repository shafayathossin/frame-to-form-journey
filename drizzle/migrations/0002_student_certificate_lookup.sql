ALTER TABLE public.academy_certificates
  ADD COLUMN IF NOT EXISTS student_registration_id uuid REFERENCES public.student_registrations(id) ON DELETE RESTRICT;

CREATE INDEX IF NOT EXISTS academy_certificates_registration_idx
  ON public.academy_certificates (student_registration_id);

CREATE OR REPLACE FUNCTION public.lookup_student_certificates(p_identity text, p_phone text DEFAULT '')
RETURNS TABLE(
  certificate_number text,
  student_name text,
  course text,
  issued_on date,
  status text
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT
    c.certificate_number::text,
    c.student_name::text,
    c.course::text,
    c.issued_on::date,
    c.status::text
  FROM public.academy_certificates c
  JOIN public.student_registrations s ON s.id = c.student_registration_id
  WHERE length(regexp_replace(p_identity, '[ -]', '', 'g')) >= 5
    AND (
      s.nid_number = trim(p_identity)
      OR upper(regexp_replace(s.passport_number, '[ -]', '', 'g')) = upper(regexp_replace(p_identity, '[ -]', '', 'g'))
    )
    AND (
      coalesce(p_phone, '') = ''
      OR regexp_replace(regexp_replace(s.phone, '[^0-9]', '', 'g'), '^880', '0') = regexp_replace(regexp_replace(p_phone, '[^0-9]', '', 'g'), '^880', '0')
    )
  ORDER BY c.issued_on DESC
  LIMIT 20;
$$;

REVOKE ALL ON FUNCTION public.lookup_student_certificates(text, text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.lookup_student_certificates(text, text) TO service_role;