/** Famílias de comércio e direções visuais usadas pelo gerador de prompts de site. */

export type DirectionKey = 'classica' | 'moderna' | 'aconchegante'

export type Direction = {
  key: DirectionKey
  name: string
  mood: string
  display: string
  body: string
  radius: string
  details: string
}

export const DIRECTIONS: Direction[] = [
  {
    key: 'classica',
    name: 'Clássica',
    mood: 'elegante e tradicional: serifa nos títulos, muito respiro, poucos elementos e alinhamento impecável',
    display: 'Fraunces',
    body: 'Source Sans 3',
    radius: '4px',
    details: 'linhas finas de 1px como divisórias, títulos grandes em serifa, fotos em proporção retrato com moldura fina, números e preços alinhados em colunas',
  },
  {
    key: 'moderna',
    name: 'Moderna',
    mood: 'limpa e geométrica: contraste forte, blocos de cor sólida, tipografia grande e segura',
    display: 'Space Grotesk',
    body: 'Manrope',
    radius: '14px',
    details: 'grid assimétrico, blocos de cor do acento ocupando faixas inteiras, números grandes como destaque, microinterações discretas no hover',
  },
  {
    key: 'aconchegante',
    name: 'Aconchegante',
    mood: 'calorosa e próxima: tons quentes, cantos arredondados, sensação de lugar conhecido do bairro',
    display: 'DM Serif Display',
    body: 'Nunito Sans',
    radius: '20px',
    details: 'cantos arredondados generosos, fotos de pessoas e do ambiente, fundos em blocos suaves alternados, ícones de traço arredondado',
  },
]

export type Palette = { bg: string; surface: string; text: string; muted: string; accent: string; onAccent: string }

export type Family = {
  key: string
  label: string
  schemaType: string
  keywords: string[]
  promise: string
  personality: string
  audience: string
  cta: string
  waMessage: string
  photos: string
  sections: { title: string; content: string }[]
  voice: { write: string[]; avoid: string[] }
  palettes: Record<DirectionKey, Palette>
}

const f = (x: Family) => x

export const FAMILIES: Record<string, Family> = {
  barbearia: f({
    key: 'barbearia',
    label: 'Barbearia',
    schemaType: 'BarberShop',
    keywords: ['barbear', 'barber'],
    promise: 'Corte no ponto, sem espera e sem conversa fiada: você agenda pelo WhatsApp e sai daqui no estilo.',
    personality: 'confiante, direta, com orgulho do ofício; trata o cliente pelo nome',
    audience: 'homens do bairro que querem corte e barba bem feitos, com horário marcado',
    cta: 'Agendar pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero agendar um horário.',
    photos: 'fotos reais dos cortes (antes e depois), das cadeiras e dos barbeiros trabalhando; luz quente, sem banco de imagens',
    sections: [
      { title: 'Abertura', content: 'Nome da barbearia, a promessa em uma linha, nota no Google e botão de agendar pelo WhatsApp.' },
      { title: 'Serviços e preços', content: 'Tabela clara (corte, barba, combo, sobrancelha…) com preço e duração; destaque o combo mais pedido.' },
      { title: 'Trabalhos', content: 'Galeria de cortes recentes em grade; legendas curtas com o nome do estilo.' },
      { title: 'A equipe', content: 'Barbeiros com foto, nome e especialidade.' },
      { title: 'Avaliações', content: 'A nota e o número de avaliações do Google em destaque, com 2–3 depoimentos curtos (só se fornecidos).' },
      { title: 'Como chegar', content: 'Endereço, horários, mapa incorporado e botão de rota.' },
    ],
    voice: {
      write: ['Corte + barba por R$ 55. Agenda pelo WhatsApp.', 'Chegou, sentou, saiu no estilo.'],
      avoid: ['Venha viver uma experiência única!', 'Somos referência em excelência capilar.'],
    },
    palettes: {
      classica: { bg: '#f4efe6', surface: '#fffaf2', text: '#1c1a17', muted: '#5c5347', accent: '#8a5a2b', onAccent: '#ffffff' },
      moderna: { bg: '#111111', surface: '#1b1b1b', text: '#f2f2f2', muted: '#b3b3b3', accent: '#e0b04a', onAccent: '#111111' },
      aconchegante: { bg: '#f6efe7', surface: '#fffaf4', text: '#2a211b', muted: '#6b5a4c', accent: '#9c3d2e', onAccent: '#ffffff' },
    },
  }),
  beleza: f({
    key: 'beleza',
    label: 'Beleza e estética',
    schemaType: 'BeautySalon',
    keywords: ['salao', 'beleza', 'estetic', 'manicure', 'unha', 'cabeleir', 'sobrancelha', 'maquiag', 'spa', 'depila', 'cilio', 'lash'],
    promise: 'Cuidado de verdade, com hora marcada e resultado que dá para ver nas fotos.',
    personality: 'acolhedora, cuidadosa, segura do próprio trabalho; nunca exagerada',
    audience: 'mulheres do bairro que querem um lugar de confiança para se cuidar',
    cta: 'Agendar pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero agendar um horário.',
    photos: 'fotos reais de resultados (com autorização), do espaço e das profissionais; luz natural, tons suaves',
    sections: [
      { title: 'Abertura', content: 'Nome, a promessa, nota no Google e botão de agendar.' },
      { title: 'Serviços', content: 'Serviços agrupados por tipo (cabelo, unhas, estética…) com preço "a partir de" e duração.' },
      { title: 'Resultados', content: 'Galeria de antes e depois ou trabalhos recentes.' },
      { title: 'Quem atende', content: 'Profissionais com foto, nome e especialidade.' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google, depoimentos curtos se fornecidos.' },
      { title: 'Endereço e horários', content: 'Endereço, horários, mapa e botão de rota.' },
    ],
    voice: {
      write: ['Unhas em gel a partir de R$ 90. Hora marcada, sem pressa.', 'Seu horário, só seu.'],
      avoid: ['Realce sua beleza interior e exterior!', 'Transformação total garantida.'],
    },
    palettes: {
      classica: { bg: '#faf6f4', surface: '#ffffff', text: '#2b1f22', muted: '#6e5a5f', accent: '#9b4f63', onAccent: '#ffffff' },
      moderna: { bg: '#ffffff', surface: '#f7f2f4', text: '#1a1a1a', muted: '#5f5f66', accent: '#c2185b', onAccent: '#ffffff' },
      aconchegante: { bg: '#fbf3ee', surface: '#fffaf6', text: '#3a2a25', muted: '#75605a', accent: '#a8553e', onAccent: '#ffffff' },
    },
  }),
  saude: f({
    key: 'saude',
    label: 'Saúde',
    schemaType: 'MedicalClinic',
    keywords: ['odonto', 'dentist', 'clinica', 'fisio', 'psicolog', 'medic', 'nutri', 'fono', 'laborat', 'consultorio', 'terapia', 'quiropra'],
    promise: 'Atendimento perto de você, com hora marcada e explicação clara em cada etapa.',
    personality: 'calma, competente, humana; transmite segurança sem jargão',
    audience: 'moradores da região que procuram um profissional de confiança e querem marcar sem complicação',
    cta: 'Marcar consulta pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e gostaria de marcar uma consulta.',
    photos: 'fotos reais do consultório, da recepção e dos profissionais; ambiente claro e limpo, nada de banco de imagens com jaleco genérico',
    sections: [
      { title: 'Abertura', content: 'Nome, especialidade, a promessa, nota no Google e botão de marcar consulta.' },
      { title: 'Tratamentos', content: 'Tratamentos principais em cartões com uma frase simples cada, sem promessas de resultado.' },
      { title: 'Profissionais', content: 'Foto, nome, formação e registro profissional (CRO/CRM/CRP) quando fornecido.' },
      { title: 'Como funciona', content: 'Três passos: chamar no WhatsApp, avaliação, tratamento.' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google; depoimentos só se fornecidos.' },
      { title: 'Endereço e horários', content: 'Endereço, horários, mapa, convênios aceitos (se informados).' },
    ],
    voice: {
      write: ['Avaliação sem compromisso. Você entende o tratamento antes de começar.', 'Implantes no Centro, com horário que cabe na sua rotina.'],
      avoid: ['Sorriso perfeito garantido!', 'O melhor tratamento da cidade.'],
    },
    palettes: {
      classica: { bg: '#f7f9fb', surface: '#ffffff', text: '#10243e', muted: '#4f6077', accent: '#1f5f8b', onAccent: '#ffffff' },
      moderna: { bg: '#ffffff', surface: '#f1f7f8', text: '#0f1f2b', muted: '#4d5e6b', accent: '#0b7a75', onAccent: '#ffffff' },
      aconchegante: { bg: '#f6f8f4', surface: '#ffffff', text: '#1f2a24', muted: '#56645b', accent: '#3d6b52', onAccent: '#ffffff' },
    },
  }),
  alimentacao: f({
    key: 'alimentacao',
    label: 'Alimentação',
    schemaType: 'Restaurant',
    keywords: ['restaurante', 'lanchonete', 'pizzar', 'hamburg', 'burger', 'churrasc', 'sushi', 'japones', 'marmit', 'comida', 'espetinho', 'pastel', 'bar ', 'boteco', 'self-service', 'self service'],
    promise: 'Comida que dá vontade só de olhar, e pedir é uma mensagem no WhatsApp.',
    personality: 'generosa, apetitosa, animada na medida; fala de sabor, não de "experiência"',
    audience: 'gente da região com fome, decidindo onde comer ou pedir hoje',
    cta: 'Pedir pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero fazer um pedido.',
    photos: 'fotos reais dos pratos, de perto e com boa luz; o salão cheio; nada de comida de banco de imagens',
    sections: [
      { title: 'Abertura', content: 'Nome, o prato estrela em foto grande, a promessa, nota no Google e botões "Pedir pelo WhatsApp" e "Ver cardápio".' },
      { title: 'Cardápio', content: 'Cardápio por categorias com preço; destaque 3 mais pedidos. Se houver iFood, link discreto.' },
      { title: 'Ambiente', content: 'Fotos do salão e da equipe; capacidade e se aceita reservas.' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Horários e entrega', content: 'Horários, área de entrega e taxa (se informadas), endereço e mapa.' },
    ],
    voice: {
      write: ['Marmita do dia R$ 22, entregue quentinha até 13h.', 'Pizza grande de calabresa por R$ 49. Pede aqui.'],
      avoid: ['Uma explosão de sabores inesquecível!', 'Experiência gastronômica única.'],
    },
    palettes: {
      classica: { bg: '#f8f3ea', surface: '#fffbf3', text: '#23190f', muted: '#5f5040', accent: '#8c2f1c', onAccent: '#ffffff' },
      moderna: { bg: '#fffdf7', surface: '#fff3e0', text: '#1d1a16', muted: '#5b544b', accent: '#c2410c', onAccent: '#ffffff' },
      aconchegante: { bg: '#f7efe3', surface: '#fffaf2', text: '#2d2118', muted: '#6a594a', accent: '#7a4a1f', onAccent: '#ffffff' },
    },
  }),
  doces: f({
    key: 'doces',
    label: 'Padaria, doces e café',
    schemaType: 'Bakery',
    keywords: ['padaria', 'confeit', 'doce', 'bolo', 'acai', 'sorvet', 'cafe', 'brigadeir', 'chocolat', 'panific', 'gelato'],
    promise: 'Feito todo dia, pertinho de você: escolhe pelo site e encomenda pelo WhatsApp.',
    personality: 'carinhosa, artesanal, cheia de detalhes; fala do que sai do forno hoje',
    audience: 'vizinhos que querem o café da manhã, o doce da tarde ou a encomenda da festa',
    cta: 'Encomendar pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero fazer uma encomenda.',
    photos: 'fotos reais dos produtos de perto, da vitrine e do balcão; luz da manhã, texturas',
    sections: [
      { title: 'Abertura', content: 'Nome, produto estrela em foto grande, a promessa, nota no Google e botão de encomendar.' },
      { title: 'Produtos', content: 'Linhas de produtos com foto e preço (por unidade, quilo ou tamanho).' },
      { title: 'Encomendas', content: 'Como encomendar: prazo mínimo, tamanhos, sabores, retirada ou entrega.' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Horários e endereço', content: 'Horários (inclusive fins de semana), endereço e mapa.' },
    ],
    voice: {
      write: ['Pão francês saindo às 6h e às 16h.', 'Bolo de festa com 3 dias de antecedência. Escolhe o sabor e chama no WhatsApp.'],
      avoid: ['Momentos doces que adoçam sua vida!', 'A melhor padaria do universo.'],
    },
    palettes: {
      classica: { bg: '#fbf6f1', surface: '#ffffff', text: '#2e1f1a', muted: '#6d5a52', accent: '#7b3f61', onAccent: '#ffffff' },
      moderna: { bg: '#fff8fb', surface: '#ffffff', text: '#24131c', muted: '#645560', accent: '#5b2a86', onAccent: '#ffffff' },
      aconchegante: { bg: '#fbf2e8', surface: '#fffaf3', text: '#33241a', muted: '#6e5b4b', accent: '#a14b2a', onAccent: '#ffffff' },
    },
  }),
  pet: f({
    key: 'pet',
    label: 'Pet',
    schemaType: 'PetStore',
    keywords: ['pet', 'veterin', 'banho e tosa', 'tosa', 'agropecuar', 'racao'],
    promise: 'Seu bicho bem cuidado por quem gosta de bicho, com horário marcado pelo WhatsApp.',
    personality: 'carinhosa, confiável, leve; fala com o dono e com respeito pelo animal',
    audience: 'tutores da região que querem banho, tosa, consulta ou ração sem dor de cabeça',
    cta: 'Agendar pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero agendar um horário para o meu pet.',
    photos: 'fotos reais dos pets atendidos (com autorização), do espaço e da equipe',
    sections: [
      { title: 'Abertura', content: 'Nome, a promessa, nota no Google e botão de agendar.' },
      { title: 'Serviços', content: 'Banho, tosa, consulta, vacinas, táxi dog… com preço por porte quando houver.' },
      { title: 'Como cuidamos', content: 'Três diferenciais concretos (ex.: produtos, acompanhamento por foto, buscamos em casa).' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Endereço e horários', content: 'Endereço, horários e mapa.' },
    ],
    voice: {
      write: ['Banho e tosa a partir de R$ 50. Mandamos foto quando fica pronto.', 'Busca e entrega no bairro.'],
      avoid: ['Seu pet merece o melhor do mundo!', 'Amor incondicional em cada atendimento.'],
    },
    palettes: {
      classica: { bg: '#f6f7f2', surface: '#ffffff', text: '#1e2a22', muted: '#55625a', accent: '#2f6b4f', onAccent: '#ffffff' },
      moderna: { bg: '#ffffff', surface: '#f3f7ff', text: '#14213d', muted: '#51607a', accent: '#1d4ed8', onAccent: '#ffffff' },
      aconchegante: { bg: '#fbf5ea', surface: '#fffbf4', text: '#2f2416', muted: '#6a5a44', accent: '#9a4614', onAccent: '#ffffff' },
    },
  }),
  automotivo: f({
    key: 'automotivo',
    label: 'Automotivo',
    schemaType: 'AutoRepair',
    keywords: ['oficina', 'mecanic', 'lava', 'funilaria', 'pneu', 'borrachar', 'auto eletric', 'autoeletric', 'moto', 'estetica automotiva', 'polimento', 'insulfilm', 'som automotivo'],
    promise: 'Seu carro resolvido com orçamento claro antes de mexer em qualquer coisa.',
    personality: 'honesta, prática, técnica sem enrolar',
    audience: 'motoristas da região que precisam de conserto ou cuidado com o carro e têm medo de ser enganados',
    cta: 'Pedir orçamento pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero um orçamento para o meu carro.',
    photos: 'fotos reais da oficina, dos equipamentos e de serviços feitos; ambiente organizado',
    sections: [
      { title: 'Abertura', content: 'Nome, a promessa, nota no Google e botão de orçamento.' },
      { title: 'Serviços', content: 'Lista de serviços com o que está incluído; preços "a partir de" quando fornecidos.' },
      { title: 'Por que confiar', content: 'Orçamento antes do serviço, garantia, peças, tempo de mercado (só o que for informado).' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Endereço e horários', content: 'Endereço, horários, mapa e se atende com hora marcada.' },
    ],
    voice: {
      write: ['Orçamento pelo WhatsApp antes de qualquer serviço.', 'Troca de óleo em 30 minutos, com hora marcada.'],
      avoid: ['Seu carro merece tratamento VIP!', 'Excelência automotiva de ponta.'],
    },
    palettes: {
      classica: { bg: '#f3f4f6', surface: '#ffffff', text: '#111827', muted: '#4b5563', accent: '#1f3a5f', onAccent: '#ffffff' },
      moderna: { bg: '#0f1115', surface: '#181b21', text: '#f3f4f6', muted: '#a3a9b5', accent: '#f5b301', onAccent: '#0f1115' },
      aconchegante: { bg: '#f5f2ed', surface: '#ffffff', text: '#22201c', muted: '#5e5a52', accent: '#b42318', onAccent: '#ffffff' },
    },
  }),
  fitness: f({
    key: 'fitness',
    label: 'Fitness',
    schemaType: 'HealthClub',
    keywords: ['academia', 'pilates', 'crossfit', 'yoga', 'funcional', 'personal', 'luta', 'danca', 'jiu', 'muay', 'box', 'natacao'],
    promise: 'Treino perto de casa, com acompanhamento de verdade: a aula experimental é por nossa conta.',
    personality: 'energética, motivadora sem gritar, inclusiva com quem está começando',
    audience: 'moradores que querem começar ou voltar a treinar e precisam de um lugar perto e acolhedor',
    cta: 'Marcar aula experimental',
    waMessage: 'Olá! Vi o site da {nome} e quero marcar uma aula experimental.',
    photos: 'fotos reais das aulas, dos alunos (com autorização), dos equipamentos e dos professores',
    sections: [
      { title: 'Abertura', content: 'Nome, a promessa, nota no Google e botão da aula experimental.' },
      { title: 'Modalidades', content: 'Modalidades com uma frase cada e para quem é indicada.' },
      { title: 'Grade de horários', content: 'Tabela de horários por dia (se fornecida).' },
      { title: 'Planos', content: 'Planos e preços (mensal, trimestral…) quando informados.' },
      { title: 'Professores', content: 'Foto, nome e formação.' },
      { title: 'Endereço', content: 'Endereço, horário de funcionamento, mapa e estacionamento (se houver).' },
    ],
    voice: {
      write: ['Primeira aula grátis. Traz só a vontade.', 'Pilates em turmas de até 4 alunos.'],
      avoid: ['Seja a melhor versão de você mesmo!', 'No pain, no gain.'],
    },
    palettes: {
      classica: { bg: '#f5f5f4', surface: '#ffffff', text: '#1c1917', muted: '#57534e', accent: '#b91c1c', onAccent: '#ffffff' },
      moderna: { bg: '#0b0b0c', surface: '#161618', text: '#f5f5f5', muted: '#a8a8ad', accent: '#c6f432', onAccent: '#0b0b0c' },
      aconchegante: { bg: '#f4f1ec', surface: '#ffffff', text: '#23211d', muted: '#5d5850', accent: '#2f6f62', onAccent: '#ffffff' },
    },
  }),
  profissional: f({
    key: 'profissional',
    label: 'Serviços profissionais',
    schemaType: 'ProfessionalService',
    keywords: ['advog', 'contab', 'imobili', 'escola', 'idioma', 'autoescola', 'consult', 'arquitet', 'engenh', 'seguro', 'despachant', 'corretor', 'cartorio', 'reforco'],
    promise: 'Seu problema resolvido por quem conhece o assunto e explica em português claro.',
    personality: 'séria, clara, acessível; autoridade sem arrogância',
    audience: 'pessoas e pequenas empresas da região que precisam de um profissional de confiança',
    cta: 'Falar pelo WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e gostaria de mais informações.',
    photos: 'fotos reais do escritório e da equipe; retratos profissionais com fundo neutro',
    sections: [
      { title: 'Abertura', content: 'Nome, área de atuação, a promessa e botão de contato.' },
      { title: 'Áreas de atuação', content: 'Serviços em cartões com uma frase cada sobre o problema que resolvem.' },
      { title: 'Quem somos', content: 'Profissionais com foto, formação e registro (OAB/CRC/CRECI) quando informado.' },
      { title: 'Como funciona', content: 'Passos do primeiro contato até a solução.' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Contato e endereço', content: 'Endereço, horários e mapa.' },
    ],
    voice: {
      write: ['Abertura de MEI em até 2 dias úteis.', 'Primeira conversa sem custo, pelo WhatsApp.'],
      avoid: ['Soluções inovadoras e disruptivas para o seu negócio.', 'Excelência e comprometimento.'],
    },
    palettes: {
      classica: { bg: '#f7f6f2', surface: '#ffffff', text: '#1a1f2b', muted: '#535a68', accent: '#2b3a55', onAccent: '#ffffff' },
      moderna: { bg: '#ffffff', surface: '#f4f6f9', text: '#0f172a', muted: '#4b5567', accent: '#0f4c81', onAccent: '#ffffff' },
      aconchegante: { bg: '#f6f3ee', surface: '#ffffff', text: '#26231f', muted: '#5f5a52', accent: '#5a4632', onAccent: '#ffffff' },
    },
  }),
  varejo: f({
    key: 'varejo',
    label: 'Loja',
    schemaType: 'Store',
    keywords: ['loja', 'otica', 'floric', 'material de constru', 'moda', 'roupa', 'calcad', 'papelaria', 'presente', 'joalher', 'mercado', 'boutique', 'utilidades', 'eletronic', 'celular', 'informatica', 'movei'],
    promise: 'O que você procura, perto de casa: vê no site, tira dúvida no WhatsApp e passa para buscar.',
    personality: 'prestativa, organizada, do bairro',
    audience: 'clientes da região comparando opções antes de sair de casa',
    cta: 'Chamar no WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e quero saber se vocês têm um produto.',
    photos: 'fotos reais da fachada, das vitrines e dos produtos mais vendidos',
    sections: [
      { title: 'Abertura', content: 'Nome, a promessa, nota no Google e botão do WhatsApp.' },
      { title: 'Categorias e destaques', content: 'Principais categorias com foto; produtos em destaque com preço quando houver.' },
      { title: 'Por que comprar aqui', content: 'Diferenciais concretos (entrega, parcelamento, marcas, troca).' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Endereço e horários', content: 'Endereço, horários, mapa e estacionamento.' },
    ],
    voice: {
      write: ['Parcelamos em 6x sem juros. Entrega no bairro no mesmo dia.', 'Tem dúvida de tamanho? Manda foto no WhatsApp.'],
      avoid: ['Os melhores preços do mercado!!!', 'Qualidade incomparável.'],
    },
    palettes: {
      classica: { bg: '#f8f6f2', surface: '#ffffff', text: '#1f1b16', muted: '#5c554b', accent: '#3e4a3d', onAccent: '#ffffff' },
      moderna: { bg: '#ffffff', surface: '#f5f5f5', text: '#111111', muted: '#555555', accent: '#111111', onAccent: '#ffffff' },
      aconchegante: { bg: '#f8f1ea', surface: '#fffaf5', text: '#2c221b', muted: '#6a5b4f', accent: '#9a4a2f', onAccent: '#ffffff' },
    },
  }),
  generico: f({
    key: 'generico',
    label: 'Comércio local',
    schemaType: 'LocalBusiness',
    keywords: [],
    promise: 'Quem procura acha você, entende o que você faz e chama no WhatsApp.',
    personality: 'clara, próxima, confiável',
    audience: 'moradores da região procurando esse serviço no Google',
    cta: 'Chamar no WhatsApp',
    waMessage: 'Olá! Vi o site da {nome} e gostaria de mais informações.',
    photos: 'fotos reais do lugar, da equipe e do trabalho',
    sections: [
      { title: 'Abertura', content: 'Nome, o que faz em uma linha, nota no Google e botão do WhatsApp.' },
      { title: 'Serviços', content: 'Serviços ou produtos principais com preço quando fornecido.' },
      { title: 'Diferenciais', content: 'Três diferenciais concretos.' },
      { title: 'Avaliações', content: 'Nota e número de avaliações do Google.' },
      { title: 'Endereço e horários', content: 'Endereço, horários e mapa.' },
    ],
    voice: {
      write: ['Atendemos de segunda a sábado, com hora marcada pelo WhatsApp.', 'Orçamento sem compromisso.'],
      avoid: ['Soluções completas para você!', 'Qualidade e excelência sempre.'],
    },
    palettes: {
      classica: { bg: '#f7f8fa', surface: '#ffffff', text: '#14213d', muted: '#4f5b70', accent: '#1e5bc6', onAccent: '#ffffff' },
      moderna: { bg: '#ffffff', surface: '#f3f6fb', text: '#0e2240', muted: '#4e6180', accent: '#1e5bc6', onAccent: '#ffffff' },
      aconchegante: { bg: '#f8f4ee', surface: '#fffbf6', text: '#2a241d', muted: '#655a4d', accent: '#2f5d8a', onAccent: '#ffffff' },
    },
  }),
}

// ordem importa: categorias mais específicas antes (ex.: "clínica veterinária" é pet; "autoescola" é profissional)
const ORDER = ['barbearia', 'pet', 'beleza', 'saude', 'doces', 'alimentacao', 'profissional', 'automotivo', 'fitness', 'varejo']

export function normalize(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function familyFor(category?: string | null): Family {
  const c = ` ${normalize(category ?? '')} `
  for (const key of ORDER) if (FAMILIES[key].keywords.some((k) => c.includes(k))) return FAMILIES[key]
  return FAMILIES.generico
}

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}

/** Razão de contraste WCAG entre duas cores hex. */
export function contrastRatio(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

// tipos schema.org mais específicos que o da família, por palavra-chave da categoria
const SCHEMA_OVERRIDES: [string, string][] = [
  ['odonto', 'Dentist'],
  ['dentist', 'Dentist'],
  ['veterin', 'VeterinaryCare'],
  ['acai', 'IceCreamShop'],
  ['sorvet', 'IceCreamShop'],
  ['gelato', 'IceCreamShop'],
  ['cafe', 'CafeOrCoffeeShop'],
  ['advog', 'LegalService'],
  ['contab', 'AccountingService'],
  ['imobili', 'RealEstateAgent'],
  ['autoescola', 'AutomotiveBusiness'],
]

export function schemaTypeFor(category?: string | null): string {
  const c = normalize(category ?? '')
  return SCHEMA_OVERRIDES.find(([k]) => c.includes(k))?.[1] ?? familyFor(category).schemaType
}
