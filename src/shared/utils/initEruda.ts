/**
 * Eruda — мобильная dev-консоль. Полезно для отладки миниапки в Telegram на телефоне.
 * Включается только если в URL присутствует ?eruda=1 или в DEV-режиме.
 */

import eruda from 'eruda'

export const initEruda = (): void => {
  const shouldInit =
    import.meta.env.DEV ||
    new URLSearchParams(window.location.search).has('eruda')

  if (shouldInit) {
    eruda.init()
  }
}
