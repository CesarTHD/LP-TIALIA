/**
 * Tipos do template. Toda informação específica do cliente vive em
 * `site.ts` (dados institucionais) e `content.ts` (textos da página).
 * Nenhum componente deve conter dados do cliente diretamente.
 */

/** Chaves dos ícones disponíveis em `src/components/ui/Icon.tsx`. */
export type IconKey = 'snowflake' | 'cooking-pot' | 'package-check'

export type SectionId =
  | 'about'
  | 'services'
  | 'statement'
  | 'differentials'
  | 'cta'
  | 'contact'

export interface ThemeColors {
  /** Cor principal (escura) — fundos escuros e textos de título */
  primary: string
  /** Variação mais clara da cor principal */
  primarySoft: string
  /** Cor de destaque (detalhes, linhas, textos sobre fundo escuro) */
  accent: string
  /** Destaque mais escuro — textos na cor de destaque sobre fundo claro (contraste AA) */
  accentDeep: string
  white: string
  /** Fundo claro das seções claras */
  surface: string
  /** Cinza para textos corridos */
  muted: string
}

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
  /** CSS object-position, ex.: "50% 20%" */
  position?: string
}

export interface SiteConfig {
  name: string
  /** Nome curto exibido no logotipo tipográfico */
  shortName: string
  tagline: string
  slogan: string

  brand: {
    /** Emblema (fundo transparente) usado no cabeçalho e rodapé */
    emblem: ImageAsset
    /** Logo completo original (referência) */
    logo: ImageAsset
  }

  contact: {
    whatsapp: {
      /** Apenas dígitos, com DDI + DDD. */
      number: string
      display: string
      defaultMessage: string
    }
    instagram: { handle: string; url: string }
    email?: string | null
    /** Preencher somente após confirmação do cliente */
    address?: string | null
    /** Preencher somente após confirmação do cliente */
    openingHours?: string[] | null
    /** URL de incorporação do Google Maps (iframe src) — após confirmação */
    mapEmbedUrl?: string | null
    /** Link "Como chegar" (Google Maps) — após confirmação */
    directionsUrl?: string | null
  }

  legal: {
    /** Ex.: "Responsável técnico: Nome — Registro 00000". Preencher após validação. */
    technicalResponsible?: string | null
    /** Outras linhas obrigatórias (CNPJ, registros etc.) */
    extraLines?: string[]
  }

  seo: {
    title: string
    description: string
    /** URL pública final, sem barra no fim. Pode ser sobrescrita por VITE_SITE_URL */
    siteUrl: string
    ogImage: string
    locale: string
    themeColor: string
    /** true = noindex/nofollow (protótipo). Pode ser sobrescrito por VITE_NOINDEX */
    noindex: boolean
  }

  demo: {
    /** true = botões de WhatsApp abrem aviso de demonstração. Sobrescrito por VITE_DEMO_MODE */
    enabled: boolean
    /** Exibe, no aviso, um botão para abrir o link real de forma consciente */
    allowRealLinkFromModal: boolean
    /** Linha discreta no rodapé durante a demonstração */
    footerNotice: string
  }

  theme: { colors: ThemeColors }

  /** Liga/desliga seções inteiras da página */
  sections: Record<SectionId, boolean>
}

export interface Flavor {
  name: string
  detail: string
}

export interface Service {
  id: string
  /** Palavra de destaque antes do título, na cor da marca (ex.: "Mini") */
  kicker?: string
  title: string
  description: string
  image: ImageAsset
  /** Com sabores, o produto aparece no cartão grande; sem sabores, na grade menor */
  flavors?: Flavor[]
  /** Mensagem de WhatsApp específica ao clicar no botão deste produto */
  whatsappMessage?: string
}

export interface NavItem {
  label: string
  /** id da âncora na página */
  href: string
  /** Seção que precisa estar ativa para o link aparecer */
  requires?: SectionId
}

export interface PageContent {
  nav: { items: NavItem[]; cta: string }
  hero: {
    title: string
    /** Trecho do título na cor de destaque */
    titleHighlight: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    highlights: string[]
    image: ImageAsset
    /** Foto redonda menor, sobreposta à principal */
    imageSmall: ImageAsset
  }
  services: {
    title: string
    intro: string
    /** Título da grade de produtos sem lista de sabores */
    moreTitle: string
    itemCta: string
    /** Mensagem padrão de WhatsApp dos produtos. Use {servico} e {empresa} como variáveis */
    whatsappMessageTemplate: string
    items: Service[]
    /** Nota exibida apenas no modo demonstração */
    demoNote: string
  }
  statement: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    text: string
    cta: string
    note: string
    whatsappMessage: string
    image: ImageAsset
  }
  differentials: {
    title: string
    intro: string
    image?: ImageAsset
    items: { icon: IconKey; title: string; description: string }[]
  }
  about: {
    title: string
    paragraphs: string[]
    image: ImageAsset
    /** Segunda foto, menor */
    imageSmall: ImageAsset
    values: string[]
  }
  cta: { title: string; steps: { title: string; description: string }[]; button: string }
  contact: {
    title: string
    text: string
    pendingLabel: string
    labels: { whatsapp: string; instagram: string; email: string; address: string; hours: string }
  }
  footer: { navTitle: string; contactTitle: string; legalPlaceholder: string; rights: string }
}
