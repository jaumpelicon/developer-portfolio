import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'
const root = document.documentElement

export function setTheme(theme: Theme) {
  root.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    /* armazenamento bloqueado: o tema vale só nesta visita */
  }
}

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify)
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-gold'] })
  return () => observer.disconnect()
}

export const useTheme = () => useSyncExternalStore(subscribe, () => (root.dataset.theme ?? 'dark') as Theme)

/** Muda quando o tema ou o modo dourado mudam, para canvas relerem as variáveis CSS. */
export const usePaletteKey = () => useSyncExternalStore(subscribe, () => `${root.dataset.theme}|${root.dataset.gold}`)

export const cssColor = (name: string) => getComputedStyle(root).getPropertyValue(name).trim()
