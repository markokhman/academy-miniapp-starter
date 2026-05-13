/**
 * Инициализация Telegram WebApp SDK.
 *
 * Делает: монтирует initData, viewport, miniApp; биндит CSS-переменные темы;
 * подключает back-кнопку и main-кнопку.
 *
 * Если запущены вне Telegram — подкладывает мок-окружение, чтобы UI работал.
 *
 * Паттерн взят 1-в-1 из appss-front/src/shared/utils/initApp.ts.
 */

import {
  backButton,
  emitEvent,
  init,
  initData,
  mainButton,
  miniApp,
  mockTelegramEnv,
  mountSwipeBehavior,
  mountViewport,
  settingsButton,
  themeParams,
  themeParamsState,
  viewport,
  isTMA,
  type ThemeParams,
} from '@telegram-apps/sdk-react'
import { launchParams } from './launchParams'

export const mountTgApp = async (): Promise<void> => {
  const isMocked = 'is_mocked' in launchParams && launchParams.is_mocked
  const shouldMockEnv =
    isMocked ||
    launchParams.tgWebAppPlatform === 'macos' ||
    launchParams.tgWebAppPlatform === 'web'

  if (shouldMockEnv) {
    let firstThemeSent = false
    mockTelegramEnv({
      onEvent(event, next) {
        if (event[0] === 'web_app_request_theme') {
          let tp: ThemeParams = {}
          if (firstThemeSent) {
            tp = themeParamsState()
          } else {
            firstThemeSent = true
            tp = launchParams.tgWebAppThemeParams
          }
          return emitEvent('theme_changed', { theme_params: tp })
        }

        if (event[0] === 'web_app_request_safe_area') {
          return emitEvent('safe_area_changed', {
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
          })
        }
        next()
      },
    })
  }

  if (isMocked) {
    const root = document.documentElement
    const theme = launchParams.tgWebAppThemeParams
    Object.entries(theme).forEach(([key, value]) => {
      const cssVarName = `--tg-theme-${key.replace(/_/g, '-')}`
      root.style.setProperty(cssVarName, value)
    })
    root.style.setProperty('--tg-viewport-height', '100vh')
    root.style.setProperty('--tg-viewport-stable-height', '100vh')
  }

  if (isTMA()) {
    init({ acceptCustomStyles: true })

    if (!miniApp.isMounted()) {
      miniApp.mount().then(() => miniApp.bindCssVars())
    }

    if (!viewport.isMounted()) {
      viewport.mount().then(() => viewport.bindCssVars())
    }

    const interval = setInterval(() => {
      if (themeParams.isMounted()) {
        themeParams.bindCssVars()
        clearInterval(interval)
      }
    }, 200)

    try {
      try {
        mountSwipeBehavior()
      } catch (e) {
        console.log(e)
      }
      try {
        mountViewport()
      } catch (e) {
        console.log(e)
      }

      initData.restore()
      backButton.mount()
      mainButton.mount()
      settingsButton.mount()
    } catch (e) {
      console.log('mountTgApp error', e)
    }
  }
}
