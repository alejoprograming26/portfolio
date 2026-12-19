import { Image as ImageIcon } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { Section } from './Section';

export const EducationSection = () => {
  return (
    <Section
      id="estudios"
      index="03"
      kicker="Formación y certificaciones"
      label="Estudios"
      meta="Base académica"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="rounded-lg border border-line bg-surface/60 p-6 sm:p-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Formación
          </h3>

          <ul className="mt-7 space-y-8">
            {EDUCATION.map((item) => (
              <li key={item.id}>
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
                  {item.period}
                </span>
                <h4 className="mt-2 text-lg font-medium tracking-[-0.015em] text-fg">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-sm text-muted">{item.institution}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {item.highlights.map((subject) => (
                      <li
                        key={subject}
                        className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-medium text-muted"
                      >
                        {subject}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-lg border border-line bg-surface/60 p-6 sm:p-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Certificaciones
          </h3>

          <ul className="mt-6 space-y-3">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.id}
                className="group flex items-center gap-4 rounded-lg border border-line bg-canvas/70 p-3 transition-[border-color,background-color] duration-200 hover:border-line-hover hover:bg-surface sm:p-3.5"
              >
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-line bg-surface transition-[transform,border-color] duration-300 group-hover:scale-[1.04] group-hover:border-line-hover sm:h-16 sm:w-24">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`Certificado ${cert.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted transition-colors duration-300 group-hover:text-accent">
                      <ImageIcon
                        className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em]">
                        Cert
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] font-medium text-accent">
                    {cert.year}
                  </span>
                  <h4 className="mt-0.5 text-sm font-medium tracking-[-0.01em] text-fg transition-colors duration-200 group-hover:text-accent">
                    {cert.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
};
