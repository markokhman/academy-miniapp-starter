# Academy Miniapp Starter

> Telegram-миниапка на **React + Vite + TS** с готовой авторизацией через initData. Один из трёх связанных репозиториев Vibe Coding Academy — поднимаются вместе.

## Связка из трёх репо

Telegram-приложение в нашем стеке = три отдельных сервиса, общающиеся по HTTP. Поднимать нужно **все три**.

| Репозиторий | Что это | Стек |
|---|---|---|
| 🤖 [academy-bot-starter](https://github.com/markokhman/academy-bot-starter) | Telegram-бот, точка входа в продукт | Python + aiogram |
| 📱 **academy-miniapp-starter** ← *ты здесь* | Миниапка, основной UI | React + Vite + TS |
| 🔌 [academy-backend-starter](https://github.com/markokhman/academy-backend-starter) | API, бизнес-логика, БД | FastAPI + Postgres |

---

## Архитектура связки

```
                   ┌─────────────┐
                   │   Telegram   │
                   └──────┬──────┘
                          │ long-poll (бот) / initData (миниап)
              ┌───────────┼───────────────┐
              ▼                           ▼
      ┌──────────────┐            ┌──────────────┐
      │     bot      │            │   miniapp    │
      │ (Python)     │            │ (этот репо)  │
      └──────┬───────┘            └──────┬───────┘
             │                           │
             │  HTTP                     │ HTTP (Authorization: initData)
             │  (push events)            │
             ▼                           ▼
             └──────────────► backend ◄──┘
                              (FastAPI)
                                  │
                                  ▼
                            PostgreSQL
```

Этот репо отвечает за:
- UI миниапки внутри Telegram.
- Авторизацию пользователя через Telegram WebApp `initData`.
- Запросы к бэкенду за бизнес-логикой и данными.

---

## Зачем эта болванка

Главная ценность — **готовая авторизация миниапки через initData**.

Поток:
1. Миниапка получает `initData` от Telegram (подписанный HMAC от `BOT_TOKEN`).
2. Шлёт его на бэкенд (`/api/auth/verify`) в заголовке.
3. Бэкенд проверяет подпись, регистрирует/находит юзера, возвращает профиль.
4. Миниапка показывает имя.

Без болванки ученик утонет в комбинации `@telegram-apps/sdk-react`, axios-интерсепторов, mock-режима для разработки в браузере и парсинга initData. Здесь это уже сделано и работает.

---

## Что внутри

- React 18 + Vite 5 + TypeScript.
- `@telegram-apps/sdk-react@3.1.1` — официальный SDK для миниапок.
- `tanstack-query` + axios для запросов.
- `styled-components` для стилей ($-префикс для transient props).
- FSD-light архитектура: `pages/providers/shared` (фичи и сущности появятся по мере роста).
- DEV-режим без Telegram: в браузере подставляется mock-юзер, бэкенд верит на mock-hash при `ENVIRONMENT=development`.

---

## Quickstart (вся связка из трёх репо)

Перед запуском нужны: Python 3.11, Node 20+, Docker (для Postgres), [ngrok](https://ngrok.com).

1. **Создай бота** в [@BotFather](https://t.me/BotFather), скопируй `BOT_TOKEN`.
2. **Backend** (другой репо): подними Postgres + миграции + API на `:8000`.
3. **Bot** (другой репо): `python src/main.py` — long-poll стартует.
4. **Miniapp** (этот репо): см. ниже.
5. **Ngrok**: `ngrok http 3000` → получи HTTPS-URL.
6. В **@BotFather** → Menu Button → вставь ngrok-URL.
7. Открой бота → `/start` → нажми кнопку → миниапка откроется, авторизуется через бэкенд, покажет твоё имя.

---

## Quickstart (только этот репо)

```bash
# 1. Зависимости
pnpm install   # или npm install

# 2. Конфиг
cp .env.example .env
# В .env укажи VITE_API_URL (URL бэкенда: http://localhost:8000 для локалки)

# 3. Запуск
pnpm dev
```

Откроется на `http://localhost:3000`. В **обычном браузере** увидишь mock-юзера — это нормально, нужно для разработки без TG.

Чтобы открыть **через Telegram**:

```bash
# в отдельном терминале
ngrok http 3000
```

Скопируй HTTPS-URL → @BotFather → Menu Button → вставь URL. Открой бота, кнопка миниапки внизу.

---

## Структура

```
src/
├── main.tsx                      # точка входа React
├── App.tsx                       # корневой компонент + провайдеры
├── pages/
│   └── Home/Home.tsx             # главная страница
├── providers/
│   ├── QueryProvider.tsx         # tanstack-query
│   └── UserProvider/             # контекст текущего пользователя
└── shared/
    ├── api/                      # axios-инстанс + endpoints
    ├── hooks/useUser.ts
    ├── utils/                    # auth, initApp, launchParams
    ├── types/                    # типы из бэкенда
    └── constants/queries.ts      # ключи react-query
```

---

## Три окружения

Болванка написана с учётом трёх окружений академии:

| Окружение | Назначение | Бэкенд | Хостинг миниапки |
|---|---|---|---|
| `dev` | Локально, эксперименты | `http://localhost:8000` | `pnpm dev` + ngrok |
| `beta` | 30-60 тестеров | URL Railway/Fly | Vercel |
| `public` | Прод, все пользователи | URL Railway/Fly | Vercel |

В `.env` указываешь `VITE_ENVIRONMENT=dev` (или `beta`/`public`) + `VITE_API_URL`. Mock-юзер работает только в `dev`.

Подробный концепт — в `concepts/environments.md` репозитория академии. Этот же файл — методический материал, который кидаешь в Claude/Cursor, когда добавляешь фичу, чтобы AI учитывал окружения.

---

## Ключевые архитектурные решения

- **FSD-light, без `features/` и `entity/` на старте** — добавятся по мере роста.
- **Авторизация через axios-интерсептор** — `src/shared/api/config.ts` добавляет `Authorization: tma <initDataRaw>` ко всем запросам.
- **Mock-режим в DEV** — `mockTelegramEnv` подставляет тестового юзера, миниапка работает в обычном браузере. На бэке `ENVIRONMENT=development` пропускает проверку для mock-hash.
- **Никакого `any` в TypeScript** — это правило закреплено в `.cursorrules`. Использую `as never` для строгих типов SDK.
- **styled-components с `$` для transient props** — `<Box $isActive>` не пробрасывает `isActive` в DOM.

Подробности — в `_DECISIONS.md`.

---

## Для Claude / Cursor

Правила проекта — в `.cursorrules`. Там стиль кода (FSD-light, именования, `useMemo`/`useCallback`, запрет `any`, `switch(true)` вместо ифов), как добавлять новые страницы и провайдеры.

Если ты — агент и делаешь фичу, требующую изменений на бэкенде или в боте — открывай соседние репо (см. шапку).

---

## Деплой

В команде APPSS миниапка деплоится на Selectel и DigitalOcean (Docker). Для академии самый простой путь — **Vercel**:

1. `vercel.json` в комплекте.
2. Пушь репо на GitHub.
3. Импорт в Vercel, добавляешь `VITE_API_URL` в env-переменные. Готово.

Альтернатива — GitHub Pages (`pnpm deploy`), удобно для тестов.

## Что доделать перед продом

- Закрыть DEV-mock проверкой ENV (`ENVIRONMENT=dev` only — в beta/public mock отключён).
- ESLint + Prettier (намеренно не положены — лишний шум на старте).
- TonConnect, i18n, аналитика (mixpanel / posthog) — если нужно.
- Закоммитить `pnpm-lock.yaml` после первого успешного `pnpm install`.

---

## Часть программы

Стартовая болванка для академии. На **Коле 2** ученик с неё стартует и поднимает миниап локально (`ENVIRONMENT=dev`, через `pnpm dev` и ngrok). Дальше развивает поверх — отдельных болванок на каждый кол нет.
