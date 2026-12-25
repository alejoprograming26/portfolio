import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';
import { Section } from './Section';

export const ProjectsSection = () => {
  const { lang } = useLanguage();
  const { projectsSection } = getPortfolioContent(lang);

  return (
    <Section
      id="proyectos"
      index="02"
      kicker={projectsSection.kicker}
      label={projectsSection.label}
      meta={`${projectsSection.items.length} ${projectsSection.metaSuffix}`}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projectsSection.items.map((project) => (
          <article
            key={project.id}
            className={`group flex flex-col rounded-lg border border-line bg-surface/60 p-6 transition-[background-color,border-color,box-shadow] duration-200 hover:border-line-hover hover:bg-surface hover:shadow-[0_0_60px_-26px_rgba(37,99,235,0.45)] sm:p-8 ${
              project.featured ? 'lg:col-span-3' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-medium text-muted">
                {project.index}.
              </span>
              {project.featured && (
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-green">
                  {projectsSection.featured}
                </span>
              )}
            </div>

            <h3
              className={`mt-5 font-medium tracking-[-0.02em] text-fg ${
                project.featured
                  ? 'text-2xl sm:text-3xl'
                  : 'text-lg sm:text-xl'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-auto flex flex-col gap-4 pt-8 sm:flex-row sm:items-end sm:justify-between">
              <ul className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-line bg-canvas px-2 py-1 font-mono text-[10px] font-medium text-muted transition-colors duration-200 group-hover:border-line-hover"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex shrink-0 items-center gap-4 font-mono text-[11px]">
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors duration-200 hover:text-fg"
                >
                  Code
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                  <span className="sr-only">
                    {projectsSection.newTabPrefix} {project.title}{' '}
                    {projectsSection.newTabSuffix}
                  </span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted transition-colors duration-200 hover:text-fg"
                  >
                    Live
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    <span className="sr-only">
                      {projectsSection.newTabPrefix} {project.title}{' '}
                      {projectsSection.newTabSuffix}
                    </span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};
