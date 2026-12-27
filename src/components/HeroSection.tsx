import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon, WhatsappIcon } from './BrandIcons';
import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';

export const HeroSection = () => {
  const { lang } = useLanguage();
  const { profile, hero } = getPortfolioContent(lang);

  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Focused blue halo behind the headline */}
      <div
        className="ambient-blue pointer-events-none absolute left-1/2 top-[-18rem] h-[34rem] w-[48rem] -translate-x-1/2 opacity-50"
        aria-hidden="true"
      />

      <div className="relative py-14 sm:py-20 lg:py-24">
        <div className="reveal inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1">
          <span
            className="status-pulse h-1.5 w-1.5 rounded-full bg-green"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] text-muted">
            {profile.status}
          </span>
        </div>

        <h1
          className="reveal mt-6 max-w-3xl text-[clamp(2.75rem,7.5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-fg"
          style={{ animationDelay: '40ms' }}
        >
          <span className="block">{profile.name}</span>
          <span className="mt-1 block text-[0.62em] font-medium tracking-[-0.02em] text-aurora">
            {profile.role}
          </span>
        </h1>

        <p
          className="reveal mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
          style={{ animationDelay: '80ms' }}
        >
          {profile.subtitle}
        </p>

        <div
          className="reveal mt-8 flex flex-wrap items-center gap-2.5"
          style={{ animationDelay: '120ms' }}
        >
          <a
            href="#proyectos"
            className="group inline-flex h-9 items-center gap-2 rounded-md bg-fg px-4 text-[13px] font-medium text-canvas transition-[opacity,box-shadow] duration-200 hover:opacity-90 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.55)]"
          >
            {hero.viewProjects}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>

          <a
            href="#contacto"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-canvas px-4 text-[13px] text-fg transition-colors duration-200 hover:border-line-hover hover:bg-surface"
          >
            {hero.contact}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>

          <div className="flex items-center gap-2.5 sm:ml-1">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:bg-surface hover:text-fg"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </a>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:bg-surface hover:text-fg"
              aria-label="WhatsApp"
            >
              <WhatsappIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div
          className="reveal mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
          style={{ animationDelay: '160ms' }}
        >
          <span>{profile.specialty}</span>
        </div>
      </div>
    </section>
  );
};
