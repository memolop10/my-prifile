/**
 * Trayectoria profesional.
 *
 * Los puestos marcados como `featured` se muestran completos; el resto se
 * agrupa al final en "Experiencia previa". El CV en PDF conserva el detalle
 * de todos: el sitio prioriza lectura rápida.
 */

/** Sitio público del producto en el que trabajé, cuando existe. */
export type JobLink = {
  label: string
  href: string
}

export type Job = {
  company: string
  /** Cliente final cuando el puesto fue a través de una consultora. */
  client?: string
  role: string
  /** Texto corto del tipo de contrato, si aporta contexto. */
  contract?: string
  period: string
  highlights: string[]
  stack: string[]
  /**
   * Enlaces a los productos. De banca y seguros no puedo mostrar capturas,
   * pero los sitios son públicos: que se vean de primera mano.
   */
  links?: JobLink[]
  featured: boolean
}

export const experience: Job[] = [
  {
    company: 'Kodeit',
    client: 'ANA Seguros',
    role: 'Frontend Developer',
    contract: 'Contrato temporal',
    period: 'Jul – Sep 2026',
    highlights: [
      'Desarrollé las interfaces del portal de agentes con React, TypeScript, Sass y Ant Design.',
      'Implementé autenticación, identificación de roles y control de acceso según el perfil del usuario.',
      'Construí la funcionalidad de impersonation para que administradores operaran como agentes en tareas de soporte y auditoría.',
      'Levanté el módulo de consulta y gestión de pólizas, con buscadores y formularios.',
      'Integré APIs REST con Axios y TanStack Query, y gestioné el estado global con Zustand.',
    ],
    stack: ['React', 'TypeScript', 'Sass', 'Ant Design', 'TanStack Query', 'Zustand', 'Axios'],
    links: [{ label: 'ANA Seguros', href: 'https://www.anaseguros.com.mx' }],
    featured: true,
  },
  {
    company: 'Minsait',
    client: 'BBVA',
    role: 'Frontend Developer',
    period: 'Dic 2023 – Mar 2026',
    highlights: [
      'Desarrollé con Vue.js el login y los formularios de solicitud de préstamos para pequeñas empresas en la plataforma SLASS Eventos.',
      'Construí gráficos para visualizar el tráfico de los módulos más consultados.',
      'Automaticé los reportes de monitoreo de los servicios GEMA, SENDA y GLOMO con Google Apps Script y plantillas HTML/CSS, eliminando su elaboración manual.',
      'Resolví incidencias en entorno productivo.',
      'Trabajé en una célula Scrum junto a QA y backend, con entregas por sprint.',
    ],
    stack: ['Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Google Apps Script', 'Scrum'],
    featured: true,
  },
  {
    company: 'Scotiabank',
    role: 'Frontend Developer',
    period: 'Ene 2022 – Sep 2023',
    highlights: [
      'Desarrollé funcionalidades de ScotiaWeb, aplicación bancaria, con React y TypeScript junto a Backend, QA y UX/UI.',
      'Construí vistas, gráficos y componentes reutilizables y responsivos a partir de diseños en Figma.',
      'Implementé pruebas unitarias y mejoras de rendimiento para sostener la calidad de una aplicación bancaria.',
    ],
    stack: ['React', 'TypeScript', 'Figma', 'Jest', 'Testing Library'],
    links: [
      { label: 'ScotiaWeb', href: 'https://scotiaweb.scotiabank.com.mx/login' },
    ],
    featured: true,
  },
  {
    company: 'A55',
    role: 'Frontend Developer',
    contract: 'Contrato temporal',
    period: 'Jun – Sep 2021',
    highlights: [
      'Desarrollé interfaces web con React y componentes reutilizables para el mercado mexicano.',
      'Gestioné estado compartido con Context API y Redux, con pruebas en Jest y React Testing Library.',
      'Integré servicios en AWS y asumí temporalmente el rol de Scrum Master.',
    ],
    stack: ['React', 'Redux', 'Context API', 'Jest', 'AWS'],
    links: [{ label: 'A55', href: 'https://a55.com.mx' }],
    featured: true,
  },
  {
    company: 'GFT',
    client: 'BBVA',
    role: 'Frontend Developer',
    period: 'Oct 2020 – Abr 2021',
    highlights: [
      'Desarrollé componentes para aplicaciones móviles internas de BBVA con Polymer 2, dentro del ecosistema GLOMO Cells.',
    ],
    stack: ['Polymer 2', 'JavaScript', 'Web Components'],
    featured: true,
  },
  {
    company: 'eActinver',
    role: 'Frontend Developer',
    contract: 'Contrato temporal',
    period: 'Mar – Jun 2020',
    highlights: [
      'Mantuve el sitio corporativo con HTML5, CSS3 y JavaScript, corrigiendo errores y mejorando la maquetación.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    featured: false,
  },
  {
    company: 'Gonet',
    role: 'Frontend Developer',
    period: 'Jun 2019 – Mar 2020',
    highlights: [
      'Desarrollé componentes frontend para aplicaciones internas GLOMO HTML con Polymer 2.',
    ],
    stack: ['Polymer 2', 'HTML', 'CSS', 'JavaScript'],
    featured: false,
  },
  {
    company: 'Agile Academy',
    role: 'Full Stack Developer',
    contract: 'Medio tiempo',
    period: 'Nov 2018 – May 2019',
    highlights: ['Participé en el desarrollo de un sitio web con stack MERN.'],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [{ label: 'Agile Academy', href: 'https://www.agileacademy.com.mx' }],
    featured: false,
  },
  {
    company: 'UNAM',
    role: 'Technical Support Engineer',
    contract: 'Medio tiempo',
    period: 'Nov 2018 – Nov 2019',
    highlights: [
      'Soporte técnico a la infraestructura de cómputo de la facultad y maquetación HTML/CSS del portal de inscripciones de Ingeniería en Computación.',
    ],
    stack: ['HTML', 'CSS'],
    featured: false,
  },
]

export type Education = {
  title: string
  institution: string
  period: string
}

export const education: Education[] = [
  {
    title: 'Ingeniería en Computación',
    institution: 'UNAM, Ciudad de México',
    period: '2011 – 2017',
  },
  {
    title: 'Bootcamps MEAN y MERN',
    institution: 'Codeando México · Kodemia',
    period: '2018',
  },
  {
    title: 'Scrum Developer · Desarrollo Seguro',
    institution: 'Certificaciones · Netec',
    period: '',
  },
]
