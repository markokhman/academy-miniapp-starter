/**
 * Получаем параметры запуска от Telegram.
 *
 * В Telegram-клиенте все нужные данные приходят в URL. SDK их парсит.
 * Если же мы запущены в обычном браузере (DEV) — подкладываем мок-юзера,
 * чтобы код работал.
 */

import {
  parseInitDataQuery,
  retrieveLaunchParams,
  type InitData,
  type RetrieveLPResult,
} from '@telegram-apps/sdk-react'

const LIGHT_THEME = {
  bg_color: '#ffffff',
  text_color: '#000000',
  hint_color: '#999999',
  link_color: '#2481cc',
  button_color: '#2481cc',
  button_text_color: '#ffffff',
  secondary_bg_color: '#efeff3',
  header_bg_color: '#efeff3',
  accent_text_color: '#2481cc',
  section_bg_color: '#ffffff',
  section_header_text_color: '#6d6d71',
  subtitle_text_color: '#999999',
  destructive_text_color: '#ff3b30',
  section_separator_color: '#eaeaea',
  bottom_bar_bg_color: '#e4e4e4',
} as Record<string, `#${string}`>

// Локальный токен — закодированная в base64 строка initData. Только для DEV.
export const token = import.meta.env.DEV
  ? import.meta.env.VITE_LOCAL_TOKEN
  : undefined

let initDataRaw: InitData | null = null

if (token) {
  initDataRaw = parseInitDataQuery(atob(token))
}

const getMockLaunchParams = (): RetrieveLPResult => ({
  tgWebAppPlatform: 'web' as const,
  tgWebAppVersion: '7.0',
  tgWebAppThemeParams: LIGHT_THEME,
  tgWebAppData: {
    user: (initDataRaw?.user as never) ?? {
      id: 123456789,
      first_name: 'Dev',
      last_name: 'User',
      username: 'devuser',
      language_code: 'ru',
      is_premium: false,
      allows_write_to_pm: true,
    },
    auth_date: new Date(),
    signature: 'mock_signature',
    hash: 'mock_hash',
    query_id: 'mock_query_id',
  },
  tgWebAppStartParam: undefined,
  tgWebAppShowSettings: false,
  tgWebAppBotInline: false,
  is_mocked: true,
})

let launchParamsInstance: RetrieveLPResult & { is_mocked?: boolean }

try {
  launchParamsInstance = retrieveLaunchParams()
} catch {
  console.warn('Запущено вне Telegram, используем mock launch params')
  launchParamsInstance = getMockLaunchParams()
}

export const launchParams = launchParamsInstance
