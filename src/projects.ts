export const categories = ['Graphic Design', 'Performance Creative', 'Branding', 'Digital Marketing', 'Product Design', 'AI & Technology', 'Architecture'] as const
type Category = typeof categories[number]

export interface Project {
  slug: string
  title: string
  categories: Category[]
  status: 'draft' | 'published'
  label: 'Concept Project' | 'AI-Assisted Creative Exploration' | 'Professional Project'
  summary: string
  challenge: string
  audience: string
  objectives: string
  strategy: string
  process: string
  direction: string
  deliverables: string[]
  testing: string
  outcomes: string
  palette: [string, string, string]
  headline: string
  image?: string
}

export const projectCatalog: Project[] = []
