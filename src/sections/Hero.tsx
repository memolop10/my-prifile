import { useRef } from 'react'
import type { MotionProps } from 'motion/react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { profile } from '@/data/profile'
import { Container } from '@/components/Section'
import { Avatar } from '@/components/Avatar'
import { Icon } from '@/components/Icon'

/**
 * Hero con parallax por capas.
 *
 * Tres planos se desplazan a distinta velocidad mientras el hero sale de
 * pantalla: fondo (más lento), retrato (medio) y texto (más rápido, con
 * desvanecido). La profundidad se percibe por la diferencia de velocidad, no
 * por la magnitud: los recorridos son cortos a propósito.
 *
 * Aquí se usa Motion en lugar de `animation-timeline` porque el hero ya está
 * en viewport al cargar y necesitamos el progreso de salida, no el de entrada.
 * Con `prefers-reduced-motion` las capas quedan quietas.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  /** Entrada escalonada al cargar. Vacía si el usuario pidió menos movimiento. */
  const enter = (delay: number): MotionProps =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-20"
    >
      {/* Capa 1 — fondo */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: backgroundY }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute top-[-20%] left-1/2 size-[42rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--c-glow),transparent_65%)] blur-3xl" />
      </motion.div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          {/* Capa 3 — texto */}
          <motion.div
            style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
          >
            <motion.p
              {...enter(0)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 font-mono text-xs text-accent"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </motion.p>

            <motion.h1
              {...enter(0.08)}
              className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              {...enter(0.16)}
              className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm text-muted"
            >
              <span className="text-fg">{profile.role}</span>
              {profile.stackHeadline.map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                  {item}
                </span>
              ))}
            </motion.p>

            <motion.p
              {...enter(0.24)}
              className="mt-6 max-w-xl text-lg text-pretty text-muted leading-relaxed"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              {...enter(0.32)}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#experiencia"
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
              >
                Ver experiencia
              </a>
              <a
                href={profile.cvUrl}
                download
                className="flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent/40"
              >
                <Icon name="download" className="size-4" />
                Descargar CV
              </a>

              <ul className="ml-1 flex items-center gap-1">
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
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Escribir a ${profile.email}`}
                    className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-fg"
                  >
                    <Icon name="mail" />
                  </a>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Capa 2 — retrato */}
          <motion.div
            {...enter(0.18)}
            style={reduced ? undefined : { y: portraitY }}
            className="order-first mx-auto w-full max-w-[17rem] lg:order-last lg:max-w-none"
          >
            <Avatar />
          </motion.div>
        </div>
      </Container>

      <a
        href="#experiencia"
        className="absolute inset-x-0 bottom-7 mx-auto flex w-fit items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-fg"
      >
        <Icon name="arrowDown" className="size-4 animate-bounce motion-reduce:animate-none" />
        Desplaza
      </a>
    </section>
  )
}
