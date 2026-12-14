import { aiIntro, aiPractices, aiTools } from '@/data/ai'
import { Section } from '@/components/Section'
import { Icon } from '@/components/Icon'
import { cn, reveal } from '@/lib/utils'

export function AIWorkflow() {
  return (
    <Section
      id="ia"
      index="04"
      title="IA en mi flujo de trabajo"
      intro={aiIntro}
    >
      <div className={cn('mb-8 flex flex-wrap items-center gap-3', reveal())}>
        <span className="flex items-center gap-2 font-mono text-sm text-accent">
          <Icon name="sparkles" className="size-4" />
          Herramientas
        </span>
        <ul className="flex flex-wrap gap-2">
          {aiTools.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {aiPractices.map((practice, index) => (
          <article
            key={practice.title}
            className={cn(
              'rounded-2xl border border-border bg-surface p-6',
              reveal(((index % 3) + 1) as 1 | 2 | 3),
            )}
          >
            <h3 className="font-medium tracking-tight">{practice.title}</h3>
            <p className="mt-3 text-pretty text-sm text-muted leading-relaxed">
              {practice.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}
