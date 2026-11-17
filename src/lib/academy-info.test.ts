import { describe, expect, it } from 'vitest';
import { academySchedule, courseCatalog } from './academy-info';
describe('Academy supplied course rules', () => {
  it('charges ৳20,000 for Sushi', () => expect(courseCatalog.find(c => c.id === 'japanese-cuisine')?.fee).toBe(20000));
  it('charges ৳20,000 for Continental', () => expect(courseCatalog.find(c => c.id === 'continental-cuisine')?.fee).toBe(20000));
  it('charges ৳20,000 for Italian Pizza', () => expect(courseCatalog.find(c => c.id === 'classic-italian-pizza')?.fee).toBe(20000));
  it('charges ৳15,000 for Baking & Pastry', () => expect(courseCatalog.find(c => c.id === 'bakery-pastry')?.fee).toBe(15000));
  it('runs each course for one month', () => expect(academySchedule.months).toBe(1));
  it('has twelve classes', () => expect(academySchedule.classes).toBe(12));
  it('has ten practical classes', () => expect(academySchedule.practical).toBe(10));
  it('has two theory classes', () => expect(academySchedule.theory).toBe(2));
  it('runs two-hour classes', () => expect(academySchedule.classHours).toBe(2));
  it('offers four batches', () => expect(academySchedule.batches).toBe(4));
  it('limits batches to six learners', () => expect(academySchedule.batchSize).toBe(6));
  it('runs batches between 11 AM and 9 PM', () => expect([academySchedule.start, academySchedule.end]).toEqual(['11:00 AM', '9:00 PM']));
  it('includes twelve to fifteen recipes', () => expect([academySchedule.recipesMin, academySchedule.recipesMax]).toEqual([12, 15]));
});
