/**
 * Proyectos propios.
 *
 * Los casos profesionales viven en `experience.ts`: aquí solo va lo que puedo
 * enseñar entero, código incluido. Cada proyecto se elige por la decisión
 * técnica que demuestra, no por la cantidad de pantallas.
 */

export type Project = {
  id: string
  /** Etiqueta monoespaciada sobre el título: de qué va el ejercicio. */
  eyebrow: string
  name: string
  /** Una o dos frases de qué hace y de dónde salen los datos. */
  summary: string
  /** Decisiones técnicas concretas. Es lo que distingue un proyecto de un demo. */
  highlights: string[]
  stack: string[]
  /** Sin `liveUrl` la tarjeta muestra solo el repositorio. */
  liveUrl?: string
  repoUrl: string
  /** `wip` pinta la insignia de "en construcción". */
  status: 'live' | 'wip'
}

export const projectsIntro =
  'Proyectos propios, desplegados y con el código abierto. Los elegí por lo que obligan a resolver —render de servidor, caché, arquitectura distribuida— más que por lo que se ve en pantalla.'

export const projects: Project[] = [
  {
    id: 'game-library',
    eyebrow: 'Next.js · App Router',
    name: 'Game Library',
    summary:
      'Biblioteca de videojuegos con buscador, filtros por género y año, y la ficha de cada juego con sinopsis, calificaciones y premios. Los datos vienen de la API de RAWG.',
    highlights: [
      'Las dos rutas salen del build como Partial Prerender: shell estático y contenido en streaming, con Cache Components de Next 16.',
      'Los filtros viven en la URL y el render es de servidor: sin estado global, sin cliente de datos en el navegador y sin librería de componentes.',
      'La key de RAWG nunca sale del servidor; las respuestas se validan con zod antes de llegar a la interfaz.',
      'Los 23 ganadores del GOTY (2003–2025) son dato propio del proyecto, porque RAWG no expone premios.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'zod', 'Motion'],
    liveUrl: 'https://gamerlibrary.netlify.app',
    repoUrl: 'https://github.com/memolop10/game-library',
    status: 'live',
  },
  {
    id: 'mf-rick-and-morty',
    eyebrow: 'Microfrontends · Module Federation',
    name: 'Rick & Morty Explorer',
    summary:
      'Explorador de personajes de The Rick and Morty API resuelto como tres aplicaciones que se construyen y despliegan por separado, y se componen en el navegador en tiempo de ejecución.',
    highlights: [
      'Un shell host y dos remotes con Webpack 5 Module Federation: el shell descarga el remoteEntry.js de cada uno al arrancar.',
      'El shell es dueño del router y del tema; los remotes reciben datos y callbacks por props, que es lo que les permite levantarse solos en desarrollo.',
      'El paquete compartido se mantiene sin React ni antd —solo tipos, contratos y cliente HTTP— para que los remotes no se acoplen a través de él.',
      'Tres sitios de Netlify desde un único monorepo con npm workspaces y un solo lockfile.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Module Federation',
      'Webpack 5',
      'Ant Design 6',
      'npm workspaces',
    ],
    liveUrl: 'https://mf-rickandmorty.netlify.app',
    repoUrl: 'https://github.com/memolop10/mf-rick-and-morty',
    status: 'live',
  },
  {
    id: 'pokedex',
    eyebrow: 'SPA · Redux Toolkit',
    name: 'Pokédex',
    summary:
      'Listado paginado de la PokéAPI con búsqueda por nombre sobre el índice completo y ficha de cada Pokémon con sus estadísticas base en un gráfico.',
    highlights: [
      'Estado global con Redux Toolkit: async thunks y un ciclo explícito de idle, loading, succeeded y failed, para que carga y error sean estados y no banderas sueltas.',
      'La búsqueda lleva debounce de 300 ms y corre contra el índice completo que la API devuelve de una vez, no una petición por tecla.',
      'Al volver del detalle se conservan la página y el término de búsqueda, guardados en el state de React Router.',
      'El redirect de Netlify sirve la SPA en cualquier path, así que el 404 lo resuelve la ruta comodín de React Router.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Redux Toolkit',
      'React Router 7',
      'Recharts',
      'Vite 8',
    ],
    liveUrl: 'https://pokedexrreactredux.netlify.app',
    repoUrl: 'https://github.com/memolop10/poke_api',
    status: 'live',
  },
]
