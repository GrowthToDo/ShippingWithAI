// Cut-out grey portraits in public/people, 900px wide.
export const people = ["arjun", "bhanu", "binh", "gautham", "itamar", "jigyasha", "manas", "max", "melody", "natasha", "rahul", "sharath", "sherry", "sushant", "tiago"] as const;
export type Person = (typeof people)[number];
