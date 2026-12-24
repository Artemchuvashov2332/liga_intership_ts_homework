export type HNItemType = "job" | "story" | "comment" | "poll" | "pollopt";

export interface HNItem {
    id: number,
    type?: HNItemType,
    deleted?: boolean,
    by?: string,
    time?: number,
    text?: string,
    dead?: boolean,	
    parent?: number,	
    poll?: number,
    kids?: Array<number>,
    url?: string,
    score?: number,
    title?: string,
    parts?: Array<number>,	
    descendants?: number,
}

export interface HNUser {
    id: string,
    created: number,
    karma: number,
    about?: string,
    submitted?: Array<number>,
}