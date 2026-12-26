import {useEffect, useState} from "react";
import {fetchItem, type HNItem} from "../api/hackerNews";
import {ApiCard} from "./ApiCard";

export function ItemCard() {
    const [data, setData] = useState<HNItem | null>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchItem(8863);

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
            endpoint="/item/8863.json"
            data={data}
            isLoading={isLoading}
            error={error}
        />
    );
}
