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
  async getRequest(Endpoint:string):Promise<unknown> {
    try{
    const response = await fetch(`${HN_API_BASE}`+`/${Endpoint}`);
    return await response.json();

    } catch(err){
      throw new Error(`Ошибка запроса к API ${err}`);
    }
  }
}

function isNumberArray(value:unknown): value is number[]{
  return Array.isArray(value) && value.every((element) => typeof element === "number");
}

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories() {
  const FetchTopStories = new FetchApi();
  let topStories = await FetchTopStories.getRequest('topstories.json')
  if(!isNumberArray(topStories)){
    throw new Error("Был возвращён неверный тип ответа");
  }
  return topStories
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories() {
  // TODO: реализуйте меня
  throw new Error("TODO: реализуйте fetchNewStories в src/api/hackerNews.ts");
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: any) {
  // TODO: реализуйте меня
  throw new Error(`TODO: реализуйте fetchItem (${id}) в src/api/hackerNews.ts`);
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: any) {
  // TODO: реализуйте меня
  throw new Error(`TODO: реализуйте fetchUser (${id}) в src/api/hackerNews.ts`);
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem() {
  // TODO: реализуйте меня
  throw new Error("TODO: реализуйте fetchMaxItem в src/api/hackerNews.ts");
}
