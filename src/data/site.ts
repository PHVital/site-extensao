import type { Photo, Pillar } from '../types/content'

/**
 * Conteúdo institucional do grupo HorizonTec (Página 1 — index.html).
 * Todas as informações refletem os dados reais do projeto de extensão ECO2024
 * no IFSP Câmpus Guarulhos.
 */
export const site = {
  name: 'HorizonTec',
  tagline: 'Projeto de Extensão • ECO2024',
  courseCode: 'ECO2024',
  domain: 'horizontec.extencom.gru.br',

  institution: {
    name: 'IFSP — Câmpus Guarulhos',
    isPlaceholder: false,
  },

  hero: {
    eyebrow: 'ECO2024 • IFSP — Câmpus Guarulhos',
    titleStart: 'Grupo',
    titleAccent: 'HorizonTec',
    titleEnd: 'na extensão acadêmica.',
    subtitle:
      'Projeto acadêmico voltado à organização, monitoria e apoio na realização e divulgação de eventos educacionais e científicos no IFSP Câmpus Guarulhos.',
    primaryCta: { label: 'Conhecer os integrantes', href: '#integrantes' },
    secondaryCta: { label: 'Ir para a demanda', href: './demanda.html' },
    /**
     * Foto oficial do grupo: coloque o arquivo `foto-grupo.jpg` em `src/assets/photos/`.
     * Enquanto o arquivo não existir, será exibido o espaço reservado explícito.
     */
    groupPhoto: {
      file: 'foto-grupo.jpg',
      alt: 'Integrantes do grupo HorizonTec — Anderson, Jéssica, Luiza, Nicollas e Pedro — com o demandante, Prof. Thiago Barcelos',
    } satisfies Photo,
    groupPhotoPlaceholderLabel: 'Foto do grupo HorizonTec — a adicionar (src/assets/photos/foto-grupo.jpg)',
  },

  teamSection: {
    eyebrow: 'O Grupo • Integrantes',
    title: 'HorizonTec: quem faz o projeto acontecer.',
    intro:
      'Esses são o grupo HorizonTec e os integrantes são Anderson Carvalho Montenegro, Jéssica Ferreira, Luiza da Costa Ribeiro Lopes, Nicollas Bergo Calheiros de Melo e Pedro Henrique Vital Guimarães — estudantes do IFSP Câmpus Guarulhos atuando em conjunto na disciplina de extensão ECO2024.',
  },

  about: {
    eyebrow: 'Sobre o grupo',
    title: 'Como nos unimos e iniciamos o diálogo com o demandante.',
    paragraphs: [
      'O grupo HorizonTec surgiu no contexto do componente curricular ECO2024 no IFSP — Câmpus Guarulhos, reunindo cinco estudantes com o propósito de apoiar diretamente a organização e o andamento dos eventos acadêmicos da instituição.',
      'Para alinhar nossa atuação às necessidades reais do câmpus, realizamos conversas com o professor Thiago Barcelos, nosso demandante. Nessas reuniões, compreendemos como os eventos científicos demandam organização próxima nos espaços de apresentação e apoio constante na comunicação.',
      'A partir desse diálogo, assumimos o compromisso de atuar como monitores de apresentações no CONICT e na EXATECCA, além de colaborar na divulgação dos eventos junto à comunidade acadêmica.',
    ],
    image: {
      file: 'conict-sala-g32-apresentacao.jpg',
      alt: 'Monitoria de apresentação acadêmica em sala de aula no 17º CONICT, IFSP Guarulhos',
    } satisfies Photo,
    imagePlaceholderLabel: 'Foto de atuação em sala',
  },

  pillars: [
    {
      icon: 'organization',
      title: 'Monitoria de Salas',
      text: 'Acompanhamento de apresentadores, controle de tempo, lista de presença e suporte técnico nos ambientes.',
    },
    {
      icon: 'collaboration',
      title: 'Diálogo e Equipe',
      text: 'Alinhamento contínuo com o demandante e divisão colaborativa das frentes presenciais e virtuais.',
    },
    {
      icon: 'experience',
      title: 'Divulgação e Alcance',
      text: 'Apoio na comunicação dos eventos para aproximar estudantes e pesquisadores no câmpus.',
    },
  ] satisfies Pillar[],

  demandPreview: {
    eyebrow: 'Demandante e Demanda Recebida',
    title: 'A demanda recebida do Prof. Thiago Barcelos.',
    demandantName: 'Prof. Thiago Barcelos',
    demandantRole: 'Professor • IFSP Câmpus Guarulhos',
    summary:
      'Recebemos a demanda de atuar como monitores de apresentações no 17º CONICT e na EXATECCA, oferecendo suporte tanto nas sessões presenciais quanto nas salas virtuais, além de ajudar na divulgação dos eventos para a comunidade.',
    ctaLabel: 'Ir para a página da Demanda',
    ctaHref: './demanda.html',
  },

  closing: {
    eyebrow: 'ECO2024 • IFSP Guarulhos',
    title: 'Extensão acadêmica vivida na prática.',
    text: 'Cada apresentação acompanhada, sala organizada e evento divulgado fortalece o encontro entre estudantes, pesquisadores e comunidade no câmpus.',
    cta: { label: 'Ver todas as ações realizadas', href: './acoes.html' },
  },

  footer: {
    description:
      'Grupo de extensão acadêmica (ECO2024) que atua na monitoria de apresentações e apoio à divulgação de eventos educacionais e científicos no IFSP Câmpus Guarulhos.',
    credits: 'Desenvolvido pelo grupo HorizonTec.',
  },
}
