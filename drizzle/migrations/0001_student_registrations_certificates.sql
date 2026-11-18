CREATE TABLE public.student_registrations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL, phone text NOT NULL, email text NOT NULL, course text NOT NULL,
 location text NOT NULL, address text NOT NULL, passport_number text NOT NULL DEFAULT '', nid_number text NOT NULL DEFAULT '',
 photo_path text NOT NULL, status text NOT NULL DEFAULT 'pending'
);
GRANT ALL ON public.student_registrations TO service_role;
ALTER TABLE public.student_registrations ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.academy_certificates (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(),
 certificate_number text NOT NULL UNIQUE, student_name text NOT NULL, course text NOT NULL,
 issued_on date NOT NULL, status text NOT NULL DEFAULT 'valid',
 CONSTRAINT certificate_status CHECK (status IN ('valid','revoked')),
 CONSTRAINT certificate_number_format CHECK (certificate_number ~ '^[A-Z0-9-]{6,64}$')
);
GRANT ALL ON public.academy_certificates TO service_role;
ALTER TABLE public.academy_certificates ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.form_request_limits (key text PRIMARY KEY, window_start timestamptz NOT NULL DEFAULT now(), requests integer NOT NULL DEFAULT 1);
GRANT ALL ON public.form_request_limits TO service_role;
ALTER TABLE public.form_request_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.consume_form_request(p_key text, p_limit integer) RETURNS boolean LANGUAGE plpgsql SET search_path = public AS $$
DECLARE n integer;
BEGIN
 INSERT INTO public.form_request_limits(key) VALUES(p_key)
 ON CONFLICT(key) DO UPDATE SET requests = CASE WHEN form_request_limits.window_start < now() - interval '1 hour' THEN 1 ELSE form_request_limits.requests + 1 END,
 window_start = CASE WHEN form_request_limits.window_start < now() - interval '1 hour' THEN now() ELSE form_request_limits.window_start END RETURNING requests INTO n;
 RETURN n <= p_limit;
END; $$;
REVOKE ALL ON FUNCTION public.consume_form_request(text,integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_form_request(text,integer) TO service_role;