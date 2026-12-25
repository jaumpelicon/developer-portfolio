import { useSyncExternalStore } from 'react'

export const achievements = ['explorer', 'dot', 'curator', 'polyglot', 'daynight', 'contact'] as const
export type Achievement = (typeof achievements)[number]

const KEY = 'achievements'

function load(): Achievement[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return achievements.filter((id) => Array.isArray(saved) && saved.includes(id))
  } catch {
    return []
  }
}

let unlocked = load()
const listeners = new Set<() => void>()
const applyGold = () => {
  document.documentElement.toggleAttribute('data-gold', unlocked.length === achievements.length)
}
applyGold()

export function unlock(id: Achievement) {
  if (unlocked.includes(id)) return
  unlocked = [...unlocked, id]
  try {
    localStorage.setItem(KEY, JSON.stringify(unlocked))
  } catch {
    /* armazenamento bloqueado: o progresso vale só nesta visita */
  }
  applyGold()
  listeners.forEach((listener) => listener())
}

export const useUnlocked = () =>
  useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => unlocked,
  )

export async function celebrate(x = 0.5, y = 0.6) {
  const { default: confetti } = await import('canvas-confetti')
  const css = getComputedStyle(document.documentElement)
  void confetti({
    particleCount: 70,
    spread: 80,
    startVelocity: 32,
    origin: { x, y },
    colors: ['--accent', '--accent-2', '--accent-3'].map((name) => css.getPropertyValue(name).trim()),
    disableForReducedMotion: true,
  })
}
