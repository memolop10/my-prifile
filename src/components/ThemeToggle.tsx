import { useTheme } from '@/hooks/useTheme'
import { Icon } from './Icon'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
      className="grid size-9 place-items-center rounded-full border border-border bg-surface text-muted transition-colors hover:text-fg"
    >
      <Icon name={isDark ? 'sun' : 'moon'} className="size-[18px]" />
    </button>
  )
}
