import { createServerFn } from '@tanstack/react-start';
import { courseInquirySchema } from './course-inquiry';

export const submitCourseInquiry = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => courseInquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Public, write-only lead capture: no caller can read submitted contacts.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { website: _website, ...inquiry } = data;
    const { error } = await supabaseAdmin.from('course_inquiries').insert(inquiry);
    if (error) throw new Error('Your inquiry could not be saved. Please try again.');
    return { success: true };
  });