import type { GalleryCategory, GalleryItem } from '../types/content'

export const galleryCategories: { id: 'todos' | GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todas as fotos' },
  { id: 'conict-presencial', label: '17º CONICT — Presencial' },
  { id: 'conict-virtual', label: '17º CONICT — Virtual' },
  { id: 'exatecca', label: 'EXATECCA 2026' },
]

/**
 * Galeria completa de momentos (Página 3 — acoes.html).
 * Todas as 18 fotografias únicas presentes em `src/assets/photos/`.
 */
export const gallery: GalleryItem[] = [
  {
    file: 'conict-sala-plateia-cheia.jpg',
    category: 'conict-presencial',
    alt: 'Auditório/sala cheia durante apresentações noturnas do 17º CONICT',
    caption: '17º CONICT: Público acompanhando a sessão de trabalhos no IFSP Guarulhos.',
  },
  {
    file: 'conict-sala-g32-apresentacao.jpg',
    category: 'conict-presencial',
    alt: 'Apresentação na sala G-32 com monitor do HorizonTec no posto de apoio',
    caption: '17º CONICT (Sala G-32): Apresentação oral com monitoria presencial.',
  },
  {
    file: 'conict-mediacao-virtual-01.jpg',
    category: 'conict-virtual',
    alt: 'Integrante do HorizonTec com headset operando sala virtual do CONICT',
    caption: '17º CONICT (Virtual): Mediação e suporte técnico durante sessão online.',
  },
  {
    file: 'hero-evento.jpg',
    category: 'exatecca',
    alt: 'Auditório lotado com estudantes durante palestra na EXATECCA',
    caption: 'EXATECCA 2026: Comunidade acadêmica reunida no auditório do câmpus.',
  },
  {
    file: 'conict-sala-virtual-meet.jpg',
    category: 'conict-virtual',
    alt: 'Tela limpa da Sala Virtual 02 no Google Meet durante apresentação técnica do CONICT',
    caption: '17º CONICT (Sala Virtual 02): Apresentação remota e controle de presença por QR Code.',
  },
  {
    file: 'conict-apresentacao-noite.jpg',
    category: 'conict-presencial',
    alt: 'Apresentador falando à plateia durante sessão noturna do 17º CONICT',
    caption: '17º CONICT: Apresentação e debate com estudantes no turno da noite.',
  },
  {
    file: 'conict-sala-panoramica.jpg',
    category: 'conict-presencial',
    alt: 'Vista panorâmica da sala de apresentações durante exposição oral no CONICT',
    caption: '17º CONICT: Registro amplo das apresentações e ouvintes na sala.',
  },
  {
    file: 'conict-mesa-monitor-controle.jpg',
    category: 'conict-presencial',
    alt: 'Mesa de controle com monitor exibindo slide do CONICT e ficha da sala',
    caption: '17º CONICT: Posto da monitoria com slides e controle de sala.',
  },
  {
    file: 'conict-lista-presenca-g56.jpg',
    category: 'conict-presencial',
    alt: 'Lista de presença preenchida na sala G-56 e chave da sala',
    caption: '17º CONICT (Sala G-56): Controle de assinaturas e organização da sala.',
  },
  {
    file: 'conict-monitor-fotovoltaico.jpg',
    category: 'conict-presencial',
    alt: 'Slide de pesquisa sobre módulos fotovoltaicos exibido no computador da monitoria',
    caption: '17º CONICT: Apoio técnico aos slides de pesquisa em energia solar fotovoltaica.',
  },
  {
    file: 'conict-dupla-ligas-cobre.jpg',
    category: 'conict-presencial',
    alt: 'Dupla apresentando pesquisa sobre ligas de cobre no 17º CONICT',
    caption: '17º CONICT: Apresentação em dupla sobre ligas metálicas e aplicações industriais.',
  },
  {
    file: 'conict-estrelas-gaia.jpg',
    category: 'conict-presencial',
    alt: 'Estudante apresentando trabalho sobre estrelas O e B e espectros Gaia DR3',
    caption: '17º CONICT: Apresentação sobre Random Forest aplicado à astrofísica.',
  },
  {
    file: 'conict-mediacao-virtual-02.jpg',
    category: 'conict-virtual',
    alt: 'Monitora acompanhando apresentação na Sala Virtual 04 do CONICT',
    caption: '17º CONICT (Sala Virtual 04): Acompanhamento remoto de iniciação científica.',
  },
  {
    file: 'evento-palestra-mesa.jpg',
    category: 'exatecca',
    alt: 'Mesa redonda e conversa com palestrantes no auditório',
    caption: 'EXATECCA 2026: Mesa de conversa com convidados e estudantes.',
  },
  {
    file: 'exatecca-motor-dc.jpg',
    category: 'exatecca',
    alt: 'Projeção do projeto Motor de Corrente Contínua na EXATECCA 2026',
    caption: 'EXATECCA 2026: Projeto Motor de Corrente Contínua com Rotor Artesanal.',
  },
  {
    file: 'exatecca-planta-cervejeira.jpg',
    category: 'exatecca',
    alt: 'Slide do trabalho Modelagem, Instrumentação e Controle de Planta Cervejeira',
    caption: 'EXATECCA 2026: Modelagem e controle térmico de planta cervejeira piloto.',
  },
  {
    file: 'exatecca-apresentacao-slides.jpg',
    category: 'exatecca',
    alt: 'Sessão de slides durante apresentação técnica na EXATECCA 2026',
    caption: 'EXATECCA 2026: Apresentação técnica dos autores e orientadores do IFSP.',
  },
  {
    file: 'palestra-trajetoria-aluna.jpg',
    category: 'exatecca',
    alt: 'Slide sobre trajetória acadêmica, iniciação e estágios em palestra',
    caption: 'EXATECCA 2026: Relato de trajetória acadêmica e oportunidades na engenharia.',
  },
]
