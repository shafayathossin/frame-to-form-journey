CREATE TABLE public.course_inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 20),
 email text NOT NULL DEFAULT '' CHECK (char_length(email) <= 255),
 course text NOT NULL CHECK (course IN ('japanese-cuisine','continental-cuisine','classic-italian-pizza','bakery-pastry')),
 message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 1000)
);
GRANT ALL ON public.course_inquiries TO service_role;
ALTER TABLE public.course_inquiries ENABLE ROW LEVEL SECURITY;