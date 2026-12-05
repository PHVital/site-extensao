import type { DemandData } from '../types/content'

/**
 * Dados da Página 2 — A Demanda (`demanda.html`).
 *
 * Para adicionar a foto do demandante no local da demanda:
 *   - Salve a imagem em `src/assets/photos/foto-demandante.jpg`
 *
 * Para adicionar o vídeo da entrevista com o demandante:
 *   - Opção A (arquivo local): coloque o arquivo em `public/videos/entrevista-demandante.mp4`
 *     e altere `localFile` para `'./videos/entrevista-demandante.mp4'`.
 *   - Opção B (YouTube / Google Drive): cole a URL de embed em `embedUrl`.
 */
export const demand: DemandData = {
  eyebrow: 'Página da Demanda • ECO2024',
  title: 'Compreendendo a demanda do câmpus.',
  subtitle:
    'Detalhes do diálogo com o demandante, o contexto no IFSP Câmpus Guarulhos e a síntese das atividades assumidas pelo grupo HorizonTec.',

  demandant: {
    name: 'Prof. Thiago Schumacher Barcelos',
    role: 'Professor',
    institution: 'IFSP — Câmpus Guarulhos',
    context:
      'Responsável por apresentar ao grupo as necessidades ligadas à realização e ao acompanhamento das apresentações acadêmicas nos grandes eventos do câmpus.',
    photo: {
      file: 'foto-demandante.jpg',
      alt: 'Prof. Thiago Barcelos no IFSP Câmpus Guarulhos, local da demanda',
    },
    photoPlaceholderLabel: 'Foto do demandante no local — a adicionar (src/assets/photos/foto-demandante.jpg)',
  },

  interviewVideo: {
    title: 'Entrevista com o demandante — Prof. Thiago Schumacher Barcelos',
    description:
      'Conversa em vídeo com o professor Thiago Barcelos e integrantes do HorizonTec apresentando o contexto da demanda e o papel dos monitores no CONICT e na EXATECCA.',
    localFile: './videos/entrevista-demandante.mp4',
    poster: './videos/posters/entrevista-demandante.jpg',
    embedUrl: undefined,
    placeholderLabel: 'Vídeo da entrevista com o demandante — a adicionar',
  },

  synthesis: {
    eyebrow: 'Síntese da Demanda',
    title: 'O que estamos fazendo para atender o demandante.',
    paragraphs: [
      'A partir das conversas iniciais com o professor Thiago Barcelos, estruturamos nossa atuação para atender duas frentes principais: a monitoria direta durante as apresentações de trabalhos acadêmicos e o apoio na divulgação dos eventos institucionais.',
      'Na prática, isso significou preparar e acompanhar salas presenciais e virtuais no 17º CONICT e apoiar as sessões da EXATECCA 2026 no IFSP Câmpus Guarulhos — garantindo recepção, organização de slides e equipamentos, controle de lista de presença e suporte aos apresentadores.',
    ],
    fronts: [
      {
        icon: 'conict',
        title: 'Monitoria no 17º CONICT',
        subtitle: 'Salas presenciais e salas virtuais (Google Meet)',
        description:
          'Acompanhamento das defesas de trabalhos científicos, organização de computador/TV e microfones, controle de lista de presença, compartilhamento de QR Codes e mediação de salas remotas.',
      },
      {
        icon: 'exatecca',
        title: 'Monitoria na EXATECCA 2026',
        subtitle: 'Auditório e sessões técnicas do câmpus',
        description:
          'Suporte operacional durante apresentações de protótipos, mesas redondas e palestras de trajetória acadêmica e profissional.',
      },
      {
        icon: 'divulgacao',
        title: 'Apoio na Divulgação dos Eventos',
        subtitle: 'Comunicação junto à comunidade acadêmica',
        description:
          'Auxílio na divulgação das programações, horários e informações dos eventos para ampliar a participação de estudantes e visitantes no câmpus.',
      },
    ],
  },

  cta: {
    label: 'Explorar as ações realizadas no ano',
    href: './acoes.html',
    secondaryLabel: 'Voltar para O Grupo',
    secondaryHref: './index.html',
  },
}
