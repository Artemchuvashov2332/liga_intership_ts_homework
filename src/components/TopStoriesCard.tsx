import { useEffect, useState } from "react";
import { fetchTopStories } from "../entities/story/api/storyApi";
import { ApiCard } from "./ApiCard";
import type { HNItemId } from "../shared/api/hackerNews.types";
import { getErrorMessage } from "../shared/api/getErrorMessage";

export function TopStoriesCard() {
  const [data, setData] = useState<HNItemId[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchTopStories();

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
      endpoint="/topstories.json"
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
