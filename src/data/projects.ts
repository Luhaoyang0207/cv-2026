import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'spark-bot',
    title: { no: 'Spark Bot', en: 'Spark Bot' },
    description: {
      no: 'Jeg utviklet en Discord-bot og et nettsted med Discord-innlogging. Når en kunde velger hvem som skal ta oppdraget, oppretter boten et talerom. Beløpet trekkes fra saldoen først når kundeservice har godkjent oppgjøret.',
      en: 'I built a Discord bot and a website with Discord sign-in. Once a customer selects a provider, the bot opens a voice channel. It only debits the customer’s wallet after support approves the final charge.',
    },
    technologies: ['Node.js', 'discord.js', 'Express'],
    updates: [],
  },
  {
    id: 'avd-rental',
    title: { no: 'AVD Rental', en: 'AVD Rental' },
    description: {
      no: 'Jeg koblet en Discord-bot og et web-API til en Android-emulator på Windows. Systemet holder oversikt over aktive leieøkter, håndterer depositum og beregner prisen ut fra hvor lenge hver økt varer.',
      en: 'I connected a Discord bot and a web API to an Android emulator on Windows. The service tracks active rentals, manages deposits and calculates the charge from the duration of each session.',
    },
    technologies: ['Discord', 'PostgreSQL', 'Android Emulator'],
    updates: [],
  },
  {
    id: 'portfolio',
    title: { no: 'Denne nettsiden', en: 'This website' },
    description: {
      no: 'En tospråklig portefølje. Illustrasjonen viser hvordan jeg jobber med tre deler av et system, fra data via API-er til brukergrensesnitt.',
      en: 'A bilingual portfolio. The illustration shows the three parts of a system I work with, from data through APIs to user interfaces.',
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
