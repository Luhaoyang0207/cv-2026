import { motion } from 'framer-motion';
import type { PortfolioContent, Project } from '../types/portfolio';

export interface ProjectSectionProps {
  content: PortfolioContent['projects'];
  reducedMotion?: boolean;
}

interface ProjectCardProps {
  project: Project;
  upcomingLabel: string;
  reducedMotion: boolean;
}

function ProjectCard({ project, upcomingLabel, reducedMotion }: ProjectCardProps) {
  const media = project.media ? (
    <img className="project-card-media" src={project.media} alt="" />
  ) : (
    <div className="project-energy-grid" aria-hidden="true" />
  );

  const content = (
    <>
      <div className="project-card-visual">
        {media}
        <span className="project-card-number">{project.number}</span>
      </div>
      <div className="project-card-body">
        <div className="flex items-start justify-between gap-4">
          <div>
            {project.category && <p className="project-card-category">{project.category}</p>}
            {project.href ? (
              <a href={project.href} target="_blank" rel="noreferrer" className="project-card-title">
                {project.title}
              </a>
            ) : (
              <h3 className="project-card-title">{project.title}</h3>
            )}
          </div>
          {project.status === 'upcoming' && <span className="project-card-status">{upcomingLabel}</span>}
        </div>
        <p className="project-card-description">{project.description}</p>
        {project.technologies.length > 0 && (
          <ul className="project-card-tags" aria-label={`${project.title} technologies`}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
      </div>
    </>
  );

  if (reducedMotion) {
    return <article className="project-card">{content}</article>;
  }

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
    >
      {content}
    </motion.article>
  );
}

export function ProjectSection({ content, reducedMotion = false }: ProjectSectionProps) {
  const canReveal = !reducedMotion && typeof window !== 'undefined' && 'IntersectionObserver' in window;

  return (
    <section id="projects" className="portfolio-section projects-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="section-eyebrow">{content.eyebrow}</p>
        <h2 id="projects-title" className="section-title">{content.title}</h2>
      </div>
      <div className="project-grid">
        {content.items.slice(0, 3).map((project) => (
          <ProjectCard key={project.id} project={project} upcomingLabel={content.upcoming} reducedMotion={!canReveal} />
        ))}
      </div>
    </section>
  );
}
