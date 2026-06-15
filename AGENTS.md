# minskenergo-front

Фронтенд инфокиоска Digial-Q 43 (1920×1080, вертикальный, сенсорный). Vite 8 + React 19 + TS 6 + Tailwind CSS v4. ESM. React Router 7 + TanStack Query 5 + Zustand 5 + Axios + Lucide + clsx.

## Команды

```sh
npm run dev      # Vite dev server
npm run build    # tsc -b && vite build (typecheck → сборка)
npm run lint     # eslint . (flat config v10)
```

Тестов нет. Prettier есть (`.prettierrc` в корне). ESLint — единственный линтер.

## Структура src/

```
api/
├── index.ts         — реэкспорт: Api, queryKeys, axiosInstance
├── api-client.ts    — единый объект Api со всеми модулями
├── instance.ts      — axiosInstance (baseURL из .env VITE_API_URL)
├── constants.ts     — ApiRoutes — все URL-шаблоны
├── keys.ts          — queryKeys factory
├── dto/             — типы ответов бэкенда (ApiGroup, ApiLesson…)
└── requests/        — модули запросов (groups, departments…)
components/
  ui/        — примитивы (BackButton), без бизнес-логики
  shared/    — переиспользуемые бизнес-компоненты
  widgets/   — составные блоки (Header, Footer, Carousel, KioskLayout)
pages/       — страницы-роуты, default export
hooks/
  queries/   — обёртки над TanStack Query (useUsers, useGroups…)
store/       — Zustand: auth, theme, kiosk
types/       — доменные типы
utils/       — хелперы (formatDate, и т.п.)
lib/         — конфиги (QueryClient в queryClient.ts)
```

Запросы: `import { Api } from '@/api'` → `Api.groups.getAll()`, `Api.appeals.create(text)`.

При импорте из `components/` указывать подпапку: `../components/widgets/KioskLayout`.

## TypeScript (важно)

- `import type` / `export type` обязателен для type-only импортов
- `enum`, `namespace`, parameter properties — запрещены
- Неиспользуемые переменные/параметры — ошибка компиляции
- `tsc -b` только проверяет типы, сборка через Vite

## Требования к интерфейсу

- Вертикальная ориентация, 5 блоков на весь экран, без пустот снизу
- Шрифт: основной 28–32px, заголовки 40–56px, таблицы 24–28px
- Hover-эффекты отключены (touch-only)
- Скролл 40px ширины
- Таймаут 5 мин → возврат на главный
- Отступ от краёв 30–40px
