import { projects } from '../data/projects';
import type { Locale, PortfolioContent, Project } from '../types/portfolio';

interface ProjectSectionProps {
  content: PortfolioContent['projects'];
  locale: Locale;
  items?: Project[];
}

export function ProjectSection({ content, locale, items = projects }: ProjectSectionProps) {
  const format = new Intl.DateTimeFormat(locale === 'no' ? 'nb-NO' : 'en-GB', {
    dateStyle: 'medium', timeZone: 'UTC',
  });

  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="section-eyebrow">// 01</p>
        <h2 id="projects-title" className="section-title">{content.title}</h2>
      </div>
      {items.map((project) => {
        const updates = [...project.updates].sort((a, b) => b.date.localeCompare(a.date));
        return (
          <article className="project" key={project.id} id={project.id}>
            <details>
              <summary>
                <span>{project.title[locale]}</span>
                <small>{project.technologies.join(' / ')}</small>
              </summary>
              <div className="project-body">
                <div>
                  <p>{project.description[locale]}</p>
                  {project.media && <img src={project.media} alt={project.title[locale]} loading="lazy" />}
                  {project.href && <a href={project.href}>{content.link} ↗</a>}
                </div>
                {updates.length > 0 && (
                  <div>
                    <h3 className="section-eyebrow">{content.log}</h3>
                    <ol>
                      {updates.map(({ date, text }, index) => (
                        <li key={date + index}>
                          <time dateTime={date}>{format.format(new Date(date))}</time>
                          <p>{text[locale]}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </details>
          </article>
        );
      })}
    </section>
  );
}
