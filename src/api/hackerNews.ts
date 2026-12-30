/**
 * Hacker News API — https://github.com/HackerNews/API
 *
 * ДОМАШНЕЕ ЗАДАНИЕ
 * -----------------
 * Ниже — 5 самых нужных эндпоинтов и заготовки функций:
 * одна функция = один запрос к одному эндпоинту.
 * Реализуйте функции через `fetch` и типизируйте параметры передаваемые функции и ответы.
 *
 * Подсказки:
 *  - Базовый URL: https://hacker-news.firebaseio.com/v0
 *  - Если `response.ok === false` — выбросьте ошибку со статусом ответа.
 *  - `response.json()` возвращает `any` — приведите результат к нужному типу.
 *  - Для несуществующего item/user API возвращает `null` — это не ошибка.
 *
 * Компоненты карточек (`src/components/*Card.tsx`) уже вызывают все пять
 * функций и передают ответ или ошибку в общую карточку `ApiCard`. Пока
 * функции не реализованы, вместо ответа выводится текст ошибки.
 */

import { isId, isIdList, isItemOrNull, isUserOrNull } from "./guards.ts";

export const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

export type HNItemType = "story" | "comment" | "job" | "poll" | "pollopt";

export interface HNItem {
  id: number;
  type: HNItemType;
  by?: string;
  time?: number;
  deleted?: boolean;
  dead?: boolean;
  text?: string;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
}

export interface HNUser {
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];
}

async function request<T>(
  path: string,
  isValid: (value: unknown) => value is T,
): Promise<T> {
  const response = await fetch(`${HN_API_BASE}/${path}.json`);

  if (!response.ok) {
    const status = `${response.status} ${response.statusText}`.trim();
    throw new Error(`Ошибка запроса /${path}.json - ${status}`);
  }

  const data: unknown = await response.json();
  if (!isValid(data)) {
    throw new Error(`Некорректный формат ответа /${path}.json`);
  }

  return data;
}

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export function fetchTopStories(): Promise<number[]> {
  return request("topstories", isIdList);
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export function fetchNewStories(): Promise<number[]> {
  return request("newstories", isIdList);
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export function fetchItem(id: number): Promise<HNItem | null> {
  return request(`item/${id}`, isItemOrNull);
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export function fetchUser(id: string): Promise<HNUser | null> {
  return request(`user/${encodeURIComponent(id)}`, isUserOrNull);
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export function fetchMaxItem(): Promise<number> {
  return request("maxitem", isId);
}
