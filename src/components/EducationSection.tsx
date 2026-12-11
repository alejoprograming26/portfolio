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
        <article className="rounded-lg border border-line bg-surface/40 p-6 sm:p-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Formación
          </h3>

          <ul className="mt-7 space-y-8">
            {EDUCATION.map((item) => (
              <li key={item.id}>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#808080]">
                  {item.period}
                </span>
                <h4 className="mt-2 text-base font-medium tracking-[-0.01em] text-fg">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-sm text-muted">{item.institution}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-lg border border-line bg-surface/40 p-6 sm:p-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Certificaciones
          </h3>

          <ul className="mt-6">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.id}
                className="flex items-baseline gap-4 border-b border-line py-4 first:border-t last:border-b-0"
              >
                <span className="shrink-0 font-mono text-[10px] text-[#808080]">
                  {cert.year}
                </span>
                <div>
                  <h4 className="text-sm font-medium tracking-[-0.01em] text-fg">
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
