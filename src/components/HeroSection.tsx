import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon, WhatsappIcon } from './BrandIcons';
import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';

const Hero3DScene = lazy(() =>
  import('./Hero3DScene').then((mod) => ({ default: mod.Hero3DScene })),
);

export const HeroSection = () => {
  const { lang } = useLanguage();
  const { profile, hero } = getPortfolioContent(lang);
  const [mount3D, setMount3D] = useState(false);

  // Defer WebGL chunk loading until after first paint/idle so FCP, LCP, and TBT stay fast.
  useEffect(() => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === 'function') {
      const id = idleWindow.requestIdleCallback(() => setMount3D(true), {
        timeout: 1200,
      });
      return () => idleWindow.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setMount3D(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="inicio" className="relative">
      <div className="relative grid grid-cols-1 items-center gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-6 lg:py-20">
        <div className="lg:col-span-7">
          <h1
            className="reveal max-w-3xl text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-fg"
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

        <div className="reveal lg:col-span-5" style={{ animationDelay: '120ms' }}>
          {mount3D ? (
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="h-[260px] w-full sm:h-[320px] lg:h-[370px]"
                />
              }
            >
              <Hero3DScene />
            </Suspense>
          ) : (
            <div
              aria-hidden="true"
              className="h-[260px] w-full sm:h-[320px] lg:h-[370px]"
            />
          )}
        </div>
      </div>
    </section>
  );
};
