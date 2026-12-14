type IconName =
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'sun'
  | 'moon'
  | 'arrowDown'
  | 'download'
  | 'external'
  | 'sparkles'

type IconProps = {
  name: IconName
  className?: string
}

/**
 * Iconos en línea. Evitan una petición extra y una dependencia completa de
 * librería de iconos para nueve trazos.
 *
 * Son decorativos: el texto accesible lo aporta siempre quien los usa.
 */
const paths: Record<IconName, React.ReactNode> = {
  github: (
    <path
      fill="currentColor"
      d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.71h.05c.53-.96 1.83-1.98 3.76-1.98 4.02 0 4.76 2.5 4.76 5.75V21h-4v-5.75c0-1.37-.03-3.14-1.96-3.14-1.96 0-2.26 1.5-2.26 3.04V21h-4V9Z"
    />
  ),
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 8.3 5.5a1.5 1.5 0 0 0 1.4 0L21 7" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  arrowDown: <path d="M12 5v14m0 0-6-6m6 6 6-6" />,
  download: <path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />,
  external: <path d="M14 4h6v6m0-6-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />,
  sparkles: (
    <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Zm6 9l.9 2.1 2.1.9-2.1.9L18 18l-.9-2.1-2.1-.9 2.1-.9.9-2.1ZM5.5 13l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7Z" />
  ),
}

/** Iconos que se dibujan con relleno y no admiten trazo. */
const filled = new Set<IconName>(['github', 'linkedin', 'sparkles'])

export function Icon({ name, className = 'size-5' }: IconProps) {
  const isFilled = filled.has(name)

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : 'currentColor'}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}
