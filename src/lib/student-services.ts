import { z } from 'zod';
import { courseInquirySchema } from './course-inquiry';
export const registrationSchema = z.object({
 name: z.string().trim().min(1,'Enter your full name.').max(100),
 phone: courseInquirySchema.shape.phone,
 email: z.string().trim().email('Enter a valid email address.').max(255),
 course: courseInquirySchema.shape.course,
 location: z.string().trim().min(1,'Enter your city or location.').max(150),
 address: z.string().trim().min(1,'Enter your address.').max(500),
 passport_number: z.string().trim().min(1,'Passport number is required.').max(30).regex(/^[a-zA-Z0-9 -]+$/,'Enter a valid passport number.'),
 nid_number: z.string().trim().min(1,'NID number is required.').max(30).regex(/^\d+$/,'NID must contain digits only.'),
 website: z.string().max(0),
});
export const certificateLookupSchema = z.object({ number: z.string().trim().toUpperCase().min(6,'Enter the complete certificate number.').max(64).regex(/^[A-Z0-9-]+$/,'Use letters, numbers, and hyphens only.') });
export const maxPhotoBytes = 5 * 1024 * 1024;
export function photoIssue(photo: {size:number;type:string} | null) {
 if (!photo || photo.size === 0) return 'Please upload your student photo.';
 if (photo.size > maxPhotoBytes) return 'Photo must be 5 MB or smaller.';
 if (!['image/jpeg','image/png','image/webp'].includes(photo.type)) return 'Use a JPG, PNG, or WebP photo.';
 return '';
}
