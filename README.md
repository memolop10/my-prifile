# Portafolio — Guillermo López Vargas

Sitio personal de **Guillermo López Vargas**, Frontend Developer (React +
TypeScript) con siete años en producto financiero: banca, seguros y fintech.
Pensado para enlazarse desde el CV: una sola página, lectura rápida y sin
relleno.

**Stack:** React 19 · TypeScript · Vite 8 · Tailwind v4 · Motion

## Puesta en marcha

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # comprobación de tipos + build de producción
npm run preview  # sirve el build de producción en local
npm run lint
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
public/         CV en PDF, favicon, sprite de iconos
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

## Deploy

Netlify, configurado en [`netlify.toml`](./netlify.toml): `npm run build`
publica `dist/`, cualquier ruta cae en `index.html` (la página es una sola con
anclas) y los assets con hash se cachean de forma indefinida.

## Pendientes

Ver [PLAN.md](./PLAN.md) para el estado de las fases.

### Limpieza de la plantilla

Quedan archivos de la plantilla de Vite que ya no referencia nadie. Para
borrarlos:

```powershell
Remove-Item src\App.css, src\assets\react.svg, src\assets\vite.svg, src\assets\hero.png
```
