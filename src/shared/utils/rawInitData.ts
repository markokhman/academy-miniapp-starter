/**
 * Сырая строка initData (то, что Telegram прислал, нерасшифрованная).
 *
 * Именно её мы отправляем на бэкенд — он сверит её HMAC с BOT_TOKEN.
 */

import { retrieveRawInitData } from '@telegram-apps/sdk-react'
import { token } from './launchParams'

export let initDataRaw = ''

try {
  initDataRaw = retrieveRawInitData() ?? ''
} catch (error) {
  // Запущены вне Telegram: используем dev-токен, если задан
  initDataRaw = token ? atob(import.meta.env.VITE_LOCAL_TOKEN) : ''
  console.warn('Не удалось получить raw initData:', error)
}
