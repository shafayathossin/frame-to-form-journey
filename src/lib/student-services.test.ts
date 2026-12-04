import { describe,it,expect } from 'vitest';
import {registrationSchema,certificateLookupSchema,studentCertificateLookupSchema,photoIssue,maxPhotoBytes} from './student-services';
const entry={name:'Student',phone:'+8801974378067',email:'student@example.com',course:'japanese-cuisine',location:'Sylhet',address:'Example address',passport_number:'A1234567',nid_number:'1234567890',website:''};
describe('Student registration rules',()=>{
 for(const field of ['name','phone','email','location','address','passport_number','nid_number']) it(`requires ${field}`,()=>expect(registrationSchema.safeParse({...entry,[field]:''}).success).toBe(false));
 it('accepts all four courses',()=>{for(const course of ['japanese-cuisine','continental-cuisine','classic-italian-pizza','bakery-pastry'])expect(registrationSchema.safeParse({...entry,course}).success).toBe(true);});
 it('rejects unknown courses',()=>expect(registrationSchema.safeParse({...entry,course:'unknown'}).success).toBe(false));
 it('explains that a blank passport is required',()=>{const result=registrationSchema.safeParse({...entry,passport_number:''});expect(result.success).toBe(false);if(!result.success)expect(result.error.issues.filter(issue=>issue.path[0]==='passport_number').map(issue=>issue.message)).toEqual(['Passport number is required.']);});
 it('explains that a blank NID is required',()=>{const result=registrationSchema.safeParse({...entry,nid_number:''});expect(result.success).toBe(false);if(!result.success)expect(result.error.issues.filter(issue=>issue.path[0]==='nid_number').map(issue=>issue.message)).toEqual(['NID number is required.']);});
 it('requires a photo',()=>expect(photoIssue(null)).not.toBe(''));
 it('limits photos to 5 MB',()=>{expect(photoIssue({size:maxPhotoBytes,type:'image/png'})).toBe('');expect(photoIssue({size:maxPhotoBytes+1,type:'image/png'})).not.toBe('');});
 it('rejects non-photo uploads',()=>expect(photoIssue({size:10,type:'application/pdf'})).not.toBe(''));
 it('requires an exact certificate number',()=>{expect(certificateLookupSchema.safeParse({number:'%'}).success).toBe(false);expect(certificateLookupSchema.parse({number:'bca-123456'}).number).toBe('BCA-123456');});
 it('accepts passport or NID with optional phone for student lookup',()=>{
  expect(studentCertificateLookupSchema.safeParse({identity:'A1234567',phone:''}).success).toBe(true);
  expect(studentCertificateLookupSchema.safeParse({identity:'1234567890',phone:'+8801974378067'}).success).toBe(true);
  expect(studentCertificateLookupSchema.safeParse({identity:'123',phone:''}).success).toBe(false);
  expect(studentCertificateLookupSchema.safeParse({identity:'1234567890',phone:'bad'}).success).toBe(false);
 });
});
