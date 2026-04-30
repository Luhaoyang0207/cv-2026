const translations = {
    no: {
        pageTitle: 'Haoyang Lu - Fullstack Developer',
        hero: {
            subtitle: 'Fullstack-utvikler',
            bio: 'Engasjert utvikler med lidenskap for skalerbare løsninger. Spesialisert innen C#, Python, TypeScript og skyteknologi.',
            location: 'Oslo/Langesund, Norge',
            download: 'Last ned CV'
        },
        skills: {
            title: 'Tekniske Ferdigheter',
            frontend: { title: 'Frontend & Mobil' },
            backend: { title: 'Backend & Core' },
            devops: { title: 'DevOps & Verktøy' }
        },
        experience: {
            title: 'Arbeidserfaring',
            job1: {
                date: 'Mars 2025 - Okt 2025',
                role: 'Systemutvikler',
                summary: 'Jobbet bredt med fullstack-utvikling, fra databasearkitektur til frontend-design. Ansvarlig for planlegging, design, implementering og testing.',
                duty1: '<strong>Mobilutvikling:</strong> Utviklet og vedlikeholdt applikasjoner for iOS og Android ved bruk av TypeScript, React Native og Elixir.<br>(Prosjekt: Gamification, velferdsteknologi)',
                duty2: '<strong>Integrasjon & IoT:</strong> Designet backend-løsninger for kommunikasjon mellom mikrokontrollere og skysystemer (C#, Python).',
                duty3: '<strong>DevOps:</strong> Konfigurerte Linux-servere og automatiserte driftsoppgaver med Bash-scripting.'
            },
            job2: {
                date: 'Aug 2024 - Des 2024',
                role: 'Internship',
                summary: 'Studentpraktikant med fokus på moderne teknologier.',
                duty1: 'Utviklet nettside for regnskapsintegrasjon (C#, SQL)',
                duty2: 'Laget rutiner for oppdatering av gateway (Bash, Shell)'
            },
            job3: {
                date: 'Aug 2020 - Des 2025',
                role: 'Serveringsmedarbeider (Tilkalling)',
                summary: 'Utviklet sterke kommunikasjonsevner og effektivitet i travle perioder.',
                duty1: 'Servere mat og drikke til kunder med fokus på god service og trivsel',
                duty2: 'Sørge for at bord og lokalet holdes ryddig og presentabelt.',
                duty3: 'Bistå kjøkkenet med forberedelse av råvarer og enkle matretter.'
            }
        },
        education: {
            title: 'Utdanning',
            degree: 'Bachelor, IT og informasjonssystemer',
            school: 'USN (Bø i Telemark)'
        },
        languages: {
            title: 'Språk',
            norwegian: 'Norsk',
            chinese: 'Kinesisk (Morsmål)',
            english: 'Engelsk'
        },
        footer: {
            text: '&copy; 2026 Haoyang Lu. Designet med moderne webteknologi.'
        },
        codeBlock: `const developer = {
  name: "Haoyang Lu",
  role: "Fullstack-utvikler",
  location: "Oslo/Langesund",
  skills: [
    "C#", "React", "Python",
    "TypeScript", "Elixir"
  ]
};`
    },
    en: {
        pageTitle: 'Haoyang Lu - Fullstack Developer',
        hero: {
            subtitle: 'Fullstack Developer',
            bio: 'Driven developer with a passion for scalable solutions. Specialized in C#, Python, TypeScript, and cloud technology.',
            location: 'Oslo/Langesund, Norway',
            download: 'Download CV'
        },
        skills: {
            title: 'Technical Skills',
            frontend: { title: 'Frontend & Mobile' },
            backend: { title: 'Backend & Core' },
            devops: { title: 'DevOps & Tooling' }
        },
        experience: {
            title: 'Work Experience',
            job1: {
                date: 'Mar 2025 - Oct 2025',
                role: 'Systems Developer',
                summary: 'Worked across the full stack, from database architecture to frontend design. Responsible for planning, design, implementation, and testing.',
                duty1: '<strong>Mobile Development:</strong> Built and maintained iOS and Android applications using TypeScript, React Native, and Elixir.<br>(Projects: Gamification, welfare technology)',
                duty2: '<strong>Integration & IoT:</strong> Designed backend solutions for communication between microcontrollers and cloud systems (C#, Python).',
                duty3: '<strong>DevOps:</strong> Configured Linux servers and automated operational tasks with Bash scripting.'
            },
            job2: {
                date: 'Aug 2024 - Dec 2024',
                role: 'Intern',
                summary: 'Student intern focused on modern technologies.',
                duty1: 'Developed a bookkeeping integration website (C#, SQL)',
                duty2: 'Created gateway update routines (Bash, Shell)'
            },
            job3: {
                date: 'Aug 2020 - Dec 2025',
                role: 'Restaurant Staff (On Call)',
                summary: 'Built strong communication skills and efficiency in busy periods.',
                duty1: 'Served food and drinks with a strong focus on service and customer comfort',
                duty2: 'Kept tables and the venue tidy and presentable.',
                duty3: 'Assisted the kitchen with ingredient prep and simple dishes.'
            }
        },
        education: {
            title: 'Education',
            degree: 'Bachelor of IT and Information Systems',
            school: 'USN (Bø in Telemark)'
        },
        languages: {
            title: 'Languages',
            norwegian: 'Norwegian',
            chinese: 'Chinese (Native)',
            english: 'English'
        },
        footer: {
            text: '&copy; 2026 Haoyang Lu. Designed with modern web technology.'
        },
        codeBlock: `const developer = {
  name: "Haoyang Lu",
  role: "Fullstack Developer",
  location: "Oslo/Langesund",
  skills: [
    "C#", "React", "Python",
    "TypeScript", "Elixir"
  ]
};`
    }
};

let currentLanguage = 'no';
let typewriterTimeoutId = null;

document.addEventListener('DOMContentLoaded', () => {
    initTiltEffect();
    initLanguageToggle();
    applyTranslations(currentLanguage);
});

function initLanguageToggle() {
    const toggleButton = document.getElementById('language-toggle');
    if (!toggleButton) return;

    toggleButton.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'no' ? 'en' : 'no';
        applyTranslations(currentLanguage);
    });
}

function applyTranslations(language) {
    const content = translations[language];
    if (!content) return;

    document.documentElement.lang = language;
    document.title = content.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        const value = getTranslation(key, language);
        if (typeof value === 'string') {
            element.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(element => {
        const key = element.dataset.i18nHtml;
        const value = getTranslation(key, language);
        if (typeof value === 'string') {
            element.innerHTML = value;
        }
    });

    updateLanguageToggleState(language);
    renderTypewriterText(language);
}

function getTranslation(path, language) {
    return path.split('.').reduce((value, part) => value && value[part], translations[language]);
}

function updateLanguageToggleState(language) {
    document.querySelectorAll('[data-lang-option]').forEach(option => {
        option.classList.toggle('active', option.dataset.langOption === language);
    });
}

function initTiltEffect() {
    const cards = document.querySelectorAll('.glass-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
    });

    function handleMouseMove(e) {
        const card = this;
        const cardRect = card.getBoundingClientRect();

        // Calculate mouse position relative to the center of the card
        const x = e.clientX - cardRect.left - cardRect.width / 2;
        const y = e.clientY - cardRect.top - cardRect.height / 2;

        // Calculate rotation (max 10 degrees)
        const rotateX = (y / (cardRect.height / 2)) * -5;
        const rotateY = (x / (cardRect.width / 2)) * 5;

        // Apply transform
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        card.style.transition = 'transform 0.1s ease';

        // Add a subtle shine effect
        const shine = `radial-gradient(circle at ${e.clientX - cardRect.left}px ${e.clientY - cardRect.top}px, rgba(255,255,255,0.1), transparent 40%)`;
        card.style.backgroundImage = `linear-gradient(rgba(22, 27, 34, 0.7), rgba(22, 27, 34, 0.7)), ${shine}`;
    }

    function handleMouseLeave() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        this.style.transition = 'transform 0.5s ease';
        this.style.backgroundImage = ''; // Reset background
    }
}

function renderTypewriterText(language) {
    const codeElement = document.querySelector('.code-block-decoration code');
    if (!codeElement) return;

    const fullText = translations[language].codeBlock;

    if (typewriterTimeoutId) {
        clearTimeout(typewriterTimeoutId);
    }

    codeElement.textContent = '';
    codeElement.style.whiteSpace = 'pre';

    let i = 0;
    const speed = 24;

    function typeWriter() {
        if (i < fullText.length) {
            codeElement.textContent += fullText.charAt(i);
            i++;
            typewriterTimeoutId = setTimeout(typeWriter, speed + (Math.random() * 16));
        } else {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            cursor.textContent = '|';
            codeElement.appendChild(cursor);
        }
    }

    typewriterTimeoutId = setTimeout(typeWriter, 150);
}
