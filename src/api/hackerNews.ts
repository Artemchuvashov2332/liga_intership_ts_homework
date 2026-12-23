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

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */

const isNumberArray = (value: unknown): value is number[] =>
  Array.isArray(value) &&
  value.every((item) => typeof item === "number");



export async function fetchTopStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/topstories.json`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json();

  if (!isNumberArray(parsedResponse)) {
    throw new Error("Некорректный тип ответа");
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
    throw new Error("Некорректный тип ответа");
  }

  return parsedResponse;
}






/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 * HNItem | null
 */


export type HNItem = {
  by: string;
  descendants: number;
  id: number;
  kids: number[];
  score: number;
  time: number;
  title: string;
  type: string;
  url: string;
};


function isHNItem(value: unknown): value is HNItem {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  return (
    'by' in value &&
    typeof value.by === 'string' &&

    'descendants' in value &&
    typeof value.descendants === 'number' &&

    'id' in value &&
    typeof value.id === 'number' &&

    'kids' in value &&
    isNumberArray(value.kids) &&

    'score' in value &&
    typeof value.score === 'number' &&

    'time' in value &&
    typeof value.time === 'number' &&

    'title' in value &&
    typeof value.title === 'string' &&

    'type' in value &&
    typeof value.type === 'string' &&

    'url' in value &&
    typeof value.url === 'string'
  );

}


export async function fetchItem(id: number): Promise<HNItem | null> {
  const response = await fetch(`${HN_API_BASE}/item/${id}.json?print=pretty`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse: unknown = await response.json();

  if (parsedResponse === null) {
    return null;
  }

  if (!isHNItem(parsedResponse)) {
    throw new Error("Некорректный тип ответа");
  }

  return parsedResponse;
}




/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */


export type HNUser = {
  about: string;
  created: number;
  id: string;
  karma: number;
  submitted: number[];
};


function isHNUser(value: unknown): value is HNUser {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  return (
    'about' in value &&
    typeof value.about === 'string' &&

    'created' in value &&
    typeof value.created === 'number' &&

    'id' in value &&
    typeof value.id === 'string' &&

    'karma' in value &&
    typeof value.karma === 'number' &&

    'submitted' in value &&
    isNumberArray(value.submitted)

  );
}


export async function fetchUser(id: string): Promise<HNUser | null> {
  const response = await fetch(`${HN_API_BASE}/user/${id}.json?print=pretty`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse: unknown = await response.json();

  if (parsedResponse === null) {
    return null;
  }

  if (!isHNUser(parsedResponse)) {
    throw new Error("Некорректный тип ответа");
  }

  return parsedResponse;
}




/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */



export async function fetchMaxItem(): Promise<number> {
  const response = await fetch(`${HN_API_BASE}/maxitem.json?print=pretty`);

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse: unknown = await response.json();

  if (typeof parsedResponse !== "number" || !Number.isFinite(parsedResponse)) {
    throw new Error("Некорректный тип ответа");
  }

  return parsedResponse;
}
