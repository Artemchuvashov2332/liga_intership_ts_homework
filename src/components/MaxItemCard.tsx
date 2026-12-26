import { useEffect, useState } from "react";
import { fetchMaxItem } from "../entities/item/api/itemApi";
import { ApiCard } from "./ApiCard";
import type { HCMaxItem } from "../entities/item/model/item.types";
import { getErrorMessage } from "../shared/api/getErrorMessage";

export function MaxItemCard() {
  const [data, setData] = useState<HCMaxItem>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchMaxItem();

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
      endpoint="/maxitem.json"
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
