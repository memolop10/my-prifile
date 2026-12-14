/**
 * Datos personales y textos de cabecera.
 *
 * Todo el contenido del sitio vive en `src/data/`. Ningún componente lleva
 * texto incrustado: así, añadir una versión en inglés más adelante consiste en
 * envolver estos objetos, no en reescribir la interfaz.
 */

import photo from '@/assets/myprofileImage.jpg'

export type SocialLink = {
  label: string
  href: string
  /** Nombre del icono en `src/components/Icon.tsx`. */
  icon: 'github' | 'linkedin' | 'mail'
}

export const profile = {
  name: 'Guillermo López Vargas',
  role: 'Frontend Developer',
  /** Se muestra como una lista monoespaciada bajo el nombre. */
  stackHeadline: ['React', 'TypeScript', 'JavaScript'],
  yearsOfExperience: 7,
  tagline:
    '7 años construyendo aplicaciones web para banca y seguros.',
  availability: 'Disponible · CDMX o remoto',
  location: 'Ciudad de México, México',
  english: 'Inglés B1',

  summary:
    'Desarrollador Frontend con 7 años de experiencia en React, TypeScript y JavaScript. He trabajado en productos de banca y seguros —BBVA, Scotiabank, ANA Seguros— donde el rendimiento, la accesibilidad y la fiabilidad no son negociables. Me especializo en sistemas de componentes reutilizables, integración de APIs REST y gestión de estado. Hoy integro herramientas de IA al flujo diario para entregar más rápido sin bajar la calidad del código.',

  email: 'inglopezvargas@gmail.com',

  /**
   * Foto de perfil. Se importa desde `src/assets/` para que Vite la incluya en
   * el build con hash de contenido. Si vuelve a ser `null`, el `Avatar` dibuja
   * un marcador con las iniciales en el mismo hueco.
   */
  photo: photo as string | null,
  initials: 'GL',

  /** Coloca el PDF en `public/` con este nombre para que el botón funcione. */
  cvUrl: '/CV-Guillermo-Lopez-Vargas-Frontend-Developer.pdf',

  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/memolop10',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/guillermo-lopez-vargas-872a48139/',
      icon: 'linkedin',
    },
  ] satisfies SocialLink[],
} as const

export const navigation = [
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Stack', href: '#stack' },
  { label: 'IA', href: '#ia' },
  { label: 'Aficiones', href: '#aficiones' },
] as const
