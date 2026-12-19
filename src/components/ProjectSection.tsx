import { projects } from '../data/projects';
import type { Locale, PortfolioContent, Project } from '../types/portfolio';

interface ProjectSectionProps {
  content: PortfolioContent['projects'];
  locale: Locale;
  items?: Project[];
}

export function ProjectSection({ content, locale, items = projects }: ProjectSectionProps) {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section-heading">
        <p className="section-eyebrow">// 01</p>
        <h2 id="projects-title" className="section-title">{content.title}</h2>
      </div>
      {items.map(project => (
        <article className="project" key={project.id} id={project.id}>
          <a href={`#projects/${project.id}`}>
            <span>{project.title[locale]}</span>
            <small>{project.technologies.join(' / ')}</small>
          </a>
        </article>
      ))}
    </section>
  );
}

interface ReportProps extends Omit<ProjectSectionProps, 'items'> {
  project: Project;
}

export function ProjectReport({ project, locale, content }: ReportProps) {
  const updates = [...project.updates].sort((a, b) => b.date.localeCompare(a.date));
  const format = new Intl.DateTimeFormat(locale === 'no' ? 'nb-NO' : 'en-GB', {
    dateStyle: 'medium', timeZone: 'UTC',
  });
  const back = <a href="#projects">← {content.title}</a>;

  return (
    <article className="report" aria-labelledby="report-title">
      {back}
      <header>
        <p className="section-eyebrow">{locale === 'no' ? 'Prosjektrapport' : 'Project report'} / Haoyang Lu</p>
        <h1 id="report-title" tabIndex={-1}>{project.title[locale]}</h1>
        <p>{project.description[locale]}</p>
        <small>{project.technologies.join(' / ')}</small>
        {project.media && <img src={project.media} alt={project.title[locale]} />}
        {project.href && <a href={project.href}>{content.link} ↗</a>}
      </header>
      {project.sections.map(({ heading, body }, i) => (
        <section key={heading.en}>
          <small aria-hidden="true">{String(i + 1).padStart(2, '0')}</small>
          <div>
            <h2>{heading[locale]}</h2>
            <p>{body[locale]}</p>
          </div>
        </section>
      ))}
      {updates.length > 0 && (
        <section>
          <small aria-hidden="true">↳</small>
          <div>
            <h2>{content.log}</h2>
            <ol>
              {updates.map(({ date, text }, i) => (
                <li key={date + i}>
                  <time dateTime={date}>{format.format(new Date(date))}</time>
                  <p>{text[locale]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {back}
    </article>
  );
}
