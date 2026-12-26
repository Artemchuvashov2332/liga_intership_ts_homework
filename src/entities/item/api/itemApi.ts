import { request } from "../../../shared/api/query";
import { ItemIdSchema } from "../../../shared/api/hackerNews.types";
import type { HNItemId } from "../../../shared/api/hackerNews.types";
import {
  ItemSchema,
  type HackerNewsItem,
  type HCMaxItem,
} from "../model/item.types";

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: HNItemId): Promise<HackerNewsItem | null> {
  ItemIdSchema.parse(id);
  return request(`/item/${id}.json`, ItemSchema.nullable());
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem(): Promise<HCMaxItem> {
  return request("/maxitem.json", ItemIdSchema);
}
