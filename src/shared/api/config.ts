/**
 * Axios-инстанс с baseURL из env.
 *
 * Интерсептор подкладывает заголовок Authorization с initData в base64.
 * Так бэкенд узнаёт юзера на каждом запросе.
 *
 * Паттерн взят из appss-front/src/shared/api/config.ts.
 */

import axios, { type InternalAxiosRequestConfig } from 'axios'
import { getAuthHeaders } from '@/shared/utils/auth'

export const $api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

$api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const authHeaders = getAuthHeaders()
  Object.entries(authHeaders).forEach(([key, value]) => {
    config.headers.set(key, value)
  })
  return config
})
