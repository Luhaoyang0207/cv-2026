import { motion } from 'framer-motion';
import type { PortfolioContent } from '../types/portfolio';

export interface ExperienceSectionProps {
  content: PortfolioContent['experience'];
  title: string;
  reducedMotion: boolean;
}

export function ExperienceSection({ content, title, reducedMotion }: ExperienceSectionProps) {
  const canReveal = !reducedMotion && typeof window !== 'undefined' && 'IntersectionObserver' in window;

  return (
    <section id="experience" className="portfolio-section experience-section" aria-labelledby="experience-title">
      <div className="section-heading">
        <p className="section-eyebrow">// 02</p>
        <h2 id="experience-title" className="section-title">{title}</h2>
      </div>
      <ol className="experience-timeline">
        {content.map((item, index) => {
          const details = (
            <>
              <p className="experience-period">{item.period}</p>
              <div className="experience-copy">
                <p className="experience-company">{item.company}</p>
                <h3 className="experience-role">{item.role}</h3>
                <p className="experience-summary">{item.summary}</p>
                <ul className="experience-bullets">
                  {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </>
          );

          if (!canReveal) {
            return <li className="experience-entry" key={`${item.company}-${item.period}`}>{details}</li>;
          }

          return (
            <motion.li
              className="experience-entry"
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              {details}
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
