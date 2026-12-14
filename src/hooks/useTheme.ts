import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/**
 * Tema claro/oscuro persistido en localStorage.
 *
 * El valor inicial lo decide el script en línea de `index.html`, que corre
 * antes del primer pintado; aquí solo se lee la clase que ya dejó puesta para
 * no provocar un parpadeo ni una discordancia en la hidratación.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    // Mantiene en sintonía los controles nativos (scrollbars, formularios).
    root.style.colorScheme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Modo privado o almacenamiento bloqueado: el tema vive solo en memoria.
    }
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle }
}
