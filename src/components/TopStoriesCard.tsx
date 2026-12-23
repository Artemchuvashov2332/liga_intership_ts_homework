import { useEffect, useState } from "react";
import { fetchTopStories } from "../api/hackerNews";
import { fetchItem } from "../api/hackerNews";
import { ApiCard } from "./ApiCard";

import type { HNItem } from "../api//hackerNews";

export function TopStoriesCard() {
  const [data, setData] = useState<number[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [topStory, setTopStory] = useState<HNItem | null>();

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetchTopStories();

        if (result.length > 0) {
          const item = await fetchItem(result[0]);
          setTopStory(item);
        }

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
      data={{ ids: data, topStory: topStory }}
      isLoading={isLoading}
      error={error}
    />
  );
}
