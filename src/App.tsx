import resumeUrl from '../Haoyang Lu (CV).pdf?url';
import { Header } from './components/Header';
import { portfolioContent } from './data/portfolio';
import { useLanguage } from './hooks/useLanguage';

export default function App() {
  const { locale, toggleLocale } = useLanguage();
  const content = portfolioContent[locale];

  return (
    <>
      <Header
        content={content}
        locale={locale}
        onToggleLocale={toggleLocale}
        resumeUrl={resumeUrl}
        onOpenDrawer={() => undefined}
      />
      <main id="top">
        <section aria-labelledby="hero-title">
          <h1 id="hero-title">{content.hero.name}</h1>
          <h2>{content.hero.role}</h2>
        </section>
        <section id="projects" aria-label={content.navigation.projects} />
        <section id="experience" aria-label={content.navigation.experience} />
        <section id="skills" aria-label={content.navigation.skills} />
      </main>
    </>
  );
}
