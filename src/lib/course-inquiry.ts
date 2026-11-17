import { z } from 'zod';

export const inquiryCourses = [
  { id: 'japanese-cuisine', name: 'Japanese Cuisine' },
  { id: 'continental-cuisine', name: 'Continental Cuisine' },
  { id: 'classic-italian-pizza', name: 'Classic Italian Pizza' },
  { id: 'bakery-pastry', name: 'Bakery & Pastry' },
] as const;

export const courseInquirySchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.').max(20).regex(/^\+?[\d ()-]+$/, 'Please enter a valid phone number.').refine(value => value.replace(/\D/g, '').length >= 7, 'Please enter a valid phone number.'),
  email: z.union([z.literal(''), z.string().trim().email('Please enter a valid email address.').max(255)]),
  course: z.enum(['japanese-cuisine', 'continental-cuisine', 'classic-italian-pizza', 'bakery-pastry'], { errorMap: () => ({ message: 'Please choose a course.' }) }),
  message: z.string().trim().max(1000),
  website: z.string().max(0),
});