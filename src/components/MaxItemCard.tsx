import {useEffect, useState} from "react";
import {fetchMaxItem} from "../api/hackerNews";
import {ApiCard} from "./ApiCard";

export function MaxItemCard() {
    const [data, setData] = useState<number>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchMaxItem();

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
            endpoint="/maxitem.json"
            data={data}
            isLoading={isLoading}
            error={error}
        />
    );
}
