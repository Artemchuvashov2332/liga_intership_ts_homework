import {z} from 'zod'

export class HackerNewsApi {
    constructor(private readonly baseUrl: string) {}

    async get<T>(endpoint: string, schema: z.ZodType<T>): Promise<T> {
        const response = await fetch(`${this.baseUrl}/${endpoint}`)

        if(!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`)
        }
        const data: unknown = await response.json()

        return schema.parse(data)
    }
}