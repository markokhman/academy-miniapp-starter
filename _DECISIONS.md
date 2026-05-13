# Решения и откуда взято

## Стек

Взят 1-в-1 из `appss-front`:
- React 18.3.1
- Vite 5.2.11
- @telegram-apps/sdk-react 3.1.1 (pinned)
- @tanstack/react-query 5.36.0
- axios 1.6.8
- styled-components 6.1.11

В отличие от appss-front, я **не тащил**:
- @tonconnect/ui-react — TON-кошельки нужны не всем.
- i18next — для hello-world не критично.
- mixpanel/posthog — аналитика добавится позже.
- gh-pages, storybook, vitest — лишний шум.

Если ученику понадобится — поставит руками за минуту.

## Авторизация (центральная фишка)

Скопировал паттерн appss-front как есть, потому что он работает в проде и проверен:

1. `mountTgApp()` (initApp.ts) монтирует SDK + поддерживает mock-окружение для DEV.
2. `launchParams.ts` парсит параметры запуска, в DEV подкладывает мок.
3. `rawInitData.ts` достаёт сырую строку (это то что отправляем на бэк).
4. `auth.ts.getAuthHeaders()` — кодирует initData в base64 → Authorization.
5. `config.ts` (axios) — интерсептор добавляет заголовок к каждому запросу.
6. `UserProvider` — на маунте дёргает `/api/auth/verify`, ставит юзера в контекст.

Точка вызова: `App.tsx` → `mountTgApp()` ДО рендера, потом провайдеры.

## Структура (FSD-light)

В оригинале appss-front — полноценный FSD с `entity/`, `features/`, `pages/`, `shared/`, `providers/`. Я оставил тот же скелет, но без `features/` и `entity/` (создадутся по мере роста).

## QueryProvider — взят из оригинала

QueryClient с retry-логикой 401/404 — не retry, прочие — 3 раза. Чтобы ученик не получал бесконечные ретраи на dead-API.

## Eruda

Сохранил eruda как в оригинале — мобильная console для отладки в Telegram. Включается в DEV или через `?eruda=1` в URL.

## Что подтвердить у Марка

- Согласен ли с FSD-light структурой (без features/entity на старте)? Альтернатива — оставить как у appss-front, но это избыточно для hello-world.
- ESLint-конфиг — пока без `.eslintrc`. Если важно — можно скопировать с appss-front (там сложная цепочка react-app + import + storybook). Для академии — overkill?
- Нужен ли `<TonConnectUIProvider>`? Для TG-апа без блокчейна — нет, но appss-front его использует.
- Зашли ли `styled-components` или хотим перейти на CSS-modules / tailwind на новых проектах?

## Тонкие места

1. **initDataRaw — это пустая строка в браузере без VITE_LOCAL_TOKEN.** Тогда бэкенд вернёт 401, и UserProvider покажет ошибку. Это норма — ученик сразу видит, в чём проблема.

2. **`type` from @telegram-apps/sdk-react — версии 3.1.1 vs новее.** Зафиксировал 3.1.1 как в appss-front, чтобы API не разъехался.

3. **`btoa(initDataRaw)` — это base64-кодирование строки.** На бэке делается base64-decode. Подпись проверяется на расшифрованной строке, BOT_TOKEN — общий между ботом и бэком.
