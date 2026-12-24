import { HN_API_BASE } from "../api/hackerNews";

interface ApiCardProps {
  title?: string;
  endpoint: string;
  data?: unknown;
  isLoading?: boolean;
  error?: string;
}

const ApiCardResponseContent = ({ data, isLoading, error }: ApiCardProps) => {
  if (isLoading) {
    return <p className="api-card__loading">Загрузка…</p>;
  }

  if (error) {
    return (
      <pre className="api-card__response api-card__response--error">
        {error}
      </pre>
    );
  }

  return (
    <pre className="api-card__response">{JSON.stringify(data, null, 2)}</pre>
  );
};

export function ApiCard({
  title = "Hacker News API",
  endpoint,
  data,
  isLoading,
  error,
}: ApiCardProps) {
  return (
    <section className="api-card">
      <h2 className="api-card__title">{title}</h2>
      <p className="api-card__endpoint">
        <code>
          GET {HN_API_BASE}
          {endpoint}
        </code>
      </p>

      <ApiCardResponseContent
        endpoint={endpoint}
        data={data}
        isLoading={isLoading}
        error={error}
      />
    </section>
  );
}
