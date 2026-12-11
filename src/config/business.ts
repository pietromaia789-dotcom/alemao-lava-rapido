/**
 * ============================================================
 *  DADOS DA EMPRESA — ARQUIVO ÚNICO DE CONFIGURAÇÃO
 * ============================================================
 *  Todas as informações comerciais do site vivem aqui.
 *  Para alterar telefone, horários, serviços, textos, avaliações
 *  ou fotos, edite SOMENTE este arquivo.
 *
 *  Legenda:
 *   ✅ CONFIRMADO   → dado oficial fornecido pelo cliente
 *   ⚠️ A CONFIRMAR  → sugestão; validar com o proprietário
 * ============================================================
 */

export type DayKey = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo … 6 = sábado

export interface OpeningPeriod {
  /** "HH:MM" no fuso America/Sao_Paulo */
  open: string
  close: string
}

/**
 * Situação de direitos de cada imagem (não aparece no site; serve para controle antes da publicação).
 *  - 'autorizacao-pendente' → foto real do estabelecimento (Google Maps). Precisa de autorização
 *                             de quem fotografou antes de publicar.
 *  - 'origem-a-confirmar'   → imagem enviada pelo cliente, de origem desconhecida (aparenta ser gerada por IA).
 *  - 'licenca-livre'        → Unsplash License: uso comercial gratuito, sem necessidade de crédito.
 */
export type ImageRights = 'autorizacao-pendente' | 'origem-a-confirmar' | 'licenca-livre'

export interface ImageSource {
  rights: ImageRights
  /** De onde veio a imagem */
  origin: string
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  icon: 'droplets' | 'armchair' | 'spray' | 'sparkles' | 'gem' | 'shield'
  image: string
  imageAlt: string
  /** Ponto focal do enquadramento (CSS object-position). Padrão: '50% 50%' */
  imagePosition?: string
  /** Fotos ilustrativas não são de veículos atendidos */
  illustrative: boolean
  /** ⚠️ false = serviço ainda não confirmado pelo proprietário */
  confirmed: boolean
  source: ImageSource
}

export interface GalleryItem {
  src: string
  alt: string
  title: string
  /** Formato do card na galeria */
  shape: 'wide' | 'tall' | 'square'
  /** true = foto real do estabelecimento */
  real: boolean
  source: ImageSource
}

const address = {
  street: 'Av. Jamaris, 40', // ✅
  neighborhood: 'Indianópolis', // ✅
  city: 'São Paulo', // ✅
  state: 'SP', // ✅
  zip: '04078-000', // ✅
  country: 'BR',
}

const fullAddress = `${address.street} - ${address.neighborhood}, ${address.city} - ${address.state}, ${address.zip}`
const mapsQuery = encodeURIComponent(`Alemão Lava Rápido e Estética Automotiva, ${fullAddress}`)

export const business = {
  /** ✅ Nome oficial */
  name: 'Alemão Lava Rápido e Estética Automotiva',
  shortName: 'Alemão Lava Rápido',
  brand: {
    top: 'ALEMÃO', // ✅ selo original
    bottom: 'LAVA RÁPIDO', // ✅ selo original
    /**
     * ⚠️ A CONFIRMAR — frase curva dentro do selo. Lida no logo original (baixa resolução)
     * como "lavagens e estética automotiva" (plural).
     */
    logoTagline: 'lavagens e estética automotiva',
    /**
     * ⚠️ A CONFIRMAR — ano do selo. No logo original lê-se "Desde 201_"; o último dígito
     * está ilegível (parece 8, mas pode ser 6 ou 0). Deixe '' para ocultar.
     */
    since: '2018',
  },

  /** ✅ Contato oficial */
  phone: {
    display: '(11) 95495-5448',
    e164: '+5511954955448',
    whatsapp: '5511954955448',
  },
  whatsappMessage:
    'Olá! Conheci o Alemão Lava Rápido pelo site e gostaria de saber mais sobre os serviços.',

  address,
  fullAddress,
  timeZone: 'America/Sao_Paulo',

  /** ✅ Horários oficiais. Dia sem entrada = fechado. */
  hours: {
    1: { open: '08:00', close: '18:00' },
    2: { open: '08:00', close: '18:00' },
    3: { open: '08:00', close: '18:00' },
    4: { open: '08:00', close: '18:00' },
    5: { open: '08:00', close: '18:00' },
  } as Partial<Record<DayKey, OpeningPeriod>>,

  /** ✅ Reputação confirmada no Google */
  rating: { value: 4.8, count: 25, source: 'Google' },

  /** ✅ Depoimentos reais fornecidos pelo cliente (sem nomes — não inventar) */
  testimonials: [
    'Top 1000 Lavagem perfeita super recomendo serviço de primeira muito obrigada.',
    'Buscou o carro no meu trabalho e depois trouxe de volta sem problemas.',
    'Marquei o horário pelo WhatsApp e o serviço correspondeu às minhas expectativas.',
  ],

  links: {
    maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
    mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&output=embed&hl=pt-BR`,
    /** Redes sociais: preencher quando confirmadas (vazio = não exibe) */
    instagram: '',
    facebook: '',
  },

  /** Usado em SEO / Open Graph. Preencher com o domínio definitivo, sem barra final. */
  siteUrl: '',

  seo: {
    title: 'Alemão Lava Rápido | Estética Automotiva em Indianópolis, São Paulo',
    description:
      'Lava rápido e estética automotiva em Indianópolis, São Paulo. Lavagem, limpeza interna, higienização e polimento com cuidado em cada detalhe. Nota 4,8 no Google. Agende pelo WhatsApp.',
    keywords:
      'lava rápido Indianópolis, lava rápido Moema, estética automotiva São Paulo, lavagem de carros Indianópolis, higienização automotiva, polimento automotivo, Av. Jamaris',
  },
} as const

/**
 * ⚠️ A CONFIRMAR — categorias sugeridas no briefing.
 * Descrições propositalmente genéricas: não citam preços, prazos ou produtos.
 */
export const services: ServiceItem[] = [
  {
    id: 'lavagem',
    title: 'Lavagem automotiva',
    description: 'Limpeza externa cuidadosa da carroceria, rodas e vidros, respeitando cada superfície do veículo.',
    icon: 'droplets',
    image: '/images/services/lavagem-espuma-bmw-estudio',
    imageAlt: 'BMW coberto de espuma recebendo lavagem em estúdio escuro (imagem ilustrativa)',
    imagePosition: '50% 46%',
    illustrative: true,
    confirmed: false,
    source: { rights: 'origem-a-confirmar', origin: 'Enviada pelo cliente; aparenta ser foto de outro estúdio (placa com a marca "CARISMATIC", trocada por placa lisa)' },
  },
  {
    id: 'limpeza-interna',
    title: 'Limpeza interna',
    description: 'Atenção aos detalhes do habitáculo: bancos, painel, tapetes e acabamentos.',
    icon: 'armchair',
    image: '/images/services/limpeza-interna-bancos-pincel',
    imageAlt: 'Profissional limpando o interior de um carro com pincel (imagem ilustrativa)',
    imagePosition: '62% 50%',
    illustrative: true,
    confirmed: false,
    source: { rights: 'origem-a-confirmar', origin: 'Enviada pelo cliente (captura do Google Imagens); site de origem desconhecido' },
  },
  {
    id: 'higienizacao',
    title: 'Higienização',
    description: 'Cuidado profundo com o interior para um ambiente mais limpo e agradável.',
    icon: 'spray',
    image: '/images/services/higienizacao',
    imageAlt: 'Detalhe de higienização de estofado em couro (imagem ilustrativa)',
    illustrative: true,
    confirmed: false,
    source: { rights: 'origem-a-confirmar', origin: 'Enviada pelo cliente (referência 1, recorte); origem desconhecida, aparenta ser IA' },
  },
  {
    id: 'polimento',
    title: 'Polimento',
    description: 'Realce do brilho e da profundidade da pintura, valorizando a aparência do carro.',
    icon: 'sparkles',
    image: '/images/services/polimento-politriz-carro-azul',
    imageAlt: 'Profissional aplicando politriz na lataria de um carro azul-escuro (imagem ilustrativa)',
    imagePosition: '50% 55%',
    illustrative: true,
    confirmed: false,
    source: { rights: 'origem-a-confirmar', origin: 'Enviada pelo cliente; origem desconhecida, aparenta ser IA' },
  },
  {
    id: 'cristalizacao',
    title: 'Cristalização',
    description: 'Acabamento que intensifica o brilho e ajuda a proteger a pintura no dia a dia.',
    icon: 'gem',
    image: '/images/services/cristalizacao',
    imageAlt: 'Carro escuro com reflexos em estúdio iluminado (imagem ilustrativa)',
    illustrative: true,
    confirmed: false,
    source: { rights: 'licenca-livre', origin: 'Unsplash — https://images.unsplash.com/photo-1626668893632-6f3a4466d22f' },
  },
  {
    id: 'estetica',
    title: 'Estética automotiva',
    description: 'Cuidados completos para manter seu veículo sempre bonito e bem apresentado.',
    icon: 'shield',
    image: '/images/services/estetica-automotiva',
    imageAlt: 'Lavagem manual com espuma em carro escuro (imagem ilustrativa)',
    illustrative: true,
    confirmed: false,
    source: { rights: 'licenca-livre', origin: 'Unsplash — https://images.unsplash.com/photo-1607860108855-64acf2078ed9' },
  },
]

/** ✅ Fotos reais do estabelecimento (Google Maps do Alemão). Caminho sem extensão. */
export const gallery: GalleryItem[] = [
  { src: '/images/gallery/ferrari-296-vermelha', alt: 'Ferrari 296 vermelha no Alemão Lava Rápido', title: 'Ferrari 296', shape: 'wide', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (mai/2025)' } },
  { src: '/images/gallery/porsche-911-azul', alt: 'Porsche 911 azul no Alemão Lava Rápido', title: 'Porsche 911', shape: 'square', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (data não visível)' } },
  { src: '/images/gallery/urus-preta', alt: 'Lamborghini Urus preta no Alemão Lava Rápido', title: 'Lamborghini Urus', shape: 'square', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (data não visível)' } },
  { src: '/images/gallery/bmw-x3-preta', alt: 'BMW X3 preta no Alemão Lava Rápido', title: 'BMW X3', shape: 'wide', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (data não visível)' } },
  { src: '/images/gallery/porsche-cayenne-vermelho', alt: 'Porsche Cayenne Coupé vermelho no Alemão Lava Rápido', title: 'Porsche Cayenne Coupé', shape: 'square', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (data não visível)' } },
  { src: '/images/gallery/mercedes-glb-azul', alt: 'Mercedes-Benz GLB azul no Alemão Lava Rápido', title: 'Mercedes-Benz GLB', shape: 'wide', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (2021)' } },
  { src: '/images/gallery/porsche-boxster-preto', alt: 'Porsche Boxster preto no Alemão Lava Rápido', title: 'Porsche Boxster', shape: 'square', real: true, source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (data não visível)' } },
]

/** ✅ Fotos reais usadas na seção Sobre */
export const aboutImages = {
  main: {
    src: '/images/gallery/ferrari-296-frente',
    alt: 'Ferrari 296 vermelha na área de lavagem do Alemão',
    source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (mai/2025)' } as ImageSource,
  },
  secondary: {
    src: '/images/gallery/porsche-911-preto',
    alt: 'Porsche 911 preto recém-lavado no Alemão',
    source: { rights: 'autorizacao-pendente', origin: 'Google Maps do estabelecimento (data não visível)' } as ImageSource,
  },
}

export const heroImage = {
  /**
   * ⚠️ Origem a confirmar (imagem enviada pelo cliente, aparenta ser IA; mostra o emblema da Ferrari).
   * Alternativa segura (Unsplash) já preparada: '/images/alternativas/hero-alternativa-estudio'
   * — ao trocar, atualize também o alt abaixo.
   */
  source: { rights: 'origem-a-confirmar', origin: 'Enviada pelo cliente (referência 3)' } as ImageSource,
  src: '/images/hero/hero-car-wash',
  alt: 'Esportivo preto coberto de espuma em ambiente de lavagem com iluminação azul (imagem ilustrativa)',
}

export const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'avaliacoes', label: 'Avaliações' },
  { id: 'contato', label: 'Contato' },
] as const

export const dayNames: Record<DayKey, string> = {
  0: 'Domingo',
  1: 'Segunda-feira',
  2: 'Terça-feira',
  3: 'Quarta-feira',
  4: 'Quinta-feira',
  5: 'Sexta-feira',
  6: 'Sábado',
}

/** Ordem de exibição (segunda → domingo) */
export const weekOrder: DayKey[] = [1, 2, 3, 4, 5, 6, 0]
