# Hacker News API — мини-проект для домашнего задания

Небольшое приложение на **React + TypeScript + Vite**: пять плашек с адресами эндпоинтов
[Hacker News API](https://github.com/HackerNews/API) и ответом под каждым.

Ваша задача — **реализовать и типизировать запросы к API в одном файле:
[`src/api/hackerNews.ts`](src/api/hackerNews.ts)**.

## Запуск

Требуется Node.js 20.19+ или 22.12+ (актуальный Vite).

```bash
npm install
npm run dev      # dev-сервер: http://localhost:5173
npm run build    # проверка типов (tsc -b) + production-сборка
npm run lint     # oxlint
npm run preview  # предпросмотр production-сборки
```

Приложение вызывает все пять функций и выводит ответ каждой в формате JSON под адресом
эндпоинта. Пока функции в `src/api/hackerNews.ts` не реализованы, вместо ответа показывается
текст ошибки `TODO: реализуйте ...`.

## Что нужно сделать

Откройте `src/api/hackerNews.ts`. В файле уже есть:

- базовый URL `HN_API_BASE`;
- два простых типа — `HNItem` (элемент: история, комментарий, вакансия и т.д.) и `HNUser`
  (пользователь);
- заготовки пяти функций с `throw new Error('TODO: ...')`.

Одна функция — один запрос к одному эндпоинту:

| Функция             | Эндпоинт               | Тип ответа                          |
| ------------------- | ---------------------- | ----------------------------------- |
| `fetchTopStories()` | `GET /topstories.json` | `number[]` — ID лучших историй      |
| `fetchNewStories()` | `GET /newstories.json` | `number[]` — ID свежих историй      |
| `fetchItem(id)`     | `GET /item/{id}.json`  | `HNItem \| null`                    |
| `fetchUser(id)`     | `GET /user/{id}.json`  | `HNUser \| null`                    |
| `fetchMaxItem()`    | `GET /maxitem.json`    | `number` — максимальный ID элемента |

Базовый URL: `https://hacker-news.firebaseio.com/v0`

### Что важно в реализации

- Выполнить `fetch(url)` и проверить `response.ok` — если ответ не успешный, выбросить `Error`
  со статусом.
- Вернуть результат `response.json()`, приведённый к нужному типу (`number[]`, `HNItem | null`,
  `HNUser | null`, `number`).
- Для несуществующего `item` или `user` API возвращает `null` — это не ошибка, функция должна
  вернуть `null`.

Пример ответа `item/8863.json`:

```json
{
  "by": "dhouston",
  "descendants": 71,
  "id": 8863,
  "kids": [8952, 9224],
  "score": 111,
  "time": 1175714200,
  "title": "My YC app: Dropbox - Throw away your USB drive",
  "type": "story",
  "url": "http://www.getdropbox.com/u/8863/Dropbox"
}
```

### Как это связано с UI

- `src/components/ApiCard.tsx` — общая карточка. В пропы приходят `endpoint`, `data` (ответ),
  `isLoading` (идёт запрос) и `error` (ошибка). Пока `isLoading` — карточка показывает «Загрузка…».
- `src/components/TopStoriesCard.tsx`, `NewStoriesCard.tsx`, `ItemCard.tsx`, `UserCard.tsx`,
  `MaxItemCard.tsx` — по компоненту на эндпоинт. Каждый сам делает запрос в `useEffect`
  и передаёт ответ или ошибку в `ApiCard`.
- `src/App.tsx` просто выводит пять карточек.

Менять UI не обязательно — достаточно реализовать файл `src/api/hackerNews.ts`.

## Критерии приёмки

- [ ] Все пять функций в `src/api/hackerNews.ts` реализованы через `fetch`.
- [ ] Нет `any`, `@ts-ignore` и приведений `as unknown as ...` для «затыкания» ошибок типов.
- [ ] У каждой функции тип возвращаемого значения совпадает с объявленным.
- [ ] `response.ok` проверяется, ошибки сети и HTTP пробрасываются в UI.
- [ ] Для несуществующих `item`/`user` возвращается `null`.
- [ ] `npm run build` и `npm run lint` проходят без ошибок.
- [ ] Работа оформлена в отдельной ветке и отправлена через Pull Request (см. ниже).

## Дополнительно (по желанию)

- Загрузить историю по ID из `fetchTopStories()` через `fetchItem(id)`.
- Загрузить комментарии к истории: `kids` → `fetchItem(id)` рекурсивно.
- Добавить остальные ленты (`beststories.json`, `askstories.json`, `showstories.json`,
  `jobstories.json`) по тому же принципу.

## Git: как работать над домашкой

1. Создайте ветку от `main`:
   ```bash
   git switch -c feature/hn-api
   ```
2. Коммитьте изменения небольшими порциями в стиле
   [Conventional Commits](https://www.conventionalcommits.org/ru/):
   ```bash
   gire`, `test`.
   ```
3. Отправьте ветку в удалённый репозиторий:
   ```bash
   git push -u origin feature/hn-api
   ```
4. Откройте Pull Request из `feature/hn-api` в `main`, опишите изменения и приложите скриншот
   работающего приложения.
5. Не коммитьте `node_modules/`, `dist/`, `.env` и файлы IDE — они уже перечислены в `.gitignore`.

## Структура проекта

```
my-ts-app/
├── public/
├── src/
│   ├── api/
│   │   └── hackerNews.ts       ← ДОМАШНЕЕ ЗАДАНИЕ: реализовать запросы
│   ├── components/
│   │   ├── ApiCard.tsx         # общая карточка: props data / error
│   │   ├── TopStoriesCard.tsx  # запрос к /topstories.json
│   │   ├── NewStoriesCard.tsx  # запрос к /newstories.json
│   │   ├── ItemCard.tsx        # запрос к /item/8863.json
│   │   ├── UserCard.tsx        # запрос к /user/dhouston.json
│   │   └── MaxItemCard.tsx     # запрос к /maxitem.json
│   ├── App.tsx                 # выводит пять карточек
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```
