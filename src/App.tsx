import resumeUrl from '../Haoyang Lu (CV).pdf?url';
import { Header } from './components/Header';
import { FooterMarquee } from './components/FooterMarquee';
import { Hero } from './components/Hero';
import { InfoDrawer } from './components/InfoDrawer';
import { ParticleBackground } from './components/ParticleBackground';
import { ExperienceSection } from './components/ExperienceSection';
import { ProfileDetails } from './components/ProfileDetails';
import { ProjectSection } from './components/ProjectSection';
import { portfolioContent } from './data/portfolio';
import { useLanguage } from './hooks/useLanguage';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';
import { type RefObject, useRef, useState } from 'react';

export default function App() {
  const { locale, toggleLocale } = useLanguage();
  const reducedMotion = useReducedMotionPreference();
  const content = portfolioContent[locale];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerContactTriggerRef = useRef<HTMLButtonElement>(null);
  const contactCtaTriggerRef = useRef<HTMLButtonElement>(null);
  const [drawerTriggerRef, setDrawerTriggerRef] = useState<RefObject<HTMLButtonElement | null>>(headerContactTriggerRef);

  const openDrawer = (triggerRef: RefObject<HTMLButtonElement | null>) => {
    setDrawerTriggerRef(triggerRef);
    setDrawerOpen(true);
  };

  return (
    <>
      <ParticleBackground reducedMotion={reducedMotion} />
      <Header
        content={content}
        locale={locale}
        onToggleLocale={toggleLocale}
        resumeUrl={resumeUrl}
        onOpenDrawer={() => openDrawer(headerContactTriggerRef)}
        contactTriggerRef={headerContactTriggerRef}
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
        <section id="contact" className="contact-band" aria-labelledby="contact-band-title">
          <div>
            <p className="section-eyebrow">CONTACT</p>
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
      </main>
      <FooterMarquee text={content.footer} reducedMotion={reducedMotion} />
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
