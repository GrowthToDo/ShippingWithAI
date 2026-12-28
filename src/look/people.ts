// Cut-out grey portraits in public/people, 900px wide. asp = height / width.
export const people = {
  arjun: 0.964, bhanu: 1.092, binh: 0.937, gautham: 0.97, itamar: 0.951, jigyasha: 0.967, manas: 0.918, max: 1.047,
  melody: 1.193, natasha: 1.418, rahul: 0.904, sharath: 1.067, sherry: 0.924, sushant: 1.054, tiago: 1,
} as const;
export type Person = keyof typeof people;
