import z from "zod";
import { request } from "../../../shared/api/query";
import {
  ItemIdSchema,
  type HNItemId,
} from "../../../shared/api/hackerNews.types";

const ItemIdsSchema = z.array(ItemIdSchema);

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories(): Promise<HNItemId[]> {
  return request("/topstories.json", ItemIdsSchema);
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories(): Promise<HNItemId[]> {
  return request("/newstories.json", ItemIdsSchema);
}
