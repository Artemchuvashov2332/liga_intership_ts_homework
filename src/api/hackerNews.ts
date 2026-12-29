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

class FetchApi {
  async getRequest(endpoint:string, canByNull: boolean = false):Promise<unknown> {
    // аргумент canByNull добавлен для возврата null у несуществующих item и user
    try{
    const response = await fetch(`${HN_API_BASE}`+`/${endpoint}`);
    return await response.json();

    } catch(err){
      if (canByNull){
        return null;
      }
      throw new Error(`Ошибка запроса к API ${err}`);
    }
  }
}

export type HNItem = {
  id: number;
  deleted?: boolean;
  type: "story" | "comment" | "job" | "poll" | "pollopt";
  by: string;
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

export type HNUser ={
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];
}

function isNumberArray(value:unknown): value is number[]{
  return Array.isArray(value) && value.every((element) => typeof element === "number");
}

function isHNItem(value:unknown): value is HNItem{
  return typeof value === "object" && value !== null
  && 'id' in value && typeof value.id === "number"
  && 'by' in value && typeof value.by === "string"
  && 'type' in value 
  && (value.type === "story" ||
    value.type === "comment" ||
    value.type === "job" ||
    value.type === "poll" ||
    value.type === "pollopt"
  )
}

function isHNUser(value:unknown): value is HNUser{
  return typeof value === "object" && value !== null
  && 'id' in value && typeof value.id === "string"
  && 'created' in value && typeof value.created === "number"
  && 'karma' in value && typeof value.karma === "number"
}

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories():Promise<number[]> {
  const FetchTopStories = new FetchApi();
  let topStories:unknown = await FetchTopStories.getRequest('topstories.json');
  if(!isNumberArray(topStories)){
    throw new Error("Был возвращён неверный тип ответа");
  }
  return topStories;
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories():Promise<number[]>  {
  const FetchNewStories = new FetchApi();
  let newStories:unknown = await FetchNewStories.getRequest('newstories.json');
  if(!isNumberArray(newStories)){
    throw new Error("Был возвращён неверный тип ответа");
  }
  return newStories;
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: any):Promise<HNItem | null> {
  const FetchItem = new FetchApi();
  let item = await FetchItem.getRequest(`item/${id}.json`,true);
  if (item === null){
    return null;
  }
  if(!isHNItem(item)){
    throw new Error("Был возвращён неверный тип ответа");
  }
  return item
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: any):Promise<HNUser | null> {
  const FetchUser = new FetchApi();
  let user = await FetchUser.getRequest(`user/${id}.json`,true);
  if (user === null){
    return null;
  }
  else if(!isHNUser(user)){
    throw new Error("Был возвращён неверный тип ответа");
  }
  return user
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem():Promise<number> {
  const FetchMaxItem = new FetchApi();
  let maxitem = await FetchMaxItem.getRequest(`maxitem.json`);
  if(typeof maxitem !== 'number'){
    throw new Error("Был возвращён неверный тип ответа")
  }
  return maxitem;
}
