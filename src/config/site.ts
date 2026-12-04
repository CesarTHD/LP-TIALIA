import type { SiteConfig } from './types'

/**
 * ============================================================
 *  DADOS DO CLIENTE: Salgados da Tia Lia
 * ============================================================
 * Fonte: logo, encartes e perfil do Instagram @salgadostialia.
 * Campos `null` ainda não foram confirmados: ficam ocultos no site
 * oficial e aparecem como "A confirmar" no modo demonstração.
 *
 * Este arquivo é importado também pelo vite.config.ts (meta tags),
 * portanto deve conter apenas dados (sem imports de imagens/JSX).
 */
export const site: SiteConfig = {
  name: 'Salgados da Tia Lia',
  shortName: 'Tia Lia',
  tagline: 'Salgados grandes e mini',
  slogan: 'Sabor e carinho em cada mordida!',

  brand: {
    emblem: { src: '/images/logo-selo.webp', alt: 'Salgados da Tia Lia', width: 240, height: 240 },
    logo: {
      src: '/images/logo.webp',
      alt: 'Logotipo Salgados da Tia Lia, WhatsApp (31) 98701-8842',
      width: 640,
      height: 640,
    },
  },

  contact: {
    whatsapp: {
      number: '5531987018842',
      display: '(31) 98701-8842',
      defaultMessage: 'Olá, Tia Lia! Vi o site e gostaria de fazer um pedido.',
    },
    instagram: { handle: '@salgadostialia', url: 'https://www.instagram.com/salgadostialia/' },
    email: null,
    address: null, // ex.: 'Rua Exemplo, 123, Bairro, Cidade – MG' (ou região de entrega)
    openingHours: null, // ex.: ['Segunda a sexta, 8h às 18h', 'Sábado, 8h às 12h']
    // 'https://www.google.com/maps?q=' + encodeURIComponent('Endereço completo') + '&output=embed'
    mapEmbedUrl: null,
    directionsUrl: null,
  },

  legal: {
    technicalResponsible: null,
    extraLines: [], // ex.: ['CNPJ 00.000.000/0001-00']
  },

  seo: {
    title: 'Salgados da Tia Lia | Coxinhas, empadinhas e mini pizzas',
    description:
      'Salgados grandes e mini salgados à pronta-entrega e por encomenda: coxinhas, empadinhas, mini pizzas e assados. Peça pelo WhatsApp (31) 98701-8842.',
    siteUrl: 'https://www.example.com', // defina o domínio final aqui ou em VITE_SITE_URL
    ogImage: '/og-image.jpg',
    locale: 'pt_BR',
    themeColor: '#FBF1E0',
    noindex: true, // protótipo: não indexar
  },

  demo: {
    enabled: true,
    allowRealLinkFromModal: true,
    footerNotice: 'Protótipo demonstrativo. Site não oficial.',
  },

  theme: {
    colors: {
      primary: '#3F1A05', // marrom da logo
      primarySoft: '#5C2E12',
      accent: '#E0941B', // mostarda da logo
      accentDeep: '#965400', // mostarda escura: textos sobre creme (AA)
      white: '#FFFFFF',
      surface: '#FBF1E0', // creme dos encartes
      muted: '#75584A',
    },
  },

  sections: {
    about: true,
    services: true,
    statement: true,
    differentials: true,
    cta: true,
    contact: true,
  },
}
