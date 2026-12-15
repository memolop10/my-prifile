import { describe, expect, it } from 'vitest'
import { cn, reveal } from '@/lib/utils'

describe('cn', () => {
  it('une las clases con un espacio', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('descarta los valores vacíos de las condicionales', () => {
    // El patrón real de uso: cn('base', activo && 'extra', className)
    expect(cn('base', false, null, undefined, 'extra')).toBe('base extra')
  })

  it('devuelve una cadena vacía cuando no queda nada', () => {
    expect(cn(false, undefined)).toBe('')
  })
})

describe('reveal', () => {
  it('no añade retraso en el primer escalón', () => {
    expect(reveal()).toBe('reveal')
    expect(reveal(1)).toBe('reveal')
  })

  it('escalona los siguientes con su propia clase', () => {
    expect(reveal(2)).toBe('reveal reveal-2')
    expect(reveal(3)).toBe('reveal reveal-3')
  })
})
