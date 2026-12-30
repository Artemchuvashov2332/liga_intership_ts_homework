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
export type HNItemType = "job" | "story" | "comment" | "poll" | "pollopt";
export interface HNItem {
  id: number;
  deleted?: boolean;
  type?: HNItemType;
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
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

const isNumberArray = (value: unknown): value is number[] =>
    Array.isArray(value) && value.every((item) => isNumber(item));

const isNumber = (value: unknown): value is number =>
    typeof value === 'number' && !Number.isNaN(value);

const isHNItem = (value: unknown): value is HNItem =>
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number';

const isHNUser = (value: unknown): value is HNUser =>
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'created' in value &&
    typeof value.created === 'number' &&
    'karma' in value &&
    typeof value.karma === 'number';

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/topstories.json`);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  const parsedResponse = await response.json();
  if (!isNumberArray(parsedResponse)) {
    throw new Error('Некорректный тип ответа: ожидался number[]!');
  }
  return parsedResponse;
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/newstories.json`);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  const parsedResponse = await response.json();
  if (!isNumberArray(parsedResponse)) {
    throw new Error('Некорректный тип ответа: ожидался number[]!');
  }
  return parsedResponse;
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: number): Promise<HNItem | null> {
  const response = await fetch(`${HN_API_BASE}/item/${id}.json`);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  const parsedResponse = await response.json();
  if (parsedResponse !== null && !isHNItem(parsedResponse)) {
    throw new Error('Некорректный тип ответа: ожидался HNItem или null!');
  }
  return parsedResponse;
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string): Promise<HNUser | null> {
  const response = await fetch(`${HN_API_BASE}/user/${id}.json`);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  const parsedResponse = await response.json();
  if (parsedResponse !== null && !isHNUser(parsedResponse)) {
    throw new Error('Некорректный тип ответа: ожидался HNUser или null!');
  }
  return parsedResponse;
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem(): Promise<number> {
  const response = await fetch(`${HN_API_BASE}/maxitem.json`);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  const parsedResponse = await response.json();
  if (!isNumber(parsedResponse)) {
    throw new Error('Некорректный тип ответа: ожидался number!');
  }
  return parsedResponse;
}
