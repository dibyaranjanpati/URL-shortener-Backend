import { z } from "zod";

// zod velidation schema for the user token
export const userTokenSchema = z.object({
  id: z.string(),
});
