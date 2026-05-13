import { useContext } from 'react'
import { UserContext } from '@/providers/UserProvider'
import type { IUser } from '@/shared/types/user'

/**
 * Достаёт текущего юзера из контекста. UserProvider гарантирует, что
 * к моменту вызова useUser юзер уже авторизован (если нет — UI рендерит ошибку).
 */
export const useUser = (): IUser => {
  const user = useContext(UserContext)
  if (!user) {
    throw new Error('useUser must be used inside UserProvider')
  }
  return user
}
