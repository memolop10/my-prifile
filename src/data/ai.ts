/**
 * Desarrollo asistido por IA.
 *
 * En el CV esto es una línea dentro de una lista de competencias. Aquí tiene
 * sección propia: es la parte del perfil que menos gente puede sostener con
 * detalle, y la que más conversación abre en una entrevista.
 */

export type AIPractice = {
  title: string
  description: string
}

export const aiIntro =
  'Incorporo herramientas de IA al flujo de desarrollo diario con el mismo criterio que cualquier otra herramienta: aceleran el trabajo repetitivo, pero la arquitectura, la revisión y la responsabilidad del código siguen siendo mías.'

export const aiTools = ['Claude Code', 'Codex', 'GitHub Copilot']

export const aiPractices: AIPractice[] = [
  {
    title: 'Reglas de proyecto',
    description:
      'Defino el contexto del repositorio en archivos CLAUDE.md y AGENTS.md: convenciones, estructura y límites, para que la asistencia respete el estilo del equipo en lugar de imponer el suyo.',
  },
  {
    title: 'Subagentes',
    description:
      'Delego tareas acotadas y paralelizables —exploración de código, revisiones, migraciones repetitivas— a agentes especializados, y reservo el criterio técnico para las decisiones de diseño.',
  },
  {
    title: 'MCP',
    description:
      'Conecto herramientas y fuentes de datos del proyecto mediante Model Context Protocol, de modo que la asistencia trabaje sobre el contexto real y no sobre suposiciones.',
  },
  {
    title: 'Revisión humana',
    description:
      'Todo lo generado pasa por revisión, pruebas y los mismos estándares de calidad que el código escrito a mano. En banca y seguros no hay margen para otra cosa.',
  },
]
