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
| Deploy | Netlify | Previews por rama y dominio en dos clics; los proyectos ya están ahí |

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
- [x] **Fase 3 — Proyectos y cierre.** Sección de proyectos (Game Library,
      Rick & Morty Explorer y Pokédex, con enlace al sitio y al repo), Sobre
      mí, educación y certificaciones, Contacto, CV en PDF.
- [ ] **Fase 4 — Pulido.** Hecho: imagen de Open Graph, Vitest + Testing
      Library, GitHub Actions. Queda: responsive fino, auditoría WCAG y
      Lighthouse en verde.
- [x] **Fase 5 — Publicación.** Desplegado en Netlify
      ([lopez-profile-frontend.netlify.app](https://lopez-profile-frontend.netlify.app)).
      Queda dominio propio y analytics.

## Pendientes de Guillermo

- [x] **Foto de perfil** en `src/assets/`, activada en `src/data/profile.ts`.
- [x] **CV en PDF** en `public/CV-Guillermo-Lopez-Vargas.pdf` (el nombre exacto
      está en `profile.cvUrl`).
- [x] **Certificados**: los dos enlaces de Google Drive del CV ya abren sin
      sesión.
- [x] Borrados los restos de la plantilla de Vite.
- [ ] **Métricas en los logros del CV.** Hoy todos los puntos empiezan por el
      verbo y ninguno dice cuánto. Hacen falta los números reales para los
      cuatro puestos recientes.
- [ ] **Perfil de GitHub**: bio, enlace al sitio y fijar los cuatro repos que
      importan. Solo se puede desde la interfaz web.
- [ ] **Versión en inglés.** El contenido ya está aislado en `src/data/`; es lo
      que abre el remoto fuera de México.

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
