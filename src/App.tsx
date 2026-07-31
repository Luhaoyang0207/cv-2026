import resumeUrl from '../Haoyang Lu (CV).pdf?url';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ParticleBackground } from './components/ParticleBackground';
import { ExperienceSection } from './components/ExperienceSection';
import { ProfileDetails } from './components/ProfileDetails';
import { ProjectSection } from './components/ProjectSection';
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
        <ProjectSection content={content.projects} reducedMotion={reducedMotion} />
        <ExperienceSection content={content.experience} title={content.navigation.experience} reducedMotion={reducedMotion} />
        <ProfileDetails
          skills={content.skills}
          education={content.education}
          languages={content.languages}
          reducedMotion={reducedMotion}
        />
      </main>
    </>
  );
}
