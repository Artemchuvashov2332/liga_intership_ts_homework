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

type HNItemType = "job" | "story" | "comment" | "poll" | "pollopt";

export type HNItem = {
    id: number;
    deleted?: boolean;
    type: HNItemType;
    by?: string;
    time: number;
    text?: string;
    dead?: boolean;
    parent?: string;
    poll?: number;
    kids?: number[];
    url?: string;
    score?: number;
    title?: string;
    parts?: number[];
    descendants?: number;
}

export type HNUser = {
    id: string;
    created: number;
    karma: number;
    about?: string;
    submitted?: number[];
}

export type HNCommentTree = HNItem & {
    replies: HNCommentTree[];
};

export type StoriesEndpoint =
    | 'newstories.json'
    | 'topstories.json'
    | 'beststories.json'
    | 'askstories.json'
    | 'showstories.json'
    | 'jobstories.json';

const isNumberArray = (value: unknown): value is number[] => {
    return Array.isArray(value) && value.every((item) => typeof item === "number");
};

export async function fetchStories(endpoint: StoriesEndpoint): Promise<number[]> {
    const response = await fetch(`${HN_API_BASE}/${endpoint}`);
    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
    }
    const parsedResponse = await response.json();
    if (!isNumberArray(parsedResponse)) {
        throw new Error('Некорректный тип ответа');
    }

    return parsedResponse as number[];
};

export async function fetchTopStories(): Promise<number[]> {
    return fetchStories('topstories.json');
};

export async function fetchNewStories(): Promise<number[]> {
    return fetchStories('newstories.json');
};

export async function fetchBestStories(): Promise<number[]> {
    return fetchStories('beststories.json');
};

export async function fetchAsksStories(): Promise<number[]> {
    return fetchStories('askstories.json');
};

export async function fetchShowStories(): Promise<number[]> {
    return fetchStories('showstories.json');
};

export async function fetchJobStories(): Promise<number[]> {
    return fetchStories('jobstories.json');
};




export async function fetchItem(id: number): Promise<HNItem | null> {

    const response = await fetch(`${HN_API_BASE}/item/${id}.json`);

    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
    }

    return await response.json() as HNItem | null;

};


export async function fetchUser(id: string): Promise<HNUser | null> {

    const response = await fetch(`${HN_API_BASE}/user/${id}.json`);

    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
    }

    return await response.json() as HNUser | null;
};


export async function fetchMaxItem(): Promise<number> {

    const response = await fetch(`${HN_API_BASE}/maxitem.json`);

    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
    }

    return await response.json() as number;
}

export const fetchComments = async (
    story: HNItem
): Promise<(HNCommentTree)[]> => {
    if (!story.kids?.length) return [];

    const comments = await Promise.all(
        story.kids.map(id => fetchItem(id))
    );

    const commentsWithReplies = await Promise.all(
        comments.map(async comment => {
            if (!comment) return null;

            const replies = await fetchComments(comment);

            return {
                ...comment,
                replies
            };
        })
    );

    return commentsWithReplies.filter(
        (comment): comment is HNCommentTree => comment !== null
    );
};