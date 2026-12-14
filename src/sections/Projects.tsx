import { projects, projectsIntro } from '@/data/projects'
import { Section } from '@/components/Section'
import { Icon } from '@/components/Icon'
import { Tag } from '@/components/Tag'
import { cn, reveal } from '@/lib/utils'

export function Projects() {
  return (
    <Section id="proyectos" index="02" title="Proyectos" intro={projectsIntro}>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => {
          /* Con un número impar de proyectos el último se queda solo en su
             fila: ocupa las dos columnas para no dejar medio hueco vacío. */
          const isLastAlone =
            projects.length % 2 === 1 && index === projects.length - 1

          return (
            <article
              key={project.id}
              aria-labelledby={`${project.id}-title`}
              className={cn(
                'flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 sm:p-8',
                isLastAlone && 'lg:col-span-2',
                reveal(((index % 3) + 1) as 1 | 2 | 3),
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs tracking-wide text-accent">
                  {project.eyebrow}
                </p>
                {project.status === 'wip' && (
                  <p className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[0.7rem] text-muted">
                    En construcción
                  </p>
                )}
              </div>

              <h3
                id={`${project.id}-title`}
                className="mt-3 text-xl font-semibold tracking-tight"
              >
                {project.name}
              </h3>

              <p
                className={cn(
                  'mt-3 text-pretty text-muted leading-relaxed',
                  /* A ancho completo la línea se iría a 90 caracteres. */
                  isLastAlone && 'lg:max-w-2xl',
                )}
              >
                {project.summary}
              </p>

              <ul
                className={cn(
                  'mt-5 grid gap-2.5',
                  isLastAlone && 'lg:grid-cols-2 lg:gap-x-10',
                )}
              >
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-pretty text-sm text-muted leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.65em] size-1 shrink-0 rounded-full bg-border"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              {/* `mt-auto` alinea stack y enlaces al pie de las tarjetas que
                  comparten fila, aunque una tenga más texto que la otra. */}
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {project.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
                  >
                    Ver el sitio
                    <Icon name="external" className="size-4" />
                    <span className="sr-only">
                      ({project.name}, abre en una pestaña nueva)
                    </span>
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  <Icon name="github" className="size-4" />
                  Código
                  <span className="sr-only">
                    de {project.name} en GitHub, abre en una pestaña nueva
                  </span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
