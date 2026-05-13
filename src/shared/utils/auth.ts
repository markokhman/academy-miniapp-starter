/**
 * Заголовок авторизации для запросов на бэкенд.
 *
 * Передаём сырую initData, закодированную в base64, в заголовке Authorization.
 * Бэкенд декодирует, проверит HMAC по BOT_TOKEN, и если ок — авторизует юзера.
 */

import { initDataRaw } from './rawInitData'

export function getAuthHeaders(): Record<string, string> {
  if (!initDataRaw) {
    return {}
  }
  return {
    Authorization: btoa(initDataRaw),
  }
}
