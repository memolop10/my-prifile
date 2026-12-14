import type { CSSProperties } from 'react'
import { hobbies } from '@/data/hobbies'
import { Section } from '@/components/Section'
import { cn, reveal } from '@/lib/utils'

/**
 * Aficiones.
 *
 * Va al final a propósito: primero experiencia, stack e IA: cuando alguien
 * llega hasta aquí ya tiene el criterio técnico y esto suma contexto en vez
 * de competir por la atención.
 *
 * Cada tarjeta inyecta su acento como variables CSS y `index.css` resuelve
 * `--hobby` según el tema. La animación la pone `motion.css`: el lavado de
 * color termina antes de que el texto empiece a subir, así el acento ya está
 * puesto cuando se lee la tarjeta.
 */
export function Hobbies() {
  return (
    <Section
      id="aficiones"
      index="05"
      title="Fuera del código"
      intro="Lo que hago cuando cierro el editor. Está aquí porque un stack lo puede repetir cualquiera; esto no."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {hobbies.map((hobby, index) => (
          <article
            key={hobby.id}
            style={
              {
                '--hobby-light': hobby.accent.light,
                '--hobby-dark': hobby.accent.dark,
              } as CSSProperties
            }
            className={cn(
              'hobby relative isolate overflow-hidden rounded-2xl border border-border bg-surface p-6',
              reveal(((index % 3) + 1) as 1 | 2 | 3),
            )}
          >
            {/* Capa de color: entra antes que el contenido. */}
            <div
              aria-hidden="true"
              className="hobby-wash pointer-events-none absolute inset-0 -z-10"
            />

            {/* Floreo único de la sección. */}
            {hobby.effect === 'scan' && (
              <div
                aria-hidden="true"
                className="hobby-scan pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 opacity-0"
              />
            )}

            <p className="font-mono text-xs tracking-wide text-[var(--hobby)]">
              {hobby.eyebrow}
            </p>

            <span
              aria-hidden="true"
              className="hobby-rule mt-3 block h-px w-12 bg-[var(--hobby)]"
            />

            <h3 className="mt-5 text-xl font-semibold tracking-tight">
              {hobby.title}
            </h3>

            <p className="mt-3 text-pretty text-muted leading-relaxed">
              {hobby.line}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {hobby.items.map((item) => (
                <li
                  key={item}
                  className="hobby-chip rounded-full border px-3 py-1 font-mono text-xs whitespace-nowrap"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
