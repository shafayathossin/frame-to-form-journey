import { describe, expect, it } from 'vitest';
import { courseInquirySchema } from './course-inquiry';

const entry = { name: 'Future student', phone: '+8801712345678', email: '', course: 'japanese-cuisine', message: '', website: '' };
describe('Course inquiries', () => {
  it('accepts each academy course and contact details', () => {
    for (const course of ['japanese-cuisine', 'continental-cuisine', 'classic-italian-pizza', 'bakery-pastry']) {
      expect(courseInquirySchema.parse({ ...entry, course }).course).toBe(course);
    }
  });
  it('rejects an unselected or unknown course', () => {
    expect(courseInquirySchema.safeParse({ ...entry, course: '' }).success).toBe(false);
    expect(courseInquirySchema.safeParse({ ...entry, course: 'coding' }).success).toBe(false);
  });
  it('requires usable contact details', () => {
    expect(courseInquirySchema.safeParse({ ...entry, name: ' ' }).success).toBe(false);
    expect(courseInquirySchema.safeParse({ ...entry, phone: '-------' }).success).toBe(false);
  });
});