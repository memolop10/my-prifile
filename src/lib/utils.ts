/** Une clases ignorando valores vacíos, sin dependencias. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Clases de la animación de aparición al entrar en viewport.
 * `step` escalona elementos consecutivos de una lista (1 = sin retraso).
 */
export function reveal(step: 1 | 2 | 3 = 1) {
  return step === 1 ? 'reveal' : `reveal reveal-${step}`
}
