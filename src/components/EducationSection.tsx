import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Image as ImageIcon, X } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';
import type { Certification } from '../types/portfolio';
import { AwsDataBadge } from './AwsDataBadge';
import { Section } from './Section';
import { TiltCard } from './TiltCard';

type PreviewState =
  | { type: 'badge'; cert: Certification }
  | { type: 'image'; cert: Certification }
  | null;

export const EducationSection = () => {
  const { lang } = useLanguage();
  const { educationSection } = getPortfolioContent(lang);
  const [preview, setPreview] = useState<PreviewState>(null);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview]);

  return (
    <Section
      id="estudios"
      index="03"
      kicker={educationSection.kicker}
      label={educationSection.label}
      meta={educationSection.meta}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TiltCard
          maxTilt={4}
          className="rounded-lg border border-line bg-surface/60 p-6 hover:border-line-hover hover:bg-surface hover:shadow-[0_0_50px_-24px_rgba(37,99,235,0.45)] sm:p-8"
        >
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {educationSection.formationHeading}
          </h3>

          <ul className="mt-7 space-y-8">
            {educationSection.education.map((item) => (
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
        </TiltCard>

        <TiltCard
          maxTilt={4}
          className="rounded-lg border border-line bg-surface/60 p-6 hover:border-line-hover hover:bg-surface hover:shadow-[0_0_50px_-24px_rgba(37,99,235,0.45)] sm:p-8"
        >
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {educationSection.certificationsHeading}
          </h3>

          <ul className="mt-6 space-y-3">
            {educationSection.certifications.map((cert) => (
              <li
                key={cert.id}
                className="group flex items-center gap-4 rounded-lg border border-line bg-canvas/70 p-3 transition-[border-color,background-color] duration-200 hover:border-line-hover hover:bg-surface sm:p-3.5"
              >
                {cert.image ? (
                  <button
                    type="button"
                    onClick={() => setPreview({ type: 'image', cert })}
                    aria-label={
                      lang === 'es'
                        ? `Ver certificado ${cert.name}`
                        : `View ${cert.name} certificate`
                    }
                    title={
                      lang === 'es' ? 'Toca para ampliar' : 'Click to enlarge'
                    }
                    className="relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-md border border-line bg-surface transition-[transform,border-color] duration-300 group-hover:scale-[1.04] group-hover:border-line-hover sm:h-16 sm:w-24"
                  >
                    <img
                      src={cert.image}
                      alt={`${educationSection.certificateAltPrefix} ${cert.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </button>
                ) : (
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-line bg-surface transition-[transform,border-color] duration-300 group-hover:scale-[1.04] group-hover:border-line-hover sm:h-16 sm:w-24">
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted transition-colors duration-300 group-hover:text-accent">
                      <ImageIcon
                        className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em]">
                        Cert
                      </span>
                    </div>
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium text-accent">
                      {cert.year}
                    </span>

                    {cert.badge === 'aws-data' && (
                      <button
                        type="button"
                        onClick={() => setPreview({ type: 'badge', cert })}
                        aria-label={
                          lang === 'es'
                            ? `Ampliar insignia de ${cert.name}`
                            : `Enlarge ${cert.name} badge`
                        }
                        title={
                          lang === 'es'
                            ? 'Toca para ampliar'
                            : 'Click to enlarge'
                        }
                        className="-mt-0.5 shrink-0 cursor-pointer rounded-md p-0.5 transition-transform duration-200 hover:scale-110 active:scale-95"
                      >
                        <AwsDataBadge lang={lang} className="h-8 w-8" />
                      </button>
                    )}
                  </div>

                  <h4 className="mt-0.5 text-sm font-medium tracking-[-0.01em] text-fg transition-colors duration-200 group-hover:text-accent">
                    {cert.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </TiltCard>
      </div>

      {preview &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={preview.cert.name}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className={`relative flex max-h-[90dvh] w-full flex-col items-center overflow-y-auto rounded-xl border border-line bg-surface p-4 text-center shadow-2xl sm:p-6 ${
                preview.type === 'image' ? 'max-w-2xl' : 'max-w-xs'
              }`}
            >
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface/90 text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              {preview.type === 'badge' ? (
                <AwsDataBadge
                  lang={lang}
                  className="mt-2 h-52 w-52 sm:h-60 sm:w-60"
                />
              ) : (
                <img
                  src={preview.cert.image}
                  alt={`${educationSection.certificateAltPrefix} ${preview.cert.name}`}
                  className="mt-2 max-h-[70dvh] w-full rounded-md border border-line object-contain"
                />
              )}

              <h4 className="mt-4 text-sm font-medium text-fg">
                {preview.cert.name}
              </h4>
              <p className="mt-1 text-xs text-muted">{preview.cert.issuer}</p>
            </div>
          </div>,
          document.body,
        )}
    </Section>
  );
};
