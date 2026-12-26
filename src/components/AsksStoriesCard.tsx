import {useEffect, useState} from "react";
import {fetchAsksStories} from "../api/hackerNews";
import {ApiCard} from "./ApiCard";

export function AsksStoriesCard() {
    const [data, setData] = useState<number[]>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchAsksStories();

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
            endpoint="/newstories.json"
            data={data}
            isLoading={isLoading}
            error={error}
        />
    );
}
