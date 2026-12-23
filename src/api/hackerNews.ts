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
  kids?: number[];
};
export type HNUser = {
  id: string;
};

/**
 * Пример реализации (для тебя): GET /topstories.json — ID лучших историй.
 * Ответ API: number[].
 */
export async function fetchTopStories(): Promise<number[]> {
  const resPromise = fetch(`${HN_API_BASE}/topstories.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number[];
    });
}

/**
 * TODO №2. GET /newstories.json — ID свежих историй.
 * Ответ API: number[].
 */
export async function fetchNewStories(): Promise<number[]> {
  const resPromise = fetch(`${HN_API_BASE}/newstories.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number[];
    });
}

/**
 * TODO №3. GET /item/{id}.json — элемент по ID.
 * Для несуществующего ID API возвращает `null`.
 */
export async function fetchItem(id: number): Promise<HNItem | null> {
  const resPromise = fetch(`${HN_API_BASE}/item/${id}.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as HNItem | null;
    });
}

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string): Promise<HNUser | null> {
  const resPromise = fetch(`${HN_API_BASE}/user/${id}.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as HNUser | null;
    });
}

/**
 * TODO №5. GET /maxitem.json — максимальный ID элемента.
 * Ответ API: number.
 */
export async function fetchMaxItem(): Promise<number> {
  const resPromise = fetch(`${HN_API_BASE}/maxitem.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number;
    });
}

export async function fetchBestStories(): Promise<number[]> {
  const resPromise = fetch(`${HN_API_BASE}/beststories.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number[];
    });
}

export async function fetchAskStories(): Promise<number[]> {
  const resPromise = fetch(`${HN_API_BASE}/askstories.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number[];
    });
}

export async function fetchShowStories(): Promise<number[]> {
  const resPromise = fetch(`${HN_API_BASE}/showstories.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number[];
    });
}

export async function fetchJobStories(): Promise<number[]> {
  const resPromise = fetch(`${HN_API_BASE}/jobstories.json`);

  return resPromise
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else throw new Error(`HTTP ERROR: ${res.status} (${res.statusText})`);
    })
    .then((res) => {
      console.log(res);
      return res as number[];
    });
}
