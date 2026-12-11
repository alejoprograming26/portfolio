import { useEffect, useState, type ComponentType } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from './BrandIcons';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import type { SocialLink } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const COPY_FEEDBACK_MS = 2000;

const SOCIAL_ICONS: Record<
  SocialLink['icon'],
  ComponentType<{ className?: string }>
> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterXIcon,
  mail: Mail,
};

const SOCIALS = SOCIAL_LINKS.filter((link) => link.icon !== 'mail');

const scrollToTop = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
};

export const Footer = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(
      () => setCopied(false),
      COPY_FEEDBACK_MS,
    );
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      return;
    } catch {
      // Clipboard API can be blocked (permissions, insecure context).
      // Fall back to a temporary selection before resorting to mailto.
    }

    const field = document.createElement('textarea');
    field.value = PROFILE.email;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();

    const copiedWithFallback = document.execCommand('copy');
    document.body.removeChild(field);

    if (copiedWithFallback) {
      setCopied(true);
    } else {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contacto" className="relative overflow-hidden py-12 sm:py-20">
      <div
        className="ambient-blue pointer-events-none absolute -bottom-52 left-1/2 h-[28rem] w-[40rem] -translate-x-1/2 opacity-50"
        aria-hidden="true"
      />

      <div className="relative">
        <SectionHeader
          index="05"
          kicker="Construyamos algo"
          label="Contacto"
          meta="Respuesta < 24 h"
        />

        <div className="mt-10 sm:mt-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Email directo
          </p>

          <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${PROFILE.email}`}
              className="break-all text-2xl font-medium tracking-[-0.03em] text-fg transition-colors duration-200 hover:text-white sm:text-4xl"
            >
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-3 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green" strokeWidth={1.5} />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Copiar
                </>
              )}
            </button>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email copiado al portapapeles' : ''}
            </span>
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Disponible para roles senior, consultoría técnica y productos con
            foco en backend o IA.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {SOCIALS.map((link) => {
              const Icon = SOCIAL_ICONS[link.icon];
              return (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface/40 px-3 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-line-hover hover:bg-surface hover:text-fg"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {link.name}
                    <ArrowUpRight
                      className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="relative mt-12 flex flex-col gap-3 border-t border-line pt-5 font-mono text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2">
          <span
            className="status-pulse h-1.5 w-1.5 rounded-full bg-green"
            aria-hidden="true"
          />
          System: Operational
        </span>

        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>

        <div className="flex items-center gap-3">
          <span>React · TypeScript · Tailwind</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg"
            aria-label="Volver arriba"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
};
