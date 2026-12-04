import type { PageContent } from './types'

/**
 * TEXTOS DA PÁGINA. Produtos e sabores vêm dos encartes e das fotos do
 * Instagram @salgadostialia. Preços, quantidades mínimas e prazos não foram
 * informados, por isso a página direciona essas dúvidas ao WhatsApp.
 */
const frangoTresSabores = [
  { name: 'Frango', detail: 'com Catupiry cremoso' },
  { name: 'Frango', detail: 'com bacon' },
  { name: 'Frango', detail: 'com milho verde' },
]

export const content: PageContent = {
  nav: {
    items: [
      { label: 'Cardápio', href: '#cardapio', requires: 'services' },
      { label: 'Festas', href: '#festas', requires: 'statement' },
      { label: 'Como pedir', href: '#como-pedir', requires: 'cta' },
      { label: 'Contato', href: '#contato', requires: 'contact' },
    ],
    cta: 'Fazer pedido',
  },

  hero: {
    title: 'Sabor e carinho em cada',
    titleHighlight: 'mordida!',
    subtitle:
      'Coxinhas, empadinhas, mini pizzas e assados da Tia Lia, para o lanche de hoje ou para a festa inteira.',
    primaryCta: 'Pedir pelo WhatsApp',
    secondaryCta: 'Ver o cardápio',
    highlights: ['Salgados grandes e mini', 'Pronta-entrega', 'Encomendas'],
    image: {
      src: '/images/mini-coxinhas.webp',
      alt: 'Mini coxinhas douradas, três delas abertas mostrando os recheios de Catupiry, bacon e milho verde',
      width: 780,
      height: 840,
      position: '40% 60%',
    },
    imageSmall: {
      src: '/images/mini-pizzas.webp',
      alt: 'Mini pizzas de calabresa e de frango na forma',
      width: 756,
      height: 910,
      position: '50% 80%',
    },
  },

  services: {
    title: 'Pequenos por fora, gigantes no sabor',
    intro: 'Escolha os seus preferidos e chame a Tia Lia para saber valores e disponibilidade.',
    moreTitle: 'Tem mais saindo da cozinha',
    itemCta: 'Pedir',
    whatsappMessageTemplate: 'Olá, Tia Lia! Vi o site e gostaria de pedir {servico}. Pode me passar os valores?',
    demoNote: 'Produtos e sabores conforme o Instagram da marca, sujeitos à confirmação da cliente.',
    items: [
      {
        id: 'mini-coxinhas',
        kicker: 'Mini',
        title: 'Coxinhas',
        description: 'Casquinha empanada e muito frango desfiado.',
        image: {
          src: '/images/mini-coxinhas.webp',
          alt: 'Mini coxinhas com recheio de frango',
          width: 780,
          height: 840,
          position: '50% 90%',
        },
        flavors: frangoTresSabores,
      },
      {
        id: 'mini-empadinhas',
        kicker: 'Mini',
        title: 'Empadinhas',
        description: 'Massa dourada e recheio generoso.',
        image: {
          src: '/images/mini-empadinhas.webp',
          alt: 'Mini empadinhas douradas com recheio de frango',
          width: 832,
          height: 872,
          position: '30% 50%',
        },
        flavors: frangoTresSabores,
      },
      {
        id: 'mini-pizzas',
        kicker: 'Mini',
        title: 'Pizzas',
        description: 'Perfeitas para festas, lanches e momentos especiais.',
        image: {
          src: '/images/mini-pizzas.webp',
          alt: 'Mini pizzas de frango e de calabresa',
          width: 756,
          height: 910,
          position: '50% 70%',
        },
        flavors: [
          { name: 'Frango', detail: 'com bacon, presunto e mussarela' },
          { name: 'Calabresa', detail: 'com mussarela' },
        ],
      },
      {
        id: 'coxinhas',
        title: 'Coxinhas grandes',
        description: 'Já empanadas, prontas para o preparo.',
        image: { src: '/images/coxinhas.webp', alt: 'Coxinhas grandes empanadas', width: 698, height: 856 },
      },
      {
        id: 'enroladinhos',
        title: 'Enroladinhos',
        description: 'Assados e embalados na bandeja.',
        image: {
          src: '/images/enroladinhos.webp',
          alt: 'Bandejas de enroladinhos assados',
          width: 608,
          height: 752,
          position: '50% 100%',
        },
      },
      {
        id: 'pizza-brotinho',
        title: 'Pizza brotinho',
        description: 'Bem recheada e embalada uma a uma.',
        image: { src: '/images/pizza-brotinho.webp', alt: 'Pizza brotinho embalada', width: 698, height: 424 },
      },
      {
        id: 'assados',
        title: 'Salgados assados',
        description: 'Dourados no forno, com gergelim.',
        image: {
          src: '/images/assados.webp',
          alt: 'Salgados assados com gergelim',
          width: 698,
          height: 778,
          position: '50% 60%',
        },
      },
    ],
  },

  differentials: {
    title: 'Do seu freezer direto para a mesa',
    intro: 'Deixe uma bandeja guardada e resolva o lanche quando a fome ou a visita chegar.',
    image: {
      src: '/images/bandeja.webp',
      alt: 'Mão segurando uma bandeja de salgados com o selo da Tia Lia',
      width: 580,
      height: 800,
      position: '50% 35%',
    },
    items: [
      {
        icon: 'snowflake',
        title: 'Ideal para congelar',
        description: 'Mini coxinhas e empadinhas podem ir para o freezer e esperar a hora certa.',
      },
      {
        icon: 'cooking-pot',
        title: 'Frita, assa ou vai na air fryer',
        description: 'Você prepara do jeito que preferir, na quantidade que precisar.',
      },
      {
        icon: 'package-check',
        title: 'Pronta-entrega',
        description: 'Pergunte no WhatsApp o que está disponível hoje.',
      },
    ],
  },

  statement: {
    eyebrow: 'Encomendas abertas',
    titleBefore: 'Sua',
    titleHighlight: 'confraternização',
    titleAfter: 'merece salgado da Tia Lia',
    text: 'Garanta os salgados da festa de fim de ano, do aniversário ou da reunião da família. Conte a data e o número de convidados, e combine tudo pelo WhatsApp.',
    cta: 'Encomendar para minha festa',
    note: 'Encomendas sujeitas à disponibilidade da data.',
    whatsappMessage:
      'Olá, Tia Lia! Gostaria de encomendar salgados para uma festa. Pode me ajudar com as quantidades e os valores?',
    image: {
      src: '/images/bandeja-festa.webp',
      alt: 'Bandeja redonda com mini coxinhas arrumadas em círculos',
      width: 698,
      height: 768,
      position: '50% 70%',
    },
  },

  about: {
    title: 'Carinho de tia, do preparo à embalagem',
    paragraphs: [
      'A Tia Lia faz salgados grandes e mini com ingredientes selecionados. No Instagram, dá para ver as fornadas, as bandejas prontas e as novidades da cozinha.',
    ],
    image: {
      src: '/images/assados-forma.webp',
      alt: 'Forma cheia de salgados assados em meia-lua',
      width: 698,
      height: 748,
    },
    imageSmall: {
      src: '/images/enroladinhos.webp',
      alt: 'Enroladinhos embalados com adesivo de agradecimento',
      width: 608,
      height: 752,
      position: '50% 90%',
    },
    values: ['Feitos com carinho', 'Ingredientes selecionados'],
  },

  cta: {
    title: 'Pedir é fácil',
    steps: [
      { title: 'Escolha', description: 'Veja no cardápio os salgados e sabores que você quer.' },
      { title: 'Chame a Tia Lia', description: 'Mande a lista, a quantidade e a data pelo WhatsApp.' },
      { title: 'Combine e aproveite', description: 'Acerte valor, pagamento e entrega na conversa.' },
    ],
    button: 'Começar meu pedido',
  },

  contact: {
    title: 'Fale com a Tia Lia',
    text: 'Dúvidas, valores e encomendas são respondidos direto no WhatsApp.',
    pendingLabel: 'A confirmar',
    labels: {
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      email: 'E-mail',
      address: 'Endereço',
      hours: 'Horário',
    },
  },

  footer: {
    navTitle: 'Navegação',
    contactTitle: 'Pedidos',
    legalPlaceholder: 'Espaço reservado para CNPJ e demais informações legais, quando aplicável.',
    rights: 'Todos os direitos reservados.',
  },
}
