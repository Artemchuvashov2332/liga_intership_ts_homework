export const HNItemType = {
  Job: "job",
  Story: "story",
  Comment: "comment",
  Poll: "poll",
  Pollopt: "pollopt",
} as const
// В конфиге включен флаг, который не дает писать enum
// Поэтому такой workaround
export type HNItemType = (typeof HNItemType)[keyof typeof HNItemType]

export type HNItem = {
  id: number
  type?: HNItemType
  time?: number
  deleted?: boolean
  by?: string
  text?: string
  dead?: boolean
  parent?: number
  poll?: number
  kids?: number[]
  url?: string
  score?: number
  title?: string
  parts?: number[]
  descendants?: number
}

export type HNUser = {
  id: string
  created: number
  karma: number
  about?: string
  submitted?: number[]
}

export function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((item) => typeof item === "number")
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isHNItemType(value: unknown): value is HNItemType {
  return (
    typeof value === "string" &&
    Object.values(HNItemType).some((type) => type === value)
  )
}

export function isHNItem(value: unknown): value is HNItem {
  if (!isRecord(value)) return false
  if (typeof value.id !== "number") return false
  if (value.type !== undefined && !isHNItemType(value.type)) return false
  if (value.time !== undefined && typeof value.time !== "number") return false
  if (value.deleted !== undefined && typeof value.deleted !== "boolean") return false
  if (value.by !== undefined && typeof value.by !== "string") return false
  if (value.text !== undefined && typeof value.text !== "string") return false
  if (value.dead !== undefined && typeof value.dead !== "boolean") return false
  if (value.parent !== undefined && typeof value.parent !== "number") return false
  if (value.poll !== undefined && typeof value.poll !== "number") return false
  if (value.kids !== undefined && !isNumberArray(value.kids)) return false
  if (value.url !== undefined && typeof value.url !== "string") return false
  if (value.score !== undefined && typeof value.score !== "number") return false
  if (value.title !== undefined && typeof value.title !== "string") return false
  if (value.parts !== undefined && !isNumberArray(value.parts)) return false
  if (value.descendants !== undefined && typeof value.descendants !== "number") return false
  return true
}

export function isHNUser(value: unknown): value is HNUser {
  if (!isRecord(value)) return false
  if (typeof value.id !== "string") return false
  if (typeof value.created !== "number") return false
  if (typeof value.karma !== "number") return false
  if (value.about !== undefined && typeof value.about !== "string") return false
  if (value.submitted !== undefined && !isNumberArray(value.submitted)) return false
  return true
}
