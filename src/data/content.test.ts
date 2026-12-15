/**
 * Invariantes del contenido.
 *
 * Todo el sitio se alimenta de `src/data/`, así que el fallo realista no es un
 * componente roto: es una tarjeta sin enlace, un ancla del menú que no existe
 * o un enlace mal escrito. Eso es lo que se comprueba aquí.
 */

import { describe, expect, it } from 'vitest'
import { navigation, profile } from '@/data/profile'
import { education, experience } from '@/data/experience'
import { projects } from '@/data/projects'
import { stack } from '@/data/stack'
import { aiPractices, aiTools } from '@/data/ai'
import { hobbies } from '@/data/hobbies'

/** Los `id` de las secciones que renderiza la página, uno por `<Section>`. */
const sectionIds = ['inicio', 'experiencia', 'proyectos', 'stack', 'ia', 'aficiones']

const isHttps = (url: string) => url.startsWith('https://')

describe('perfil', () => {
  it('apunta el menú a secciones que existen', () => {
    for (const item of navigation) {
      expect(sectionIds).toContain(item.href.replace('#', ''))
    }
  })

  it('enlaza el CV a un PDF servido desde public/', () => {
    expect(profile.cvUrl).toMatch(/^\/.+\.pdf$/)
  })

  it('usa https en todos los enlaces externos', () => {
    for (const link of profile.links) {
      expect(isHttps(link.href), link.href).toBe(true)
    }
  })

  it('mantiene las iniciales en sintonía con el nombre', () => {
    const initials = profile.name
      .split(' ')
      .map((word) => word[0])
      .join('')
    expect(initials.startsWith(profile.initials)).toBe(true)
  })
})

describe('experiencia', () => {
  it('describe cada puesto con logros y stack', () => {
    for (const job of experience) {
      expect(job.highlights.length, job.company).toBeGreaterThan(0)
      expect(job.stack.length, job.company).toBeGreaterThan(0)
      expect(job.period, job.company).not.toBe('')
    }
  })

  it('va de lo más reciente a lo más antiguo', () => {
    // El año final de cada periodo; "Jul – Sep 2026" y "Dic 2023 – Mar 2026".
    const years = experience.map((job) => {
      const matches = job.period.match(/\d{4}/g) ?? []
      return Number(matches.at(-1))
    })
    expect(years).toEqual([...years].sort((a, b) => b - a))
  })

  it('destaca los puestos recientes y pliega los antiguos', () => {
    const featured = experience.filter((job) => job.featured)
    expect(featured.length).toBeGreaterThan(0)
    // Los destacados van primero: la lista plegada se arma con el resto.
    expect(experience.slice(0, featured.length).every((job) => job.featured)).toBe(true)
  })

  it('usa https en los enlaces a los productos', () => {
    for (const job of experience) {
      for (const link of job.links ?? []) {
        expect(isHttps(link.href), `${job.company}: ${link.href}`).toBe(true)
      }
    }
  })

  it('registra la formación con institución', () => {
    for (const item of education) {
      expect(item.title).not.toBe('')
      expect(item.institution).not.toBe('')
    }
  })
})

describe('proyectos', () => {
  it('no repite identificadores', () => {
    const ids = projects.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('enlaza siempre al repositorio, y con https', () => {
    for (const project of projects) {
      expect(isHttps(project.repoUrl), project.name).toBe(true)
      expect(project.repoUrl).toContain('github.com/')
    }
  })

  it('da sitio en vivo a lo que se anuncia como desplegado', () => {
    for (const project of projects) {
      if (project.status === 'live') {
        expect(project.liveUrl, project.name).toBeDefined()
        expect(isHttps(project.liveUrl!), project.name).toBe(true)
      }
    }
  })

  it('sostiene cada proyecto con decisiones técnicas y stack', () => {
    for (const project of projects) {
      expect(project.highlights.length, project.name).toBeGreaterThanOrEqual(2)
      expect(project.stack.length, project.name).toBeGreaterThan(0)
    }
  })
})

describe('stack', () => {
  it('marca un único grupo como principal', () => {
    expect(stack.filter((group) => group.core)).toHaveLength(1)
  })

  it('no repite una tecnología en dos grupos', () => {
    const items = stack.flatMap((group) => group.items)
    expect(new Set(items).size).toBe(items.length)
  })

  it('no deja grupos vacíos', () => {
    for (const group of stack) {
      expect(group.items.length, group.title).toBeGreaterThan(0)
    }
  })
})

describe('IA y aficiones', () => {
  it('nombra las herramientas de IA y describe cada práctica', () => {
    expect(aiTools.length).toBeGreaterThan(0)
    for (const practice of aiPractices) {
      expect(practice.description.length, practice.title).toBeGreaterThan(40)
    }
  })

  it('da a cada afición un color para los dos temas', () => {
    for (const hobby of hobbies) {
      expect(hobby.accent.light, hobby.title).toMatch(/^#[0-9a-f]{6}$/i)
      expect(hobby.accent.dark, hobby.title).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it('no repite identificadores de afición', () => {
    const ids = hobbies.map((hobby) => hobby.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
