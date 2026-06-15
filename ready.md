Ты выступаешь как Senior Frontend Engineer и эксперт по React, TypeScript и TanStack Query (React Query).

Мне нужно внедрить TanStack Query в существующий проект. Проанализируй текущую структуру проекта и выполни рефакторинг согласно следующим требованиям.

## Общие требования

* Использовать последнюю версию `@tanstack/react-query`.
* Использовать TypeScript.
* Следовать принципам Clean Architecture.
* Избегать дублирования запросов.
* Исключить прямые вызовы `fetch`, `axios` или API-клиента внутри компонентов.
* Все запросы должны выполняться только через hooks и query/mutation функции.

---

## Установка и настройка

Если пакет не установлен:

```bash
npm install @tanstack/react-query
```

Создай:

* функции с запросами через axios
* QueryClient;
* QueryClientProvider;
* глобальные настройки;
* DevTools для development режима.

Покажи итоговый код.

---

## Организация проекта
 адаптируй структуру под текущий проект.

Объясни назначение каждого файла.

---

## API слой

Все HTTP-запросы должны быть вынесены в:

```ts
src/api/
```

Например:

```ts
users.api.ts
posts.api.ts
auth.api.ts
```

Запрещено:

```ts
useEffect(() => {
  fetch(...)
}, []);
```

или:

```ts
axios.get(...)
```

внутри компонентов.

---

## Query Keys

Создай централизованное хранилище ключей:

```ts
export const queryKeys = {
  users: ['users'],
  user: (id: string) => ['users', id],
  posts: ['posts'],
  post: (id: string) => ['posts', id],
};
```

Все query keys должны быть типизированы.

---

## Создание hooks

Для каждой сущности создай:

### Queries

```ts
useUsers()
useUser(id)
usePosts()
usePost(id)
```

### Mutations

```ts
useCreateUser()
useUpdateUser()
useDeleteUser()
```

Каждый hook должен находиться в папке hooks:

---

## Инвалидация кэша

После мутаций автоматически:

* invalidateQueries;
* setQueryData;
* optimistic updates там, где это возможно.

Покажи лучшие практики.

---

## Обработка ошибок

Настрой:

* глобальный обработчик ошибок;
* интеграцию с toast;
* обработку 401;
* автоматический logout;
* retry стратегию;
* Error Boundaries.

---

## Настройка QueryClient

Используй:

```ts
staleTime
gcTime
retry
refetchOnWindowFocus
refetchOnReconnect
```

Подбери оптимальные значения и объясни выбор.

---

## Авторизация

Если есть JWT:

* хранить токен отдельно;
* реализовать refresh token;
* автоматически повторять запрос после обновления access token;
* избежать гонок при одновременном обновлении токена.

---

## Suspense

Если проект использует React 18+:

* предложи использование Suspense;
* раздели loading и error boundaries.

---

## Рефакторинг

Проанализируй существующий код и:

1. Найди все `useEffect`, которые выполняют запросы.
2. Замени их на TanStack Query.
3. Найди все ручные состояния:

```ts
loading
error
data
isFetching
```

и замени их на возможности TanStack Query.

---

## Итог

Верни:

1. Новую структуру проекта.
2. Список изменённых файлов.
3. Полный код каждого файла.
4. Причины каждого архитектурного решения.
5. Рекомендации по дальнейшему масштабированию проекта.
6. Возможные проблемы и способы их решения.
7. Код должен быть production-ready и соответствовать лучшим практикам TanStack Query.

# Готовые эндпоинты

Базовый URL: `/api/v1`

## Публичные (без авторизации)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/groups` | Список групп |
| GET | `/groups/:id/lessons` | Расписание группы |
| GET | `/departments` | Телефонный справочник |
| GET | `/contacts` | Контактная информация |
| GET | `/about` | Разделы «Об организации» |
| POST | `/appeals` | Отправить обращение |

## Аутентификация

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/auth/login` | Вход: `{username, password}` → `{accessToken, user}` |
| GET | `/auth/me` | Текущий пользователь (JWT) |

## Админка (JWT + роли)

### Admin
| Метод | Путь | Роль |
|-------|------|------|
| GET·POST | `/users` | admin |
| GET·PUT·DELETE | `/users/:id` | admin |
| GET·POST | `/groups` | admin, methodist |
| GET·PUT·DELETE | `/groups/:id` | admin, methodist |
| GET·POST | `/lessons` | admin, methodist |
| GET·PUT·DELETE | `/lessons/:id` | admin, methodist |
| GET·POST | `/teachers` | admin, methodist |
| GET·PUT·DELETE | `/teachers/:id` | admin, methodist |
| GET·POST | `/classrooms` | admin, methodist |
| GET·PUT·DELETE | `/classrooms/:id` | admin, methodist |
| GET·POST | `/topics` | admin, methodist |
| GET·PUT·DELETE | `/topics/:id` | admin, methodist |
| GET·POST | `/lesson-types` | admin, methodist |
| GET·PUT·DELETE | `/lesson-types/:id` | admin, methodist |
| GET·POST | `/departments` | admin |
| GET·PUT·DELETE | `/departments/:id` | admin |
| PUT | `/contacts` | admin |
| GET·POST | `/about` | admin |
| GET·PUT·DELETE | `/about/:id` | admin |
| GET | `/appeals` | admin |
| PUT | `/appeals/:id/read` | admin |
| DELETE | `/appeals/:id` | admin |

## Формат ошибок

```json
{
  "error": "Сообщение об ошибке",
  "code": 400
}
```
