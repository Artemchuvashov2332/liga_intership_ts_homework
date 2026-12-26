import { z } from "zod";
import { ItemIdSchema } from "../../../shared/api/hackerNews.types";

export const HCMaxItemSchema = z.number();

export const ItemSchema = z.object({
  id: ItemIdSchema,
  type: z.enum(["story", "comment", "job", "poll", "pollopt"]),
  deleted: z.boolean().optional(),
  dead: z.boolean().optional(),
  by: z.string().optional(),
  time: z.number().optional(),
  title: z.string().optional(),
  text: z.string().optional(),
  url: z.string().optional(),
  score: z.number().optional(),
  descendants: z.number().optional(),
  kids: z.array(ItemIdSchema).optional(),
  parent: ItemIdSchema.optional(),
  parts: z.array(ItemIdSchema).optional(),
  poll: ItemIdSchema.optional(),
});

export type HackerNewsItem = z.infer<typeof ItemSchema>;
export type HCMaxItem = z.infer<typeof HCMaxItemSchema>;
