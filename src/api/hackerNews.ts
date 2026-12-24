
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

async function fetchJson<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${HN_API_BASE}${endpoint}`);

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status} ${response.statusText} (${endpoint})`,
    );
  }

  return (await response.json()) as T;
}

export function fetchTopStories(): Promise<number[]> {
  return fetchJson<number[]>("/topstories.json");
}

export function fetchNewStories(): Promise<number[]> {
  return fetchJson<number[]>("/newstories.json");
}

export function fetchItem(id: number): Promise<HNItem | null> {
  return fetchJson<HNItem | null>(`/item/${id}.json`);
}

export function fetchUser(id: string): Promise<HNUser | null> {
  return fetchJson<HNUser | null>(`/user/${encodeURIComponent(id)}.json`);
}

export function fetchMaxItem(): Promise<number> {
  return fetchJson<number>("/maxitem.json");
}
