import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'spark-bot',
    title: { no: 'Spark Bot', en: 'Spark Bot' },
    description: {
      no: 'Jeg utviklet en Discord-bot og et nettsted med Discord-innlogging. Når en kunde velger hvem som skal ta oppdraget, oppretter boten et talerom. Beløpet trekkes fra saldoen først når kundeservice har godkjent oppgjøret.',
      en: 'I built a Discord bot and a website with Discord sign-in. Once a customer selects a provider, the bot opens a voice channel. It only debits the customer’s wallet after support approves the final charge.',
    },
    sections: [
      {
        heading: { no: 'Oppgaven', en: 'The problem' },
        body: {
          no: 'En bestilling i Discord involverer en kunde, en eller flere tilbydere og kundeservice. Kunden må kunne velge hvem som tar oppdraget, mens kundeservice trenger en egen mulighet til å kontrollere beløpet.',
          en: 'A Discord order involves a customer, one or more providers and a support team. Customers need to choose who takes the order, while support needs a separate opportunity to check the charge.',
        },
      },
      {
        heading: { no: 'Fra forespørsel til samtale', en: 'From request to conversation' },
        body: {
          no: 'Jeg lot kunden beskrive oppdraget i Discord. Botens profilkort viser hvem som kan ta det. Kunden velger én eller flere personer og avslutter valget. Da åpner boten et talerom for gruppen.',
          en: 'I let customers describe the job in Discord. The bot presents available providers on profile cards. Customers select one or more people and confirm their choice. The bot then opens a voice channel for the group.',
        },
      },
      {
        heading: { no: 'Hvorfor vente med betalingen?', en: 'Why delay payment?' },
        body: {
          no: 'Prisen kan avhenge av antall timer eller spilte runder. Derfor skilte jeg bestillingen fra oppgjøret. Tilbyderen sender inn sluttbeløpet, kunden bekrefter det, og kundeservice kan godkjenne eller avvise oppgjøret.',
          en: 'The price can depend on hours worked or rounds played. I separated the order from settlement so the provider can submit the final amount after the session. The customer confirms it, and support can approve or reject the settlement.',
        },
      },
    ],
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
    sections: [
      {
        heading: { no: 'Oppgaven', en: 'The problem' },
        body: {
          no: 'En kunde starter leieforholdet i Discord, men selve økten kjøres på en annen maskin. Jeg trengte en måte å knytte kundens valg til riktig økt og holde oversikt over leietiden.',
          en: 'A customer starts a rental in Discord, but the session runs on another machine. I needed to connect each selection to the right session and track the time in use.',
        },
      },
      {
        heading: { no: 'To kjøremiljøer', en: 'Two runtime environments' },
        body: {
          no: 'Jeg delte løsningen mellom en server og en Windows-maskin. Serveren kjører boten og web-API-et og lagrer øktdata i PostgreSQL. En lokal tjeneste på Windows håndterer Android-emulatoren.',
          en: 'I split the system between a server and a Windows machine. The server runs the bot and web API and stores session data in PostgreSQL. A local Windows service manages the Android emulator.',
        },
      },
      {
        heading: { no: 'Leietid og betaling', en: 'Rental time and payment' },
        body: {
          no: 'Jeg skilte mellom depositum og leiekostnad. Depositumet gjelder ved oppstart, mens kostnaden avhenger av tiden som går. Derfor er den aktive økten utgangspunktet for beregningen.',
          en: 'I treated the deposit and rental fee separately. The deposit applies at the start, while the final cost depends on elapsed time. That makes the active session the basis for calculating the charge.',
        },
      },
    ],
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
    sections: [
      {
        heading: { no: 'Målet', en: 'The goal' },
        body: {
          no: 'Jeg ville at besøkende raskt skulle kunne skanne CV-en og selv velge hvilke prosjekter de ville lese mer om.',
          en: 'I wanted visitors to scan my CV quickly and choose which projects to explore in depth.',
        },
      },
      {
        heading: { no: 'Fra oversikt til rapport', en: 'From list to report' },
        body: {
          no: 'Jeg samlet tekstene på norsk og engelsk i samme prosjektfil. Begge språk bruker samme prosjekt-ID, slik at leseren kan bytte språk uten å miste rapporten.',
          en: 'I keep Norwegian and English copy in the same project file. Both languages share a project ID so readers can switch languages without losing the report.',
        },
      },
      {
        heading: { no: 'Bevegelse og tilgjengelighet', en: 'Motion and accessibility' },
        body: {
          no: 'Jeg tegnet de tre lagene i SVG og brukte CSS til å animere dem. Leseren kan sette animasjonen på pause. Når redusert bevegelse er valgt på enheten, vises en statisk illustrasjon.',
          en: 'I drew the three layers in SVG and animated them with CSS. Readers can pause the animation. Devices set to reduced motion show a static illustration.',
        },
      },
    ],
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
