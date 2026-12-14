# Plan del portafolio

Sitio personal de Guillermo López Vargas, pensado para enlazarse desde el CV.
Perfil: **Frontend Senior (React + TypeScript) con alcance fullstack.**

## Decisiones tomadas

| Decisión | Elegido | Por qué |
| --- | --- | --- |
| Estilos | Tailwind v4 | Estándar en ofertas de React; ya está en el CV |
| Estructura | One-page con anclas | Lectura rápida; sin router hasta tener case studies |
| Animación | CSS scroll-driven + Motion en el hero | Nativo donde se puede, JS solo donde hace falta |
| Idioma | Español, con el contenido aislado en `src/data/` | Pasar a ES/EN después no toca la interfaz |
| Contacto | Sin backend (mailto) | Un formulario exige servicio externo y da poco a cambio |
| Deploy | Vercel | Previews por rama y dominio en dos clics |

## Orden de las secciones

Hero → **Experiencia** → Proyectos → Stack → IA en mi flujo → Sobre mí y
educación → Contacto.

La experiencia va antes que los proyectos: con siete años en banca y seguros,
la trayectoria convence más que un proyecto personal.

## Fases

- [x] **Fase 1 — Base.** Tailwind v4, tokens de color claro/oscuro, header fijo
      con barra de progreso, tema persistido, sistema de movimiento, skip link.
- [x] **Fase 2 — Contenido principal.** Hero con parallax por capas,
      Experiencia (timeline), Stack, IA en mi flujo de trabajo, footer.
- [ ] **Fase 3 — Proyectos y cierre.** Sección de proyectos (hecha: Game
      Library y Rick & Morty Explorer, con enlace al sitio y al repo), Sobre
      mí, educación y certificaciones, Contacto, CV en PDF.
- [ ] **Fase 4 — Pulido.** Responsive fino, accesibilidad WCAG, SEO e imagen
      Open Graph, Vitest + Playwright, GitHub Actions, Lighthouse en verde.
- [ ] **Fase 5 — Publicación.** Deploy en Vercel, dominio propio, analytics.

## Pendientes de Guillermo

- [ ] **Foto de perfil** en `src/assets/`, y activarla en `src/data/profile.ts`
      (`photo`). Mientras tanto se muestra un marcador con las iniciales.
- [ ] **CV en PDF** en `public/CV-Guillermo-Lopez-Vargas-Frontend-Developer.pdf`
      (el nombre exacto está en `profile.cvUrl`).
- [ ] **Certificados**: los enlaces de Google Drive del CV son privados. Hay que
      ponerlos en "cualquiera con el enlace" o no enlazarlos.
- [ ] Borrar los restos de la plantilla de Vite (ver README).

## Criterios de calidad

El sitio afirma accesibilidad, Core Web Vitals y testing. Tiene que cumplirlo:

- `prefers-reduced-motion` desactiva todo el movimiento.
- Foco visible en cada elemento interactivo; navegable con teclado.
- Solo se animan `transform` y `opacity`.
- Las animaciones de scroll viven dentro de `@supports`: sin soporte, el
  contenido se ve completo y estático.
- Nada de barras de porcentaje en el stack ni capturas de proyectos bajo NDA.

## Decisiones de contenido

- El teléfono no se publica en el sitio: queda solo en el PDF.
- De los nueve puestos del CV se destacan cinco; el resto va plegado.
- Los proyectos de banca y seguros se cuentan sin capturas, por confidencialidad.
