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
      biography: 'Hos Liberty Now utviklet jeg både mobilapper og løsninger som koblet mikrokontrollere til skyen.',
      location: 'Oslo/Langesund, Norge',
      resume: 'Last ned CV',
      projects: 'Prosjekter',
    },
    projects: { title: 'Prosjekter', log: 'Prosjektlogg', link: 'Åpne prosjekt' },
    experience: [
      {
        period: 'Mars 2025 - oktober 2025',
        company: 'Liberty Now',
        role: 'Systemutvikler',
        summary: 'Jobbet bredt med fullstack-utvikling, fra databasearkitektur til frontend-design. Ansvarlig for planlegging, design, implementering og testing.',
        bullets: [
          'Utviklet og vedlikeholdt applikasjoner for iOS og Android med TypeScript, React Native og Elixir.',
          'Designet backend-løsninger for kommunikasjon mellom mikrokontrollere og skysystemer med C# og Python.',
          'Konfigurerte Linux-servere og automatiserte driftsoppgaver med Bash-scripting.',
        ],
      },
      {
        period: 'August 2024 - desember 2024',
        company: 'Liberty Now',
        role: 'Praktikant',
        summary: 'Studentpraktikant med fokus på moderne teknologier.',
        bullets: [
          'Utviklet nettside for regnskapsintegrasjon med C# og SQL.',
          'Lagde rutiner for oppdatering av gateway med Bash og Shell.',
        ],
      },
      {
        period: 'August 2020 - desember 2025',
        company: 'Peking House Langesund',
        role: 'Serveringsmedarbeider (tilkalling)',
        summary: 'Utviklet sterke kommunikasjonsevner og effektivitet i travle perioder.',
        bullets: [
          'Serverte mat og drikke til kunder med fokus på god service og trivsel.',
          'Sørget for at bord og lokalet ble holdt ryddig og presentabelt.',
          'Bisto kjøkkenet med forberedelse av råvarer og enkle matretter.',
        ],
      },
    ],
    skills: {
      title: 'Tekniske ferdigheter',
      groups: [
        { title: 'Frontend og mobil', items: ['TypeScript', 'JavaScript', 'React Native', 'iOS', 'Android (Kotlin)'] },
        { title: 'Backend og kjerne', items: ['C# / .NET', 'Python', 'Java', 'SQL', 'Elixir'] },
        { title: 'DevOps og verktøy', items: ['Linux / Ubuntu', 'Git / GitHub', 'Bash / Shell', 'PowerShell'] },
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
      items: ['Norsk', 'Kinesisk (morsmål)', 'Engelsk'],
    },
    contact: {
      title: 'La oss jobbe sammen',
      intro: 'Ta kontakt for en prat om utvikling, integrasjoner eller nye muligheter.',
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
      biography: 'At Liberty Now I built mobile apps and connected microcontrollers to cloud services.',
      location: 'Oslo/Langesund, Norway',
      resume: 'Download CV',
      projects: 'Projects',
    },
    projects: { title: 'Projects', log: 'Project log', link: 'View project' },
    experience: [
      {
        period: 'March 2025 - October 2025',
        company: 'Liberty Now',
        role: 'Systems Developer',
        summary: 'Worked across the full stack, from database architecture to frontend design. Responsible for planning, design, implementation, and testing.',
        bullets: [
          'Developed and maintained iOS and Android applications with TypeScript, React Native, and Elixir.',
          'Designed backend solutions for communication between microcontrollers and cloud systems with C# and Python.',
          'Configured Linux servers and automated operational tasks with Bash scripting.',
        ],
      },
      {
        period: 'August 2024 - December 2024',
        company: 'Liberty Now',
        role: 'Intern',
        summary: 'Student intern focused on modern technologies.',
        bullets: [
          'Developed a bookkeeping integration website with C# and SQL.',
          'Created gateway update routines with Bash and Shell.',
        ],
      },
      {
        period: 'August 2020 - December 2025',
        company: 'Peking House Langesund',
        role: 'Restaurant Staff (on call)',
        summary: 'Built strong communication skills and efficiency in busy periods.',
        bullets: [
          'Served food and drinks with a focus on good service and customer comfort.',
          'Kept tables and the venue tidy and presentable.',
          'Assisted the kitchen with ingredient preparation and simple dishes.',
        ],
      },
    ],
    skills: {
      title: 'Technical skills',
      groups: [
        { title: 'Frontend and mobile', items: ['TypeScript', 'JavaScript', 'React Native', 'iOS', 'Android (Kotlin)'] },
        { title: 'Backend and core', items: ['C# / .NET', 'Python', 'Java', 'SQL', 'Elixir'] },
        { title: 'DevOps and tooling', items: ['Linux / Ubuntu', 'Git / GitHub', 'Bash / Shell', 'PowerShell'] },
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
      items: ['Norwegian', 'Chinese (native)', 'English'],
    },
    contact: {
      title: "Let's work together",
      intro: 'Get in touch to discuss development, integrations, or new opportunities.',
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
