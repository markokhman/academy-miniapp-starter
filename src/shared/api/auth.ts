/**
 * Авторизация юзера через initData.
 *
 * Запрос делается с заголовком Authorization (см. config.ts).
 * Бэкенд:
 *   1. Декодирует Authorization из base64.
 *   2. Парсит initData.
 *   3. Проверяет HMAC-подпись через BOT_TOKEN.
 *   4. Возвращает профиль (или 401).
 */

import { $api } from './config'
import type { IUser } from '@/shared/types/user'

export const verifyAuth = async (): Promise<IUser> => {
  const { data } = await $api.post<{ data: IUser }>('/api/auth/verify')
  return data.data
}
