import { profile } from '@/data/profile'
import { Container } from './Section'
import { Icon } from './Icon'

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
          <p className="mt-1 font-mono text-xs text-muted">
            {profile.location} · {profile.english}
          </p>
        </div>

        <ul className="flex items-center gap-1">
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={link.label}
                className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-fg"
              >
                <Icon name={link.icon} />
              </a>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-8">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · Hecho con React,
          TypeScript, Tailwind y Motion.
        </p>
      </Container>
    </footer>
  )
}
