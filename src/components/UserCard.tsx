import {useEffect, useState} from "react";
import {fetchUser, type HNUser} from "../api/hackerNews";
import {ApiCard} from "./ApiCard";

export function UserCard() {
    const [data, setData] = useState<HNUser | null>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);

                const result = await fetchUser("dhouston");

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
            endpoint="/user/dhouston.json"
            data={data}
            isLoading={isLoading}
            error={error}
        />
    );
}
