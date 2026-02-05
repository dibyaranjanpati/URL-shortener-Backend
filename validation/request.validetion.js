import { z } from "zod";

export const signUpPostReguestBodySchema = z.object({
  firstName: z.string(),
  lastName: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(3),
});
export const loginPostReguestBodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(3),
});

export const shortenPostRequestBodySchema = z.object({
  url: z.string().url(),
  code: z.string().optional(),
});
