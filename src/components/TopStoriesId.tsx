import { useEffect, useState } from "react";
import { fetchTopStoriesId,  type HNItem } from "../api/hackerNews";
import { ApiCard } from "./ApiCard";


export function TopStoriesIdCard() {
  const [data, setData] = useState<HNItem | null>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchTopStoriesId();

        setData(result);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return (
    <ApiCard
      endpoint="/topstories.json"
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
