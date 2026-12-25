import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';
import { Section } from './Section';

export const AboutSection = () => {
  const { lang } = useLanguage();
  const { aboutSection } = getPortfolioContent(lang);

  return (
    <Section
      id="sobre-mi"
      index="04"
      kicker={aboutSection.kicker}
      label={aboutSection.label}
      meta={aboutSection.meta}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
        <div className="rounded-lg border border-line bg-surface/60 p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <p className="max-w-2xl text-xl leading-snug tracking-[-0.01em] text-fg sm:text-2xl">
            {aboutSection.lead}
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {aboutSection.principles.map((principle) => (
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

        <div className="flex items-center justify-center rounded-lg border border-line bg-surface/60 p-6 sm:p-8 lg:col-span-5">
          <figure className="relative w-full">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[20rem] w-[16rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.26),transparent_70%)]"
              aria-hidden="true"
            />
            <img
              src="/alejandro-alvarez.jpg"
              alt={aboutSection.portraitAlt}
              width={768}
              height={1024}
              loading="lazy"
              decoding="async"
              className="relative mx-auto aspect-[4/4.5] w-full max-w-[15.5rem] rounded-md border border-line object-cover object-top grayscale transition-[filter] duration-500 hover:grayscale-0"
            />
          </figure>
        </div>
      </div>
    </Section>
  );
};
