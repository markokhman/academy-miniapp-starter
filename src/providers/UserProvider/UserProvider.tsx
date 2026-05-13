import { type FC, type PropsWithChildren } from 'react'
import { useQuery } from '@tanstack/react-query'
import { verifyAuth } from '@/shared/api/auth'
import { AppQueries } from '@/shared/constants/queries'
import { UserContext } from './userContext'

/**
 * UserProvider — корневой провайдер аутентификации.
 *
 * Что делает:
 * 1. На маунте дёргает POST /api/auth/verify с initData в заголовке.
 * 2. Бэкенд проверяет HMAC-подпись initData по BOT_TOKEN.
 * 3. Если подпись валидна — возвращает профиль юзера.
 * 4. Профиль попадает в UserContext.
 *
 * Все остальные компоненты используют useUser() для доступа к юзеру.
 */
export const UserProvider: FC<PropsWithChildren> = ({ children }) => {
  const { data: user, isLoading, error } = useQuery({
    queryKey: [AppQueries.AuthVerify],
    queryFn: verifyAuth,
  })

  if (isLoading) {
    return <div style={{ padding: 24 }}>Авторизуемся…</div>
  }

  if (error || !user) {
    return (
      <div style={{ padding: 24, color: 'crimson' }}>
        Не удалось авторизоваться. Открой миниапку через Telegram-бота.
        <br />
        <code style={{ fontSize: 12 }}>{(error as Error)?.message}</code>
      </div>
    )
  }

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}
