import { request } from "../../../shared/api/query";
import { UserIdSchema, UserSchema, type HNUser } from "../model/user.types";

/**
 * TODO №4. GET /user/{id}.json — профиль пользователя.
 * Для несуществующего пользователя API возвращает `null`.
 */
export async function fetchUser(id: string): Promise<HNUser | null> {
  const userId = UserIdSchema.parse(id);
  return request(
    `/user/${encodeURIComponent(userId)}.json`,
    UserSchema.nullable(),
  );
}
