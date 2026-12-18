import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: { no: 'Denne nettsiden', en: 'This website' },
    description: {
      no: 'En tospråklig portefølje. Illustrasjonen viser hvordan jeg jobber med tre deler av et system, fra enheten via skyen til mobilappen.',
      en: 'A bilingual portfolio. The illustration shows the three parts of a system I work with, from device to cloud to mobile app.',
    },
    technologies: ['React', 'TypeScript', 'SVG'],
    updates: [
      {
        date: '2026-12-18',
        text: {
          no: 'Bygget en interaktiv lagtegning i SVG og la til en prosjektlogg på norsk og engelsk.',
          en: 'Built an interactive layered SVG diagram and added a project log in Norwegian and English.',
        },
      },
      {
        date: '2026-07-31',
        text: {
          no: 'Valgte React og TypeScript for den første tospråklige utgaven.',
          en: 'Chose React and TypeScript for the first bilingual version.',
        },
      },
    ],
  },
];
