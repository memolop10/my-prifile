import { navigation, profile } from '@/data/profile'
import { Container } from './Section'
import { Icon } from './Icon'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-border/70 bg-bg/75 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-6">
          <a
            href="#inicio"
            className="font-mono text-sm font-medium tracking-tight"
          >
            {profile.initials}
            <span className="text-accent">.</span>
          </a>

          <nav aria-label="Secciones" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.cvUrl}
              download
              className="flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-accent/40 hover:text-fg"
            >
              <Icon name="download" className="size-4" />
              <span className="hidden sm:inline">CV</span>
            </a>
            <ThemeToggle />
          </div>
        </Container>
      </div>

      {/* Progreso de lectura. CSS puro ligado al scroll del documento. */}
      <div
        aria-hidden="true"
        className="scroll-progress h-0.5 bg-accent"
      />
    </header>
  )
}
