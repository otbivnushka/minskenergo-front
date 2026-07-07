# Минскэнерго — Инфокиоск

Вертикальный сенсорный инфокиоск для РУП УЦ «Минскэнерго».

[![React](https://img.shields.io/badge/React_19-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite_8-646CFF?logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript_6-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![React Router](https://img.shields.io/badge/React_Router_7-CA4245?logo=reactrouter)](https://reactrouter.com)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query_5-FF4154?logo=reactquery)](https://tanstack.com/query)
[![Zustand](https://img.shields.io/badge/Zustand_5-593D88)](https://github.com/pmndrs/zustand)
[![SunEditor](https://img.shields.io/badge/SunEditor_3-E57A00)](https://github.com/JiHong88/SunEditor)

---

![Демонстрация проекта](https://github.com/user-attachments/assets/d9847393-8caa-48cc-b6b0-75604f55aa0e)

---

## Стек

- **React 19** + **React Router 7** — SPA, 16 страниц
- **TanStack Query 5** — серверное состояние, кеширование запросов
- **Zustand 5** — клиентское состояние (auth)
- **Tailwind CSS 4** — стилизация (`@tailwindcss/vite`, `@theme` в CSS)
- **TypeScript 6** — strict mode, `import type` / `export type`
- **Axios** — HTTP-клиент с JWT-интерцептором
- **SunEditor 3** — WYSIWYG-редактор (мигрирован с TinyMCE)
- **lucide-react** — иконки, **clsx** — условные классы
- **react-easy-crop** — кадрирование изображений
- **Prettier** — форматирование

---

## Особенности

- **Вертикальная ориентация** — 1920×1080 портрет, 5 блоков на весь экран, нулевые отступы снизу
- **Сенсорное управление** — hover-эффекты отключены, touch-action: manipulation
- **Таймаут 5 минут** — бездействие → возврат на главный экран
- **Скролл 40px** — толстый скроллбар для touch-only
- **Шрифты**: Inter (основной) + Engravers Gothic (заголовки), 28–32px основной, 40–56px заголовки, 24–28px таблицы
- **Отступ от краёв** 30–40px
- **Проигрыватель слайдов** на главном экране
- **Админ-панель** с разделением ролей (admin / methodist)
- **Встроенный WYSIWYG-редактор** (SunEditor) для статей контента

---

## Страницы

### Киоск (публичные)

| Маршрут                       | Страница                       |
| ----------------------------- | ------------------------------ |
| `/`                           | Главная (меню + слайды)        |
| `/schedule`                   | Расписание групп               |
| `/schedule/:groupId`          | Расписание группы              |
| `/contacts`                   | Контакты                       |
| `/phonebook`                  | Справочник (отделы)            |
| `/about`                      | Об организации (аккордеон)     |
| `/appeals`                    | Обращения граждан (меню)       |
| `/appeals/superior-org`       | Вышестоящая организация        |
| `/appeals/review-order`       | Порядок рассмотрения обращений |
| `/appeals/personal-reception` | Личный приём                   |

### Админ-панель

| Маршрут                     | Страница                 | Роль             |
| --------------------------- | ------------------------ | ---------------- |
| `/admin/groups`             | Группы                   | admin, methodist |
| `/admin/groups/:id/lessons` | Занятия группы           | admin, methodist |
| `/admin/classrooms`         | Аудитории                | admin, methodist |
| `/admin/topics`             | Темы                     | admin, methodist |
| `/admin/curriculums`        | Учебные программы        | admin, methodist |
| `/admin/lesson-types`       | Виды занятий             | admin, methodist |
| `/admin/departments`        | Справочник               | admin            |
| `/admin/contacts`           | Контакты                 | admin            |
| `/admin/about`              | Об организации           | admin            |
| `/admin/about/edit`         | Редактор статьи          | admin            |
| `/admin/appeal-info`        | Информация об обращениях | admin            |
| `/admin/appeal-info/edit`   | Редактор обращения       | admin            |
| `/admin/warnings`           | Предупреждения           | admin            |
| `/admin/images`             | Изображения              | admin            |
| `/admin/slides`             | Слайды                   | admin            |
| `/admin/users`              | Пользователи             | admin            |

---

## Быстрый старт

```bash
npm install
npm run dev          # Vite dev server
```

API base URL задаётся через `VITE_API_URL` в `.env`.

### Сборка и проверки

```bash
npm run build        # tsc -b && vite build (typecheck → сборка)
npm run lint         # ESLint flat config v10
npx tsc -b --noEmit  # только проверка типов
```

---

## Структура

```
src/
├── api/                 # 16 модулей + DTO + instance + barrel
│   ├── dto/             # типы ответов бэкенда (ApiGroup, ApiLesson …)
│   ├── requests/        # запросы (groups, departments, about …)
│   ├── api-client.ts    # единый объект Api со всеми модулями
│   ├── constants.ts     # ApiRoutes — шаблоны URL
│   ├── instance.ts      # axiosInstance с JWT-интерцептором
│   ├── keys.ts          # queryKeys factory
│   └── index.ts         # реэкспорт Api, queryKeys, axiosInstance
├── components/
│   ├── ui/              # примитивы (BackButton, LoadingSpinner, ErrorState, …)
│   ├── shared/          # бизнес-компоненты (AboutAccordion, ScheduleTable, …)
│   └── widgets/         # составные блоки (Header, KioskLayout, AdminLayout, …)
├── hooks/
│   └── queries/         # обёртки TanStack Query (useGroups, useAboutSections, …)
├── pages/               # страницы киоска
│   └── admin/           # страницы админ-панели
├── stores/              # Zustand: authStore
├── types/               # доменные типы
└── utils/               # хелперы (formatDate и т.п.)
```

---

## Аутентификация

- JWT (accessToken в localStorage)
- Роли: `admin` / `methodist`
- `axiosInstance` автоматически подцепляет Bearer-токен через interceptor
- При 401 → очистка токена, редирект на `/login`
- `ProtectedRoute` — компонент-обёртка для админ-маршрутов

---

## Примечания

- Все шрифты (Inter, Engravers Gothic) — локальные, без обращений к Google Fonts
- SunEditor работает полностью офлайн, без внешних API
- Вертикальный экран 1920×1080 (портрет) — все стили заточены под это разрешение
