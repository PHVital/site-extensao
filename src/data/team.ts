import type { TeamMember } from '../types/content'

/**
 * Integrantes reais do grupo HorizonTec (ECO2024 — IFSP Câmpus Guarulhos).
 * As fotos individuais ficam em `src/assets/photos/` (`membro-*.jpg`).
 * Sem foto individual, o card apresenta as iniciais do nome.
 */
export const team: TeamMember[] = [
  {
    id: 'anderson-montenegro',
    name: 'Anderson Carvalho Montenegro',
    academicId: 'Matrícula: GU3055078',
    role: 'Integrante • HorizonTec',
    photo: { file: 'membro-anderson.jpg', alt: 'Foto de Anderson Carvalho Montenegro' },
  },
  {
    id: 'jessica-ferreira',
    name: 'Jéssica Ferreira',
    academicId: 'Matrícula: GU3056058',
    role: 'Integrante • HorizonTec',
    photo: { file: 'membro-jessica.jpg', alt: 'Foto de Jéssica Ferreira' },
  },
  {
    id: 'luiza-lopes',
    name: 'Luiza da Costa Ribeiro Lopes',
    academicId: 'Matrícula: GU3055205',
    role: 'Integrante • HorizonTec',
    photo: { file: 'membro-luiza.jpg', alt: 'Foto de Luiza da Costa Ribeiro Lopes' },
  },
  {
    id: 'nicollas-melo',
    name: 'Nicollas Bergo Calheiros de Melo',
    academicId: 'Matrícula: GU3054349',
    role: 'Integrante • HorizonTec',
    photo: { file: 'membro-nicollas.jpg', alt: 'Foto de Nicollas Bergo Calheiros de Melo' },
  },
  {
    id: 'pedro-guimaraes',
    name: 'Pedro Henrique Vital Guimarães',
    academicId: 'Matrícula: GU305456X',
    role: 'Integrante • HorizonTec',
    photo: { file: 'membro-pedro.jpg', alt: 'Foto de Pedro Henrique Vital Guimarães' },
  },
]
