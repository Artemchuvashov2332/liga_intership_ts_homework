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
export type HNItem = {
  id: number;
  type: 'story' | 'comment' | 'job' | 'poll' | 'pollopt';
  by?: string;
  time?: number;
  title?: string;
  text?: string;
  url?: string;
  score?: number;
  kids?: number[];
  descendants?: number;
  parent?: number;
  parts?: number[];
  poll?: number;
  deleted?: boolean;
  dead?: boolean;
};

export type HNUser = {
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];

}

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
const isNumberArray = (value:unknown):value is number[]=>
  Array.isArray(value) && value.every((item)=>typeof item ==="number");

const isItem = (value:unknown):value is HNItem=>{
  if(typeof value !== "object" || value === null){
    return false;
  }
  return (
    "id" in value && typeof value.id === "number" &&
    "type" in value && typeof value.type === "string" &&
    ["story", "comment", "job", "poll", "pollopt"].includes(value.type) &&

    (!("title" in value) || typeof value.title === "string") &&
    (!("text" in value) || typeof value.text === "string") &&
    (!("by" in value) || typeof value.by === "string") &&
    (!("url" in value) || typeof value.url === "string") &&

    (!("time" in value) || typeof value.time === "number") &&
    (!("score" in value) || typeof value.score === "number") &&
    (!("descendants" in value) || typeof value.descendants === "number") &&
    (!("parent" in value) || typeof value.parent === "number") &&
    (!("poll" in value) || typeof value.poll === "number") &&

    (!("kids" in value) || isNumberArray(value.kids)) &&
    (!("parts" in value) || isNumberArray(value.parts)) &&

    (!("deleted" in value) || typeof value.deleted === "boolean") &&
    (!("dead" in value) || typeof value.dead === "boolean")
  );
}

const isUser = (value:unknown):value is HNUser =>{
  if(typeof value !== "object" || value === null){
    return false;
  }

  return (
    "id" in value && typeof value.id === "string" &&
    "created" in value && typeof value.created === "number" &&
    "karma" in value && typeof value.karma === "number" &&
    (!("about" in value) || typeof value.about === "string")&&
    (!("submitted" in value) || isNumberArray(value.submitted))
  );
}
export async function fetchTopStories():Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/topstories.json`);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  

  if (!isNumberArray(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
  
}

export async function fetchTopStoriesId(): Promise<HNItem|null>{
  const ids = await fetchTopStories();
  const id = ids[0];

  if(id === undefined){
    return null;
  }

  return fetchItem(id);
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories() {
  const response = await fetch(`${HN_API_BASE}/newstories.json`);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (!isNumberArray(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}



/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: number): Promise<HNItem | null>{

  const response = await fetch(`${HN_API_BASE}/item/${id}.json`);
  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (parsedResponse === null) {
    return null; 
  }

  if (!isItem(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string): Promise<HNUser | null> {
  const response = await fetch(`${HN_API_BASE}/user/${id}.json`);
  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (parsedResponse === null) {
    return null; 
  }

  if (!isUser(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem() {
  const response = await fetch(`${HN_API_BASE}/maxitem.json `);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (!Number(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}

export async function fetchBestStories() {
  const response = await fetch(`${HN_API_BASE}/beststories.json`);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (!isNumberArray(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}

export async function fetchAskStories() {
  const response = await fetch(`${HN_API_BASE}/askstories.json`);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (!isNumberArray(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}
export async function fetchShowStories() {
  const response = await fetch(`${HN_API_BASE}/showstories.json`);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (!isNumberArray(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}


export async function fetchJobStories() {
  const response = await fetch(`${HN_API_BASE}/jobstories.json`);

  if (!response.ok){
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const parsedResponse = await response.json()

  if (!isNumberArray(parsedResponse)){
    throw new Error('Некоректный тип ответа')
  }

  return parsedResponse;
}