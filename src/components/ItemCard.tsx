import { useEffect, useState } from "react";
import { fetchItem } from "../entities/item/api/itemApi";
import { ApiCard } from "./ApiCard";
import type { HackerNewsItem } from "../entities/item/model/item.types";
import { getErrorMessage } from "../shared/api/getErrorMessage";

export function ItemCard() {
  const [data, setData] = useState<HackerNewsItem | null>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchItem(8863);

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
      endpoint="/item/8863.json"
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
