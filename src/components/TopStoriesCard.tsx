import {useEffect, useState} from "react";
import {fetchTopStories} from "../api/hackerNews";
import {ApiCard} from "./ApiCard";

export function TopStoriesCard() {
    const [data, setData] = useState<number[]>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchTopStories();

                setData(result);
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
