import {useEffect, useState} from "react";
import {fetchComments, fetchItem, fetchTopStories, type HNCommentTree, type HNItem} from "../api/hackerNews.ts";
import {ApiCard} from "./ApiCard.tsx";
import {TopStoriesCommentsCard} from "./TopStoriesCommentsCard.tsx";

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

                if (story) {
                    const comments = await fetchComments(story);
                    setComments(comments);
                }

            } catch (err: unknown) {
                setError(err instanceof Error ? err.message : String(err));
            } finally {
                setIsLoading(false);
            }
        };

        void load();
    }, []);

    return (
        <>
            <ApiCard
                endpoint="/topstories.json"
                data={data}
                isLoading={isLoading}
                error={error}
            />
            <TopStoriesCommentsCard comments={comments}/>
        </>
    );
}
