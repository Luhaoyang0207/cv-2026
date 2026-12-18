import type { Locale, PortfolioContent } from '../types/portfolio';

export const portfolioContent: Record<Locale, PortfolioContent> = {
  no: {
    metadata: {
      title: 'Haoyang Lu - Fullstack-utvikler',
      description: 'Fullstack-utvikler i Norge med erfaring innen C#, .NET, Python, TypeScript og integrasjoner.',
    },
    navigation: {
      home: 'Haoyang hjem',
      primaryNavigation: 'Hovednavigasjon',
      switchLanguage: 'Bytt språk til engelsk',
      projects: 'Prosjekter',
      experience: 'Erfaring',
      skills: 'Ferdigheter',
      resume: 'CV',
      contact: 'Ta kontakt',
      closeMenu: 'Lukk meny',
    },
    hero: {
      name: 'Haoyang Lu',
      role: 'Fullstack-utvikler',
      eyebrow: 'C# / .NET / Python / TypeScript',
      biography: 'Jeg bygger nettjenester, mobilapper og Discord-boter. I Spark Bot automatiserte jeg bestillinger, og i AVD Rental utviklet jeg tidsbasert fakturering.',
      location: 'Oslo/Langesund, Norge',
      resume: 'Last ned CV',
      projects: 'Prosjekter',
    },
    projects: { title: 'Prosjekter', log: 'Prosjektlogg', link: 'Åpne prosjekt' },
    experience: [
      {
        period: 'Mars 2025',
        company: 'Liberty Now',
        role: 'Systemutvikler',
        summary: 'Jobbet med databasearkitektur og frontend-design fra planlegging til implementering og testing.',
        bullets: [
          'Utviklet og vedlikeholdt applikasjoner for iOS og Android med TypeScript, React Native og Elixir.',
          'Designet backend-løsninger for kommunikasjon mellom mikrokontrollere og skysystemer med C# (.NET) og Python.',
          'Konfigurerte Linux-servere og automatiserte driftsoppgaver med Bash-scripting.',
        ],
      },
      {
        period: 'August 2024',
        company: 'Liberty Now',
        role: 'Praktikant',
        summary: 'Utviklet en regnskapsintegrasjon for nettsiden med C# og SQL.',
        bullets: [
          'Laget rutiner for oppdatering med Bash og Shell.',
        ],
      },
      {
        period: 'August 2020',
        company: 'Peking House Langesund',
        role: 'Skiftleder',
        summary: 'Ledet den daglige driften på vakt og sørget for effektiv arbeidsflyt i travle perioder.',
        bullets: [
          'Håndterte kundehenvendelser, bestillinger og utfordringer under service.',
          'Fulgte opp hygiene- og kvalitetskrav i lokalet, serveringsområdet og på kjøkkenet.',
          'Bisto kjøkkenet ved behov og koordinerte samarbeidet mellom servering og kjøkken.',
        ],
      },
    ],
    skills: {
      title: 'Tekniske ferdigheter',
      groups: [
        { title: 'Frontend og mobil', items: ['TypeScript', 'JavaScript', 'React Native', 'Elixir', 'iOS', 'Android (Kotlin)'] },
        { title: 'Backend og kjerne', items: ['C# / .NET', 'Python', 'Java', 'SQL'] },
        { title: 'DevOps og verktøy', items: ['Linux / Ubuntu', 'Git / GitHub', 'PowerShell', 'Bash', 'Cmd'] },
      ],
    },
    education: {
      title: 'Utdanning',
      period: '2021 - 2024',
      degree: 'Bachelor i IT og informasjonssystemer',
      school: 'USN, Bø i Telemark',
    },
    languages: {
      title: 'Språk',
      items: ['Norsk', 'Engelsk', 'Kinesisk'],
    },
    contact: {
      title: 'La oss jobbe sammen',
      intro: 'Jeg søker nye utfordringer som fullstack-utvikler i Oslo-området. Referanser oppgis på forespørsel.',
      email: 'luhaoyang1@gmail.com',
      phone: '+47 953 66 722',
      location: 'Oslo/Langesund, Norge',
      form: {
        name: 'Navn',
        email: 'E-post',
        projectType: 'Prosjekttype',
        message: 'Melding',
        submit: 'Send forespørsel',
        required: 'Dette feltet er påkrevd.',
      },
    },
    footer: 'Haoyang Lu // Fullstack-utvikler',
  },
  en: {
    metadata: {
      title: 'Haoyang Lu - Fullstack Developer',
      description: 'Fullstack Developer in Norway with experience in C#, .NET, Python, TypeScript, and integrations.',
    },
    navigation: {
      home: 'Haoyang home',
      primaryNavigation: 'Primary navigation',
      switchLanguage: 'Switch language to Norwegian',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      resume: 'Resume',
      contact: "Let's work",
      closeMenu: 'Close menu',
    },
    hero: {
      name: 'Haoyang Lu',
      role: 'Fullstack Developer',
      eyebrow: 'C# / .NET / Python / TypeScript',
      biography: 'I build web services, mobile apps and Discord bots. I automated orders in Spark Bot and built time-based billing for AVD Rental.',
      location: 'Oslo/Langesund, Norway',
      resume: 'Download CV',
      projects: 'Projects',
    },
    projects: { title: 'Projects', log: 'Project log', link: 'View project' },
    experience: [
      {
        period: 'March 2025',
        company: 'Liberty Now',
        role: 'Systems Developer',
        summary: 'Worked on database architecture and frontend design from planning through implementation and testing.',
        bullets: [
          'Developed and maintained iOS and Android applications with TypeScript, React Native, and Elixir.',
          'Designed backend solutions for communication between microcontrollers and cloud systems with C# (.NET) and Python.',
          'Configured Linux servers and automated operational tasks with Bash scripting.',
        ],
      },
      {
        period: 'August 2024',
        company: 'Liberty Now',
        role: 'Intern',
        summary: 'Built an accounting integration for the website using C# and SQL.',
        bullets: [
          'Created update routines with Bash and Shell.',
        ],
      },
      {
        period: 'August 2020',
        company: 'Peking House Langesund',
        role: 'Shift Leader',
        summary: 'Managed daily operations on shift and kept service running smoothly during busy periods.',
        bullets: [
          'Handled customer questions, orders and issues during service.',
          'Maintained hygiene and quality standards in the dining area and kitchen.',
          'Helped in the kitchen as needed and coordinated front-of-house and kitchen staff.',
        ],
      },
    ],
    skills: {
      title: 'Technical skills',
      groups: [
        { title: 'Frontend and mobile', items: ['TypeScript', 'JavaScript', 'React Native', 'Elixir', 'iOS', 'Android (Kotlin)'] },
        { title: 'Backend and core', items: ['C# / .NET', 'Python', 'Java', 'SQL'] },
        { title: 'DevOps and tooling', items: ['Linux / Ubuntu', 'Git / GitHub', 'PowerShell', 'Bash', 'Cmd'] },
      ],
    },
    education: {
      title: 'Education',
      period: '2021 - 2024',
      degree: 'Bachelor of IT and Information Systems',
      school: 'USN, Bø in Telemark',
    },
    languages: {
      title: 'Languages',
      items: ['Norwegian', 'English', 'Chinese'],
    },
    contact: {
      title: "Let's work together",
      intro: 'I’m looking for full-stack roles in the Oslo area. References are available on request.',
      email: 'luhaoyang1@gmail.com',
      phone: '+47 953 66 722',
      location: 'Oslo/Langesund, Norway',
      form: {
        name: 'Name',
        email: 'Email',
        projectType: 'Project type',
        message: 'Message',
        submit: 'Send enquiry',
        required: 'This field is required.',
      },
    },
    footer: 'Haoyang Lu // Fullstack Developer',
  },
};
