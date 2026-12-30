import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';
import type { Project } from '../types/portfolio';
import { Section } from './Section';
import { TechIcon } from './TechIcon';
import { TiltCard } from './TiltCard';

export const ProjectsSection = () => {
  const { lang } = useLanguage();
  const { projectsSection } = getPortfolioContent(lang);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const count = projectsSection.items.length;
  const metaLabel =
    count === 1 ? projectsSection.metaSingular : projectsSection.metaPlural;

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <Section
      id="proyectos"
      index="02"
      kicker={projectsSection.kicker}
      label={projectsSection.label}
      meta={`${count} ${metaLabel}`}
    >
      <div className="flex flex-col gap-3.5">
        {projectsSection.items.map((project) => (
          <TiltCard
            key={project.id}
            maxTilt={4}
            className="group rounded-lg border border-line bg-surface/60 p-4 hover:border-line-hover hover:bg-surface hover:shadow-[0_0_50px_-26px_rgba(37,99,235,0.45)] sm:p-5"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
              {/* Project image slot */}
              <div className="w-full shrink-0 md:w-64 lg:w-72">
                {project.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={
                      lang === 'es'
                        ? `Ampliar imagen de ${project.title}`
                        : `Enlarge ${project.title} image`
                    }
                    title={
                      lang === 'es' ? 'Toca para ampliar' : 'Click to enlarge'
                    }
                    className="group/img relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-md border border-line bg-canvas transition-[border-color,box-shadow] duration-200 hover:border-line-hover hover:shadow-[0_0_24px_-8px_rgba(37,99,235,0.45)]"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-2 right-2 inline-flex h-6 w-6 items-center justify-center rounded-md border border-line bg-canvas/80 text-fg opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100"
                    >
                      <Maximize2 className="h-3 w-3" strokeWidth={1.5} />
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-line bg-canvas/60 text-muted transition-colors duration-200 group-hover:border-line-hover">
                    <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em]">
                      {projectsSection.imagePlaceholder}
                    </span>
                  </div>
                )}
              </div>

              {/* Project details */}
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] font-medium text-muted">
                    {project.index}.
                  </span>
                  {project.featured && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-green">
                      {projectsSection.featured}
                    </span>
                  )}
                </div>

                <h3 className="mt-1.5 text-lg font-medium tracking-[-0.02em] text-fg sm:text-xl">
                  {project.title}
                </h3>

                {project.subtitle && (
                  <p className="mt-1 text-xs font-medium text-accent-soft sm:text-[13px]">
                    {project.subtitle}
                  </p>
                )}

                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-col gap-3 border-t border-line pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  {project.techIcons && project.techIcons.length > 0 ? (
                    <ul className="flex flex-wrap items-center gap-1.5">
                      {project.techIcons.map((tech) => (
                        <li
                          key={tech.icon}
                          title={tech.name}
                          aria-label={tech.name}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-canvas transition-colors duration-200 hover:border-line-hover hover:bg-surface-hover"
                        >
                          <TechIcon icon={tech.icon} className="h-3.5 w-3.5" />
                        </li>
                      ))}
                    </ul>
                  ) : (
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
                  )}

                  {(project.codeUrl || project.liveUrl) && (
                    <div className="flex shrink-0 items-center gap-2 font-mono text-[11px]">
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-canvas px-2.5 text-muted transition-colors duration-200 hover:border-line-hover hover:bg-surface-hover hover:text-fg"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          GitHub
                          <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                          <span className="sr-only">
                            {projectsSection.newTabPrefix} {project.title}{' '}
                            {projectsSection.newTabSuffix}
                          </span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-canvas px-2.5 text-muted transition-colors duration-200 hover:border-line-hover hover:bg-surface-hover hover:text-fg"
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
                  )}
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>

      {selectedProject?.image &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col items-center overflow-y-auto rounded-xl border border-line bg-surface p-4 text-center shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface/90 text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="mt-2 max-h-[70dvh] w-full rounded-md border border-line object-contain"
              />

              <h4 className="mt-4 text-sm font-medium text-fg">
                {selectedProject.title}
              </h4>
              {selectedProject.subtitle && (
                <p className="mt-1 text-xs text-muted">
                  {selectedProject.subtitle}
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </Section>
  );
};
