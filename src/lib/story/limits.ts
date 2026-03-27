// Lógica de límites para usuarios anónimos (V1, localStorage)
export const canCreateAnonymousStory = (): boolean => {
  try {
    const key = `story_count_${new Date().toISOString().slice(0,10)}`
    const v = localStorage.getItem(key)
    const count = v ? parseInt(v, 10) : 0
    return count < 2
  } catch {
    // En entornos sin localStorage (SSR), permitir temporalmente
    return true
  }
}

export const incrementAnonymousStoryCount = (): void => {
  try {
    const key = `story_count_${new Date().toISOString().slice(0,10)}`
    const v = localStorage.getItem(key)
    const count = v ? parseInt(v, 10) : 0
    localStorage.setItem(key, String(count + 1))
  } catch {
    // ignorar fallos de almacenamiento local
  }
}
