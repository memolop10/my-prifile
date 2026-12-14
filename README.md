# Portafolio — Guillermo López Vargas

Sitio personal para enlazar desde el CV. React 19 + TypeScript + Vite,
Tailwind v4 y Motion.

```bash
npm run dev      # servidor de desarrollo
npm run build    # comprobación de tipos + build de producción
npm run lint
```

## Estructura

```
src/
  data/         Todo el contenido del sitio (perfil, experiencia, stack, IA)
  sections/     Secciones de la página
  components/   Piezas reutilizables
  hooks/        useTheme
  lib/          Utilidades
  styles/       motion.css — animaciones ligadas al scroll
```

Ningún componente lleva texto incrustado: el contenido vive en `src/data/`.
Para cambiar lo que dice el sitio, basta con editar esos archivos.

El alias `@/` apunta a `src/`.

## Tareas pendientes

Ver [PLAN.md](./PLAN.md).

### Limpieza de la plantilla

Quedan archivos de la plantilla de Vite que ya no se usan. Para borrarlos:

```powershell
Remove-Item src\App.css, src\assets\react.svg, src\assets\vite.svg, src\assets\hero.png
```
