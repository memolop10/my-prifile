/**
 * Aficiones.
 *
 * Deliberadamente sin logos ni escudos: son marcas registradas, y media
 * docena de identidades ajenas juntas se ven como ruido. Cada afición se
 * reconoce por su color y por una línea con voz propia, no por un logotipo.
 *
 * `accent` trae las dos variantes porque el sitio tiene tema claro y oscuro.
 * Los valores claros están oscurecidos respecto al color "oficial" para
 * mantener contraste AA sobre `--c-surface` en claro.
 */

export type Hobby = {
  id: string
  /** Etiqueta monoespaciada sobre el título. */
  eyebrow: string
  title: string
  /** Una frase, en primera persona. Es lo que evita que suene a lista. */
  line: string
  items: string[]
  accent: { light: string; dark: string }
  /** Único floreo de la sección: una línea de barrido al entrar. */
  effect?: 'scan'
}

export const hobbies: Hobby[] = [
  {
    id: 'futbol',
    eyebrow: 'Cancha',
    title: 'Fútbol',
    line: 'El único de esta sección que además practico. Lo demás se ve; esto se juega, cada fin de semana.',
    items: ['Soccer los fines de semana', 'Liverpool FC'],
    accent: { light: '#C8102E', dark: '#F04A63' },
  },
  {
    id: 'videojuegos',
    eyebrow: 'Partida',
    title: 'Videojuegos',
    line: 'Tres sagas que llevo siguiendo más de veinte años. Las dos primeras me delatan: soy de Xbox.',
    items: ['Halo', 'Gears of War', 'Resident Evil'],
    accent: { light: '#157A4F', dark: '#3FD08A' },
    effect: 'scan',
  },
  {
    id: 'musica',
    eyebrow: 'En repetición',
    title: 'Rock, metal y punk',
    line: 'Lo que suena mientras programo. De Linkin Park, la etapa de Chester: esa es la que me marcó.',
    items: ['AFI', 'Linkin Park', 'Queen'],
    accent: { light: '#6D28D9', dark: '#A98BFF' },
  },
  {
    id: 'nfl',
    eyebrow: 'Domingos',
    title: 'NFL',
    line: 'Denver Broncos. Temporada larga y paciencia obligatoria, que para eso también sirve el oficio.',
    items: ['Denver Broncos'],
    accent: { light: '#C2410C', dark: '#FF8A3D' },
  },
]
