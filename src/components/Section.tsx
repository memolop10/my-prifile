import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-5xl px-6 sm:px-8', className)}>
      {children}
    </div>
  )
}

type SectionProps = {
  id: string
  /** Número de sección, en monoespaciada, a la izquierda del título. */
  index: string
  title: string
  /** Frase corta bajo el título. */
  intro?: string
  children: ReactNode
  className?: string
}

export function Section({
  id,
  index,
  title,
  intro,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('scroll-mt-24 py-24 sm:py-32', className)}
    >
      <Container>
        <header className="reveal mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-sm text-accent">{index}</span>
            <span aria-hidden="true" className="h-px w-10 bg-border" />
          </div>
          <h2
            id={`${id}-title`}
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 text-pretty text-muted leading-relaxed">
              {intro}
            </p>
          )}
        </header>
        {children}
      </Container>
    </section>
  )
}
