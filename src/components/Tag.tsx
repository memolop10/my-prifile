import { cn } from '@/lib/utils'

type TagProps = {
  children: string
  /** Variante destacada para el stack principal. */
  accent?: boolean
  className?: string
}

export function Tag({ children, accent = false, className }: TagProps) {
  return (
    <li
      className={cn(
        'rounded-full border px-3 py-1 font-mono text-xs whitespace-nowrap transition-colors',
        accent
          ? 'border-accent/35 bg-accent-soft text-accent'
          : 'border-border bg-surface text-muted hover:text-fg',
        className,
      )}
    >
      {children}
    </li>
  )
}
