import resumeUrl from '../Haoyang Lu (CV).pdf?url';
import portraitUrl from './assets/haoyang-lu-portrait.png';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoDrawer } from './components/InfoDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { ProfileDetails } from './components/ProfileDetails';
import { projects } from './data/projects';
import { ProjectSection, ProjectReport } from './components/ProjectSection';
import { portfolioContent } from './data/portfolio';
import { useLanguage } from './hooks/useLanguage';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';
import { type RefObject, useEffect, useRef, useState } from 'react';

function setOpenGraphMeta(property: string, value: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);

  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', property);
    document.head.append(meta);
  }

  meta.content = value;
}

export default function App() {
  const { locale, toggleLocale } = useLanguage();
  const reducedMotion = useReducedMotionPreference();
  const content = portfolioContent[locale];
  const [hash, setHash] = useState(window.location.hash);
  const report = projects.find(item => hash === '#projects/' + item.id);

  useEffect(() => {
    const navigate = () => setHash(window.location.hash);
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  useEffect(() => {
    document.title = report ? report.title[locale] + ' — Haoyang Lu' : content.metadata.title;
  }, [report, locale, content]);

  useEffect(() => {
    if (report || hash === '#top') {
      document.documentElement.scrollTop = 0;
      document.getElementById('report-title')?.focus({ preventScroll: true });
      return;
    }
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView?.({ behavior: 'instant' });
    if (hash === '#projects') target?.focus({ preventScroll: true });
  }, [hash, report]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerContactTriggerRef = useRef<HTMLButtonElement>(null);
  const contactCtaTriggerRef = useRef<HTMLButtonElement>(null);
  const [drawerTriggerRef, setDrawerTriggerRef] = useState<RefObject<HTMLButtonElement | null>>(headerContactTriggerRef);

  useEffect(() => {
    setOpenGraphMeta('og:title', content.metadata.title);
    setOpenGraphMeta('og:description', content.metadata.description);
    setOpenGraphMeta('og:type', 'website');
    setOpenGraphMeta('og:image', portraitUrl);
    setOpenGraphMeta('og:image:alt', `${content.hero.name}, ${content.hero.role}`);
  }, [content]);

  const openDrawer = (triggerRef: RefObject<HTMLButtonElement | null>) => {
    setDrawerTriggerRef(triggerRef);
    setDrawerOpen(true);
  };

  return (
    <>
      <Header
        content={content}
        locale={locale}
        onToggleLocale={toggleLocale}
        resumeUrl={resumeUrl}
        onOpenDrawer={() => openDrawer(headerContactTriggerRef)}
        contactTriggerRef={headerContactTriggerRef}
      />
      <main id="top">
        {report ? (
          <ProjectReport project={report} locale={locale} content={content.projects} />
        ) : (
          <>
            <Hero locale={locale} content={content.hero} resumeUrl={resumeUrl} reducedMotion={reducedMotion} />
            <ProjectSection content={content.projects} locale={locale} />
            <ExperienceSection content={content.experience} title={content.navigation.experience} reducedMotion={reducedMotion} />
            <ProfileDetails
              skills={content.skills}
              education={content.education}
              languages={content.languages}
              reducedMotion={reducedMotion}
            />
            <section id="contact" className="contact-band" aria-labelledby="contact-band-title">
              <div>
                <img className="contact-portrait" src={portraitUrl} alt={`${content.hero.name}, ${content.hero.role}`} />
                <h2 id="contact-band-title">{content.contact.title}</h2>
                <p>{content.contact.intro}</p>
              </div>
              <div className="contact-band-details">
                <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
                <a href={`tel:${content.contact.phone.replace(/\s/g, '')}`}>{content.contact.phone}</a>
                <span>{content.contact.location}</span>
                <button ref={contactCtaTriggerRef} type="button" onClick={() => openDrawer(contactCtaTriggerRef)}>{content.navigation.contact}</button>
              </div>
            </section>
          </>
        )}
      </main>
      <InfoDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        content={content}
        resumeUrl={resumeUrl}
        triggerRef={drawerTriggerRef}
      />
    </>
  );
}
