/**
 * Las piezas que el sitio presume accesibles: el encabezado de sección con su
 * `aria-labelledby`, el toggle de tema con su estado anunciado y los enlaces
 * externos del pie.
 */

import { render, screen } from '@testing-library/react'
import { describe, expect, it, beforeEach } from 'vitest'
import { Section } from '@/components/Section'
import { Tag } from '@/components/Tag'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Footer } from '@/components/Footer'
import { profile } from '@/data/profile'

describe('Section', () => {
  it('ata el título a la sección para los lectores de pantalla', () => {
    render(
      <Section id="proyectos" index="02" title="Proyectos">
        <p>contenido</p>
      </Section>,
    )

    // getByRole('region') solo encuentra la sección si tiene nombre accesible.
    const section = screen.getByRole('region', { name: 'Proyectos' })
    expect(section).toHaveAttribute('id', 'proyectos')
    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute(
      'id',
      'proyectos-title',
    )
  })

  it('omite la entradilla cuando no se pasa', () => {
    const { container } = render(
      <Section id="stack" index="03" title="Stack">
        <p>contenido</p>
      </Section>,
    )
    expect(container.querySelector('header p')).toBeNull()
  })
})

describe('Tag', () => {
  it('se renderiza como elemento de lista', () => {
    render(
      <ul>
        <Tag>React</Tag>
      </ul>,
    )
    expect(screen.getByRole('listitem')).toHaveTextContent('React')
  })

  it('distingue visualmente el stack principal', () => {
    render(
      <ul>
        <Tag accent>TypeScript</Tag>
      </ul>,
    )
    expect(screen.getByRole('listitem').className).toContain('text-accent')
  })
})

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = 'dark'
  })

  it('anuncia el estado y la acción, no solo un icono', () => {
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: 'Activar tema claro' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('Footer', () => {
  it('abre los enlaces externos con rel seguro', () => {
    render(<Footer />)

    for (const link of profile.links) {
      const anchor = screen.getByRole('link', { name: link.label })
      expect(anchor).toHaveAttribute('href', link.href)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor.getAttribute('rel')).toContain('noopener')
    }
  })

  it('deja el correo como mailto', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    )
  })
})
