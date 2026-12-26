import { useEffect, useState } from "react";
import { fetchUser } from "../entities/user/api/userApi";
import { ApiCard } from "./ApiCard";
import type { HNUser } from "../entities/user/model/user.types";
import { getErrorMessage } from "../shared/api/getErrorMessage";

export function UserCard() {
  const [data, setData] = useState<HNUser | null>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await fetchUser("dhouston");

        setData(result);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return (
    <ApiCard
      endpoint="/user/dhouston.json"
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
