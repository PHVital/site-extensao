export type PageId = 'home' | 'demanda' | 'acoes'

/** Fotografia referenciada pelo NOME DO ARQUIVO em `src/assets/photos/`. */
export interface Photo {
  /** Ex.: "conict-sala-g32-apresentacao.jpg". Se o arquivo não existir, é exibido um placeholder. */
  file: string
  /** Texto alternativo descritivo (obrigatório para acessibilidade). */
  alt: string
  caption?: string
}

export interface NavItem {
  id: PageId
  label: string
  href: string
}

export interface EventItem {
  id: string
  title: string
  description: string
  /** Texto livre, ex.: "24 a 26 de novembro de 2026". Omita se desconhecido. */
  date?: string
  category?: string
  /** O que o HorizonTec fez neste evento/ação. */
  role?: string
  photos: Photo[]
  /** Texto alternativo quando a frente não possui foto (ex.: divulgação). */
  visualNote?: string
  /** `true` enquanto os dados ainda forem provisórios (exibe aviso discreto). */
  placeholder?: boolean
}

export interface TeamMember {
  id: string
  name: string
  /** Identificação acadêmica (matrícula/curso), publicada com autorização do grupo. */
  academicId?: string
  /** Papel no projeto. */
  role?: string
  photo?: Photo
  placeholder?: boolean
}

export type GalleryCategory = 'conict-presencial' | 'conict-virtual' | 'exatecca'

export interface GalleryItem extends Photo {
  category: GalleryCategory
  /** `true` para reservar o espaço enquanto a foto real não existe. */
  placeholder?: boolean
}

export interface Pillar {
  icon: 'organization' | 'collaboration' | 'experience'
  title: string
  text: string
}

export interface DemandantInfo {
  name: string
  role: string
  institution: string
  context: string
  photo: Photo
  photoPlaceholderLabel: string
}

export interface InterviewVideo {
  title: string
  description: string
  /** Caminho relativo em `public/videos/`, ex.: "./videos/entrevista-demandante.mp4". */
  localFile?: string
  /** URL de incorporação (embed) do YouTube ou Google Drive, se hospedado externamente. */
  embedUrl?: string
  /** Imagem de capa (poster) exibida antes de dar play. */
  poster?: string
  placeholderLabel: string
}

export interface DemandFront {
  icon: 'conict' | 'exatecca' | 'divulgacao'
  title: string
  subtitle: string
  description: string
}

export interface DemandData {
  eyebrow: string
  title: string
  subtitle: string
  demandant: DemandantInfo
  interviewVideo: InterviewVideo
  synthesis: {
    eyebrow: string
    title: string
    paragraphs: string[]
    fronts: DemandFront[]
  }
  cta: {
    label: string
    href: string
    secondaryLabel: string
    secondaryHref: string
  }
}

export interface ActionVideoItem {
  id: string
  title: string
  description: string
  localFile?: string
  embedUrl?: string
  poster?: string
}

export interface TestimonialItem {
  id: string
  author: string
  role: string
  quote: string
}
