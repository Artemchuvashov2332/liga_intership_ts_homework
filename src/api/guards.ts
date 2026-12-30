import type { HNItem, HNItemType, HNUser } from "./hackerNews";

const itemTypes: HNItemType[] = ["story", "comment", "job", "poll", "pollopt"];

function isItemType(value: unknown): value is HNItemType {
  return itemTypes.some((type) => type === value);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === "string";
}

export function isId(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function isIdList(value: unknown): value is number[] {
  return Array.isArray(value) && value.every(isId);
}

export function isUserOrNull(value: unknown): value is HNUser | null {
  if (value === null) return true;

  return (
    isObject(value) &&
    typeof value.id === "string" &&
    typeof value.created === "number" &&
    typeof value.karma === "number"
  );
}

export function isItemOrNull(value: unknown): value is HNItem | null {
  if (value === null) return true;

  return (
    isObject(value) &&
    isId(value.id) &&
    isItemType(value.type) &&
    isOptionalString(value.by) &&
    isOptionalString(value.title) &&
    isOptionalString(value.text) &&
    (value.deleted === undefined || typeof value.deleted === "boolean") &&
    (value.kids === undefined || isIdList(value.kids))
  );
}
