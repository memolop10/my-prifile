import { experience } from '@/data/experience'
import { Section } from '@/components/Section'
import { Icon } from '@/components/Icon'
import { Tag } from '@/components/Tag'
import { cn, reveal } from '@/lib/utils'

const featured = experience.filter((job) => job.featured)
const previous = experience.filter((job) => !job.featured)

export function Experience() {
  return (
    <Section
      id="experiencia"
      index="01"
      title="Experiencia"
      intro="Siete años en producto financiero: banca, seguros y fintech. Por confidencialidad no puedo mostrar capturas de estas aplicaciones, así que cuento qué construí y con qué decisiones técnicas."
    >
      <ol className="relative space-y-14 border-l border-border pl-7 sm:pl-9">
        {featured.map((job, index) => (
          <li
            key={`${job.company}-${job.period}`}
            className={cn('relative', reveal(((index % 3) + 1) as 1 | 2 | 3))}
          >
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[calc(1.75rem+4.5px)] size-2 rounded-full bg-accent ring-4 ring-bg sm:-left-[calc(2.25rem+4.5px)]"
            />

            <p className="font-mono text-xs tracking-wide text-accent">
              {job.period}
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              {job.role}
              <span className="text-muted"> · </span>
              {job.company}
              {job.client && (
                <span className="text-muted"> para {job.client}</span>
              )}
            </h3>

            {job.contract && (
              <p className="mt-1 text-sm text-muted">{job.contract}</p>
            )}

            {job.links && (
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {job.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                      <Icon name="external" className="size-3.5" />
                      <span className="sr-only">
                        (abre en una pestaña nueva)
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <ul className="mt-4 space-y-2.5">
              {job.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-pretty text-muted leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] size-1 shrink-0 rounded-full bg-border"
                  />
                  {highlight}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {job.stack.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className={cn('mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-8', reveal())}>
        <h3 className="font-mono text-sm text-muted">Experiencia previa</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {previous.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border/70 pb-3"
            >
              <span className="font-medium">
                {job.links?.[0] ? (
                  <a
                    href={job.links[0].href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-baseline gap-1.5 transition-colors hover:text-accent"
                  >
                    {job.company}
                    <Icon name="external" className="size-3.5 self-center" />
                    <span className="sr-only">(abre en una pestaña nueva)</span>
                  </a>
                ) : (
                  job.company
                )}
                <span className="font-normal text-muted"> · {job.role}</span>
              </span>
              <span className="font-mono text-xs whitespace-nowrap text-muted">
                {job.period}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
