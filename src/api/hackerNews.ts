import {HackerNewsApi} from "./HackerNewApi.ts";
import {type HNItem, HNItemSchema, type HNUser, HNUserSchema} from "./schemas/hackerNews.ts";
import {z} from "zod";

export const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

const API = new HackerNewsApi(HN_API_BASE)

export async function fetchTopStories(): Promise<number[]> {
  return API.get('topstories.json', z.array(z.number()))
}

export async function fetchNewStories(): Promise<number[]> {
   return API.get('newstories.json', z.array(z.number()))
}

export async function fetchItem(id: number): Promise<HNItem | null> {
  return API.get(`/item/${id}.json`, HNItemSchema.nullable())
}

export async function fetchUser(id: string): Promise<HNUser | null> {
    return API.get(`/user/${id}.json`, HNUserSchema.nullable())

}

export async function fetchMaxItem(): Promise<number> {
     return API.get('maxitem.json', z.number())
}

export type {HNItem, HNUser}
