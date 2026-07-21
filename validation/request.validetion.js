import { z } from "zod";

// desin the velidation schema using zod

// signup zod schema
export const signUpPostReguestBodySchema = z.object({
  firstName: z.string(),
  lastName: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(3),
});

// login post zod schema
export const loginPostReguestBodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(3),
});

// url shorten req. post zod schema
export const shortenPostRequestBodySchema = z.object({
  url: z.string().url(),
  code: z.string().optional(),
});
