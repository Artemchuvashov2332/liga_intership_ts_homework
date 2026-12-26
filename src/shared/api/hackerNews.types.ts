import { z } from "zod";

export const ItemIdSchema = z.int().positive();

export type HNItemId = z.infer<typeof ItemIdSchema>;
