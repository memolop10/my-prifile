/**
 * El tema es el único estado persistido del sitio, y el que se nota si falla:
 * un parpadeo al cargar o una preferencia que no sobrevive a la recarga.
 */

import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTheme } from '@/hooks/useTheme'

const root = document.documentElement

beforeEach(() => {
  localStorage.clear()
  root.className = ''
  root.style.colorScheme = ''
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useTheme', () => {
  it('toma el tema que dejó puesto el script de index.html', () => {
    root.classList.add('dark')
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('dark')
  })

  it('arranca en claro si no hay clase dark', () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('light')
  })

  it('alterna la clase de <html> y la guarda', () => {
    root.classList.add('dark')
    const { result } = renderHook(() => useTheme())

    act(() => result.current.toggle())

    expect(result.current.theme).toBe('light')
    expect(root.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('light')

    act(() => result.current.toggle())

    expect(root.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('mantiene color-scheme en sintonía, para scrollbars y controles nativos', () => {
    root.classList.add('dark')
    const { result } = renderHook(() => useTheme())
    expect(root.style.colorScheme).toBe('dark')

    act(() => result.current.toggle())
    expect(root.style.colorScheme).toBe('light')
  })

  it('sigue funcionando si localStorage está bloqueado', () => {
    // Navegación privada o almacenamiento denegado: el tema vive en memoria.
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage denegado')
    })

    const { result } = renderHook(() => useTheme())

    expect(() => act(() => result.current.toggle())).not.toThrow()
    expect(root.classList.contains('dark')).toBe(true)
  })
})
