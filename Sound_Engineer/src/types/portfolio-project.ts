export const projectCategories = ['Film', 'Music', 'Live Sound', 'Documentary'] as const

export type ProjectCategory = (typeof projectCategories)[number]

export interface ProjectImage {
  src: string
  alt: string
}

export interface ProjectAudio {
  src: string
  title: string
}

export interface PortfolioProject {
  id: string
  title: string
  year: number
  category: ProjectCategory
  productionType: string
  role: string
  productionCompany: string
  description: string
  responsibilities: readonly string[]
  equipmentAndSoftware: readonly string[]
  photographyDirection: string
  image?: ProjectImage
  audio?: ProjectAudio
}
