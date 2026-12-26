import {useEffect, useState} from "react";
import {fetchItem, fetchTopStories, type HNCommentTree, type HNItem} from "../api/hackerNews.ts";
import {ApiCard} from "./ApiCard.tsx";

export function TopStoriesDetailsCard() {
    const [data, setData] = useState<(HNItem | null)>();
    const [comments, setComments] = useState<HNCommentTree[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchTopStories();

                if (result.length === 0) {
                    throw new Error('Список историй пуст');
                }
                const story = await fetchItem(result[0])

                setData(story);
            } catch (err: unknown) {
                setError(err instanceof Error ? err.message : String(err));
            } finally {
                setIsLoading(false);
            }
        };

        void load();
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
