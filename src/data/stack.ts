/**
 * Competencias técnicas.
 *
 * Agrupadas por intención, sin barras de porcentaje: un nivel inventado en
 * una barra resta credibilidad y no dice nada verificable.
 *
 * `core: true` marca el grupo que define el perfil; se destaca visualmente
 * frente a los demás para que el foco frontend quede claro y el alcance
 * fullstack sume en lugar de diluirlo.
 */

export type StackGroup = {
  title: string
  items: string[]
  core?: boolean
}

export const stack: StackGroup[] = [
  {
    title: 'Frontend principal',
    items: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Sass',
      'Tailwind CSS',
    ],
    core: true,
  },
  {
    title: 'Frameworks y librerías',
    items: ['Next.js', 'Vue.js', 'Ant Design', 'Framer Motion'],
  },
  {
    title: 'Estado y APIs',
    items: [
      'Redux',
      'Context API',
      'Zustand',
      'TanStack Query',
      'Axios',
      'APIs REST',
    ],
  },
  {
    title: 'Backend y herramientas',
    items: [
      'Node.js',
      'Express',
      'MongoDB',
      'Vite',
      'Storybook',
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',
    ],
  },
  {
    title: 'Calidad y entrega',
    items: [
      'Jest',
      'React Testing Library',
      'Playwright',
      'Cypress',
      'Docker',
      'CI/CD',
      'Scrum',
    ],
  },
  {
    title: 'Calidad web',
    items: [
      'Accesibilidad (WCAG)',
      'Core Web Vitals',
      'Lighthouse',
      'Optimización de rendimiento',
    ],
  },
]
