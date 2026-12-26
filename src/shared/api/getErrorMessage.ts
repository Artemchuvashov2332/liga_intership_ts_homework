import { z } from "zod";

/** Возвращает читаемое сообщение для перехваченной ошибки любого типа. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof z.ZodError) return z.prettifyError(error);
  if (error instanceof Error) return error.message;

  return String(error);
}
