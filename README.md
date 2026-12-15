# Portafolio — Guillermo López Vargas

Sitio personal de **Guillermo López Vargas**, Frontend Developer (React +
TypeScript) con siete años en producto financiero: banca, seguros y fintech.
Pensado para enlazarse desde el CV: una sola página, lectura rápida y sin
relleno.

**Stack:** React 19 · TypeScript · Vite 8 · Tailwind v4 · Motion

## Puesta en marcha

```bash
npm install
npm run dev        # servidor de desarrollo
npm run build      # comprobación de tipos + build de producción
npm run preview    # sirve el build de producción en local
npm run lint
npm run typecheck
npm test           # Vitest, una pasada
npm run test:watch
npm run og         # regenera public/og.png
```

Requiere Node 22 o superior (la misma versión que usa el deploy).

## Estructura

```
src/
  data/         Todo el contenido del sitio (perfil, experiencia, stack, IA, proyectos, hobbies)
  sections/     Hero · Experiencia · Proyectos · Stack · IA en mi flujo · Sobre mí
  components/   Header, Footer, Section, Avatar, Tag, Icon, ThemeToggle
  hooks/        useTheme — tema persistido en localStorage
  lib/          Utilidades (cn, reveal)
  styles/       motion.css — animaciones ligadas al scroll
  test/         setup.ts — matchers de jest-dom y limpieza del DOM
public/         CV en PDF, og.png, favicon, sprite de iconos
scripts/        og-image.html + og.mjs — fuente de la imagen de Open Graph
```

Ningún componente lleva texto incrustado: **el contenido vive en `src/data/`**.
Para cambiar lo que dice el sitio basta con editar esos archivos, sin tocar la
interfaz. Eso también deja el camino abierto para una versión en inglés.

El alias `@/` apunta a `src/`.

### Cómo se ordena la experiencia

En `src/data/experience.ts`, cada puesto marcado con `featured: true` se muestra
completo en la línea de tiempo; el resto se agrupa al final en "Experiencia
previa". El campo opcional `links` añade el sitio público del producto, con
enlace externo tanto en los destacados como en los previos.

## Decisiones de diseño

| Decisión | Elegido | Por qué |
| --- | --- | --- |
| Estilos | Tailwind v4 | Estándar en las ofertas de React |
| Estructura | Una página con anclas | Lectura rápida; sin router hasta tener case studies |
| Animación | CSS scroll-driven + Motion en el hero | Nativo donde se puede, JS solo donde hace falta |
| Tema | Oscuro por defecto, toggle persistido | Se aplica antes del primer pintado, sin parpadeo |
| Contacto | `mailto`, sin backend | Un formulario exige servicio externo y da poco a cambio |

Criterios que el sitio se compromete a cumplir, porque los presume:
`prefers-reduced-motion` desactiva todo el movimiento; foco visible y
navegación por teclado en cada elemento interactivo; solo se animan `transform`
y `opacity`; las animaciones de scroll viven dentro de `@supports`, así que sin
soporte el contenido se ve completo y estático.

Por confidencialidad no hay capturas de las aplicaciones de banca y seguros: se
cuenta qué se construyó y con qué decisiones técnicas, y se enlaza al sitio
público cuando existe.

## Pruebas

Vitest sobre jsdom, con Testing Library. `npm test` las corre de una pasada y
[CI](./.github/workflows/ci.yml) repite en cada push lo mismo que se corre en
local: lint, tipos, pruebas y build.

Como todo el contenido vive en `src/data/`, el fallo realista no es un
componente roto sino una tarjeta sin enlace o un ancla del menú que no existe.
Por eso el grueso de las pruebas son invariantes del contenido
(`src/data/content.test.ts`): que el menú apunte a secciones que existen, que
cada proyecto anunciado como desplegado tenga sitio en vivo, que los enlaces
externos usen `https`, que no se repita una tecnología en dos grupos del stack.

El resto cubre lo que se rompe en silencio: `useTheme` (persistencia, y que no
reviente si `localStorage` está bloqueado) y la accesibilidad que el sitio
presume — el nombre accesible de cada sección, el estado del toggle de tema y
el `rel` de los enlaces externos.

## Imagen de Open Graph

`public/og.png` es la tarjeta que arman LinkedIn, WhatsApp y Slack al pegar el
enlace. Se genera con `npm run og`, que captura `scripts/og-image.html` a
1200×630 con el Chrome ya instalado, en lugar de añadir Puppeteer al proyecto.
La plantilla repite los tokens y las fuentes de `src/index.css`: lo que se ve
en el feed y lo que se ve al entrar tienen que ser lo mismo.

Si cambia el texto del hero, hay que regenerarla. La URL de la imagen en las
etiquetas `og:` es absoluta a propósito: los scrapers no resuelven rutas
relativas.

## Deploy

Netlify, configurado en [`netlify.toml`](./netlify.toml): `npm run build`
publica `dist/`, cualquier ruta cae en `index.html` (la página es una sola con
anclas) y los assets con hash se cachean de forma indefinida.

## Pendientes

Ver [PLAN.md](./PLAN.md) para el estado de las fases.
