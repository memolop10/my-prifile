import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

/** Inclinación máxima en grados sobre cada eje. Más de ~12 se siente a juguete. */
const MAX_TILT = 25

/** Rigidez del muelle: alto para que siga al cursor, amortiguado para no rebotar. */
const SPRING = { stiffness: 200, damping: 26, mass: 1 } as const

type AvatarProps = {
  className?: string
}

/**
 * Retrato del hero con inclinación 3D y reflejo al pasar el cursor.
 *
 * La posición del puntero dentro de la tarjeta se guarda normalizada (0–1) en
 * dos motion values. De ahí salen tres cosas a la vez:
 *
 *   1. `rotateX` / `rotateY` — el ladeo, como cuando giras una carta para
 *      verle el brillo. Pasan por un muelle para que no persiga al píxel.
 *   2. El destello especular: un radial blanco centrado justo bajo el cursor.
 *   3. La lámina holográfica: bandas de color que se desplazan en sentido
 *      contrario al ladeo, que es lo que lee el ojo como "foil".
 *
 * Todo se anima con `transform`, `background-position` y `opacity`, así que no
 * provoca layout. Con `prefers-reduced-motion` no se registran los listeners y
 * las capas de brillo quedan ocultas: la foto se ve plana y completa.
 */
export function Avatar({ className }: AvatarProps) {
  const { photo, name, initials } = profile
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  // Posición del puntero, 0–1 en cada eje. 0.5/0.5 es el centro (reposo).
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const smoothX = useSpring(px, SPRING)
  const smoothY = useSpring(py, SPRING)

  // Y invertida: el cursor arriba debe echar el borde superior hacia atrás.
  const rotateX = useTransform(smoothY, [0, 1], [MAX_TILT, -MAX_TILT])
  const rotateY = useTransform(smoothX, [0, 1], [-MAX_TILT, MAX_TILT])

  // Destello especular bajo el cursor.
  const glareX = useTransform(smoothX, (v) => `${v * 100}%`)
  const glareY = useTransform(smoothY, (v) => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.55), rgb(255 255 255 / 0.12) 28%, transparent 60%)`

  // Lámina holográfica: recorre el fondo al revés que el ladeo.
  const foilX = useTransform(smoothX, [0, 1], [100, 0])
  const foilY = useTransform(smoothY, [0, 1], [100, 0])
  const foilPosition = useMotionTemplate`${foilX}% ${foilY}%`

  // Sombra proyectada: cae hacia el lado contrario al que se levanta la carta.
  const shadowX = useTransform(smoothX, [0, 1], [16, -16])
  const shadowY = useTransform(smoothY, [0, 1], [16, -16])
  const boxShadow = useMotionTemplate`${shadowX}px ${shadowY}px 45px -18px rgb(0 0 0 / 0.45)`

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    // En táctil no hay hover: el ladeo se quedaría clavado tras el toque.
    if (event.pointerType === 'touch') return

    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return

    px.set((event.clientX - rect.left) / rect.width)
    py.set((event.clientY - rect.top) / rect.height)
  }

  /** Vuelta al centro. El muelle hace la transición de salida. */
  const handlePointerLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div
      ref={ref}
      onPointerMove={reduced ? undefined : handlePointerMove}
      onPointerLeave={reduced ? undefined : handlePointerLeave}
      className={cn('group [perspective:1100px]', className)}
    >
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, boxShadow }}
        className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border bg-surface-2 will-change-transform"
      >
        {photo ? (
          <img
            src={photo}
            alt={`Retrato de ${name}`}
            className="size-full object-cover"
            width={682}
            height={682}
            fetchPriority="high"
            decoding="async"
          />
        ) : (
          <div
            role="img"
            aria-label={`Retrato de ${name} pendiente de añadir`}
            className="grid size-full place-items-center bg-[radial-gradient(ellipse_at_30%_20%,var(--c-accent-soft),transparent_70%)]"
          >
            <span className="font-mono text-6xl font-medium text-muted/40 select-none">
              {initials}
            </span>
          </div>
        )}

        {/* Lámina holográfica. Va debajo del destello y en `soft-light` para
            teñir sin lavar la foto. */}
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { backgroundPosition: foilPosition }}
          className="pointer-events-none absolute inset-0 bg-[length:260%_260%] bg-[repeating-linear-gradient(112deg,rgb(255_90_180/0.5)_0%,rgb(255_210_90/0.45)_9%,rgb(90_255_220/0.5)_18%,rgb(110_150_255/0.5)_27%,rgb(255_90_180/0.5)_36%)] opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
        />

        {/* Destello especular: el punto de luz que sigue al cursor. */}
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { backgroundImage: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
        />

        {/* Velo inferior: integra el retrato con el fondo en tema oscuro. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-transparent"
        />
      </motion.div>
    </div>
  )
}
