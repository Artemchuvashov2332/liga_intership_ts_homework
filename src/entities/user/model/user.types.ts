import { z } from "zod";
import { ItemIdSchema } from "../../../shared/api/hackerNews.types";

export const UserIdSchema = z.string().trim().min(1);

export const UserSchema = z.object({
  id: UserIdSchema,
  created: z.number().optional(),
  karma: z.number().optional(),
  about: z.string().optional(),
  submitted: z.array(ItemIdSchema).optional(),
});

export type HNUser = z.infer<typeof UserSchema>;
