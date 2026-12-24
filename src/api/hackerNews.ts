import type { HNItem, HNUser } from "./types";
export type { HNItem, HNUser };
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

export const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";
const isNumberArray = (value: unknown): value is number[] => Array.isArray(value) && value.every((item) => typeof item === 'number');

 /**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/topstories.json`);

  if(!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  const data = await response.json();

  if(!isNumberArray(data)){
     throw new Error(`Error type Object`);
  }
  return data;
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories(): Promise<number[]> {
   const response = await fetch(`${HN_API_BASE}/newstories.json`);

  if(!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  const data = await response.json();

  if(!isNumberArray(data)){
     throw new Error(`Error type Object`);
  }
  return data;
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: number): Promise<HNItem | null> {
   const response = await fetch(`${HN_API_BASE}/item/${id}.json`);

  if(!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  const data = await response.json();

  if(!data) return null
  return data as HNItem;
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string): Promise<HNUser | null> {
     const response = await fetch(`${HN_API_BASE}/user/${id}.json`);

  if(!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  const data = await response.json();
  if(!data) return null
  
  return data as HNUser;
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem(): Promise<number> {
    const response = await fetch(`${HN_API_BASE}/maxitem.json`);

  if(!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  const data = await response.json();

   if (typeof data !== "number") {
    throw new Error("Invalid response: expected number");
  }

  return data;
}
