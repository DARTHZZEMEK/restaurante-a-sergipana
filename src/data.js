export const BUSINESS = {
  slug: 'restaurante-a-sergipana',
  storageKey: 'sergipana_marmitex_cart_v1',
  name: 'Restaurante A Sergipana',
  shortName: 'A Sergipana',
  neighborhood: 'Cidade Boa Vista · Suzano - SP',
  tagline: 'Tempero caseiro autêntico na Cidade Boa Vista: a famosa Feijoada da Sergipana, baião de dois, carne de panela e marmitex caprichadas.',
  heroImage: '/images/hero-sergipana.webp',
  heroAlt: 'Feijoada completa e pratos caseiros do Restaurante A Sergipana em Suzano',
  heroOverlay:
    'linear-gradient(100deg,rgba(20,15,12,0.93)_0%,rgba(20,15,12,0.74)_52%,rgba(20,15,12,0.44)_100%)',
  address: 'R. Yolanda Shigueka Sudô, 37 — Cidade Boa Vista, Suzano - SP (CEP 08693-600)',
  mapsUrl:
    'https://www.google.com/maps/place/Restaurante+A+Sergipana/@-23.5054998,-46.3003389,17z/data=!3m1!4b1!4m6!3m5!1s0x94ce7bcb8115025b:0xabd77b33edbd8e18!8m2!3d-23.5054998!4d-46.3003389',
  hoursText: 'Segunda a Sábado · 11h às 15h',
  openLabel: 'Aberto agora',
  closedLabel: 'Seg a Sáb · 11h às 15h',
  rating: '4,7',
  ratingLabel: '4,7 no Google (195 avaliações) · Boa Vista',
  // WhatsApp de demonstração (substituir por 5511997852141 na ativação oficial)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Feijoada & Típicos', categoryId: 'especiais' },
  secondaryCta: { label: 'Marmitex & Executivos', categoryId: 'marmitex' },
  searchPlaceholder: 'Buscar feijoada, baião, rabada, sarapatel, parmegiana, marmitex...',
  emptySearchHint: 'Tente buscar por feijoada, baião, rabada, bife, parmegiana ou bebida.',
  footerSubtext: 'Almoço caseiro no salão, retirada rápida e entrega de marmitex na Boa Vista.',
  paymentSummary: 'Pix, Crédito, Débito, VR e Dinheiro',
  orderTypes: [
    { id: 'delivery', label: 'Entrega' },
    { id: 'retirada', label: 'Retirada' },
    { id: 'mesa', label: 'No salão' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'VR', 'Dinheiro'],
  highlights: [
    'Nota 4,7 ★ no Google (195 avaliações) — famosa pela melhor Feijoada da região',
    'Marmitex P, M e G montadas na hora entre 11h e 15h sem perder tempo no WhatsApp',
    'Pratos tradicionais nordestinos e brasileiros com tempero caseiro',
  ],
  upgradeOffer: null,
  tutorialTitle: 'Como este cardápio agiliza o almoço da Sergipana',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Link oficial no Google Maps (195 avaliações · 4,7 ★)',
      title: 'Para de perder pedidos no horário de pico das 11h às 15h',
      desc: 'No almoço tudo acontece rápido. Em vez de responder dezenas de pessoas perguntando "qual o cardápio de hoje?" no @asergipana.marmitex, você manda 1 link direto com tamanhos P, M e G e adicionais.',
      tip: 'Funciona no Google Maps, bio do Instagram e resposta automática do WhatsApp.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Tamanho M/G, ovo frito e bebidas que aumentam o ticket',
      title: 'Cliente escolhe tamanho e bebida em 1 toque',
      desc: 'Na hora de pedir a Feijoada ou marmitex, o cliente escolhe o tamanho (P, M ou G), adiciona bife/ovo extra e recebe sugestão de suco ou refrigerante na comanda.',
      tip: 'Sobe o ticket médio do almoço sem precisar digitar nada.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Pedido mastigado para montar a marmitex',
      title: 'Resumo limpo com tamanho, retirada/entrega e pagamento',
      desc: 'Chega pronto na cozinha com nome, tamanho da marmitex, observações (ex.: sem cebola/feijão separado), endereço e troco.',
      sample: [
        '*NOVO PEDIDO - RESTAURANTE A SERGIPANA*',
        '*Cliente:* Rodrigo · *Modalidade:* Entrega',
        '- 1x Feijoada Completa da Sergipana (R$ 32,00)',
        '   > Tamanho Médio (M) · Com torresmo e couve',
        '- 1x Refrigerante Lata (R$ 7,00) > Guaraná Antarctica',
        '*Total:* R$ 39,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + atualização do cardápio do dia',
      title: '100% do lucro fica com A Sergipana',
      desc: 'Sem pagar comissão de iFood. E sempre que quiser destacar o prato do dia ou ajustar valores, a manutenção mensal atualiza tudo rapidamente pelo WhatsApp.',
      tip: 'Teste agora montar uma Feijoada ou marmitex!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'especiais', name: 'Feijoada & Típicos da Casa', subtitle: 'Os pratos mais elogiados pelos clientes da Cidade Boa Vista' },
  { id: 'marmitex', name: 'Marmitex & Pratos do Dia', subtitle: 'Escolha o tamanho (P, M ou G) com arroz, feijão e acompanhamentos' },
  { id: 'bebidas', name: 'Bebidas', subtitle: 'Refrigerantes, sucos naturais e água bem gelada' },
]

export const FEATURED_IDS = ['feijoada-sergipana', 'baiao-dois', 'rabada-caseira', 'bife-parmegiana']
export const CROSS_SELL_DRINK_IDS = ['refri-lata', 'suco-natural', 'agua-mineral']

const MARMITEX_SIZE = {
  id: 'tamanho',
  label: 'Tamanho da Marmitex / Prato',
  hint: 'Escolha 1',
  type: 'single',
  defaults: [1],
  choices: [
    { label: 'Pequena (P)', delta: -3 },
    { label: 'Média (M)', delta: 0 },
    { label: 'Grande (G)', delta: 5 },
  ],
}

const PRATO_PREFS = {
  id: 'prefs',
  label: 'Preferências',
  hint: 'Grátis',
  type: 'multi',
  defaults: [],
  choices: ['Feijão separado', 'Sem salada', 'Sem cebola', 'Caprichar na farofa'],
}

export const ITEMS = [
  {
    id: 'feijoada-sergipana',
    category: 'especiais',
    name: 'Feijoada Completa da Sergipana',
    price: 32.0,
    tag: 'Mais elogiada',
    image: '/images/feijoada.webp',
    desc: 'A queridinha da Boa Vista! Feijão preto encorpado com carnes nobres, arroz soltinho, couve refogada, farofa, laranja e vinagrete.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'baiao-dois',
    category: 'especiais',
    name: 'Baião de Dois Tradicional',
    price: 28.0,
    tag: 'Nordestino',
    image: '/images/baiao.webp',
    desc: 'Arroz com feijão de corda, carne seca desfiada, queijo coalho, calabresa e cheiro-verde.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'rabada-caseira',
    category: 'especiais',
    name: 'Rabada / Mocotó Caseiro',
    price: 32.0,
    image: '/images/rabada.webp',
    desc: 'Cozimento lento com tempero caseiro marcante, acompanhado de arroz branco, pirão/feijão e salada.',
    options: [MARMITEX_SIZE],
  },
  {
    id: 'sarapatel-casa',
    category: 'especiais',
    name: 'Sarapatel / Dobradinha',
    price: 30.0,
    image: '/images/sarapatel.webp',
    desc: 'Receita tradicional bem temperada servida quentinha com arroz e farofa.',
    options: [MARMITEX_SIZE],
  },
  {
    id: 'bife-parmegiana',
    category: 'marmitex',
    name: 'Bife à Parmegiana',
    price: 28.0,
    tag: 'Sucesso',
    image: '/images/bife-parmegiana.webp',
    desc: 'Bife empanado com molho caseiro e queijo derretido, arroz, feijão e fritas.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'contra-file-s',
    category: 'marmitex',
    name: 'Contra Filé Grelhado',
    price: 30.0,
    image: '/images/contra-file.webp',
    desc: 'Contra filé suculento acebolado na chapa com arroz, feijão e acompanhamentos do dia.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'carne-panela',
    category: 'marmitex',
    name: 'Carne de Panela com Batata',
    price: 25.0,
    image: '/images/carne-panela.webp',
    desc: 'Carne macia desmanchando no caldo com batatas, arroz, feijão e salada.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'file-frango-s',
    category: 'marmitex',
    name: 'Filé de Frango / Milanesa',
    price: 24.0,
    image: '/images/file-frango.webp',
    desc: 'Filé de frango grelhado ou empanado crocante com arroz, feijão e guarnição.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'bisteca-s',
    category: 'marmitex',
    name: 'Bisteca Suína na Chapa',
    price: 24.0,
    image: '/images/bisteca.webp',
    desc: 'Bisteca suína douradinha com arroz, feijão, couve ou farofa.',
    options: [MARMITEX_SIZE, PRATO_PREFS],
  },
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 350ml',
    price: 7.0,
    image: '/images/refri.webp',
    desc: 'Refrigerante bem gelado.',
    options: [{ id: 'sabor', label: 'Sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Coca-Cola', 'Guaraná Antarctica', 'Fanta Laranja', 'Sprite'] }],
  },
  {
    id: 'suco-natural',
    category: 'bebidas',
    name: 'Suco Natural 500ml',
    price: 10.0,
    image: '/images/suco.webp',
    desc: 'Suco da fruta geladinho.',
    options: [{ id: 'sabor', label: 'Sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Laranja', 'Maracujá', 'Limão', 'Abacaxi'] }],
  },
  {
    id: 'agua-mineral',
    category: 'bebidas',
    name: 'Água Mineral 500ml',
    price: 4.0,
    image: '/images/agua.webp',
    desc: 'Com ou sem gás.',
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const now = new Date()
  if (now.getDay() === 0) return false
  const h = now.getHours()
  return h >= 11 && h < 15
}
