import { useEffect, useState } from "react";
import { fetchNewStories } from "../entities/story/api/storyApi";
import { ApiCard } from "./ApiCard";
import type { HNItemId } from "../shared/api/hackerNews.types";
import { getErrorMessage } from "../shared/api/getErrorMessage";

export function NewStoriesCard() {
  const [data, setData] = useState<HNItemId[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchNewStories();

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
      endpoint="/newstories.json"
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
