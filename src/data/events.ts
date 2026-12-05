import type { ActionVideoItem, EventItem, TestimonialItem } from '../types/content'

/**
 * Ações realizadas pelo grupo HorizonTec ao longo do ano (Página 3 — acoes.html).
 * Baseado exclusivamente nas ações reais executadas pelo grupo para atender a demanda.
 */
export const actions: EventItem[] = [
  {
    id: 'conict-presencial',
    title: '17º CONICT — Monitoria de Salas Presenciais',
    description:
      'Atuação direta nas salas de apresentação presencial do 17º Congresso de Inovação, Ciência e Tecnologia no IFSP Câmpus Guarulhos, acompanhando sessões técnicas de diversas áreas do conhecimento.',
    date: '24 a 26 de novembro de 2026',
    category: 'Monitoria Presencial • Salas G-32 e G-56',
    role: 'Organização prévia da sala e equipamentos audiovisuais, recepção dos apresentadores, controle de tempo, coleta de assinaturas em lista de presença e registro fotográfico.',
    photos: [
      {
        file: 'conict-sala-g32-apresentacao.jpg',
        alt: 'Apresentação de trabalho com apoio de monitoria na sala G-32 do 17º CONICT',
        caption: 'Sessão de apresentações na sala G-32 com monitor em apoio na mesa de controle.',
      },
      {
        file: 'conict-sala-plateia-cheia.jpg',
        alt: 'Sala cheia de estudantes assistindo às comunicações científicas no 17º CONICT',
        caption: 'Público acompanhando as apresentações no período noturno do 17º CONICT.',
      },
      {
        file: 'conict-apresentacao-noite.jpg',
        alt: 'Apresentador conduzindo exposição de trabalho diante do público no CONICT',
        caption: 'Apresentação oral e debate com a plateia durante a programação do evento.',
      },
      {
        file: 'conict-mesa-monitor-controle.jpg',
        alt: 'Estação de trabalho do monitor com slides do CONICT e ficha de controle',
        caption: 'Posto de monitoria com controle de slides e documentação das sessões.',
      },
      {
        file: 'conict-lista-presenca-g56.jpg',
        alt: 'Lista de presença assinada dos apresentadores na sala G-56',
        caption: 'Registro das listas de presença e chaves de sala sob responsabilidade da monitoria.',
      },
      {
        file: 'conict-dupla-ligas-cobre.jpg',
        alt: 'Dupla de estudantes apresentando pesquisa sobre ligas de cobre no CONICT',
        caption: 'Apresentação de pesquisa em engenharia de materiais acompanhada na sala.',
      },
      {
        file: 'conict-estrelas-gaia.jpg',
        alt: 'Estudante apresentando trabalho de astronomia e Random Forest no 17º CONICT',
        caption: 'Sessão com apresentação de trabalho sobre inferência de temperatura estelar.',
      },
    ],
  },
  {
    id: 'conict-virtual',
    title: '17º CONICT — Monitoria de Salas Virtuais (Google Meet)',
    description:
      'Mediação e suporte operacional nas salas virtuais do 17º CONICT, garantindo que apresentadores remotos conseguissem compartilhar telas, controlar o tempo e interagir com os participantes.',
    date: '24 a 26 de novembro de 2026',
    category: 'Monitoria Remota • Salas Virtuais 02 e 04',
    role: 'Abertura e moderação das salas no Google Meet, projeção de QR Code de presença, organização da fila de apresentações e acompanhamento pelo chat.',
    photos: [
      {
        file: 'conict-mediacao-virtual-01.jpg',
        alt: 'Integrante do HorizonTec com headset mediando sala virtual no computador',
        caption: 'Monitora conduzindo o acompanhamento de apresentações remotas no computador do câmpus.',
      },
      {
        file: 'conict-mediacao-virtual-02.jpg',
        alt: 'Monitora acompanhando apresentação online na Sala Virtual 04 durante o CONICT',
        caption: 'Acompanhamento da Sala Virtual 04 durante apresentação de trabalho de iniciação científica.',
      },
      {
        file: 'conict-sala-virtual-meet.jpg',
        alt: 'Interface da Sala Virtual 02 do Google Meet durante apresentação de caracterização mineral',
        caption: 'Sala Virtual 02 no Google Meet: apresentação técnica, chat ativo e QR Code de presença.',
      },
    ],
  },
  {
    id: 'exatecca-2026',
    title: 'EXATECCA 2026 — Monitoria de Apresentações e Auditório',
    description:
      'Participação e apoio operacional na Exposição Anual de Tecnologia, Educação, Cultura, Ciência e Arte do IFSP Câmpus Guarulhos, acompanhando apresentações técnicas e encontros no auditório.',
    date: 'Edição 2026',
    category: 'Monitoria • Exposição Científica e Tecnológica',
    role: 'Organização do auditório, suporte audiovisual aos slides e protótipos, recepção do público e apoio às mesas de palestrantes.',
    photos: [
      {
        file: 'hero-evento.jpg',
        alt: 'Auditório do IFSP Guarulhos com público e palestrante na EXATECCA',
        caption: 'Auditório reunido durante palestra e apresentações no câmpus.',
      },
      {
        file: 'exatecca-motor-dc.jpg',
        alt: 'Slide de abertura do projeto Motor de Corrente Contínua na EXATECCA 2026',
        caption: 'Apresentação de protótipo: Motor de Corrente Contínua com Rotor Artesanal.',
      },
      {
        file: 'exatecca-planta-cervejeira.jpg',
        alt: 'Apresentação do projeto Modelagem, Instrumentação e Controle de Planta Cervejeira',
        caption: 'Projeto de automação e controle térmico apresentado na EXATECCA.',
      },
      {
        file: 'evento-palestra-mesa.jpg',
        alt: 'Mesa de palestrantes interagindo com estudantes no auditório',
        caption: 'Mesa de diálogo com convidados e estudantes sobre trajetórias acadêmicas.',
      },
      {
        file: 'palestra-trajetoria-aluna.jpg',
        alt: 'Apresentação de trajetória acadêmica e conquistas em congressos e estágios',
        caption: 'Compartilhamento de experiências estudantis em competições e indústria.',
      },
    ],
  },
  {
    id: 'apoio-divulgacao',
    title: 'Apoio na Divulgação dos Eventos',
    description:
      'Além da monitoria presencial e remota durante as sessões, o grupo atuou no apoio à divulgação do 17º CONICT e da EXATECCA 2026, ajudando a informar estudantes e estimular a presença nas atividades.',
    date: 'Ao longo do projeto • ECO2024',
    category: 'Comunicação e Divulgação',
    role: 'Compartilhamento de informações oficiais, horários de salas e orientações para apresentadores e ouvintes dentro da comunidade do IFSP Câmpus Guarulhos.',
    photos: [],
    visualNote:
      'Frente contínua de apoio junto ao demandante para ampliar o alcance do 17º CONICT e da EXATECCA 2026 no câmpus.',
  },
]

/** Aliases para compatibilidade semântica caso algum módulo importe `events`. */
export const events = actions

/**
 * Vídeos das ações realizadas no 17º CONICT (IFSP Câmpus Guarulhos).
 */
export const actionVideos: ActionVideoItem[] = [
  {
    id: 'video-sistema-vigia',
    title: 'Sistema VIGIA (Python + PyQt) — Monitoria em Sala',
    description:
      'Apresentação de painel visual em Python para monitoramento de zona de perigo industrial acompanhada pela monitoria no 17º CONICT.',
    localFile: './videos/conict-sistema-vigia.mp4',
    poster: './videos/posters/conict-sistema-vigia.jpg',
  },
  {
    id: 'video-ligas-cobre',
    title: 'Pesquisa sobre Ligas de Cobre (SAE 620 e TM 23)',
    description:
      'Apresentação em dupla sobre comportamento tribológico de ligas metálicas na sessão presencial acompanhada pelo HorizonTec.',
    localFile: './videos/conict-ligas-cobre.mp4',
    poster: './videos/posters/conict-ligas-cobre.jpg',
  },
  {
    id: 'video-monitoria-extensao',
    title: 'Framework de Projetos de Pesquisa, Ensino e Extensão',
    description:
      'Registro da apresentação acompanhada na mesa de controle da monitoria com visualização simultânea dos slides e sala.',
    localFile: './videos/conict-monitoria-extensao.mp4',
    poster: './videos/posters/conict-monitoria-extensao.jpg',
  },
  {
    id: 'video-estrelas-gaia',
    title: 'Astrofísica e Random Forest (Espectros Gaia DR3)',
    description:
      'Apresentação sobre inferência de temperatura efetiva de estrelas O e B acompanhada durante as sessões do 17º CONICT.',
    localFile: './videos/conict-estrelas-gaia.mp4',
    poster: './videos/posters/conict-estrelas-gaia.jpg',
  },
  {
    id: 'video-sala-g32-bigtech',
    title: 'Educação Política e Plataformas Digitais — Sala G-32',
    description:
      'Comunicação oral sobre plataformas digitais e juventude acompanhada pela monitora na mesa de controle da sala G-32.',
    localFile: './videos/conict-sala-g32-bigtech.mp4',
    poster: './videos/posters/conict-sala-g32-bigtech.jpg',
  },
  {
    id: 'video-sustentabilidade-agua',
    title: 'Sustentabilidade e Redução do Desperdício de Água',
    description:
      'Apresentação técnica no 17º CONICT com apoio da monitoria de sala no controle de tempo, áudio e projeção.',
    localFile: './videos/conict-sustentabilidade-agua.mp4',
    poster: './videos/posters/conict-sustentabilidade-agua.jpg',
  },
]

/**
 * Depoimentos reais de participantes, palestrantes ou do demandante (opcional).
 * Preencham aqui somente com relatos reais e autorizados.
 */
export const testimonials: TestimonialItem[] = []
