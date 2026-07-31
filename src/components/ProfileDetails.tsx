import { motion } from 'framer-motion';
import type { PortfolioContent } from '../types/portfolio';

export interface ProfileDetailsProps {
  skills: PortfolioContent['skills'];
  education: PortfolioContent['education'];
  languages: PortfolioContent['languages'];
  reducedMotion: boolean;
}

export function ProfileDetails({ skills, education, languages, reducedMotion }: ProfileDetailsProps) {
  const canReveal = !reducedMotion && typeof window !== 'undefined' && 'IntersectionObserver' in window;
  const skillGrid = (
    <div className="skill-grid">
      {skills.groups.map((group, index) => (
        <section className="skill-group" key={group.title} aria-labelledby={`skill-group-${index}`}>
          <h3 id={`skill-group-${index}`} className="skill-group-title">{group.title}</h3>
          <ul className="skill-list">
            {group.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      ))}
    </div>
  );

  return (
    <section id="skills" className="portfolio-section profile-section" aria-labelledby="skills-title">
      <div className="section-heading">
        <p className="section-eyebrow">// 03</p>
        <h2 id="skills-title" className="section-title">{skills.title}</h2>
      </div>
      {!canReveal ? skillGrid : (
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }}>
          {skillGrid}
        </motion.div>
      )}
      <div className="profile-details-band">
        <section aria-labelledby="education-title">
          <p className="profile-detail-label" id="education-title">{education.title}</p>
          <p className="profile-detail-period">{education.period}</p>
          <h3 className="profile-detail-title">{education.degree}</h3>
          <p className="profile-detail-copy">{education.school}</p>
        </section>
        <section aria-labelledby="languages-title">
          <p className="profile-detail-label" id="languages-title">{languages.title}</p>
          <ul className="language-list">
            {languages.items.map((language) => <li key={language}>{language}</li>)}
          </ul>
        </section>
      </div>
    </section>
  );
}
