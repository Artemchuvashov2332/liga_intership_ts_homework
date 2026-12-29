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

export interface HNItem {
  id: number;
  by?: string;
  type?: "story" | "comment" | "job" | "poll" | "pollopt";
  time?: number;
  title?: string;
  url?: string;
  text?: string;
  score?: number;
  descendants?: number;
  kids?: number[];
  deleted?: boolean;
  dead?: boolean;
}

export interface HNUser {
  id: string;
  about?: string;
  created?: number;
  karma?: number;
  submitted?: number[]
}

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories(): Promise<number[]> {
  // TODO: реализуйте меня
  const response = await fetch(`${HN_API_BASE}/topstories.json`);
  if(!response.ok){
    throw new Error(`Ошибка запроса:${response.status}`);
  }
  const topStoriesIds:number[] = await response.json();
  return topStoriesIds;
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories():Promise<number[]> {
  // TODO: реализуйте меня
  const response = await fetch(`${HN_API_BASE}/newstories.json`);
  if(!response.ok){
    throw new Error(`Ошибка запроса:${response.status}`);
  }
  const newStoriesIds:number[] = await response.json();
  return newStoriesIds;
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: number) :Promise<HNItem | null> {
  // TODO: реализуйте меня
  const response = await fetch(`${HN_API_BASE}/item/${id}.json`);
  if(!response.ok){
    throw new Error(`Ошибка запроса:${response.status}`);
  }
  const item:HNItem | null = await response.json();
  return item;
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string):Promise<HNUser | null> {
  const response = await fetch(`${HN_API_BASE}/user/${id}.json`);
  if(!response.ok){
    throw new Error(`Ошибка запроса:${response.status}`);
  }
  const user:HNUser | null = await response.json();
  return user;
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem():Promise<number> {
  const response = await fetch(`${HN_API_BASE}/maxitem.json`);
  if(!response.ok){
    throw new Error (`Ошибка запроса:${response.status}`);
  }
  const maxItem:number = await response.json();
  return maxItem;
}
