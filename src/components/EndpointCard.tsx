import { useEffect, useState } from "react";
import { ApiCard } from "./ApiCard";

interface EndpointCardProps<T> {
  title?: string;
  endpoint: string | ((data: T | undefined) => string);
  fetcher: () => Promise<T>;
}

export function EndpointCard<T>({
  title,
  endpoint,
  fetcher,
}: EndpointCardProps<T>) {
  const [data, setData] = useState<T>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);

        const result = await fetcher();

        setData(result);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [fetcher]);

  const resolvedEndpoint =
    typeof endpoint === "function" ? endpoint(data) : endpoint;

  return (
    <ApiCard
      title={title}
      endpoint={resolvedEndpoint}
      data={data}
      isLoading={isLoading}
      error={error}
    />
  );
}
