import resumeUrl from '../Haoyang Lu (CV).pdf?url';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ParticleBackground } from './components/ParticleBackground';
import { portfolioContent } from './data/portfolio';
import { useLanguage } from './hooks/useLanguage';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';

export default function App() {
  const { locale, toggleLocale } = useLanguage();
  const reducedMotion = useReducedMotionPreference();
  const content = portfolioContent[locale];

  return (
    <>
      <ParticleBackground reducedMotion={reducedMotion} />
      <Header
        content={content}
        locale={locale}
        onToggleLocale={toggleLocale}
        resumeUrl={resumeUrl}
        onOpenDrawer={() => undefined}
      />
      <main id="top">
        <Hero content={content.hero} resumeUrl={resumeUrl} reducedMotion={reducedMotion} />
        <section id="projects" aria-label={content.navigation.projects} />
        <section id="experience" aria-label={content.navigation.experience} />
        <section id="skills" aria-label={content.navigation.skills} />
      </main>
    </>
  );
}
