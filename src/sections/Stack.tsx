import { stack } from '@/data/stack'
import { Section } from '@/components/Section'
import { Tag } from '@/components/Tag'
import { cn, reveal } from '@/lib/utils'

export function Stack() {
  return (
    <Section
      id="stack"
      index="03"
      title="Stack"
      intro="Herramientas con las que trabajo a diario. El foco está en frontend; lo demás es el alcance que me permite moverme por el resto de la aplicación sin depender de nadie."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {stack.map((group, index) => (
          <div
            key={group.title}
            className={cn(
              'rounded-2xl border p-6 transition-colors',
              group.core
                ? 'border-accent/30 bg-accent-soft sm:col-span-2'
                : 'border-border bg-surface',
              reveal(((index % 3) + 1) as 1 | 2 | 3),
            )}
          >
            <h3
              className={cn(
                'font-mono text-sm',
                group.core ? 'text-accent' : 'text-muted',
              )}
            >
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item} accent={group.core}>
                  {item}
                </Tag>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
