import { useEffect, useState } from 'react';
import { ApiCard } from './ApiCard';
import type { StoriesEndpoint } from '../api/hackerNews';

type HNStoriesProps = {
    endpoint: StoriesEndpoint;
    fetchFunction: () => Promise<number[]>;
};


export function HNStories({endpoint, fetchFunction}: HNStoriesProps ) {
    const [data, setData] = useState<number[]>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchFunction();

                setData(result);
            } catch (err: unknown) {
                setError(err instanceof Error ? err.message : String(err));
            } finally {
                setIsLoading(false);
            }
        };

        void load();
    }, [fetchFunction]);

    return (
        <ApiCard
            endpoint={`/${endpoint}`}
            data={data}
            isLoading={isLoading}
            error={error}
        />
    );
}
