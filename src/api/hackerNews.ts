export const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

export type HNItem = {
  id: number;
  type: "job" | "story" | "comment" | "poll" | "pollopt";
  deleted?: boolean;
  dead?: boolean;
  by?: string;
  time?: number;
  text?: string;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
};

export type HNUser = {
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];
};

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${HN_API_BASE}/${path}.json`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export function fetchTopStories(): Promise<number[]> {
  return fetchJson<number[]>("topstories");
}

export function fetchNewStories(): Promise<number[]> {
  return fetchJson<number[]>("newstories");
}

export function fetchItem(id: number): Promise<HNItem | null> {
  return fetchJson<HNItem | null>(`item/${id}`);
}

export function fetchUser(id: string): Promise<HNUser | null> {
  return fetchJson<HNUser | null>(`user/${encodeURIComponent(id)}`);
}

export function fetchMaxItem(): Promise<number> {
  return fetchJson<number>("maxitem");
}
