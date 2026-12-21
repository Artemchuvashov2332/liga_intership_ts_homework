import { HN_API_BASE } from "../api/hackerNews";

interface ApiCardProps {
  /** Путь эндпоинта, например `/topstories.json`. */
  endpoint: string;
  /** Ответ API. `undefined` — запрос ещё выполняется. */
  data?: unknown;

  isLoading?: boolean;
  /** Текст ошибки, если запрос не удался. */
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

/** Общая карточка: название API, адрес эндпоинта и ответ или ошибка под ним. */
export function ApiCard({ endpoint, data, isLoading, error }: ApiCardProps) {
  return (
    <section className="api-card">
      <h2 className="api-card__title">Hacker News API</h2>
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
