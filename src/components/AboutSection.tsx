import { ABOUT, EXPERIENCE, FACTS, PRINCIPLES } from '../data/portfolioData';
import { Section } from './Section';

export const AboutSection = () => {
  return (
    <Section
      id="sobre-mi"
      index="04"
      kicker="Quién escribe el código"
      label="Sobre mí"
      meta="Aprendizaje continuo"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-lg border border-line bg-surface/40 p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <p className="max-w-2xl text-xl leading-snug tracking-[-0.01em] text-fg sm:text-2xl">
            {ABOUT.lead}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {ABOUT.body}
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title}>
                <h3 className="text-sm font-medium tracking-[-0.01em] text-fg">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-line bg-surface/40 p-6 sm:p-8 lg:col-span-5 lg:p-8">
          <figure className="relative">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.26),transparent_70%)]"
              aria-hidden="true"
            />
            <img
              src="/alejandro-alvarez.jpg"
              alt="Retrato de Alejandro Álvarez"
              width={768}
              height={1024}
              loading="lazy"
              decoding="async"
              className="relative mx-auto aspect-[4/5] w-full max-w-xs rounded-md border border-line object-cover object-top grayscale transition-[filter] duration-500 hover:grayscale-0"
            />
            <figcaption className="mx-auto mt-3 max-w-xs font-mono text-[10px] uppercase tracking-[0.1em] text-[#808080]">
              Alejandro Álvarez · Caracas
            </figcaption>
          </figure>

          <dl className="mt-8">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-4 border-b border-line py-3 first:border-t last:border-b-0"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#808080]">
                  {fact.label}
                </dt>
                <dd className="text-right text-[13px] text-fg">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-line bg-surface/40 p-6 sm:p-8 lg:p-10">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Trayectoria
        </h3>

        <div className="mt-4">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-1 border-b border-line py-5 first:border-t sm:grid-cols-[8rem_1fr] sm:gap-6 last:border-b-0"
            >
              <span className="font-mono text-[11px] text-[#808080]">
                {item.period}
              </span>
              <div>
                <h4 className="text-sm font-medium tracking-[-0.01em] text-fg">
                  {item.role}{' '}
                  <span className="text-[#808080]" aria-hidden="true">
                    ·
                  </span>{' '}
                  <span className="text-muted">{item.company}</span>
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.highlight}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};
