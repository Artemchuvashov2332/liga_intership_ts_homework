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

/** Элемент Hacker News: история, комментарий, вакансия, опрос и т.д. */
export interface HNItem {
  id: number;
  type?: "job" | "story" | "comment" | "poll" | "pollopt";
  /** Автор (логин пользователя). */
  by?: string;
  /** Unix-время создания в секундах. */
  time?: number;
  title?: string;
  /** Внешняя ссылка (есть не у всех историй). */
  url?: string;
  /** HTML-текст поста или комментария. */
  text?: string;
  score?: number;
  /** Количество комментариев. */
  descendants?: number;
  /** ID дочерних комментариев. */
  kids?: number[];
  deleted?: boolean;
  dead?: boolean;
}

/** Пользователь Hacker News. */
export interface HNUser {
  id: string;
  /** Unix-время регистрации в секундах. */
  created: number;
  karma: number;
  about?: string;
}


const isNumberArray = (value: unknown): value is number[] =>
    Array.isArray(value) && value.every((item) => typeof item === "number");

const isHNItem = (value: unknown): value is HNItem =>
    typeof value === 'object' && value!==null && 'id' in value;

const isHNUser = (value: unknown): value is HNUser =>
    typeof value === 'object' && value!==null && 'id' in value && 'created' in value && 'karma' in value;
/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories() : Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/topstories.json`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const responseParsed = await response.json();

  if (!isNumberArray(responseParsed)) {
    throw new Error("Некорректный тип ответа");
  }

  return responseParsed;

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

  const responseParsed = await response.json();


  if (!isNumberArray(responseParsed)) {
    throw new Error("Некорректный тип ответа");
  }

  return responseParsed;
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: number = 8863) : Promise<HNItem> {
  const response = await fetch(`${HN_API_BASE}/item/${id}.json`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const responseParsed : unknown = await response.json();

  if (!isHNItem(responseParsed)) {
    throw new Error("Некорректный тип ответа");
  }

  return responseParsed;
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string) : Promise<HNUser> {
  const response = await fetch(`${HN_API_BASE}/user/${id}.json`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const responseParsed : unknown = await response.json();

  if (!isHNUser(responseParsed)) {
    throw new Error("Некорректный тип ответа");
  }

  return responseParsed;
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem() : Promise<number> {
  const response = await fetch(`${HN_API_BASE}/maxitem.json`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const responseParsed : unknown = await response.json();

  if (typeof responseParsed!== 'number') {
    throw new Error("Некорректный тип ответа");
  }

  return responseParsed;
}
