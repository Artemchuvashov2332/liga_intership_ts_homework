import { isHNItem, isHNUser, isNumberArray, type HNItem, type HNUser } from "./hackerNews.types"
export type { HNItem, HNUser } from "./hackerNews.types"

export const HN_API_BASE = "https://hacker-news.firebaseio.com/v0"

export async function requestJson(url: string, init?: RequestInit): Promise<unknown> {
  let response = await fetch(url, init)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}. Reason: ${response.statusText  || "Unknown error"}`)
  }
  return await response.json();
}

// Ответ от апи проверяется с помощью тайпгардов
// По-хорошему взять zod, но в рамках этой задачи можно использовать тайпгарды
// Без проверки мы не гарантируем тип ответа
export async function fetchTopStories() {
  const data = await requestJson(`${HN_API_BASE}/topstories.json`)
  if (!isNumberArray(data)) {
    throw new Error("Invalid response format for topstories")
  }
  return data
}


export async function fetchNewStories() {
  const data = await requestJson(`${HN_API_BASE}/newstories.json`)
  if (!isNumberArray(data)) {
    throw new Error("Invalid response format for newstories")
  }
  return data
}


export async function fetchItem(id: number): Promise<HNItem | null> {
  const data = await requestJson(`${HN_API_BASE}/item/${id}.json`)
  if (data !== null && !isHNItem(data)) {
    throw new Error(`Invalid response format for item with id ${id}`)
  }
  return data
}


export async function fetchUser(id: string): Promise<HNUser | null> {
  const data = await requestJson(`${HN_API_BASE}/user/${id}.json`)
  if (data !== null && !isHNUser(data)) {
    throw new Error(`Invalid response format for user with id ${id}`)
  }
  return data
}


export async function fetchMaxItem() {
  const data = await requestJson(`${HN_API_BASE}/maxitem.json`)
  if (typeof data === "number") {
    return data;
  }
  throw new Error(`Invalid response format for max item`)
}
